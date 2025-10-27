export function validateInput({ name, email, message }) {
  if (!name || !email || !message) return "All fields are required.";
  if (!email.includes("@")) return "Invalid email address.";
  return null;
}
