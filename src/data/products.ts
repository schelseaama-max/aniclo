export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  sizes: string[]
  colors: string[]
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Classic Oversized Tee',
    image: '/placeholder.png',
    description:
      'Cut from 100% heavyweight organic cotton, this oversized tee is designed for those who live at the intersection of comfort and style. The relaxed silhouette flatters every body type, while the pre-washed fabric gives it an instantly lived-in feel. Finished with a subtle embroidered logo at the chest.',
    shortDescription: 'Heavyweight organic cotton, relaxed fit. A wardrobe essential.',
    price: 45,
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Sand'],
  },
  {
    id: 2,
    name: 'Premium Cargo Joggers',
    image: '/placeholder.png',
    description:
      'The perfect hybrid between utility and streetwear. These cargo joggers feature six spacious pockets, a tapered leg, and an adjustable drawstring waist. Made from a cotton-blend twill that holds its shape wash after wash. Wear them dressed up with a blazer or keep it casual with your favorite sneakers.',
    shortDescription: 'Utility meets comfort. Six-pocket cargo joggers in cotton-blend twill.',
    price: 85,
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Olive', 'Black', 'Khaki'],
  },
  {
    id: 3,
    name: 'Signature Zip Hoodie',
    image: '/placeholder.png',
    description:
      "Our best-selling hoodie, now in a full-zip silhouette. Crafted from a 380gsm French terry fleece, it offers unmatched warmth without the bulk. The interior is brushed for ultra-softness, and the YKK zipper ensures lasting durability. A timeless piece you'll reach for season after season.",
    shortDescription: '380gsm French terry fleece. Warm, soft, and built to last.',
    price: 120,
    category: 'Outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Cream', 'Forest Green'],
  },
  {
    id: 4,
    name: 'Structured Coach Jacket',
    image: '/placeholder.png',
    description:
      'A modern take on an athletic classic. This coach jacket features a water-resistant nylon shell, snap-button closure, and a clean, structured silhouette. The interior mesh lining keeps you cool on mild days, while two side pockets and one interior pocket keep your essentials secure.',
    shortDescription: 'Water-resistant nylon shell with a structured, athletic silhouette.',
    price: 165,
    category: 'Outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Black', 'Burgundy'],
  },
  {
    id: 5,
    name: 'Ribbed Knit Crewneck',
    image: '/placeholder.png',
    description:
      'Elevated knitwear for the modern wardrobe. This ribbed crewneck is knitted from a merino wool blend, offering the perfect weight for transitional weather. The relaxed fit and subtle texture make it equally versatile over a collared shirt or worn alone. Dry clean recommended.',
    shortDescription: 'Merino wool-blend ribbed knit. Elevated basics done right.',
    price: 98,
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Oatmeal', 'Black', 'Slate Blue'],
  },
  {
    id: 6,
    name: 'Wide-Leg Denim',
    image: '/placeholder.png',
    description:
      'Premium Japanese selvedge denim cut in a wide, relaxed leg. These jeans feature a mid-rise waist, five-pocket construction, and a raw hem that you can cuff to your preferred length. The fabric softens and molds to your body over time — a true investment piece built to age beautifully.',
    shortDescription: 'Japanese selvedge denim, wide-leg cut. Gets better with every wear.',
    price: 145,
    category: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Indigo', 'Light Wash', 'Black'],
  },
]

export default products
