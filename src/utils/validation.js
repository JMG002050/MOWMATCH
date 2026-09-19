export function getDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

export function isValidEmail(value) {
  if (!value) return true;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value) {
  const digits = getDigits(value);

  return digits.length >= 10 && digits.length <= 15;
}

export function parseDateValue(value) {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);

  return date;
}

export function isPastDate(value) {
  const date = parseDateValue(value);

  if (!date) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date < today;
}

export function isValidCardNumberLength(value) {
  const digits = getDigits(value);

  return digits.length >= 13 && digits.length <= 19;
}

export function isValidCardExpiry(value) {
  const match = String(value || "").match(/^(\d{2})\/(\d{2})$/);

  if (!match) return false;

  const month = Number(match[1]);
  const year = Number(`20${match[2]}`);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  return year > currentYear || (year === currentYear && month >= currentMonth);
}

export function isValidCvv(value) {
  return /^\d{3,4}$/.test(String(value || ""));
}

export function validateServiceRequestForm(formData) {
  const errors = {};

  if (!formData.fullName?.trim()) {
    errors.fullName = "Enter your full name.";
  }

  if (!isValidEmail(formData.email || "")) {
    errors.email = "Enter a valid email address.";
  }

  if (!isValidPhone(formData.phone || "")) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!formData.address?.trim()) {
    errors.address = "Enter your property address.";
  }

  if (!Array.isArray(formData.services) || formData.services.length === 0) {
    errors.services = "Choose at least one service.";
  }

  if (!formData.selectedDate) {
    errors.selectedDate = "Choose a service date.";
  } else if (isPastDate(formData.selectedDate)) {
    errors.selectedDate = "Choose a service date that is not in the past.";
  }

  if (!formData.hasPets) {
    errors.hasPets = "Choose whether there are pets in the yard.";
  }

  if (formData.hasPets === "Dog in yard") {
    if (!formData.dogCount) {
      errors.dogCount = "Choose how many dogs are in the yard.";
    }

    if (!formData.petWasteHelp) {
      errors.petWasteHelp = "Choose whether pet waste cleanup is needed.";
    }
  }

  return errors;
}

export function validateCheckoutForm(formData) {
  const errors = {};

  if (!formData.phoneVerified) {
    errors.code = "Please verify your phone first.";
  }

  if (!formData.cardName?.trim()) {
    errors.cardName = "Enter the name on card.";
  }

  if (!isValidCardNumberLength(formData.cardNumber || "")) {
    errors.cardNumber = "Enter a card number with 13 to 19 digits.";
  }

  if (!isValidCardExpiry(formData.cardExpiry || "")) {
    errors.cardExpiry = "Enter a valid expiration date in MM/YY format.";
  }

  if (!isValidCvv(formData.cardCvc || "")) {
    errors.cardCvc = "Enter a valid 3 or 4 digit CVV.";
  }

  return errors;
}
