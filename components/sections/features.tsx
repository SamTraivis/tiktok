import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Zap, 
  Shield, 
  CreditCard, 
  Mail, 
  Database, 
  Palette,
  Code,
  Rocket,
  Lock
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Ultra Rapide",
    description: "Construit avec Next.js 15 et optimisé pour la performance. Vos utilisateurs adoreront la vitesse.",
  },
  {
    icon: Shield,
    title: "Authentification Sécurisée",
    description: "Propulsé par Supabase avec vérification email, réinitialisation de mot de passe et fournisseurs OAuth.",
  },
  {
    icon: CreditCard,
    title: "Intégration Stripe",
    description: "Acceptez les paiements avec Stripe. Abonnements, paiements uniques et webhooks préconfigurés.",
  },
  {
    icon: Mail,
    title: "Emails Prêts",
    description: "Emails transactionnels avec React Email et Resend. Beaux templates inclus.",
  },
  {
    icon: Database,
    title: "Base de Données Incluse",
    description: "Base de données PostgreSQL avec Supabase. Abonnements temps réel et sécurité au niveau des lignes.",
  },
  {
    icon: Palette,
    title: "Interface Magnifique",
    description: "Design moderne avec Tailwind CSS et Radix UI. Support du mode sombre inclus.",
  },
  {
    icon: Code,
    title: "TypeScript",
    description: "Entièrement typé avec TypeScript. Détectez les erreurs avant la production.",
  },
  {
    icon: Rocket,
    title: "Déployez Partout",
    description: "Déployez sur Vercel, Netlify ou toute plateforme supportant Next.js.",
  },
  {
    icon: Lock,
    title: "Meilleures Pratiques",
    description: "Sécurité, performance et bonnes pratiques SEO intégrées dès le départ.",
  },
]

export function Features() {
  return (
    <section id="features" className="container px-4 py-16 md:py-24">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          Tout Ce Dont Vous Avez Besoin
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Toutes les fonctionnalités essentielles pour lancer votre produit SaaS, préconfigurées et prêtes à l'emploi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
