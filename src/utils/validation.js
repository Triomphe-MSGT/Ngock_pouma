export const isPhone = (value) => /^\+?\d{8,15}$/.test(String(value).replace(/[\s.()-]/g, ''));
export const isFilled = (value) => String(value ?? '').trim().length > 0;
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
