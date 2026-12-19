import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError';

interface TokenPayload {
  id: string;
  email: string;
  iat: number;
  exp: number;
}

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token de autenticação não fornecido.', 401);
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new AppError('Formato do token inválido. Esperado Bearer <TOKEN>.', 401);
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AppError('Configuração JWT_SECRET ausente no servidor.', 500);
  }

  try {
    const decoded = jwt.verify(token, secret) as TokenPayload;

    req.usuario = {
      id: decoded.id,
      email: decoded.email,
    };

    return next();
  } catch {
    throw new AppError('Token inválido ou expirado.', 401);
  }
}