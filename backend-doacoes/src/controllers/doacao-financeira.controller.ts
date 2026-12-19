import { Request, Response, NextFunction } from 'express';
import { DoacaoFinanceiraService } from '../services/doacao-financeira.service';

export class DoacaoFinanceiraController {
  constructor(private readonly doacaoFinanceiraService: DoacaoFinanceiraService) {}

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const doacao = await this.doacaoFinanceiraService.criar(req.body);
      res.status(201).json(doacao);
    } catch (error) {
      next(error);
    }
  };

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const busca = req.query.busca as string | undefined;
      const doacoes = await this.doacaoFinanceiraService.listar(busca);
      res.status(200).json(doacoes);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const doacao = await this.doacaoFinanceiraService.buscarPorId(id);

      if (!doacao) {
        res.status(404).json({ mensagem: 'Doação financeira não encontrada.' });
        return;
      }

      res.status(200).json(doacao);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const doacao = await this.doacaoFinanceiraService.atualizar(id, req.body);

      if (!doacao) {
        res.status(404).json({ mensagem: 'Doação financeira não encontrada.' });
        return;
      }

      res.status(200).json(doacao);
    } catch (error) {
      next(error);
    }
  };

  excluir = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const excluido = await this.doacaoFinanceiraService.excluir(id);

      if (!excluido) {
        res.status(404).json({ mensagem: 'Doação financeira não encontrada.' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}