function FilterPanel({
  state,
  setState,
  status,
  setStatus,
  states,
  statuses,
}) {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
      <select
        value={state}
        onChange={(e) => setState(e.target.value)}
        className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
      >
        <option value="">All States</option>
        {states.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
      >
        <option value="">All Statuses</option>
        {statuses.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
    </div>
  );
}

export default FilterPanel;