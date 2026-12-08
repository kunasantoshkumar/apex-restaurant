export const LOCATIONS = ['Bengaluru', 'Hyderabad', 'Pune'];

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const NAME_MIN = 2;
export const NAME_MAX = 80;

/** Validate a single field. Returns an error message, or '' when valid. */
export function validateField(field, values) {
  switch (field) {
    case 'name': {
      const name = values.name.trim();
      if (!name) return 'Enter your full name.';
      if (name.length < NAME_MIN) return `Full name must be at least ${NAME_MIN} characters.`;
      if (name.length > NAME_MAX) return `Full name must be ${NAME_MAX} characters or fewer.`;
      return '';
    }
    case 'email': {
      const email = values.email.trim();
      if (!email) return 'Enter your email address.';
      if (email.length > 254 || !EMAIL_SHAPE.test(email)) {
        return 'Enter a valid email address, like name@example.com.';
      }
      return '';
    }
    case 'location':
      return LOCATIONS.includes(values.location) ? '' : 'Choose a preferred location.';
    case 'consent':
      return values.consent ? '' : 'Please agree to receive menu updates to continue.';
    default:
      return '';
  }
}

export const FIELD_ORDER = ['name', 'email', 'location', 'consent'];

/** Validate every field. Returns an object of { field: message } for invalid fields only. */
export function validateAll(values) {
  const errors = {};
  FIELD_ORDER.forEach((field) => {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  });
  return errors;
}
