
import Fuse from "fuse.js";

function normalizeText(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export function prepareSearchData(companies) {
  return companies.map((company) => ({
    original: company,
    name: normalizeText(company.name),
    old_name: normalizeText(company.old_name),
    company_number: normalizeText(company.company_number),
  }));
}

export function createCompanySearch(companies) {
  return new Fuse(companies, {
    includeScore: true,
    threshold: 0.3,
    ignoreLocation: true,
    minMatchCharLength: 3,
    keys: [
      { name: "name", weight: 0.7 },
      { name: "old_name", weight: 0.3 },
    ],
  });
}

export function searchCompanies(fuse, companies, query) {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return companies;
  }

  // 1. Direct CIN search
  const cinMatches = companies.filter((company) =>
    company.company_number.includes(normalizedQuery)
  );

  if (cinMatches.length > 0) {
    return cinMatches;
  }

  // 2. Exact current-name or previous-name search
  const exactMatches = companies.filter(
    (company) =>
      company.name === normalizedQuery ||
      company.old_name === normalizedQuery
  );

  if (exactMatches.length > 0) {
    return exactMatches;
  }

  // 3. Fuzzy company-name search
  const nameMatches = fuse.search(normalizedQuery);

  return nameMatches.map((result) => result.item);
}