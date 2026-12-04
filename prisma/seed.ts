import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { prisma } from '../src/lib/prisma'
import { storage } from '../src/lib/storage'
import { storeImage } from '../src/modules/images/image.service'

type SeedProject = {
  title: string
  subtitle: string
  file: string
  detailFocus: string
  wood: string
  finish: string
  expectation: string
  highlight: string
  client: string
}

type SeedData = {
  categories: { slug: string; label: string }[]
  projects: Record<string, SeedProject[]>
}

const testimonials = [
  {
    author: 'Sarah Jenkins',
    main: 'kitchen.jpg',
    mainAlt: 'Cozinha planejada em madeira',
    sec: 'kitchen2.jpg',
    secAlt: 'Detalhe da cozinha planejada',
    secFocus: 'center 80%',
    text: 'Comprei recentemente móveis planejados para a minha cozinha com a Woodland Furniture e estou encantada com a qualidade e a beleza das peças. O acabamento é impecável e a atenção aos detalhes superou todas as minhas expectativas.',
  },
  {
    author: 'David Miller',
    main: 'lounge1.jpeg',
    mainAlt: 'Sala de estar com móvel planejado',
    sec: 'lounge2.jpeg',
    secAlt: 'Detalhe do sofá e da estante',
    secFocus: 'left 60%',
    text: 'O mobiliário planejado e a estante criados pela equipe transformaram totalmente a nossa sala de estar. O acabamento personalizado e a marcenaria superaram todas as expectativas, e todos os convidados elogiam a harmonia e o aconchego do espaço.',
  },
  {
    author: 'Elena Rostova',
    main: 'living-room1.jpeg',
    mainAlt: 'Aparador e peças em madeira sob medida',
    sec: 'living-room2.jpeg',
    secAlt: 'Detalhe do ambiente com marcenaria',
    secFocus: 'center 75%',
    text: 'Serviço personalizado excecional do início ao fim. Construíram um móvel aparador e peças em madeira à medida que encaixaram perfeitamente no nosso espaço com um acabamento irrepreensível. Entregue dentro do prazo e montado com todo o cuidado.',
  },
]

const featuredPhotos = [
  { file: 'cozinha7.jpeg', alt: 'Cozinha azul e madeira' },
  { file: 'sala5.jpeg', alt: 'Painel de TV superior' },
  { file: 'escritorio6.jpeg', alt: 'Escritório ripado' },
  { file: 'escritorio3.jpeg', alt: 'Estação de trabalho com estante' },
  { file: 'cozinha11.jpeg', alt: 'Cozinha terracota' },
  { file: 'sala2.jpeg', alt: 'Móvel de TV com fita de LED' },
]

// Cada foto é processada uma única vez, mesmo aparecendo em várias seções.
// Vale o texto alternativo da primeira vez que a foto aparece.
const imageIds = new Map<string, string>()

async function getImageId(file: string, altText: string) {
  const cached = imageIds.get(file)
  if (cached) return cached

  const original = await readFile(path.join('prisma', 'seed-assets', file))
  const stored = await storeImage(original)
  const image = await prisma.image.create({ data: { ...stored, altText } })

  imageIds.set(file, image.id)
  return image.id
}

async function main() {
  const data: SeedData = JSON.parse(
    await readFile(path.join('prisma', 'seed-data.json'), 'utf-8')
  )

  // 1. Limpar o conteúdo (quem aponta para Image é apagado antes dela)
  await prisma.testimonial.deleteMany()
  await prisma.featuredItem.deleteMany()
  await prisma.project.deleteMany()
  await prisma.category.deleteMany()
  await prisma.image.deleteMany()
  await storage.removeFolder('images')

  // 2. Categorias
  const categoryIds = new Map<string, string>()
  for (const [index, category] of data.categories.entries()) {
    const created = await prisma.category.create({ data: { ...category, order: index } })
    categoryIds.set(category.slug, created.id)
  }

  // 3. Projetos
  for (const [slug, projects] of Object.entries(data.projects)) {
    for (const [index, project] of projects.entries()) {
      const { file, ...fields } = project

      await prisma.project.create({
        data: {
          ...fields,
          order: index,
          categoryId: categoryIds.get(slug)!,
          imageId: await getImageId(file, `${project.title} — ${project.subtitle}`),
        },
      })
    }
  }

  // 4. Depoimentos
  for (const [index, item] of testimonials.entries()) {
    await prisma.testimonial.create({
      data: {
        author: item.author,
        text: item.text,
        secFocus: item.secFocus,
        order: index,
        mainImageId: await getImageId(item.main, item.mainAlt),
        secImageId: await getImageId(item.sec, item.secAlt),
      },
    })
  }

  // 5. Mosaico "Melhores produtos"
  for (const [index, item] of featuredPhotos.entries()) {
    await prisma.featuredItem.create({
      data: { order: index, imageId: await getImageId(item.file, item.alt) },
    })
  }

  console.log({
    categorias: await prisma.category.count(),
    projetos: await prisma.project.count(),
    depoimentos: await prisma.testimonial.count(),
    mosaico: await prisma.featuredItem.count(),
    imagens: await prisma.image.count(),
  })
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())