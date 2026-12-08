import { Router } from 'express'
import { validate } from '../../middlewares/validate'
import { imagesController } from './images.controller'
import { createImageBody, idParams } from './images.schemas'
import { upload } from './upload'

export const adminImagesRouter = Router()

// O Multer lê o formulário primeiro; só depois o texto alternativo é validado
adminImagesRouter.post(
  '/',
  upload.single('file'),
  validate('body', createImageBody),
  imagesController.create
)
adminImagesRouter.delete('/:id', validate('params', idParams), imagesController.remove)