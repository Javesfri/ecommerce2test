import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/japanese-streetwear-model-female-urban-alternative.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-mono text-accent uppercase tracking-wider">
              Spring 2025 Collection
            </p>
            <h1 className="font-mono text-5xl md:text-7xl font-bold leading-tight tracking-tighter text-balance">
              Underground
              <br />
              <span className="text-foreground/80">Aesthetics</span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
            Where Japanese street culture meets alternative fashion. Embrace the shadows, wear the rebellion.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono">
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="font-mono border-border hover:bg-secondary">
              View Lookbook
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="flex flex-col items-end space-y-2 text-xs font-mono text-muted-foreground">
          <span>TOKYO</span>
          <span>UNDERGROUND</span>
          <span>EST. 2025</span>
        </div>
      </div>
    </section>
  )
}
