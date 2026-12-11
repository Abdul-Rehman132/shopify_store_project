export function validateName(value: string): string | null {
  const name = value.trim();
  if (name.length < 2 || name.length > 80) {
    return "Name must be between 2 and 80 characters.";
  }
  return null;
}

export function validateContactNo(value: string): string | null {
  const contactNo = value.trim();
  const digitCount = contactNo.replace(/\D/g, "").length;
  if (!/^[+()\d\s-]+$/.test(contactNo) || digitCount < 7 || digitCount > 15) {
    return "Enter a valid contact number with 7–15 digits.";
  }
  return null;
}

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Enter a valid email address.";
  }
  return null;
}

export function validatePassword(value: string): string | null {
  if (
    value.length < 8 ||
    value.length > 128 ||
    !/[A-Z]/.test(value) ||
    !/[a-z]/.test(value) ||
    !/\d/.test(value) ||
    !/[^A-Za-z0-9]/.test(value)
  ) {
    return "Use 8–128 characters with uppercase, lowercase, a number, and a symbol.";
  }
  return null;
}
