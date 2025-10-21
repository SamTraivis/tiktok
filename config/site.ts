/**
 * Configuration du site SaaS
 * Modifiez ces valeurs pour personnaliser votre application
 */

export const siteConfig = {
  // Informations de base
  name: "SaaSTemplate",
  description: "Un template SaaS complet avec authentification, paiements, emails et plus encore. Tout ce dont vous avez besoin pour lancer votre prochaine grande idée.",
  url: "https://votre-domaine.com",
  
  // Branding
  branding: {
    // Nom affiché dans l'interface
    displayName: "SaaSTemplate",
    // Tagline / slogan
    tagline: "Lancez votre SaaS en quelques jours, pas en mois",
    // Powered by (laisser vide pour masquer)
    poweredBy: {
      name: "Traivis",
      url: "https://traivis.io",
    },
  },

  // Couleurs (format HSL sans "hsl()")
  // Utilisez un outil comme https://uicolors.app/create pour générer une palette
  colors: {
    // Couleur principale (actuellement violet)
    primary: {
      light: "262 83% 58%",  // Mode clair
      dark: "262 83% 58%",   // Mode sombre
    },
  },

  // Liens de navigation
  nav: {
    main: [
      { title: "Fonctionnalités", href: "#features" },
      { title: "Tarifs", href: "#pricing" },
      { title: "À propos", href: "#about" },
      { title: "Docs", href: "/docs" },
    ],
  },

  // Liens du footer
  footer: {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Changelog", href: "/changelog" },
      { name: "Roadmap", href: "/roadmap" },
    ],
    company: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
    resources: [
      { name: "Documentation", href: "/docs" },
      { name: "API Reference", href: "/api" },
      { name: "Support", href: "/support" },
      { name: "Status", href: "/status" },
    ],
    legal: [
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
      { name: "Security", href: "/security" },
      { name: "Cookies", href: "/cookies" },
    ],
  },

  // Réseaux sociaux
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },

  // Fonctionnalités (affichées sur la homepage)
  features: [
    {
      title: "Ultra Rapide",
      description: "Construit avec Next.js 15 et optimisé pour la performance. Vos utilisateurs adoreront la vitesse.",
      icon: "Zap",
    },
    {
      title: "Authentification Sécurisée",
      description: "Propulsé par Supabase avec vérification email, réinitialisation de mot de passe et fournisseurs OAuth.",
      icon: "Shield",
    },
    {
      title: "Intégration Stripe",
      description: "Acceptez les paiements avec Stripe. Abonnements, paiements uniques et webhooks préconfigurés.",
      icon: "CreditCard",
    },
    {
      title: "Emails Prêts",
      description: "Emails transactionnels avec React Email et Resend. Beaux templates inclus.",
      icon: "Mail",
    },
    {
      title: "Base de Données Incluse",
      description: "Base de données PostgreSQL avec Supabase. Abonnements temps réel et sécurité au niveau des lignes.",
      icon: "Database",
    },
    {
      title: "Interface Magnifique",
      description: "Design moderne avec Tailwind CSS et Radix UI. Support du mode sombre inclus.",
      icon: "Palette",
    },
    {
      title: "TypeScript",
      description: "Entièrement typé avec TypeScript. Détectez les erreurs avant la production.",
      icon: "Code",
    },
    {
      title: "Déployez Partout",
      description: "Déployez sur Vercel, Netlify ou toute plateforme supportant Next.js.",
      icon: "Rocket",
    },
    {
      title: "Meilleures Pratiques",
      description: "Sécurité, performance et bonnes pratiques SEO intégrées dès le départ.",
      icon: "Lock",
    },
  ],

  // Plans tarifaires
  pricing: [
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
  ],

  // Authentification
  auth: {
    // Providers OAuth activés
    providers: {
      google: true,
      github: false,
    },
  },
} as const

export type SiteConfig = typeof siteConfig
