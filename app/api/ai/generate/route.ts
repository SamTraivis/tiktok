import { callClaude } from '@/lib/ai/claude'
import { NextResponse } from 'next/server'

/**
 * API Route pour générer du texte avec Claude
 * POST /api/ai/generate
 * Body: { prompt: string, options?: {...} }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prompt, options } = body

    // Validation
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      )
    }

    if (prompt.length > 10000) {
      return NextResponse.json(
        { error: 'Prompt is too long (max 10000 characters)' },
        { status: 400 }
      )
    }

    // Appeler Claude
    const response = await callClaude(prompt, options)

    return NextResponse.json({
      success: true,
      response,
      model: options?.model || 'claude-3-5-sonnet-20241022',
    })
  } catch (error) {
    console.error('Error in /api/ai/generate:', error)
    
    return NextResponse.json(
      { 
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate response' 
      },
      { status: 500 }
    )
  }
}
