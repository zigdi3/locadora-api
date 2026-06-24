export class NotFoundError extends Error {
  public readonly statusCode: number;

  constructor(entity: string) {
    super(`${entity} not found`);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}