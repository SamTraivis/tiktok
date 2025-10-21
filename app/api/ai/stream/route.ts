import { callClaudeStream } from '@/lib/ai/claude'

/**
 * API Route pour streamer du texte avec Claude
 * POST /api/ai/stream
 * Body: { prompt: string, options?: {...} }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prompt, options } = body

    // Validation
    if (!prompt || typeof prompt !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Prompt is required and must be a string' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Créer un stream
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          await callClaudeStream(
            prompt,
            (chunk) => {
              // Envoyer chaque chunk au client
              controller.enqueue(encoder.encode(chunk))
            },
            options
          )
          controller.close()
        } catch (error) {
          console.error('Error in stream:', error)
          controller.error(error)
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    })
  } catch (error) {
    console.error('Error in /api/ai/stream:', error)
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to stream response' 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
