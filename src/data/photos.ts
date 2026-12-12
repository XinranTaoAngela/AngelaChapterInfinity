export interface PortfolioPhoto {
  id: string
  url: string
  alt: string
  label: string
  caption: string
  position?: string
}

const photo = (file: string, label: string, alt: string, caption: string, position = '50% 40%'): PortfolioPhoto => ({
  id: file,
  url: `${import.meta.env.BASE_URL}photos/${file}.jpg`,
  label, alt, caption, position,
})

const graduation = photo('angela-graduation', 'hi, this is me.', 'Angela holding flowers in her graduation gown outdoors', '陶心然. Angela.', '50% 35%')
const sea = photo('angela-by-the-sea', 'by the sea', 'Angela in a white dress at the edge of the ocean', 'A little sea air.', '50% 54%')
const table = photo('angela-at-the-table', 'a little hello', 'Angela holding a glass at a table surrounded by plants', 'Hello from this side of the table.', '50% 48%')
const together = photo('angela-and-jessica', 'me & Jessica', 'Angela holding her golden cat Jessica', 'Me and 崽崽. Also known as Jessica.')
const flowers = photo('graduation-flowers', 'graduation day', 'Angela wearing a graduation cap and holding a bouquet', 'One chapter, a bunch of flowers.', '55% 55%')
const park = photo('angela-theme-park', 'out & about', 'Angela posing beside a Simpsons character statue at a theme park', 'A very serious photo. Obviously.', '50% 48%')
const christmas = photo('jessica-christmas', 'Jessica, dressed up', 'Angela with Jessica wearing a red holiday hat and scarf', '崽崽. Jessica. A very small Santa.', '50% 55%')
const shelf = photo('jessica-shelf', 'a cat-sized space', 'Jessica sitting inside a white shelf and looking up', 'Found a spot.')
const corner = photo('jessica-corner', 'do not disturb', 'Jessica sitting beside the bed with a paw over her face', 'A little privacy, please.', '50% 65%')
const catPortrait = photo('jessica-portrait', 'meet Jessica', 'Jessica, a round-faced golden cat with large eyes', 'Yes, this is Jessica.', '50% 45%')

export const portfolioAlbums: Record<string, PortfolioPhoto[]> = {
  me: [graduation, sea, table, together, flowers, park],
  cat: [catPortrait, christmas, together, shelf, corner],
}
