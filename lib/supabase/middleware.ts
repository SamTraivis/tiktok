import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Middleware Supabase pour rafraîchir automatiquement les sessions
 * À utiliser dans middleware.ts à la racine du projet
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Évitez d'écrire de la logique entre createServerClient et
  // supabase.auth.getUser(). Un simple erreur pourrait rendre vos utilisateurs
  // incapables de se connecter.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protéger les routes /dashboard/*
  if (request.nextUrl.pathname.startsWith('/dashboard') && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Rediriger les utilisateurs connectés depuis /login et /signup vers /dashboard
  if ((request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/signup') && user) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  // IMPORTANT: Vous *devez* retourner la supabaseResponse
  // Si vous retournez NextResponse.next() au lieu de cela, vous pourriez casser
  // le rafraîchissement de la session !
  return supabaseResponse
}
