/*export const HelpRequest = () => {
    return <div className='h-full flex flex-col'>Help Request Page</div>
}*/

import { useState } from "react";

export const HelpRequest = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/search?q=${query}`);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="h-full flex flex-col items-center p-6">
      <h1 className="text-xl font-bold mb-4">Help Request</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="How can we help you?"
        className="border rounded p-2 w-80 mb-4"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Search
      </button>

      <div className="mt-6 w-full max-w-xl">
        {results.length > 0 ? (
          <ul className="list-disc pl-6">
            {results.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No results yet</p>
        )}
      </div>
    </div>
  );
};
