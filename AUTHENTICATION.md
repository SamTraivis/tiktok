# 🔐 Guide d'Authentification

## ✅ Ce qui est déjà configuré

- ✅ Formulaires de connexion et inscription fonctionnels
- ✅ Authentification email/password
- ✅ Authentification Google OAuth (nécessite configuration)
- ✅ Protection des routes `/dashboard`
- ✅ Gestion automatique des sessions
- ✅ Redirection après connexion

## 🚀 Tester l'Authentification Email/Password

### 1. Créer un compte

1. Allez sur http://localhost:3000/signup
2. Remplissez le formulaire avec votre email et mot de passe
3. Cliquez sur "Créer mon compte"
4. **Important :** Vérifiez votre email pour confirmer votre inscription

### 2. Se connecter

1. Allez sur http://localhost:3000/login
2. Entrez vos identifiants
3. Vous serez redirigé vers `/dashboard`

### 3. Désactiver la Confirmation Email (Développement)

Pour tester plus rapidement en développement :

1. Allez dans Supabase → **Authentication** → **Providers**
2. Cliquez sur **Email**
3. Désactivez **"Confirm email"**
4. Cliquez sur **Save**

Maintenant les utilisateurs seront connectés immédiatement après l'inscription.

## 🔑 Configurer Google OAuth

### Étape 1 : Créer un Projet Google Cloud

1. Allez sur https://console.cloud.google.com
2. Créez un nouveau projet (ou sélectionnez-en un)
3. Activez l'API **Google+ API**

### Étape 2 : Créer des Credentials OAuth

1. Allez dans **APIs & Services** → **Credentials**
2. Cliquez sur **Create Credentials** → **OAuth client ID**
3. Choisissez **Web application**
4. Configurez :
   - **Name** : Mon SaaS
   - **Authorized JavaScript origins** :
     ```
     http://localhost:3000
     https://votre-domaine.com
     ```
   - **Authorized redirect URIs** :
     ```
     https://nyvtlyxwgqxqyohmbqhy.supabase.co/auth/v1/callback
     ```
     (Remplacez par votre URL Supabase)

5. Cliquez sur **Create**
6. Copiez le **Client ID** et **Client Secret**

### Étape 3 : Configurer dans Supabase

1. Allez dans Supabase → **Authentication** → **Providers**
2. Trouvez **Google** et cliquez dessus
3. Activez **"Enable Sign in with Google"**
4. Collez votre **Client ID** et **Client Secret**
5. Cliquez sur **Save**

### Étape 4 : Tester

1. Allez sur http://localhost:3000/signup
2. Cliquez sur **"Continuer avec Google"**
3. Sélectionnez votre compte Google
4. Vous serez redirigé vers `/dashboard`

## 🛡️ Sécurité

### Row Level Security (RLS)

Créez une table `profiles` pour stocker les infos utilisateurs :

```sql
-- Créer la table profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy : Les utilisateurs peuvent voir leur propre profil
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Policy : Les utilisateurs peuvent mettre à jour leur propre profil
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Policy : Les utilisateurs peuvent insérer leur propre profil
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);
```

### Créer Automatiquement un Profil

Créez un trigger pour créer automatiquement un profil lors de l'inscription :

```sql
-- Fonction pour créer un profil
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger sur l'inscription
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

## 📝 Utiliser l'Authentification dans Votre Code

### Récupérer l'Utilisateur Connecté

**Client Component :**
```typescript
"use client"

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export function MyComponent() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  if (!user) return <div>Non connecté</div>

  return <div>Bonjour {user.email}</div>
}
```

**Server Component :**
```typescript
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function ProtectedPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return <div>Bonjour {user.email}</div>
}
```

### Déconnexion

```typescript
"use client"

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <button onClick={handleLogout}>
      Déconnexion
    </button>
  )
}
```

### Écouter les Changements d'Authentification

```typescript
"use client"

import { createClient } from '@/lib/supabase/client'
import { useEffect } from 'react'

export function AuthListener() {
  const supabase = createClient()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth event:', event)
      console.log('Session:', session)
      
      if (event === 'SIGNED_IN') {
        console.log('Utilisateur connecté')
      }
      
      if (event === 'SIGNED_OUT') {
        console.log('Utilisateur déconnecté')
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  return null
}
```

## 🔄 Routes Protégées

Le middleware protège automatiquement les routes `/dashboard/*`.

Pour protéger d'autres routes, modifiez `middleware.ts` :

```typescript
// Protéger les routes /dashboard/* et /admin/*
if ((request.nextUrl.pathname.startsWith('/dashboard') || 
     request.nextUrl.pathname.startsWith('/admin')) && !user) {
  const url = request.nextUrl.clone()
  url.pathname = '/login'
  return NextResponse.redirect(url)
}
```

## 📧 Emails Transactionnels

Supabase envoie automatiquement des emails pour :
- ✅ Confirmation d'inscription
- ✅ Réinitialisation de mot de passe
- ✅ Changement d'email

Pour personnaliser les templates :
1. Allez dans Supabase → **Authentication** → **Email Templates**
2. Modifiez les templates HTML

## 🐛 Dépannage

### "Invalid login credentials"
- Vérifiez que l'email et le mot de passe sont corrects
- Vérifiez que l'email a été confirmé

### "Email not confirmed"
- Vérifiez votre boîte mail
- Ou désactivez la confirmation email en développement

### Google OAuth ne fonctionne pas
- Vérifiez que les URLs de redirection sont correctes
- Vérifiez que le Client ID et Secret sont corrects
- Vérifiez que l'API Google+ est activée

### Redirection infinie
- Vérifiez que le middleware est correctement configuré
- Vérifiez que `/auth/callback` n'est pas protégé

## ✅ Checklist

- [ ] Créer un projet Supabase
- [ ] Configurer les variables d'environnement
- [ ] Tester l'inscription email/password
- [ ] Confirmer l'email
- [ ] Tester la connexion
- [ ] (Optionnel) Configurer Google OAuth
- [ ] Créer la table `profiles`
- [ ] Activer Row Level Security
- [ ] Créer le trigger pour les nouveaux utilisateurs
- [ ] Tester la déconnexion
- [ ] Personnaliser les templates d'email

---

**Félicitations !** Votre authentification est maintenant fonctionnelle ! 🎉
