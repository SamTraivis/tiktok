import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="container px-4 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-secondary/50 text-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Lancez votre SaaS en quelques jours, pas en mois</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          Créez Votre SaaS
          <span className="block text-primary mt-2">Plus Vite Que Jamais</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
          Un template SaaS complet avec authentification, paiements, emails et plus encore.
          Tout ce dont vous avez besoin pour lancer votre prochaine grande idée.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button size="lg" asChild>
            <Link href="/signup">
              Commencer Gratuitement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#demo">Voir la Démo</Link>
          </Button>
        </div>

        {/* Social Proof */}
        <div className="pt-8 flex flex-col items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-primary/60"
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Utilisé par <span className="font-semibold text-foreground">1 000+</span> développeurs
          </p>
        </div>
      </div>
    </section>
  )
}
