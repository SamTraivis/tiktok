# ⚙️ Guide de Configuration du SaaS

Ce guide vous explique comment personnaliser rapidement votre template SaaS.

## 🎯 Configuration Rapide (5 minutes)

### 1. Nom du SaaS

**Fichier :** `config/site.ts`

```typescript
export const siteConfig = {
  name: "MonSuperSaaS",  // ← CHANGEZ ICI
  branding: {
    displayName: "MonSuperSaaS",  // ← ET ICI
  }
}
```

### 2. Couleur Principale

**Fichiers à modifier :**

**A. `config/site.ts`**
```typescript
colors: {
  primary: {
    light: "217 91% 60%",  // ← Votre couleur (format HSL)
    dark: "217 91% 60%",
  },
}
```

**B. `app/globals.css`**
```css
:root {
  --primary: 217 91% 60%;  /* ← Même valeur */
}

@media (prefers-color-scheme: dark) {
  :root {
    --primary: 217 91% 60%;  /* ← Même valeur */
  }
}
```

**Outil recommandé :** https://uicolors.app/create

## 📋 Configuration Complète

### Informations de Base

```typescript
// config/site.ts
{
  name: "SaaSTemplate",
  description: "Votre description",
  url: "https://votre-domaine.com",
}
```

### Branding

```typescript
branding: {
  displayName: "SaaSTemplate",
  tagline: "Votre slogan",
  poweredBy: {
    name: "Traivis",
    url: "https://traivis.io",
  },
  // OU null pour masquer
}
```

### Navigation

```typescript
nav: {
  main: [
    { title: "Fonctionnalités", href: "#features" },
    { title: "Tarifs", href: "#pricing" },
    // Ajoutez vos liens
  ],
}
```

### Plans Tarifaires

```typescript
pricing: [
  {
    name: "Starter",
    price: "9€",
    description: "Parfait pour démarrer",
    features: ["Feature 1", "Feature 2"],
    cta: "Essai Gratuit",
    popular: false,
  },
]
```

### Fonctionnalités

```typescript
features: [
  {
    title: "Ma Feature",
    description: "Description",
    icon: "Zap",  // Icône Lucide
  },
]
```

**Liste des icônes :** https://lucide.dev/icons/

### Authentification

```typescript
auth: {
  providers: {
    google: true,   // Afficher Google
    github: false,  // Masquer GitHub
  },
}
```

## 🎨 Palettes de Couleurs Prêtes à l'Emploi

### Violet (Actuel)
```
HSL: 262 83% 58%
```

### Bleu Moderne
```
HSL: 217 91% 60%
```

### Vert Écologique
```
Light: 142 76% 36%
Dark: 142 76% 45%
```

### Rouge Énergique
```
HSL: 0 84% 60%
```

### Orange Chaleureux
```
HSL: 25 95% 53%
```

### Indigo Professionnel
```
HSL: 239 84% 67%
```

## 📝 Checklist de Personnalisation

- [ ] Changer le nom dans `config/site.ts`
- [ ] Changer la couleur dans `config/site.ts` ET `app/globals.css`
- [ ] Modifier la description et le tagline
- [ ] Personnaliser les plans tarifaires
- [ ] Ajuster les fonctionnalités
- [ ] Configurer les liens de navigation
- [ ] Mettre à jour les liens du footer
- [ ] Ajouter vos réseaux sociaux
- [ ] Configurer le "Powered By" ou le masquer
- [ ] Tester en mode clair et sombre

## 🚀 Utiliser la Configuration

### Dans un Composant

```typescript
import { siteConfig } from "@/config/site"

export function MyComponent() {
  return (
    <div>
      <h1>{siteConfig.name}</h1>
      <p>{siteConfig.branding.tagline}</p>
    </div>
  )
}
```

### Exemple : Afficher les Features

```typescript
import { siteConfig } from "@/config/site"

export function Features() {
  return (
    <div>
      {siteConfig.features.map((feature) => (
        <div key={feature.title}>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  )
}
```

## 🔄 Appliquer les Changements

1. Modifiez `config/site.ts`
2. Si vous changez les couleurs, modifiez aussi `app/globals.css`
3. Redémarrez le serveur : `npm run dev`
4. Vérifiez le résultat dans le navigateur

## 💡 Conseils

- **Cohérence** : Gardez le même nom partout
- **Couleurs** : Testez en mode clair ET sombre
- **Sauvegarde** : Commitez vos changements régulièrement
- **Documentation** : Notez vos personnalisations importantes

## 📚 Ressources

- **Couleurs** : https://uicolors.app/create
- **Icônes** : https://lucide.dev/icons/
- **Typographie** : https://fonts.google.com
- **Inspiration** : https://saaslandingpage.com

---

**Besoin d'aide ?** Consultez `config/README.md` pour plus de détails.
