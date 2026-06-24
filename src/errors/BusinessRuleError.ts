export class BusinessRuleError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;

  constructor(statusCode: number, errorCode: string, message: string) {
    super(message);
    this.name = 'BusinessRuleError';
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}