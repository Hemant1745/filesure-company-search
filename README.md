# Filesure.in company search

[Open the live company search](https://filesure-company-search.shiningdew256.chatgpt.site)

A standalone directory of fictional Indian companies. This sample is unsuitable for legal or registry verification. No server-side search, API keys, analytics or external dependencies are needed.

## Use

Browse 10 alphabetical records per page. Type a name, former name or company number for immediate results. Search or Enter moves focus to the results. Try Bluepaek, Everline Foods or U63241UP2023PTC100000. State and status are combined with the query. Reset restores the directory. Expand a row for date and capital. Download CSV always gives the full directory in source order.

## Build and test

Use Python 3.11+ and Node 20+ (tests only). From the checkout root run

```sh
python3 build.py
python3 -m unittest
node --test
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ in a modern browser. File URLs cannot load the data module and JSON reliably.

## Data updates

Replace companies.csv with a comma-separated UTF-8 file (optional BOM) with the same header. Use only data approved for public release. The original file is ASCII-compatible with 600 unique company numbers, 424 distinct names, 10 states, four statuses and 90 populated old names. Blank old names have no displayed alias.

- company_number identifies the row. Keep it as text. The build requires unique alphanumeric keys after punctuation and case normalization.
- name is the required current name. Repeated names stay separate.
- old_name is optional. Future multiple aliases can use semicolons, pipes or line breaks. Commas stay inside names.
- state and status supply filter options. No status is inferred.
- incorporated uses YYYY-MM-DD and paid_up_capital_inr uses whole nonnegative rupees. Both may be empty.

Python's strict CSV reader checks the schema and rejects malformed rows. Review errors before publishing. The download quotes all cells and prefixes spreadsheet formula triggers with an apostrophe, including after whitespace. The source and displayed values remain unchanged. For a new dataset update the sample buttons in index.html and data-specific test expectations in search.test.mjs.

## Matching

search.mjs normalizes Unicode, case, punctuation and spacing, and expands Pvt and Ltd. Exact number precedes exact names (including aliases), then number fragments containing a digit of at least three characters, prefixes, word matches and substrings. Approximate matches use bounded optimal string alignment on names, allowing one edit at four characters and two from nine, including adjacent swaps. A multi-word query can also have one fuzzy token. Numbers never use approximate matching. Short queries rely on prefixes. Nonblank punctuation alone and inputs over 512 UTF-16 units return no results.

## Redeploy

Rebuild and rerun both suites. Publish only dist/ to a static HTTPS host, with index.html at the root and JavaScript MIME types for .js and .mjs. For Netlify connect the repository, set the build command to python3 build.py and the publish directory to dist. Push updates to the configured production branch. For the original ChatGPT Site, request an update to the same Site with the new CSV and republish its static build. A separate GitHub push alone does not update that Site. Verify the count, former-name example and full download after deployment.
