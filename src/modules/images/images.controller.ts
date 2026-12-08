import type { Request, Response } from 'express'
import { AppError } from '../../shared/app-error'
import type { CreateImageBody } from './images.schemas'
import { imagesService } from './images.service'

export const imagesController = {
  async create(req: Request, res: Response) {
    if (!req.file) {
      throw new AppError(400, 'FILE_REQUIRED', 'Envie o arquivo no campo "file"')
    }

    const { altText } = res.locals.body as CreateImageBody
    res.status(201).json({ data: await imagesService.upload(req.file.buffer, altText) })
  },

  async remove(req: Request, res: Response) {
    await imagesService.remove(String(req.params.id))
    res.status(204).end()
  },
}