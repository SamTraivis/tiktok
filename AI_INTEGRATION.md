# 🤖 Intégration Claude AI

Ce guide explique comment utiliser l'API Claude d'Anthropic dans votre application.

## 📦 Installation

```bash
npm install @anthropic-ai/sdk
```

## 🔑 Configuration

### 1. Obtenir une clé API

1. Allez sur https://console.anthropic.com
2. Créez un compte ou connectez-vous
3. Allez dans **API Keys**
4. Créez une nouvelle clé API
5. Copiez la clé (elle commence par `sk-ant-`)

### 2. Configurer les variables d'environnement

Ajoutez dans votre fichier `.env.local` :

```env
ANTHROPIC_API_KEY=sk-ant-votre_cle_api_ici
```

## 🚀 Utilisation

### Appel Simple

```typescript
import { callClaude } from '@/lib/ai/claude'

const response = await callClaude('Explique-moi Next.js en 3 phrases')
console.log(response)
```

### Avec Options

```typescript
const response = await callClaude(
  'Écris un poème sur la programmation',
  {
    model: 'claude-3-5-sonnet-20241022',
    maxTokens: 500,
    temperature: 0.8,
    systemPrompt: 'Tu es un poète créatif.',
  }
)
```

### Streaming (Affichage Progressif)

```typescript
import { callClaudeStream } from '@/lib/ai/claude'

await callClaudeStream(
  'Raconte-moi une histoire',
  (chunk) => {
    // Appelé pour chaque morceau de texte
    console.log(chunk)
  },
  {
    maxTokens: 1000,
  }
)
```

### Conversation Multi-tours

```typescript
import { callClaudeConversation } from '@/lib/ai/claude'

const messages = [
  { role: 'user', content: 'Bonjour !' },
  { role: 'assistant', content: 'Bonjour ! Comment puis-je vous aider ?' },
  { role: 'user', content: 'Explique-moi TypeScript' },
]

const response = await callClaudeConversation(messages)
```

## 📝 Exemples d'Utilisation

### 1. Génération de Code

```typescript
const code = await callClaude(
  'Écris une fonction TypeScript qui valide une adresse email',
  {
    systemPrompt: 'Tu es un expert TypeScript. Fournis du code propre.',
    maxTokens: 500,
  }
)
```

### 2. Analyse de Texte

```typescript
const analysis = await callClaude(
  `Analyse ce texte et extrais les points clés:\n\n${texte}`,
  {
    systemPrompt: 'Tu es un analyste expert.',
  }
)
```

### 3. Traduction

```typescript
const translation = await callClaude(
  'Traduis en anglais: "Bonjour le monde"',
  {
    temperature: 0.3, // Basse température pour plus de précision
  }
)
```

### 4. Résumé

```typescript
const summary = await callClaude(
  `Résume ce texte en une phrase:\n\n${longText}`,
  {
    maxTokens: 100,
  }
)
```

## 🎛️ Options Disponibles

| Option | Type | Défaut | Description |
|--------|------|--------|-------------|
| `model` | string | `claude-3-5-sonnet-20241022` | Modèle Claude à utiliser |
| `maxTokens` | number | `1024` | Nombre maximum de tokens dans la réponse |
| `temperature` | number | `1` | Créativité (0 = précis, 1 = créatif) |
| `systemPrompt` | string | - | Instructions système pour guider Claude |

## 🤖 Modèles Disponibles

- **claude-3-5-sonnet-20241022** (recommandé) - Le plus récent et performant
- **claude-3-opus-20240229** - Le plus puissant
- **claude-3-sonnet-20240229** - Équilibré
- **claude-3-haiku-20240307** - Le plus rapide et économique

## 💡 Cas d'Usage

### Dans une API Route

```typescript
// app/api/ai/generate/route.ts
import { callClaude } from '@/lib/ai/claude'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { prompt } = await request.json()
  
  try {
    const response = await callClaude(prompt)
    return NextResponse.json({ response })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
```

### Dans une Server Action

```typescript
// app/actions/ai.ts
'use server'

import { callClaude } from '@/lib/ai/claude'

export async function generateText(prompt: string) {
  try {
    const response = await callClaude(prompt)
    return { success: true, text: response }
  } catch (error) {
    return { success: false, error: 'Failed to generate text' }
  }
}
```

### Dans un Composant Client (via API)

```typescript
'use client'

import { useState } from 'react'

export function AIGenerator() {
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  async function generate() {
    setLoading(true)
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'Écris un poème' }),
    })
    const data = await res.json()
    setResponse(data.response)
    setLoading(false)
  }

  return (
    <div>
      <button onClick={generate} disabled={loading}>
        {loading ? 'Génération...' : 'Générer'}
      </button>
      <p>{response}</p>
    </div>
  )
}
```

## 🔒 Sécurité

- ⚠️ **Ne jamais exposer** votre clé API côté client
- ✅ Utilisez toujours les **Server Actions** ou **API Routes**
- ✅ Validez les entrées utilisateur
- ✅ Limitez les requêtes (rate limiting)
- ✅ Gérez les erreurs proprement

## 💰 Coûts

Les prix varient selon le modèle :
- **Claude 3.5 Sonnet** : ~$3 / 1M tokens input, ~$15 / 1M tokens output
- **Claude 3 Opus** : ~$15 / 1M tokens input, ~$75 / 1M tokens output
- **Claude 3 Haiku** : ~$0.25 / 1M tokens input, ~$1.25 / 1M tokens output

💡 **Astuce** : Utilisez Haiku pour les tâches simples et rapides.

## 🐛 Gestion des Erreurs

```typescript
try {
  const response = await callClaude(prompt)
  console.log(response)
} catch (error) {
  if (error instanceof Error) {
    console.error('Erreur:', error.message)
  }
  // Gérer l'erreur (afficher un message, retry, etc.)
}
```

## 📚 Ressources

- **Documentation Anthropic** : https://docs.anthropic.com
- **SDK TypeScript** : https://github.com/anthropics/anthropic-sdk-typescript
- **Console Anthropic** : https://console.anthropic.com
- **Pricing** : https://www.anthropic.com/pricing

## ✅ Checklist

- [ ] Installer le package `@anthropic-ai/sdk`
- [ ] Obtenir une clé API sur console.anthropic.com
- [ ] Ajouter `ANTHROPIC_API_KEY` dans `.env.local`
- [ ] Tester avec un appel simple
- [ ] Implémenter dans votre application
- [ ] Gérer les erreurs
- [ ] Sécuriser l'accès (Server Actions/API Routes)
- [ ] Monitorer l'utilisation et les coûts

---

**Besoin d'aide ?** Consultez les exemples dans `lib/ai/example-usage.ts`
