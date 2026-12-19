import { Request, Response, NextFunction } from 'express';
import { MuralDoadorService } from '../services/mural-doador.services';

export class MuralDoadorController {
  constructor(private readonly muralDoadorService: MuralDoadorService) {}

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const registro = await this.muralDoadorService.criar(req.body);
      res.status(201).json(registro);
    } catch (error) {
      next(error);
    }
  };

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const visivelQuery = req.query.visivel as string | undefined;
      const apenasVisiveis =
        visivelQuery === 'true' ? true : visivelQuery === 'false' ? false : undefined;

      const registros = await this.muralDoadorService.listar(apenasVisiveis);
      res.status(200).json(registros);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const registro = await this.muralDoadorService.buscarPorId(id);

      if (!registro) {
        res.status(404).json({ mensagem: 'Registro do mural não encontrado.' });
        return;
      }

      res.status(200).json(registro);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const registro = await this.muralDoadorService.atualizar(id, req.body);

      if (!registro) {
        res.status(404).json({ mensagem: 'Registro do mural não encontrado.' });
        return;
      }

      res.status(200).json(registro);
    } catch (error) {
      next(error);
    }
  };

  excluir = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const excluido = await this.muralDoadorService.excluir(id);

      if (!excluido) {
        res.status(404).json({ mensagem: 'Registro do mural não encontrado.' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}