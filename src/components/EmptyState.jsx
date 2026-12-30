function EmptyState() {
  return (
    <div className="mt-8 text-center">
      <h2 className="text-lg font-semibold text-white">
        No companies found
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Try checking your spelling or searching with a shorter company name or CIN.
      </p>
    </div>
  );
}

export default EmptyState;