/**
 * Exemples d'utilisation de la fonction Claude
 */

import { callClaude, callClaudeStream, callClaudeConversation } from './claude'

// ============================================
// Exemple 1 : Appel simple
// ============================================
export async function example1() {
  const response = await callClaude('Explique-moi ce qu\'est Next.js en 3 phrases.')
  console.log('Réponse de Claude:', response)
  return response
}

// ============================================
// Exemple 2 : Avec options personnalisées
// ============================================
export async function example2() {
  const response = await callClaude(
    'Écris un poème sur la programmation',
    {
      model: 'claude-3-5-sonnet-20241022',
      maxTokens: 500,
      temperature: 0.8,
      systemPrompt: 'Tu es un poète créatif et inspirant.',
    }
  )
  console.log('Poème:', response)
  return response
}

// ============================================
// Exemple 3 : Streaming (pour affichage progressif)
// ============================================
export async function example3() {
  let fullResponse = ''
  
  await callClaudeStream(
    'Raconte-moi une courte histoire sur un robot qui apprend à coder',
    (chunk) => {
      // Ce callback est appelé pour chaque morceau de texte
      process.stdout.write(chunk) // Affiche en temps réel
      fullResponse += chunk
    },
    {
      maxTokens: 1000,
    }
  )
  
  console.log('\n\nHistoire complète:', fullResponse)
  return fullResponse
}

// ============================================
// Exemple 4 : Conversation multi-tours
// ============================================
export async function example4() {
  const conversation = [
    { role: 'user' as const, content: 'Bonjour ! Comment vas-tu ?' },
    { role: 'assistant' as const, content: 'Bonjour ! Je vais très bien, merci. Comment puis-je vous aider aujourd\'hui ?' },
    { role: 'user' as const, content: 'Peux-tu m\'expliquer ce qu\'est TypeScript ?' },
  ]
  
  const response = await callClaudeConversation(conversation, {
    systemPrompt: 'Tu es un assistant technique expert en développement web.',
  })
  
  console.log('Réponse:', response)
  return response
}

// ============================================
// Exemple 5 : Génération de code
// ============================================
export async function example5() {
  const response = await callClaude(
    'Écris une fonction TypeScript qui valide une adresse email',
    {
      systemPrompt: 'Tu es un expert en TypeScript. Fournis du code propre et bien commenté.',
      maxTokens: 500,
    }
  )
  console.log('Code généré:', response)
  return response
}

// ============================================
// Exemple 6 : Analyse de texte
// ============================================
export async function example6() {
  const texte = `
    Notre entreprise a connu une croissance exceptionnelle ce trimestre.
    Les ventes ont augmenté de 45% et la satisfaction client est à son plus haut niveau.
    Cependant, nous devons améliorer notre temps de réponse au support.
  `
  
  const response = await callClaude(
    `Analyse ce texte et extrais les points positifs et négatifs:\n\n${texte}`,
    {
      systemPrompt: 'Tu es un analyste business. Fournis une analyse structurée.',
    }
  )
  
  console.log('Analyse:', response)
  return response
}

// ============================================
// Exemple 7 : Traduction
// ============================================
export async function example7() {
  const response = await callClaude(
    'Traduis ce texte en anglais: "Bonjour, je suis développeur web et je travaille avec Next.js et TypeScript."',
    {
      temperature: 0.3, // Basse température pour plus de précision
    }
  )
  console.log('Traduction:', response)
  return response
}

// ============================================
// Exemple 8 : Résumé de texte
// ============================================
export async function example8() {
  const longText = `
    Next.js est un framework React pour la production. Il vous donne la meilleure 
    expérience de développement avec toutes les fonctionnalités dont vous avez besoin 
    pour la production : rendu hybride statique et serveur, support TypeScript, 
    regroupement intelligent, préchargement de route, et plus encore. Aucune 
    configuration n'est nécessaire.
  `
  
  const response = await callClaude(
    `Résume ce texte en une phrase:\n\n${longText}`,
    {
      maxTokens: 100,
    }
  )
  
  console.log('Résumé:', response)
  return response
}

// ============================================
// Fonction pour tester tous les exemples
// ============================================
export async function runAllExamples() {
  console.log('=== Exemple 1: Appel simple ===')
  await example1()
  
  console.log('\n=== Exemple 2: Avec options ===')
  await example2()
  
  console.log('\n=== Exemple 3: Streaming ===')
  await example3()
  
  console.log('\n=== Exemple 4: Conversation ===')
  await example4()
  
  console.log('\n=== Exemple 5: Génération de code ===')
  await example5()
  
  console.log('\n=== Exemple 6: Analyse ===')
  await example6()
  
  console.log('\n=== Exemple 7: Traduction ===')
  await example7()
  
  console.log('\n=== Exemple 8: Résumé ===')
  await example8()
}
