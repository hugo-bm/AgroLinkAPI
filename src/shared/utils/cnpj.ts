/**
 * Validates a Brazilian CNPJ using check digits.
 */
export function isValidCnpj(cnpj: string): boolean {
    const cleaned = cnpj.replace(/\D/g, '');
  
    if (cleaned.length !== 14) return false;
    if (/^(\d)\1+$/.test(cleaned)) return false;
  
    const calcDigit = (base: string, weights: number[]) => {
      let sum = 0;
      for (let i = 0; i < weights.length; i++) {
        sum += Number(base[i]) * weights[i];
      }
      const remainder = sum % 11;
      return remainder < 2 ? 0 : 11 - remainder;
    };
  
    const base12 = cleaned.slice(0, 12);
    const digit1 = calcDigit(base12, [5,4,3,2,9,8,7,6,5,4,3,2]);
    const base13 = base12 + digit1;
    const digit2 = calcDigit(base13, [6,5,4,3,2,9,8,7,6,5,4,3,2]);
  
    return cleaned === base13 + digit2;
  }