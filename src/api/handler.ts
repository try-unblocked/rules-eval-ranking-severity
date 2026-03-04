import { validateInput } from '../auth/validate';

export async function handleRequest(req: Request): Promise<Response> {
  const input = await req.json();
  validateInput(input);

  return new Response(JSON.stringify({ data: 'ok' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}
