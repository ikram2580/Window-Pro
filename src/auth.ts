export const APP_PASSWORD = '1100';

export const isValidPassword = (input: string): boolean => {
  return input.trim() === APP_PASSWORD;
};
