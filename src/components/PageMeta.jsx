import { useEffect } from "react";

export default function PageMeta() {
  useEffect(() => {
    document.title =
      "Tcongs — Digital Products & Software Solutions";

    const description =
      "Tcongs designs and develops modern websites, applications and digital products for ambitious businesses.";

    let meta =
      document.querySelector(
        'meta[name="description"]'
      );

    if (!meta) {
      meta =
        document.createElement("meta");

      meta.name = "description";

      document.head.appendChild(meta);
    }

    meta.content = description;
  }, []);

  return null;
}
