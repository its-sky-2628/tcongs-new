import fs from "fs";
import path from "path";

const root = path.resolve("src");

const extensions = [
  "",
  ".js",
  ".jsx",
  ".json",
  "/index.js",
  "/index.jsx",
];

const files = [];

function walk(dir) {
  for (
    const entry
    of fs.readdirSync(dir)
  ) {
    const full =
      path.join(dir, entry);

    if (
      fs.statSync(full)
        .isDirectory()
    ) {
      walk(full);
    } else if (
      full.endsWith(".js") ||
      full.endsWith(".jsx")
    ) {
      files.push(full);
    }
  }
}

walk(root);

const importRegex =
  /(?:import|export)[\s\S]*?from\s+["'](\.[^"']+)["']/g;

let errors = 0;

for (const file of files) {
  const content =
    fs.readFileSync(
      file,
      "utf8"
    );

  let match;

  while (
    (
      match =
        importRegex.exec(content)
    )
  ) {
    const source = match[1];

    const base =
      path.resolve(
        path.dirname(file),
        source
      );

    const exists =
      extensions.some(
        (ext) =>
          fs.existsSync(
            base + ext
          )
      );

    if (!exists) {
      errors++;

      console.log(
        `Missing import:
${file}
 -> ${source}
`
      );
    }
  }
}

if (errors === 0) {
  console.log(
    "✓ All relative imports look valid."
  );
} else {
  console.log(
    `✗ Found ${errors} missing import(s).`
  );

  process.exit(1);
}
