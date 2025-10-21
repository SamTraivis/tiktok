import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CreditCard, 
  Download, 
  Check, 
  Zap, 
  Calendar,
  ArrowUpRight,
  AlertCircle,
  Sparkles,
  Crown,
  TrendingUp
} from "lucide-react"

const currentPlan = {
  name: "Pro",
  price: "29€",
  period: "mois",
  status: "active",
  nextBilling: "15 novembre 2024",
  features: [
    "Jusqu'à 10 000 utilisateurs",
    "Analyses avancées",
    "Support prioritaire",
    "Toutes les fonctionnalités",
    "5 membres d'équipe",
    "Intégrations personnalisées",
  ]
}

const plans = [
  {
    name: "Starter",
    price: "9€",
    period: "mois",
    description: "Parfait pour démarrer",
    features: [
      "Jusqu'à 1 000 utilisateurs",
      "Analyses basiques",
      "Support par email",
      "Fonctionnalités essentielles",
      "1 membre d'équipe",
    ],
    popular: false,
    current: false,
  },
  {
    name: "Pro",
    price: "29€",
    period: "mois",
    description: "Pour les entreprises en croissance",
    features: [
      "Jusqu'à 10 000 utilisateurs",
      "Analyses avancées",
      "Support prioritaire",
      "Toutes les fonctionnalités",
      "5 membres d'équipe",
      "Intégrations personnalisées",
    ],
    popular: true,
    current: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    period: "",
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
    popular: false,
    current: false,
  },
]

const invoices = [
  {
    id: "INV-2024-001",
    date: "15 octobre 2024",
    amount: "29,00€",
    status: "paid",
    plan: "Pro",
  },
  {
    id: "INV-2024-002",
    date: "15 septembre 2024",
    amount: "29,00€",
    status: "paid",
    plan: "Pro",
  },
  {
    id: "INV-2024-003",
    date: "15 août 2024",
    amount: "29,00€",
    status: "paid",
    plan: "Pro",
  },
  {
    id: "INV-2024-004",
    date: "15 juillet 2024",
    amount: "9,00€",
    status: "paid",
    plan: "Starter",
  },
]

const paymentMethod = {
  type: "Visa",
  last4: "4242",
  expiry: "12/25",
  isDefault: true,
}

export default function BillingPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 border">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Facturation</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Abonnement & Facturation</h1>
          <p className="text-muted-foreground text-lg">
            Gérez votre abonnement, vos paiements et vos factures
          </p>
        </div>
      </div>

      {/* Current Plan Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Current Plan Card */}
        <Card className="md:col-span-2 border-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-2xl">Plan {currentPlan.name}</CardTitle>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    <Check className="h-3 w-3 mr-1" />
                    Actif
                  </Badge>
                </div>
                <CardDescription>
                  Votre abonnement actuel et ses fonctionnalités
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{currentPlan.price}</div>
                <div className="text-sm text-muted-foreground">par {currentPlan.period}</div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {currentPlan.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Prochaine facturation</p>
                <p className="text-sm text-muted-foreground">{currentPlan.nextBilling}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                Changer de plan
              </Button>
              <Button variant="outline" className="text-destructive hover:bg-destructive hover:text-destructive-foreground">
                Annuler l'abonnement
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Usage Stats */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-lg">Utilisation</CardTitle>
            <CardDescription>Ce mois-ci</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Utilisateurs</span>
                <span className="text-sm text-muted-foreground">1,234 / 10,000</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary/60 w-[12%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Membres d'équipe</span>
                <span className="text-sm text-muted-foreground">2 / 5</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary/60 w-[40%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Stockage</span>
                <span className="text-sm text-muted-foreground">2.4 GB / 10 GB</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary/60 w-[24%]" />
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span>+12% vs mois dernier</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Method */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Moyen de paiement</CardTitle>
              <CardDescription>Gérez vos cartes de crédit</CardDescription>
            </div>
            <Button variant="outline">
              <CreditCard className="h-4 w-4 mr-2" />
              Ajouter une carte
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-6 rounded-xl border-2 bg-gradient-to-br from-card to-card/50 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="h-12 w-16 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold">{paymentMethod.type} •••• {paymentMethod.last4}</p>
                  {paymentMethod.isDefault && (
                    <Badge variant="secondary" className="text-xs">Par défaut</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">Expire le {paymentMethod.expiry}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Modifier</Button>
              <Button variant="ghost" size="sm" className="text-destructive">Supprimer</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Plans */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Plans disponibles</h2>
          <p className="text-muted-foreground">Changez de plan à tout moment selon vos besoins</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all hover:shadow-xl ${
                plan.current 
                  ? 'border-primary border-2 shadow-lg' 
                  : plan.popular 
                    ? 'border-2' 
                    : ''
              }`}
            >
              {plan.popular && !plan.current && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-primary/60 text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  POPULAIRE
                </div>
              )}
              {plan.current && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1">
                  <Check className="h-3 w-3" />
                  ACTUEL
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  {plan.name === "Enterprise" && <Crown className="h-5 w-5 text-primary" />}
                  {plan.name === "Pro" && <Zap className="h-5 w-5 text-primary" />}
                  {plan.name === "Starter" && <Sparkles className="h-5 w-5 text-primary" />}
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                </div>
                <CardDescription>{plan.description}</CardDescription>
                <div className="pt-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">/{plan.period}</span>}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full" 
                  variant={plan.current ? "outline" : plan.popular ? "default" : "outline"}
                  disabled={plan.current}
                >
                  {plan.current ? "Plan actuel" : plan.name === "Enterprise" ? "Contacter les ventes" : "Choisir ce plan"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Invoices */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Historique de facturation</CardTitle>
              <CardDescription>Téléchargez vos factures précédentes</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Voir tout
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.map((invoice, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl border hover:bg-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{invoice.id}</p>
                    <p className="text-sm text-muted-foreground">{invoice.date} • {invoice.plan}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold">{invoice.amount}</p>
                    <Badge variant="secondary" className="text-xs">
                      <Check className="h-3 w-3 mr-1" />
                      Payé
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card className="border-2 bg-gradient-to-br from-muted/50 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <AlertCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Besoin d'aide avec votre facturation ?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Notre équipe support est là pour vous aider avec toutes vos questions de facturation et d'abonnement.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  Contacter le support
                </Button>
                <Button variant="ghost" size="sm">
                  FAQ Facturation
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
