function CompanyCard({ company }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
      <h2 className="text-lg font-semibold text-white">
        {company.name}
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        CIN: {company.company_number}
      </p>

      {company.old_name && (
        <p className="mt-1 text-sm text-slate-400">
          Previous name: {company.old_name}
        </p>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <p className="text-slate-300">
          State: {company.state}
        </p>

        <p className="text-slate-300">
          Status: {company.status}
        </p>

        <p className="text-slate-300">
          Incorporated: {company.incorporated}
        </p>

        <p className="text-slate-300">
          Paid-up capital: ₹{Number(company.paid_up_capital_inr).toLocaleString("en-IN")}
        </p>
      </div>
    </div>
  );
}

export default CompanyCard;