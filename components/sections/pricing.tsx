import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "9€",
    description: "Parfait pour démarrer",
    features: [
      "Jusqu'à 1 000 utilisateurs",
      "Analyses basiques",
      "Support par email",
      "Fonctionnalités essentielles",
      "1 membre d'équipe",
    ],
    cta: "Essai Gratuit",
    popular: false,
  },
  {
    name: "Pro",
    price: "29€",
    description: "Pour les entreprises en croissance",
    features: [
      "Jusqu'à 10 000 utilisateurs",
      "Analyses avancées",
      "Support prioritaire",
      "Toutes les fonctionnalités",
      "5 membres d'équipe",
      "Intégrations personnalisées",
    ],
    cta: "Essai Gratuit",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    description: "Pour les grandes organisations",
    features: [
      "Utilisateurs illimités",
      "Analyses personnalisées",
      "Support téléphonique 24/7",
      "Toutes les fonctionnalités",
      "Membres d'équipe illimités",
      "Intégrations personnalisées",
      "Garantie SLA",
      "Gestionnaire de compte dédié",
    ],
    cta: "Contacter les Ventes",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="w-full bg-secondary/30 py-16 md:py-24">
      <div className="container px-4">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Tarifs Simples et Transparents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choisissez le plan qui correspond à vos besoins. Tous les plans incluent un essai gratuit de 14 jours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <Card 
            key={index} 
            className={`relative flex flex-col ${
              plan.popular 
                ? "border-primary shadow-lg scale-105" 
                : ""
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-0 right-0 flex justify-center">
                <span className="bg-primary text-primary-foreground text-sm font-medium px-4 py-1 rounded-full">
                  Le Plus Populaire
                </span>
              </div>
            )}
            
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== "Sur mesure" && (
                  <span className="text-muted-foreground">/mois</span>
                )}
              </div>
            </CardHeader>

            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <Button 
                className="w-full" 
                variant={plan.popular ? "default" : "outline"}
                asChild
              >
                <Link href="/signup">{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
        </div>
      </div>
    </section>
  )
}
