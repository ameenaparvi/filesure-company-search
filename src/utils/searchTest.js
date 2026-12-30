import { parseCompanies } from "./csvParser";
import {
  prepareSearchData,
  createCompanySearch,
  searchCompanies,
} from "./search";

const companies = parseCompanies();

const prepared = prepareSearchData(companies);
const fuse = createCompanySearch(prepared);

const query = "Aarohan Foods";

// Display Fuse.js scores
const fuzzyResults = fuse.search(query);

console.table(
  fuzzyResults.map(({ item, score }) => ({
    Name: item.original.name,
    OldName: item.original.old_name,
    Score: score.toFixed(4),
  }))
);

// Display final search results
const results = searchCompanies(fuse, prepared, query);

console.log(`Search query: ${query}`);
console.log(`Total matches: ${results.length}`);

console.table(
  results.map((company) => ({
    CIN: company.original.company_number,
    Name: company.original.name,
    OldName: company.original.old_name,
  }))
);