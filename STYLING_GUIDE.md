# 🎨 Guide de Style

## Structure des Sections

### Sections avec fond pleine largeur

Quand une section a un fond coloré qui doit s'étendre sur toute la largeur :

```tsx
<section className="w-full bg-secondary/30 py-16">
  <div className="container px-4">
    {/* Contenu centré avec largeur max */}
  </div>
</section>
```

**Exemple :** Section Pricing

### Sections sans fond spécial

Quand la section n'a pas de fond particulier :

```tsx
<section className="container px-4 py-16">
  {/* Contenu directement */}
</section>
```

**Exemples :** Hero, Features, CTA

## Classes Tailwind Importantes

### Container
- `container` : Centre le contenu et applique une largeur max responsive
- Breakpoints : sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

### Padding
- `px-4` : Padding horizontal de 1rem (16px)
- `py-16` : Padding vertical de 4rem (64px)
- `md:py-24` : Padding vertical de 6rem (96px) sur écrans moyens et plus

### Width
- `w-full` : Largeur 100%
- `max-w-4xl` : Largeur max 56rem (896px)
- `max-w-6xl` : Largeur max 72rem (1152px)

## Couleurs

### Variables CSS (app/globals.css)

```css
:root {
  --primary: 262 83% 58%;           /* Violet */
  --secondary: 240 4.8% 95.9%;      /* Gris clair */
  --muted-foreground: 240 3.8% 46.1%; /* Texte secondaire */
}
```

### Utilisation dans Tailwind

- `bg-primary` : Fond couleur primaire
- `text-primary` : Texte couleur primaire
- `bg-secondary/30` : Fond secondaire avec 30% d'opacité
- `text-muted-foreground` : Texte en gris

## Espacement

### Gap (entre éléments)
- `gap-4` : 1rem (16px)
- `gap-6` : 1.5rem (24px)
- `gap-8` : 2rem (32px)

### Space-y (vertical entre enfants)
- `space-y-4` : 1rem entre chaque enfant
- `space-y-8` : 2rem entre chaque enfant

## Responsive Design

### Mobile First
Toujours commencer par le mobile, puis ajouter les breakpoints :

```tsx
<div className="text-4xl md:text-6xl lg:text-7xl">
  {/* 4xl sur mobile, 6xl sur tablette, 7xl sur desktop */}
</div>
```

### Breakpoints
- `sm:` : ≥ 640px
- `md:` : ≥ 768px
- `lg:` : ≥ 1024px
- `xl:` : ≥ 1280px
- `2xl:` : ≥ 1536px

## Grid Layouts

### 3 colonnes responsive
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* 1 colonne mobile, 2 tablette, 3 desktop */}
</div>
```

## Bonnes Pratiques

1. **Toujours utiliser `container` pour centrer le contenu**
2. **Ajouter `px-4` pour le padding horizontal**
3. **Utiliser `w-full` uniquement pour les fonds pleine largeur**
4. **Préférer les variables CSS aux couleurs hardcodées**
5. **Mobile first : commencer sans breakpoint, ajouter `md:` et `lg:` ensuite**
