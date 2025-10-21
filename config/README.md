# 🎨 Configuration du SaaS

Ce dossier contient la configuration centralisée de votre application SaaS.

## 📁 Fichiers

### `site.ts`
Fichier principal de configuration. Modifiez ce fichier pour personnaliser votre SaaS.

## 🚀 Utilisation

### Changer le nom du SaaS

```typescript
// config/site.ts
export const siteConfig = {
  name: "MonSuperSaaS",  // ← Changez ici
  branding: {
    displayName: "MonSuperSaaS",  // ← Et ici
  }
}
```

### Changer la couleur principale

```typescript
// config/site.ts
colors: {
  primary: {
    light: "262 83% 58%",  // ← Format HSL (Hue Saturation Lightness)
    dark: "262 83% 58%",
  },
}
```

**Outils pour choisir une couleur :**
- https://uicolors.app/create - Générateur de palette
- https://www.tailwindshades.com/ - Générateur de nuances Tailwind

**Exemples de couleurs :**
- Bleu : `217 91% 60%`
- Vert : `142 76% 36%`
- Rouge : `0 84% 60%`
- Orange : `25 95% 53%`
- Violet (actuel) : `262 83% 58%`

### Modifier les plans tarifaires

```typescript
// config/site.ts
pricing: [
  {
    name: "Starter",
    price: "9€",  // ← Changez le prix
    description: "Parfait pour démarrer",
    features: [
      "Jusqu'à 1 000 utilisateurs",  // ← Modifiez les features
      // ...
    ],
    popular: false,  // ← true pour mettre en avant
  },
]
```

### Ajouter/Modifier les fonctionnalités

```typescript
// config/site.ts
features: [
  {
    title: "Ma Nouvelle Feature",
    description: "Description de la feature",
    icon: "Zap",  // ← Nom de l'icône Lucide
  },
]
```

**Icônes disponibles :** https://lucide.dev/icons/

### Modifier le "Powered By"

```typescript
// config/site.ts
branding: {
  poweredBy: {
    name: "Traivis",  // ← Changez le nom
    url: "https://traivis.io",  // ← Changez l'URL
  },
  // OU pour masquer complètement :
  poweredBy: null,
}
```

### Activer/Désactiver les providers OAuth

```typescript
// config/site.ts
auth: {
  providers: {
    google: true,   // ← Afficher le bouton Google
    github: false,  // ← Masquer le bouton GitHub
  },
}
```

## 🔄 Appliquer les changements

Après avoir modifié `config/site.ts`, vous devez :

1. **Importer la config** dans vos composants :
```typescript
import { siteConfig } from "@/config/site"

// Utiliser
<h1>{siteConfig.name}</h1>
```

2. **Redémarrer le serveur** si nécessaire :
```bash
npm run dev
```

## 📝 Prochaines étapes

Pour utiliser cette configuration dans vos composants, vous devrez :

1. Remplacer les valeurs hardcodées par `siteConfig`
2. Créer des composants dynamiques qui lisent la config
3. Mettre à jour les couleurs CSS dans `app/globals.css`

## 💡 Conseils

- **Gardez une cohérence** entre `name` et `displayName`
- **Testez les couleurs** en mode clair ET sombre
- **Vérifiez les liens** du footer et de la navigation
- **Sauvegardez** votre configuration avant de faire des changements majeurs
