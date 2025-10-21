# 🎨 Appliquer les Couleurs

## Méthode Manuelle

Pour changer la couleur principale, modifiez ces deux fichiers :

### 1. Configuration (`config/site.ts`)
```typescript
colors: {
  primary: {
    light: "262 83% 58%",  // ← Votre nouvelle couleur
    dark: "262 83% 58%",
  },
}
```

### 2. CSS Global (`app/globals.css`)
```css
:root {
  --primary: 262 83% 58%;  /* ← Même valeur que ci-dessus */
}

@media (prefers-color-scheme: dark) {
  :root {
    --primary: 262 83% 58%;  /* ← Même valeur pour le mode sombre */
  }
}
```

## Exemples de Palettes

### Bleu Moderne
```typescript
// config/site.ts
primary: { light: "217 91% 60%", dark: "217 91% 60%" }
```
```css
/* app/globals.css */
--primary: 217 91% 60%;
```

### Vert Écologique
```typescript
// config/site.ts
primary: { light: "142 76% 36%", dark: "142 76% 45%" }
```
```css
/* app/globals.css */
--primary: 142 76% 36%;
/* Mode sombre */
--primary: 142 76% 45%;
```

### Rouge Énergique
```typescript
// config/site.ts
primary: { light: "0 84% 60%", dark: "0 84% 60%" }
```
```css
/* app/globals.css */
--primary: 0 84% 60%;
```

### Orange Chaleureux
```typescript
// config/site.ts
primary: { light: "25 95% 53%", dark: "25 95% 53%" }
```
```css
/* app/globals.css */
--primary: 25 95% 53%;
```

## 🔍 Trouver Votre Couleur

1. Allez sur https://uicolors.app/create
2. Choisissez votre couleur de base
3. Copiez la valeur HSL (ex: `217 91% 60%`)
4. Collez-la dans `config/site.ts` ET `app/globals.css`

## ✅ Vérification

Après avoir changé les couleurs :
1. Redémarrez le serveur : `npm run dev`
2. Vérifiez en mode clair
3. Vérifiez en mode sombre (toggle dans votre navigateur)
4. Testez les boutons, liens et éléments interactifs
