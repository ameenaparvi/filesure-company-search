import Papa from "papaparse";
import csvText from "../data/companies.csv?raw";
export function parseCompanies() {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: "greedy",
    dynamicTyping: false,
  });

  return result.data;
}