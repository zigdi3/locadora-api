import { Request, Response, NextFunction } from 'express';
import { BusinessRuleError } from '../errors/BusinessRuleError';
import { NotFoundError } from '../errors/NotFoundError';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof BusinessRuleError) {
    res.status(err.statusCode).json({
      error: err.errorCode,
      message: err.message,
      statusCode: err.statusCode,
    });
    return;
  }

  if (err instanceof NotFoundError) {
    res.status(err.statusCode).json({
      error: 'NOT_FOUND',
      message: err.message,
      statusCode: err.statusCode,
    });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'INTERNAL_SERVER_ERROR',
    message: 'Internal server error',
    statusCode: 500,
  });
}