export const isEmpty = (value: string) => (value === '' ? true : false);

export const isValidLength = (length: number, min: number, max: number) =>
  length < min || length > max ? false : true;

export const isAlphabetic = (value: string) => {
  const isAlphabet = /^[A-Za-z]+$/;
  return isAlphabet.test(value);
};
