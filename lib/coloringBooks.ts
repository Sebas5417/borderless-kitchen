export const COLORING_SAMPLER_PATH = "/printables/coloring-sampler";
export const COLORING_ASSET_PATH = "/downloads/coloring-sampler";

export function coloringBookPath(slug: string) {
  return "/printables/coloring-books/" + slug;
}

export const coloringBooks = [
  {
    slug: "cozy-winter",
    name: "Cozy Winter & Christmas Nights",
    hook: "A snow day on paper",
    description: "Color a cabin after snowfall, two mugs by the window, and a quiet village at night. Try icy blues outside and warm colors in the windows.",
    sample: "Cabin Under Snow",
    sampleFile: "cabin-under-snow.png",
    sampleAlt: "An uncolored cabin and evergreen trees stand in snow under a round moon.",
    searchDescription: "Color 50 snowy cabins, winter windows, and holiday scenes in an adult coloring book with single-sided illustrations and a practice page.",
    amazonAsin: "B0HWWLLHNP",
    buyLabel: "Buy Cozy Winter paperback",
    coverBackground: "bg-[#dce9ed]",
  },
  {
    slug: "cozy-kitchens",
    name: "Cozy Kitchens & Culinary Corners",
    hook: "Put the kettle on",
    description: "Color a first cup by the window, a golden pie cooling on the counter, and a shelf full of spices. Start with your favorite kitchen colors.",
    sample: "Citrus and a Kettle",
    sampleFile: "citrus-and-a-kettle.png",
    sampleAlt: "An uncolored kettle, cup, and sliced citrus sit on a tiled kitchen counter.",
    searchDescription: "Color 50 illustrated kitchen and food scenes, from cozy counters to kettles and pies. Preview this adult paperback before ordering.",
    amazonAsin: "B0HWGJW86G",
    buyLabel: "Buy Cozy Kitchens paperback",
    coverBackground: "bg-[#f0ded0]",
  },
  {
    slug: "mindful-mandalas",
    name: "Mindful Mandalas",
    hook: "Give each ring a different color",
    description: "Work outward from the center through petals, stars, rings, and geometric borders. Use one repeating palette or change colors with every ring.",
    sample: "Design Fifteen",
    sampleFile: "design-fifteen.png",
    sampleAlt: "An uncolored mandala with a star at the center and rings of petals and pointed shapes.",
    amazonAsin: null,
    buyLabel: "Buy Mindful Mandalas paperback",
    coverBackground: "bg-[#ebe1f0]",
  },
] as const;

type OrderableColoringBook = Extract<(typeof coloringBooks)[number], { amazonAsin: string }>;

export const orderableColoringBooks = coloringBooks.filter(
  (book): book is OrderableColoringBook => book.amazonAsin !== null,
);
