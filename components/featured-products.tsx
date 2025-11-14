import { ProductCard } from '@/components/product-card'

const featuredProducts = [
  {
    id: 1,
    name: 'Shadow Oversized Hoodie',
    price: 128,
    image: '/black-oversized-hoodie-japanese-streetwear-female-.jpg',
    category: 'Hoodies'
  },
  {
    id: 2,
    name: 'Cyber Cargo Pants',
    price: 145,
    image: '/black-cargo-pants-alternative-streetwear-female.jpg',
    category: 'Bottoms'
  },
  {
    id: 3,
    name: 'Dystopia Jacket',
    price: 298,
    image: '/black-techwear-jacket-japanese-fashion-female.jpg',
    category: 'Outerwear'
  },
  {
    id: 4,
    name: 'Underground Tee',
    price: 68,
    image: '/black-graphic-tshirt-alternative-fashion-female.jpg',
    category: 'Tops'
  }
]

export function FeaturedProducts() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tighter text-balance">
              Featured Products
            </h2>
            <p className="text-muted-foreground mt-2">Curated for the underground</p>
          </div>
          <button className="hidden md:block text-sm font-mono text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
