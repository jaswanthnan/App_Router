interface SearchResultProps {
  params: {
    query: string[];
  };
}

export default function SearchResultPage({ params }: SearchResultProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold">Search Results</h1>

      <p className="mt-4">
        Search query:
        <span className="font-semibold ml-2">
          {params.query.join(" / ")}
        </span>
      </p>
    </div>
  );
}