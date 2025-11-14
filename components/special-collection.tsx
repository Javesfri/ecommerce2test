import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function SpecialCollection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
            <img
              src="/japanese-alternative-streetwear-collection-female-.jpg"
              alt="Special Collection"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-sm font-mono text-xs uppercase tracking-wider">
              Limited
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-mono text-accent uppercase tracking-wider">
                Exclusive Collection
              </p>
              <h2 className="font-mono text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-balance">
                Cyber Nomad
                <br />
                <span className="text-foreground/70">Edition</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                A fusion of traditional Japanese craftsmanship and futuristic design. 
                Each piece tells a story of rebellion, innovation, and the spirit of the underground.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex-1 space-y-1">
                  <p className="font-mono text-foreground">Premium Materials</p>
                  <p className="text-muted-foreground text-xs">Sustainable fabrics</p>
                </div>
                <div className="flex-1 space-y-1">
                  <p className="font-mono text-foreground">Limited Quantity</p>
                  <p className="text-muted-foreground text-xs">Only 100 pieces</p>
                </div>
              </div>

              <Button size="lg" className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-mono">
                Discover Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
