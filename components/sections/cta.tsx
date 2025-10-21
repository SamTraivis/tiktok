import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="container px-4 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 px-8 py-16 md:px-16 md:py-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        
        <div className="relative flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Prêt à Lancer Votre SaaS ?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            Rejoignez des milliers de développeurs qui construisent leurs rêves avec notre template.
            Commencez votre essai gratuit aujourd'hui, aucune carte bancaire requise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/signup">
                Commencer Gratuitement
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
              <Link href="/contact">Parler aux Ventes</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
