export async function GET() {
  return Response.json(
    { application: 'trippin', version: '0.1.0', status: 'ok', storage: 'browser-local', communityConfigured: false },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
