# 🗄️ Guide de Configuration de la Base de Données

Ce guide vous explique comment connecter votre SaaS à Supabase (PostgreSQL).

## 🚀 Démarrage Rapide

### 1. Créer un Projet Supabase

1. Allez sur https://supabase.com
2. Cliquez sur "Start your project"
3. Créez un compte (gratuit)
4. Créez un nouveau projet :
   - **Name** : Nom de votre projet
   - **Database Password** : Choisissez un mot de passe fort
   - **Region** : Choisissez la région la plus proche

⏱️ **Attendez 2-3 minutes** que le projet soit créé.

### 2. Récupérer les Credentials

Une fois le projet créé :

1. Allez dans **Settings** → **API**
2. Copiez ces valeurs :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

### 3. Configurer les Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet :

```bash
# Copiez env.example vers .env.local
cp env.example .env.local
```

Puis éditez `.env.local` avec vos vraies valeurs :

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Redémarrer le Serveur

```bash
npm run dev
```

## 📊 Créer Votre Schéma de Base de Données

### Option 1 : Via l'Interface Supabase (Recommandé pour débuter)

1. Allez dans **Table Editor**
2. Cliquez sur **New table**
3. Créez vos tables

**Exemple : Table Users**
```sql
-- La table auth.users est déjà créée par Supabase
-- Créez une table profiles pour les infos supplémentaires

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy : Les utilisateurs peuvent voir leur propre profil
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Policy : Les utilisateurs peuvent mettre à jour leur propre profil
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);
```

### Option 2 : Via SQL Editor

1. Allez dans **SQL Editor**
2. Créez un nouveau query
3. Collez votre SQL
4. Cliquez sur **Run**

## 🔐 Utiliser Supabase dans Votre Code

### Dans un Client Component

```typescript
"use client"

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export function MyComponent() {
  const [data, setData] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
      
      if (data) setData(data)
    }
    
    fetchData()
  }, [])

  return <div>{/* Afficher vos données */}</div>
}
```

### Dans un Server Component

```typescript
import { createClient } from '@/lib/supabase/server'

export default async function MyPage() {
  const supabase = await createClient()
  
  const { data: profiles } = await supabase
    .from('profiles')
    .select('*')

  return (
    <div>
      {profiles?.map((profile) => (
        <div key={profile.id}>{profile.full_name}</div>
      ))}
    </div>
  )
}
```

### Dans une Server Action

```typescript
"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: formData.get('full_name'),
    })
    .eq('id', user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/dashboard')
  return { success: true }
}
```

## 🔑 Authentification

### Sign Up (Inscription)

```typescript
"use client"

import { createClient } from '@/lib/supabase/client'

export function SignUpForm() {
  const supabase = createClient()

  async function handleSignUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    })

    if (error) {
      console.error('Error:', error.message)
      return
    }

    // Utilisateur créé ! Vérifiez votre email
  }

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      const formData = new FormData(e.currentTarget)
      handleSignUp(
        formData.get('email') as string,
        formData.get('password') as string
      )
    }}>
      {/* Vos champs de formulaire */}
    </form>
  )
}
```

### Sign In (Connexion)

```typescript
async function handleSignIn(email: string, password: string) {
  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('Error:', error.message)
    return
  }

  // Rediriger vers le dashboard
  window.location.href = '/dashboard'
}
```

### Sign In avec Google

```typescript
async function handleGoogleSignIn() {
  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/auth/callback`,
    },
  })
}
```

### Sign Out (Déconnexion)

```typescript
async function handleSignOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  window.location.href = '/login'
}
```

### Récupérer l'Utilisateur Connecté

```typescript
// Client Component
const supabase = createClient()
const { data: { user } } = await supabase.auth.getUser()

// Server Component
const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
```

## 🔒 Row Level Security (RLS)

**Important :** Activez toujours RLS sur vos tables !

```sql
-- Activer RLS
ALTER TABLE ma_table ENABLE ROW LEVEL SECURITY;

-- Policy : Les utilisateurs peuvent voir leurs propres données
CREATE POLICY "Users can view own data"
  ON ma_table FOR SELECT
  USING (auth.uid() = user_id);

-- Policy : Les utilisateurs peuvent insérer leurs propres données
CREATE POLICY "Users can insert own data"
  ON ma_table FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy : Les utilisateurs peuvent mettre à jour leurs propres données
CREATE POLICY "Users can update own data"
  ON ma_table FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy : Les utilisateurs peuvent supprimer leurs propres données
CREATE POLICY "Users can delete own data"
  ON ma_table FOR DELETE
  USING (auth.uid() = user_id);
```

## 📝 Exemples de Schémas

### Table Profiles

```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Table Subscriptions

```sql
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  plan_name TEXT NOT NULL,
  status TEXT NOT NULL,
  current_period_start TIMESTAMP WITH TIME ZONE,
  current_period_end TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🔄 Real-time Subscriptions

```typescript
const supabase = createClient()

// S'abonner aux changements
const channel = supabase
  .channel('profiles-changes')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'profiles',
    },
    (payload) => {
      console.log('Change received!', payload)
    }
  )
  .subscribe()

// Se désabonner
channel.unsubscribe()
```

## 🛠️ Outils Utiles

- **Table Editor** : Interface visuelle pour gérer vos tables
- **SQL Editor** : Exécuter des requêtes SQL personnalisées
- **Database** → **Migrations** : Gérer les migrations
- **Authentication** → **Providers** : Configurer OAuth (Google, GitHub, etc.)
- **Storage** : Stocker des fichiers (images, documents)

## 📚 Ressources

- **Documentation Supabase** : https://supabase.com/docs
- **Next.js + Supabase** : https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- **SQL Tutorial** : https://www.postgresqltutorial.com/

## ✅ Checklist

- [ ] Créer un projet Supabase
- [ ] Copier les credentials dans `.env.local`
- [ ] Créer le schéma de base de données
- [ ] Activer Row Level Security
- [ ] Tester la connexion
- [ ] Implémenter l'authentification
- [ ] Créer les policies RLS
- [ ] Tester en local

---

**Besoin d'aide ?** Consultez la documentation Supabase ou contactez le support.
