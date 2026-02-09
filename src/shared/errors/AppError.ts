/**
 * Represents an application-level error.
 * Used for expected errors such as validation and authentication failures.
 */
export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean; // helps differentiate between expected errors and bugs.
  
    constructor(message: string, statusCode = 400) {
      super(message);
      this.statusCode = statusCode;
      this.isOperational = true;
     // To ensure that "instanceof" works correctly
      Object.setPrototypeOf(this, new.target.prototype);
    }
  }