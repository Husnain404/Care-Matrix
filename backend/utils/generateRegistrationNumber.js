import Patient from "../models/patient.model.js";

function getNextSuffix(currentSuffix) {
  let carry = true;
  const chars = currentSuffix.split('').reverse();
  for (let i = 0; i < chars.length; i++) {
    if (carry) {
      if (chars[i] === 'Z') {
        chars[i] = 'A';
      } else {
        chars[i] = String.fromCharCode(chars[i].charCodeAt(0) + 1);
        carry = false;
      }
    }
  }
  if (carry) chars.push('A');
  return chars.reverse().join('');
}

export const generateRegistrationNumber = async () => {
  const lastPatient = await Patient.findOne().sort({ createdAt: -1 });

  if (!lastPatient || !lastPatient.registrationNumber) {
    return "0001-A";
  }

  const [numberPart, suffixPart] = lastPatient.registrationNumber.split('-');
  let nextNumber = parseInt(numberPart, 10) + 1;
  let nextSuffix = suffixPart;

  if (nextNumber > 9999) {
    nextNumber = 1;
    nextSuffix = getNextSuffix(suffixPart);
  }

  const paddedNumber = String(nextNumber).padStart(4, '0');
  return `${paddedNumber}-${nextSuffix}`;
};
