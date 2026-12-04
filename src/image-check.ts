import { readFile } from 'node:fs/promises'
import { imageUrls, storeImage } from './modules/images/image.service'

async function main() {
  const file = await readFile(process.argv[2])
  const result = await storeImage(file)

  console.log(result.baseKey, result.width, result.height)
  console.log('Placeholder:', result.blurDataUrl.length, 'caracteres')
  console.log(imageUrls(result.baseKey))
}

main()