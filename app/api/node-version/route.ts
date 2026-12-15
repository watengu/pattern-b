export const dynamic = "force-dynamic";

export async function GET() {
  console.log(process.version);
  return Response.json({ version: process.version });
}
