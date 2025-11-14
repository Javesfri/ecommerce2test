import { ProductCard } from '@/components/product-card'

const newArrivals = [
  {
    id: 5,
    name: 'Void Bomber Jacket',
    price: 265,
    image: '/black-bomber-jacket-japanese-alternative-streetwea.jpg',
    category: 'Outerwear'
  },
  {
    id: 6,
    name: 'Tokyo Nights Dress',
    price: 178,
    image: '/black-alternative-dress-japanese-fashion-female.jpg',
    category: 'Dresses'
  },
  {
    id: 7,
    name: 'Rebel Utility Vest',
    price: 142,
    image: '/black-utility-vest-alternative-fashion-female.jpg',
    category: 'Vests'
  },
  {
    id: 8,
    name: 'Neon Dreams Hoodie',
    price: 135,
    image: '/black-hoodie-neon-details-streetwear-female.jpg',
    category: 'Hoodies'
  }
]

export function NewArrivals() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-sm font-mono text-accent uppercase tracking-wider mb-2">
              Just Landed
            </p>
            <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tighter text-balance">
              New Arrivals
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
