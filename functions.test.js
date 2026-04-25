const { isValidEmail, isValidUrl } = require('./main');

describe('isValidEmail', () => {
  test('should return true for valid email', () => {
    expect(isValidEmail('example@example.com')).toBe(true);
  });

  test('should return false for invalid email', () => {
    expect(isValidEmail('invalid-email')).toBe(false);
  });
});

describe('isValidUrl', () => {
  test('should return true for valid URL', () => {
    expect(isValidUrl('https://www.example.com')).toBe(true);
  });

  test('should return false for invalid URL', () => {
    expect(isValidUrl('invalid-url')).toBe(false);
  });
});