import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Users, CreditCard, Activity, TrendingUp, Sparkles, Zap, Target, Award, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  {
    title: "Revenu Total",
    value: "€12,345",
    change: "+12.5%",
    icon: CreditCard,
    trend: "up",
  },
  {
    title: "Utilisateurs Actifs",
    value: "1,234",
    change: "+5.2%",
    icon: Users,
    trend: "up",
  },
  {
    title: "Taux de Conversion",
    value: "3.2%",
    change: "+0.8%",
    icon: TrendingUp,
    trend: "up",
  },
  {
    title: "Sessions Actives",
    value: "573",
    change: "-2.1%",
    icon: Activity,
    trend: "down",
  },
]

const recentActivity = [
  {
    user: "Alice Dupont",
    action: "Passé au plan Pro",
    time: "Il y a 2 minutes",
    amount: "€29",
  },
  {
    user: "Bob Martin",
    action: "Nouvelle inscription",
    time: "Il y a 15 minutes",
    amount: "€0",
  },
  {
    user: "Caroline Bernard",
    action: "Passé à Enterprise",
    time: "Il y a 1 heure",
    amount: "€99",
  },
  {
    user: "David Petit",
    action: "Nouvelle inscription",
    time: "Il y a 2 heures",
    amount: "€0",
  },
]

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header with gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 border">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Bienvenue</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Tableau de bord</h1>
          <p className="text-muted-foreground text-lg">
            Bon retour ! Voici un aperçu de vos performances.
          </p>
        </div>
      </div>

      {/* Stats Grid with hover effects */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="relative overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                    stat.trend === "up" 
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                      : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  }`}>
                    {stat.trend === "up" ? "↑" : "↓"}
                    {stat.change}
                  </span>
                  <span className="text-xs text-muted-foreground">vs mois dernier</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Activity */}
        <Card className="lg:col-span-4 border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Activité Récente</CardTitle>
                <CardDescription>
                  Dernières actions et transactions des utilisateurs
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                Voir tout
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-accent/50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center text-white font-semibold">
                        {activity.user.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background" />
                    </div>
                    <div>
                      <p className="font-semibold group-hover:text-primary transition-colors">{activity.user}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.action}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{activity.amount}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions with icons */}
        <Card className="lg:col-span-3 border-2 bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <CardTitle className="text-xl">Actions Rapides</CardTitle>
            <CardDescription>
              Accès rapide aux fonctionnalités
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-between h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary-foreground/20">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <span className="font-medium">Voir les Analyses</span>
              </div>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary-foreground/20">
                  <Users className="h-4 w-4" />
                </div>
                <span className="font-medium">Gérer les Utilisateurs</span>
              </div>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary-foreground/20">
                  <CreditCard className="h-4 w-4" />
                </div>
                <span className="font-medium">Facturation</span>
              </div>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary-foreground/20">
                  <Zap className="h-4 w-4" />
                </div>
                <span className="font-medium">Documentation API</span>
              </div>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started with progress */}
      <Card className="border-2 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary via-primary/60 to-primary/30" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Pour Bien Démarrer
              </CardTitle>
              <CardDescription>
                Complétez ces étapes pour optimiser votre expérience
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">33%</div>
              <div className="text-xs text-muted-foreground">Complété</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-transparent rounded-full" />
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shrink-0 shadow-lg">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    Paiements
                    <Award className="h-4 w-4 text-green-500" />
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Configurez Stripe pour accepter les paiements
                  </p>
                  <Button size="sm" variant="outline">Configurer</Button>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary/50 to-transparent rounded-full" />
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/80 to-primary/40 flex items-center justify-center shrink-0 shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Personnalisation</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Ajoutez votre logo et couleurs
                  </p>
                  <Button size="sm" variant="outline">Personnaliser</Button>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary/30 to-transparent rounded-full" />
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/60 to-primary/30 flex items-center justify-center shrink-0 shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Équipe</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Invitez vos collaborateurs
                  </p>
                  <Button size="sm" variant="outline">Inviter</Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
