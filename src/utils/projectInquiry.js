export function startProjectInquiry(
  type = "Custom Project"
) {
  try {
    sessionStorage.setItem(
      "tcongs-project-type",
      type
    );
  } catch {
    // Storage may be unavailable.
  }

  const contact =
    document.getElementById("contact");

  if (contact) {
    contact.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

export function getProjectInquiry() {
  try {
    return (
      sessionStorage.getItem(
        "tcongs-project-type"
      ) || ""
    );
  } catch {
    return "";
  }
}

export function clearProjectInquiry() {
  try {
    sessionStorage.removeItem(
      "tcongs-project-type"
    );
  } catch {
    // Storage may be unavailable.
  }
}
