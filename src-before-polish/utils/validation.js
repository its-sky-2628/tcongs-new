export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email).trim()
  );
}

export function validateProjectForm(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name =
      "Please enter your name.";
  }

  if (!data.email.trim()) {
    errors.email =
      "Please enter your email.";
  } else if (!isValidEmail(data.email)) {
    errors.email =
      "Please enter a valid email.";
  }

  if (!data.service) {
    errors.service =
      "Please select a service.";
  }

  if (!data.message.trim()) {
    errors.message =
      "Tell us a little about your project.";
  } else if (
    data.message.trim().length < 10
  ) {
    errors.message =
      "Please add a little more project detail.";
  }

  return errors;
}
