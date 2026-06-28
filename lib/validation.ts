// Form validation utilities
export const ValidationRules = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Veuillez saisir une adresse e-mail valide",
  },
  phone: {
    pattern: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    message: "Veuillez saisir un numéro de téléphone valide",
  },
  name: {
    pattern: /^[a-zA-Z\s]{2,50}$/,
    message: "Le nom doit contenir entre 2 et 50 lettres",
  },
  url: {
    pattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
    message: "Veuillez saisir une URL valide",
  },
} as const

export function validateEmail(email: string): boolean {
  return ValidationRules.email.pattern.test(email)
}

export function validatePhone(phone: string): boolean {
  return ValidationRules.phone.pattern.test(phone)
}

export function validateName(name: string): boolean {
  return ValidationRules.name.pattern.test(name)
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "")
    .slice(0, 1000)
}

export function validateFormData(data: Record<string, string>): {
  isValid: boolean
  errors: Record<string, string>
} {
  const errors: Record<string, string> = {}

  if (!data.name || !validateName(data.name)) {
    errors.name = ValidationRules.name.message
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = ValidationRules.email.message
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = ValidationRules.phone.message
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Le message doit contenir au moins 10 caractères"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
