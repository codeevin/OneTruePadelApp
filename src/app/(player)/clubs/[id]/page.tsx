export default async function ClubDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Club Details</h1>
      <p className="text-zinc-500">Club ID: {id}</p>
    </div>
  );
}
