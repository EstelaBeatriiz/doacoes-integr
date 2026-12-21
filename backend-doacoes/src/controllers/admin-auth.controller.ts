
import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/database';
import { AppError } from '../utils/AppError';

export class AdminAuthController {
login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
    const email = String(req.body.email ?? '').trim().toLowerCase();
    const senha = String(req.body.senha ?? '');

    if (!email || !senha) {
        throw new AppError('Informe e-mail e senha.', 400);
    }

    const administrador = await prisma.administrador.findUnique({
        where: { email },
    });

    if (!administrador || !administrador.ativo) {
        throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const senhaValida = await bcrypt.compare(senha, administrador.senhaHash);

    if (!senhaValida) {
        throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new AppError('JWT_SECRET não configurado.', 500);
    }

    const token = jwt.sign(
        {
        id: String(administrador.id),
        email: administrador.email,
        },
        secret,
        { expiresIn: '8h' }
    );

    res.status(200).json({
        mensagem: 'Login realizado com sucesso.',
        token,
        administrador: {
        id: administrador.id,
        nome: administrador.nome,
        email: administrador.email,
        },
    });
    } catch (error) {
    next(error);
    }
};

perfil = (req: Request, res: Response): void => {
    res.status(200).json({
    administrador: req.usuario,
    });
};
}
