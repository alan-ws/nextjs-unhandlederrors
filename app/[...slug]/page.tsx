export const dynamic = "force-static"

export default async function CatchAllRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  // UNSAFE: decodeURIComponent without try-catch
  // This will crash on malformed URI sequences like %c0%a7
  const decodedSlug = (await params).slug.map(segment => decodeURIComponent(segment));

  return (
    <div>
      {/* <h1>Route: /{params.slug.join('/')}</h1> */}
      <p>Decoded: {decodedSlug.join('/')}</p>
    </div>
  );
}

export function generateStaticParams() {
  return []
}