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
    label: "Query: Set",
    value: "QueryReplace",
    tooltip:
      "Set a query parameter in the request URL. If the parameter does not exist, it will be added.",
  },
  {
    label: "Query: Add",
    value: "QueryAdd",
    tooltip:
      "Add a query parameter to the request URL. Allows duplicate parameter names.",
  },
  {
    label: "Query: Remove",
    value: "QueryRemove",
    tooltip:
      "Remove all query parameters with the given name from the request URL.",
  },
  {
    label: "Body Param: Set",
    value: "BodyParamSet",
    tooltip:
      "Set a body parameter in the request. Auto-detects JSON or URL-encoded body.",
  },
  {
    label: "Body Param: Remove",
    value: "BodyParamRemove",
    tooltip:
      "Remove a body parameter from a JSON or URL-encoded request body.",
  },
  {
    label: "Match and Replace",
    value: "RawMatchAndReplace",
    tooltip: "Match a pattern in the request and replace it with a value",
  },
] as const;
