import Anthropic from '@anthropic-ai/sdk'

/**
 * Fonction pour appeler l'API Claude d'Anthropic
 * @param prompt - Le prompt à envoyer à Claude
 * @param options - Options supplémentaires (model, max_tokens, etc.)
 * @returns La réponse de Claude
 */
export async function callClaude(
  prompt: string,
  options?: {
    model?: string
    maxTokens?: number
    temperature?: number
    systemPrompt?: string
  }
): Promise<string> {
  // Vérifier que la clé API est configurée
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured in environment variables')
  }

  // Initialiser le client Anthropic
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  try {
    // Appeler l'API Claude
    const message = await anthropic.messages.create({
      model: options?.model || 'claude-3-5-sonnet-20241022',
      max_tokens: options?.maxTokens || 1024,
      temperature: options?.temperature || 1,
      system: options?.systemPrompt,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    // Extraire le texte de la réponse
    const textContent = message.content.find((block) => block.type === 'text')
    
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in Claude response')
    }

    return textContent.text
  } catch (error) {
    console.error('Error calling Claude API:', error)
    throw error
  }
}

/**
 * Fonction pour appeler Claude en streaming
 * @param prompt - Le prompt à envoyer à Claude
 * @param onChunk - Callback appelé pour chaque chunk de texte
 * @param options - Options supplémentaires
 */
export async function callClaudeStream(
  prompt: string,
  onChunk: (text: string) => void,
  options?: {
    model?: string
    maxTokens?: number
    temperature?: number
    systemPrompt?: string
  }
): Promise<void> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured in environment variables')
  }

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  try {
    const stream = await anthropic.messages.stream({
      model: options?.model || 'claude-3-5-sonnet-20241022',
      max_tokens: options?.maxTokens || 1024,
      temperature: options?.temperature || 1,
      system: options?.systemPrompt,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    // Écouter les chunks de texte
    for await (const chunk of stream) {
      if (
        chunk.type === 'content_block_delta' &&
        chunk.delta.type === 'text_delta'
      ) {
        onChunk(chunk.delta.text)
      }
    }
  } catch (error) {
    console.error('Error calling Claude API (stream):', error)
    throw error
  }
}

/**
 * Exemple d'utilisation avec conversation multi-tours
 */
export async function callClaudeConversation(
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  options?: {
    model?: string
    maxTokens?: number
    temperature?: number
    systemPrompt?: string
  }
): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured in environment variables')
  }

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  try {
    const message = await anthropic.messages.create({
      model: options?.model || 'claude-3-5-sonnet-20241022',
      max_tokens: options?.maxTokens || 1024,
      temperature: options?.temperature || 1,
      system: options?.systemPrompt,
      messages: messages,
    })

    const textContent = message.content.find((block) => block.type === 'text')
    
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in Claude response')
    }

    return textContent.text
  } catch (error) {
    console.error('Error calling Claude API (conversation):', error)
    throw error
  }
}
