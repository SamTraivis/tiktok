# Homepage SaaS Template

## 🎨 Structure de la Homepage

La homepage est composée de plusieurs sections modulaires et réutilisables :

### Composants créés

#### 1. **Composants UI de base** (`/components/ui/`)
- `button.tsx` - Bouton avec variantes (default, outline, ghost, etc.)
- `card.tsx` - Carte avec header, content, footer

#### 2. **Header** (`/components/header.tsx`)
- Navigation responsive avec menu mobile
- Logo et liens de navigation
- Boutons CTA (Login, Get Started)

#### 3. **Sections** (`/components/sections/`)
- **Hero** - Section d'accueil avec titre, description, CTA et social proof
- **Features** - Grille de 9 fonctionnalités avec icônes Lucide
- **Pricing** - 3 plans tarifaires (Starter, Pro, Enterprise)
- **CTA** - Call-to-action final avec gradient

#### 4. **Footer** (`/components/footer.tsx`)
- Liens organisés par catégories (Product, Company, Resources, Legal)
- Réseaux sociaux
- Copyright

### 🎨 Design System

**Couleurs principales :**
- Primary: Violet vibrant (`#8B5CF6`)
- Background: Blanc/Noir selon le mode
- Support du dark mode automatique

**Typographie :**
- Font: Geist Sans & Geist Mono
- Titres: Bold, tracking-tight
- Corps: Regular avec bonne lisibilité

**Composants :**
- Boutons avec hover states
- Cards avec border hover effects
- Animations de transition fluides

### 📦 Technologies utilisées

- **Next.js 15** - Framework React
- **Tailwind CSS v4** - Styling
- **Radix UI** - Composants accessibles
- **Lucide React** - Icônes
- **TypeScript** - Type safety

### 🚀 Prochaines étapes suggérées

1. **Authentification** - Pages login/signup avec Supabase
2. **Dashboard** - Interface utilisateur après connexion
3. **Intégration Stripe** - Gestion des paiements
4. **Emails** - Templates avec React Email
5. **API Routes** - Endpoints backend
6. **Base de données** - Schéma Supabase

### 📝 Personnalisation

Pour personnaliser le template :

1. **Logo** - Remplacer le carré violet dans `header.tsx` et `footer.tsx`
2. **Couleurs** - Modifier les variables CSS dans `app/globals.css`
3. **Contenu** - Éditer les textes dans chaque section
4. **Features** - Ajouter/modifier les fonctionnalités dans `sections/features.tsx`
5. **Pricing** - Ajuster les plans dans `sections/pricing.tsx`

### 🎯 Structure des fichiers

```
my-saas-template/
├── app/
│   ├── page.tsx          # Homepage principale
│   ├── layout.tsx        # Layout global
│   └── globals.css       # Styles globaux
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── pricing.tsx
│   │   └── cta.tsx
│   ├── header.tsx
│   └── footer.tsx
└── lib/
    └── utils.ts          # Utilitaires (cn)
```

### 💡 Conseils

- Tous les composants sont **server components** par défaut sauf `header.tsx` (client component pour le menu mobile)
- Les couleurs utilisent le système HSL pour faciliter les variations
- Le design est **mobile-first** et entièrement responsive
- Les composants sont **modulaires** et réutilisables dans d'autres pages
