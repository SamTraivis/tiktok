# 📦 Guide des Composants

Documentation complète de tous les composants du template SaaS.

## 🎨 Composants UI de Base

### Button (`/components/ui/button.tsx`)

Bouton avec plusieurs variantes et tailles.

**Variantes:** default, destructive, outline, secondary, ghost, link
**Tailles:** default, sm, lg, icon

**Exemple:**
```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="lg">Click me</Button>
<Button variant="outline">Outline Button</Button>
```

### Card (`/components/ui/card.tsx`)

Composant de carte modulaire avec header, content et footer.

**Exemple:**
```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

### Input & Label (`/components/ui/`)

Champs de formulaire stylisés.

**Exemple:**
```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />
```

### CloseButton (`/components/ui/close-button.tsx`)

Bouton de fermeture réutilisable pour modales et pages.

**Props:**
- `className?`: Classes CSS additionnelles
- `onClose?`: Fonction callback personnalisée (par défaut: router.back())

**Exemple:**
```tsx
import { CloseButton } from "@/components/ui/close-button"

// Navigation arrière par défaut
<CloseButton />

// Avec callback personnalisé
<CloseButton onClose={() => console.log("Fermé")} />

// Avec style personnalisé
<CloseButton className="top-8 right-8" />
```

## 🏠 Sections Homepage

### Hero (`/components/sections/hero.tsx`)

Section d'accueil avec titre, CTA et social proof.

### Features (`/components/sections/features.tsx`)

Grille de 9 fonctionnalités avec icônes Lucide.

### Pricing (`/components/sections/pricing.tsx`)

3 plans tarifaires (Starter, Pro, Enterprise).

### CTA (`/components/sections/cta.tsx`)

Call-to-action final avec gradient.

## 📊 Dashboard

### DashboardNav (`/components/dashboard-nav.tsx`)

Navigation du dashboard avec sidebar responsive.

**Routes:**
- /dashboard
- /dashboard/analytics
- /dashboard/users
- /dashboard/billing
- /dashboard/settings

## 🎯 Utilisation

Tous les composants sont importables via le path alias `@/`:

```tsx
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
```
