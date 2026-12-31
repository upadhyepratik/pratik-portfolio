/**
 * Typed SQL & DAX query snippets displayed in the homepage Mini SQL IDE Strip.
 * Rendered as semantic HTML <code> and <table> for accessibility and indexing.
 */

export type SqlSnippet = {
  id: string;
  query: string;
  execTime: string;
  columns: string[];
  row: string[];
};

export const SQL_SNIPPETS: SqlSnippet[] = [
  {
    id: "upi",
    query: "SELECT region, kpi_count, model FROM fact_upi_txn LIMIT 1;",
    execTime: "0.04s",
    columns: ["region", "kpi_count", "model"],
    row: ["PAN-India (2016–25)", "19+", "Star Schema ✓"],
  },
  {
    id: "nulls",
    query: "SELECT COUNT(*) AS null_txns FROM retail_pos WHERE txn_id IS NULL;",
    execTime: "0.02s",
    columns: ["null_txns", "status", "before_etl"],
    row: ["0", "Verified ✓", "4,812 cleaned"],
  },
  {
    id: "dax",
    query: 'EVALUATE ROW("margin", DIVIDE([Revenue]-[COGS], [Revenue], 0))',
    execTime: "0.01s",
    columns: ["margin_check", "div_errors", "tool"],
    row: ["Safe % ✓", "0", "DAX / Power BI"],
  },
  {
    id: "dates",
    query: "SELECT DISTINCT date_fmt FROM raw_csv_staging;",
    execTime: "0.03s",
    columns: ["raw_formats", "standardized_to"],
    row: ['DD/MM, MM/DD, "final_v2"', "ISO-8601 ✓"],
  },
];
