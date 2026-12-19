import { Request, Response, NextFunction } from 'express';
import { DoacaoItemService } from '../services/doacao-item.service';

export class DoacaoItemController {
  constructor(private readonly doacaoItemService: DoacaoItemService) {}

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const item = await this.doacaoItemService.criar(req.body);
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  };

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const busca = req.query.busca as string | undefined;
      const itens = await this.doacaoItemService.listar(busca);
      res.status(200).json(itens);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const item = await this.doacaoItemService.buscarPorId(id);

      if (!item) {
        res.status(404).json({ mensagem: 'Doação de item não encontrada.' });
        return;
      }

      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const item = await this.doacaoItemService.atualizar(id, req.body);

      if (!item) {
        res.status(404).json({ mensagem: 'Doação de item não encontrada.' });
        return;
      }

      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  };

  excluir = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const excluido = await this.doacaoItemService.excluir(id);

      if (!excluido) {
        res.status(404).json({ mensagem: 'Doação de item não encontrada.' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}