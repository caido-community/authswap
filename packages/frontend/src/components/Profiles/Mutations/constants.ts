export const MUTATION_TYPES = [
  {
    label: "Header: Set",
    value: "HeaderReplace",
    tooltip:
      "Replace a header in the request. If header does not exist, it will be added.",
  },
  {
    label: "Header: Add",
    value: "HeaderAdd",
    tooltip: "Add a header to the request",
  },
  {
    label: "Header: Remove",
    value: "HeaderRemove",
    tooltip: "Remove a header from the request",
  },
  {
    label: "Cookie: Set",
    value: "CookieReplace",
    tooltip:
      "Replace a cookie in the request. If cookie does not exist, it will be added.",
  },
  {
    label: "Cookie: Add",
    value: "CookieAdd",
    tooltip: "Add a cookie to the request",
  },
  {
    label: "Cookie: Remove",
    value: "CookieRemove",
    tooltip: "Remove a cookie from the request",
  },
  {
    label: "Query Param: Set",
    value: "QueryParamReplace",
    tooltip:
      "Replace a query parameter in the request. If parameter does not exist, it will be added.",
  },
  {
    label: "Query Param: Add",
    value: "QueryParamAdd",
    tooltip: "Add a query parameter to the request",
  },
  {
    label: "Query Param: Remove",
    value: "QueryParamRemove",
    tooltip: "Remove a query parameter from the request",
  },
  {
    label: "Match and Replace",
    value: "RawMatchAndReplace",
    tooltip: "Match a pattern in the request and replace it with a value",
  },
] as const;
