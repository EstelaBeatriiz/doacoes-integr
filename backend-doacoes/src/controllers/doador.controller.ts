import { Request, Response, NextFunction } from 'express';
import { DoadorService } from '../services/doador.service';

export class DoadorController {
  constructor(private readonly doadorService: DoadorService) {}

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const doador = await this.doadorService.criar(req.body);
      res.status(201).json(doador);
    } catch (error) {
      next(error);
    }
  };

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const busca = req.query.busca as string | undefined;
      const doadores = await this.doadorService.listar(busca);
      res.status(200).json(doadores);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const doador = await this.doadorService.buscarPorId(id);

      if (!doador) {
        res.status(404).json({ mensagem: 'Doador não encontrado.' });
        return;
      }

      res.status(200).json(doador);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const doador = await this.doadorService.atualizar(id, req.body);

      if (!doador) {
        res.status(404).json({ mensagem: 'Doador não encontrado.' });
        return;
      }

      res.status(200).json(doador);
    } catch (error) {
      next(error);
    }
  };

  excluir = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const excluido = await this.doadorService.excluir(id);

      if (!excluido) {
        res.status(404).json({ mensagem: 'Doador não encontrado.' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}