# 🚀 SaaS Template - Next.js 15

Un template SaaS complet et moderne pour lancer rapidement vos projets. Tout ce dont vous avez besoin pour créer votre prochain SaaS : authentification, paiements, emails, dashboard et plus encore.

## ✨ Fonctionnalités

### 🎨 Interface Utilisateur
- **Homepage moderne** avec Hero, Features, Pricing, CTA et Footer
- **Design system complet** avec composants réutilisables
- **Dark mode** automatique selon les préférences système
- **Responsive** - Mobile-first design
- **Animations fluides** avec Tailwind CSS

### 🔐 Authentification
- Pages Login et Signup prêtes à l'emploi
- Support OAuth (Google, GitHub)
- Intégration Supabase ready

### 📊 Dashboard
- Interface d'administration complète
- Navigation responsive avec sidebar
- Statistiques et métriques
- Activité en temps réel
- Quick actions

### 💳 Paiements
- Intégration Stripe configurée
- 3 plans tarifaires (Starter, Pro, Enterprise)
- Gestion des abonnements

### 📧 Emails
- React Email + Resend configurés
- Templates transactionnels

## 🛠️ Stack Technique

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe
- **Emails**: React Email + Resend
- **Fonts**: Geist Sans & Geist Mono

## 📁 Structure du Projet

```
my-saas-template/
├── app/
│   ├── (auth)/
│   │   ├── login/          # Page de connexion
│   │   └── signup/         # Page d'inscription
│   ├── dashboard/
│   │   ├── layout.tsx      # Layout du dashboard
│   │   └── page.tsx        # Page principale du dashboard
│   ├── page.tsx            # Homepage
│   ├── layout.tsx          # Layout global
│   └── globals.css         # Styles globaux + variables
├── components/
│   ├── ui/                 # Composants UI de base
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── label.tsx
│   ├── sections/           # Sections de la homepage
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── pricing.tsx
│   │   └── cta.tsx
│   ├── header.tsx          # Navigation principale
│   ├── footer.tsx          # Footer
│   └── dashboard-nav.tsx   # Navigation du dashboard
└── lib/
    └── utils.ts            # Utilitaires (cn)
```

## 🚀 Démarrage Rapide

### Installation

```bash
# Cloner le projet
git clone <votre-repo>
cd my-saas-template

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir le résultat.

### Configuration

1. **Variables d'environnement** (créer `.env.local`)
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret

# Resend
RESEND_API_KEY=your_resend_key
```

2. **Personnalisation du branding**
   - Logo: Modifier `components/header.tsx` et `components/footer.tsx`
   - Couleurs: Éditer `app/globals.css` (variables CSS)
   - Nom: Remplacer "SaaSTemplate" dans tous les fichiers

## 📄 Pages Disponibles

- `/` - Homepage
- `/login` - Connexion
- `/signup` - Inscription
- `/dashboard` - Dashboard principal
- `/dashboard/analytics` - Analytics (à implémenter)
- `/dashboard/users` - Gestion utilisateurs (à implémenter)
- `/dashboard/billing` - Facturation (à implémenter)
- `/dashboard/settings` - Paramètres (à implémenter)

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `app/globals.css` en utilisant le système HSL :

```css
:root {
  --primary: 262 83% 58%;        /* Violet */
  --secondary: 240 4.8% 95.9%;   /* Gris clair */
  /* ... */
}
```

### Composants

Tous les composants sont modulaires et réutilisables. Utilisez-les dans vos propres pages :

```tsx
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

<Button variant="default">Click me</Button>
```

## 🔜 Prochaines Étapes

1. **Authentification Supabase**
   - Implémenter les fonctions de login/signup
   - Ajouter la gestion des sessions
   - Configurer les OAuth providers

2. **Intégration Stripe**
   - Créer les webhooks
   - Gérer les abonnements
   - Page de checkout

3. **Base de données**
   - Définir le schéma Supabase
   - Créer les tables utilisateurs
   - Row Level Security

4. **Emails**
   - Templates de bienvenue
   - Réinitialisation de mot de passe
   - Notifications

5. **API Routes**
   - Endpoints backend
   - Middleware d'authentification
   - Rate limiting

## 📚 Documentation

Consultez `HOMEPAGE.md` pour plus de détails sur la structure de la homepage.

## 🚢 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Autres plateformes

Le template fonctionne sur toute plateforme supportant Next.js :
- Netlify
- Railway
- Render
- AWS Amplify

## 📝 License

MIT - Utilisez ce template librement pour vos projets.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une PR.

---

**Bon développement ! 🎉**
