
import { useMemo } from "react";
import { parseCompanies } from "../utils/csvParser";
import {
  prepareSearchData,
  createCompanySearch,
  searchCompanies,
} from "../utils/search";

export function useCompanies(query) {
  const companies = useMemo(() => parseCompanies(), []);

  const states = useMemo(
    () =>
      [...new Set(companies.map((company) => company.state))]
        .filter(Boolean)
        .sort(),
    [companies]
  );

  const statuses = useMemo(
    () =>
      [...new Set(companies.map((company) => company.status))]
        .filter(Boolean)
        .sort(),
    [companies]
  );

  const preparedCompanies = useMemo(
    () => prepareSearchData(companies),
    [companies]
  );

  const fuse = useMemo(
    () => createCompanySearch(preparedCompanies),
    [preparedCompanies]
  );

  const results = useMemo(
    () => searchCompanies(fuse, preparedCompanies, query),
    [fuse, preparedCompanies, query]
  );

  return {
    companies,
    states,
    statuses,
    results: results.map((company) => company.original),
  };
}
