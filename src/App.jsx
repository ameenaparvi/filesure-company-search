
import { useState } from "react";
import { useCompanies } from "./hooks/useCompanies";
import CompanyCard from "./components/CompanyCard";
import EmptyState from "./components/EmptyState";
import FilterPanel from "./components/FilterPanel";

function App() {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const { states, statuses, results } = useCompanies(query);

  const filteredResults = results.filter((company) => {
    const matchesState =
      !selectedState || company.state === selectedState;

    const matchesStatus =
      !selectedStatus || company.status === selectedStatus;

    return matchesState && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="mb-6 text-3xl font-bold">
        FileSure Company Search
      </h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search company name or CIN..."
        className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3"
      />

      <FilterPanel
  states={states}
  statuses={statuses}
  state={selectedState}
  setState={setSelectedState}
  status={selectedStatus}
  setStatus={setSelectedStatus}
/>

      <p className="mt-4">
        Results: {filteredResults.length}
      </p>

      <div className="mt-6 space-y-4">
        {filteredResults.length > 0 ? (
          filteredResults.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
            />
          ))
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

export default App;
