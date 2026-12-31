# Build Company Search

## You

📎 [Attached file: companies.csv — CSV, 60 KB]
Act as a senior product designer and frontend engineer. Build, test, and publish a polished, production-quality company-search page for Filesure.in, using the CSV I attached as the authoritative source for the company list.

The users are Indian CAs, lawyers, and business owners who need to identify the right company quickly and confidently. The list contains approximately 600 fictional companies. The experience should feel trustworthy and ready to go live—not like a generic demo or an unfinished coding exercise.

## Your goal

Deliver all three of the following:

1. A live public URL that anyone can open without signing in.
2. A public GitHub repository containing the complete source code.
3. A brief handover explaining how to use the search, the data assumptions you made, and how to update or redeploy the site.

Do not stop after producing a mockup, plan, or code snippet. Implement the working application, run it, test it, deploy it to a suitable free host, and push the finished code to GitHub if the available tools and permissions allow.

If an account login, authorization, repository choice, or other necessary user action blocks deployment, complete everything possible first, then clearly ask me for only the specific step or information you need. Never claim something has been deployed or pushed unless you have verified it.

## Start by inspecting the CSV

- Read the attached CSV and determine its actual column names, encoding, delimiter, row count, and data quality.
- Use the supplied data; do not invent, replace, or silently omit companies.
- Identify which fields represent the current company name, former/old names, company number, state, status, and any useful distinguishing details.
- Handle blank or inconsistent fields gracefully. Preserve the original values where appropriate.
- If a required field is missing or ambiguous, make a sensible, clearly documented assumption rather than fabricating data.
- Keep the complete company list available to the application and available in the CSV download.
- Do not expose secrets, credentials, or private data in the repository.

## Search requirements

Build a single, intuitive search page that finds a company by:

- Current name
- Former or old name, including multiple previous names if the CSV provides them
- Company number or registration number
- Approximate name, including common spelling mistakes, missing characters, transposed characters, extra spaces, punctuation differences, and partial queries

Search must be forgiving but results must be reliable. Normalize case, whitespace, and common punctuation. Use a well-maintained fuzzy-search library if appropriate, or implement and test a clear, efficient approach. Rank exact company-number and exact-name matches above fuzzy matches. Search aliases as well as current names, and make clear which field matched when useful. Avoid returning irrelevant results just because fuzzy matching is too permissive. Search should work smoothly on a list of this size without a backend.

## Results and filters

Each result should show enough information to distinguish similar companies at a glance. Use the fields actually available in the CSV; where present, show:

- Current company name
- Company number
- State
- Status
- Former name(s), clearly labelled
- Any other useful identifying detail present in the data

Add state and status filters that work together with search. Include a clear way to reset the search and filters, and show how many results are displayed.

Do not imply that information is official, verified, or legally authoritative unless the CSV supports that claim. Include a concise, appropriate data/source note.

## Empty, no-match, and edge-case states

Make the page useful and polished when:

- The search input is empty: show a clear welcome/search state and a helpful example of what can be searched. Do not overwhelm the user with all 600 rows by default unless that makes the best UX; explain the chosen behavior through the interface.
- There are no matches: say that no companies were found and give practical next steps, such as checking spelling, trying a company number or former name, or clearing filters.
- A query is extremely long, contains punctuation, or has unusual characters: handle it safely, do not break the layout, and do not show an error or crash.
- Filters produce zero results: make it clear that filters may be the reason and provide an easy reset.
- A company has missing optional data: keep the result tidy and avoid awkward blanks or misleading placeholders.

## CSV download

Provide an obvious “Download CSV” action that downloads the complete company list, not just the currently visible or filtered results, unless the UI clearly offers both options. Use an informative filename. Ensure exported values are safely escaped and protect against spreadsheet formula injection for values beginning with characters such as `=`, `+`, `-`, or `@`, without silently corrupting the displayed source data. Verify that the downloaded file opens as a valid CSV.

## Design direction

Create a professional, distinctive interface suited to a serious Indian business-information service:

- Clean, calm, precise, and trustworthy; avoid a generic AI-generated dashboard look.
- Strong typography, clear hierarchy, generous but efficient spacing, and a restrained palette with accessible contrast.
- Make the search box the visual focus. Use clear labels, examples, concise helper text, and a visible keyboard focus state.
- Make company identity, company number, state, and status easy to scan. Use status badges only where they improve comprehension.
- Use a layout that feels complete and credible on both desktop and mobile.
- Do not rely on color alone to communicate status.
- Avoid fake testimonials, unsupported claims, decorative clutter, or fabricated branding assets.
- Include subtle, purposeful interaction feedback and polished loading/error/empty states.
- Ensure long company names and numbers wrap or truncate gracefully without breaking the layout.

The page should be immediately understandable to a first-time visitor without instructions.

## Technical and quality requirements

Choose a simple, dependable architecture suitable for a small static site and free hosting (for example, Vite with React, or another appropriate static setup). Do not add a backend or paid service unless genuinely necessary. Keep the app easy to run locally and easy to redeploy.

- Make the search and filters functional, not decorative.
- Use semantic HTML, accessible labels, keyboard-operable controls, visible focus indicators, and sensible screen-reader announcements for result counts and no-result states.
- Ensure responsive behavior at phone, tablet, and laptop widths.
- Validate and safely parse the supplied CSV.
- Avoid console errors and broken links.
- Add a README with setup, build, deployment, search behavior, data mapping, and instructions for replacing the CSV.
- Add automated tests for core search behavior, filters, CSV parsing/download safety, and important empty/no-match cases where the chosen stack makes this practical.
- Do not commit dependencies or generated build folders unless required by the host.

## Deployment and repository

Deploy to an appropriate free host, such as GitHub Pages, Vercel, or Netlify. Choose the option that works best with the tools and permissions available.

Create or use a public GitHub repository for the finished project. Push all necessary source files and the README. If I have not specified a repository name, choose a sensible one such as `filesure-company-search`. Do not publish credentials or tokens.

Before finishing:
1. Run the production build and fix any errors.
2. Run the tests and report their results.
3. Verify the deployed page opens publicly without sign-in.
4. Check the live page at both desktop and mobile viewport sizes.
5. Test exact-name, former-name, company-number, typo, filter, no-result, reset, and CSV-download behavior using the attached data.
6. Confirm the public repository URL and live URL.

## Final response

Give me:
- The verified live URL
- The public GitHub repository URL
- A short summary of the main features
- The tests and deployment checks you completed
- Any data assumptions or limitations

Be honest about anything you could not verify or complete. Do not substitute a local preview link for the public live URL.

## ChatGPT

I’ll inspect the CSV first, then build and test the search against its actual records. I’ll also check which publishing options are available and verify public access separately from local testing.

## ChatGPT

The CSV has 600 records and 600 unique company numbers, but only 424 distinct current names. I’ll keep every record separate and show the number, state and incorporation date to help distinguish companies with the same name. I also found 90 records with a former name.

## ChatGPT

The data checks passed for all seven columns, including dates and paid-up capital. I’m building an alphabetical first page of 10 companies with live search and filters. The download will always include all 600 records, with spreadsheet safeguards applied only to the exported CSV.

## ChatGPT

The hosting service accepted public access for the site. The GitHub connection can write to existing repositories, but it can’t create one, and I found no matching project. I’ll check GitHub’s browser flow after testing and publishing the site.

## ChatGPT

The first build includes live search, expandable company details and a full CSV export. I’ll check the layout in a browser and test the ranking against repeated names, typos and former names.

## ChatGPT

All 12 automated tests pass. The CSV tests re-opened the export and compared every row with the source, including the 510 blank former-name fields. I’ll now publish the build and check the live search and download.

## ChatGPT

The site is live. Requests without login credentials returned the page and directory data, and the public CSV matched the tested export byte for byte. I’ll now check the live controls and phone and tablet layouts.

## ChatGPT

## Filesure.in — Company Search

**[Open the live website ↗](https://filesure-company-search.shiningdew256.chatgpt.site)**

The website is deployed and verified to work publicly without signing in.

### Deliverables

| Deliverable | Status |
|---|---|
| Public website | ✅ Live |
| Complete source code | ✅ [filesure-company-search.zip](sandbox:/mnt/data/filesure-company-search.zip) |
| README and deployment guide | ✅ Included |
| Public GitHub repository | ⏳ Sign-in required |

### Features implemented

- Instant search across current names, former names and company numbers.
- Typo-tolerant search with ranked results.
- Combined state and status filters.
- Expandable company details, including incorporation dates and paid-up capital.
- Responsive desktop and mobile layouts.
- Complete CSV download with spreadsheet formula protection.

### Testing completed

**All 12 automated tests passed.**

I also verified the live website at desktop, tablet and mobile widths, including the following searches.

| Test | Example | Result |
|---|---|---|
| Current name | Manthan Logistics | ✅ |
| Former name | Everline Foods | ✅ |
| Company number | U63241UP2023PTC100000 | ✅ |
| Spelling mistake | Bluepaek | ✅ |
| Combined filters | Maharashtra + Active | ✅ |
| No results and reset | Unmatched query | ✅ |
| Full CSV download | 600 records | ✅ |

### Data and maintenance

All 600 supplied records are preserved, including 424 distinct current names and 90 records containing former names. Companies sharing names remain separate using their unique company numbers.

The website identifies the dataset as fictional. The included README explains how to replace the CSV, rebuild, test and redeploy.

### One remaining step — GitHub

**Please sign in to GitHub in the browser window I opened, then reply “Done.”**

The connected GitHub integration cannot create new repositories directly. Once signed in, I can continue creating `filesure-company-search`, push the finished source code and verify the public repository URL.

The live website is already operational independently of GitHub.

## You

Should i provide you my github credentials

## ChatGPT

**No, please don’t share your GitHub password, OTP, or access token in this chat.**

Simply sign in to GitHub yourself through the browser window I opened and reply **“Done.”**

I can then continue with creating the public repository, uploading the source code and verifying the repository link.

## You

I cant type in the window as i am using mobile

## ChatGPT

No problem, Hemant. You can do this directly from your iPhone.

1. Open [Create GitHub Repository](https://github.com/new?name=filesure-company-search) in Safari.
2. Sign in to your GitHub account.
3. Set repository name to `filesure-company-search`.
4. Select **Public**.
5. Enable **Add a README file**.
6. Tap **Create repository**.
7. Send me the repository link here.

I'll then use the connected GitHub integration to upload the complete source code, provided it has access to the new repository.

**You don't need to share your credentials.**

## You

https://github.com/Hemant1745/filesure-company-search

## ChatGPT

I’ll check the repository and its current files, then upload the tested source and verify that the public copy matches the deployed build.

## ChatGPT

✅ **Successfully pushed the complete project to your public GitHub repository.**

### Final submission links

- **[Live Website](https://filesure-company-search.shiningdew256.chatgpt.site)**
- **[GitHub Repository](https://github.com/Hemant1745/filesure-company-search)**

### Verification

| Requirement | Status |
|---|---|
| Public live website | ✅ Verified |
| Public GitHub repository | ✅ Verified |
| Complete source code | ✅ Uploaded |
| All 600 companies | ✅ Included |
| Automated tests | ✅ 12/12 passed |
| Responsive design | ✅ Tested |
| README and deployment instructions | ✅ Included |
| CSV download | ✅ Verified |

The README also includes the live website link, search methodology, data assumptions and redeployment instructions.

**Your project is ready for submission.**

## You

What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

## ChatGPT

I’ll check the repository for an `ai-chats` folder and see whether I can export this conversation directly. I’ll keep the original transcript separate from any presentation notes.

## ChatGPT

Hemant, you need to submit **four things**. Two are completed, and two are pending.

## 1. Live website ✅

https://filesure-company-search.shiningdew256.chatgpt.site

## 2. Public GitHub repository ✅

https://github.com/Hemant1745/filesure-company-search

## 3. Full AI conversation ⏳

I've created the required [ai-chats folder](https://github.com/Hemant1745/filesure-company-search/tree/main/ai-chats) in your repository.

You need to do two things.

**A. Generate the chat share link**

- Open this conversation.
- Tap the three-dot menu and select **Share**, if available.
- Copy the generated link.

**B. Export the original Markdown file**

Since you're using an iPhone, I recommend using your laptop for this step.

1. Open ChatGPT in Chrome.
2. Open this exact conversation.
3. Install a trusted ChatGPT Markdown export extension.
4. Export the entire conversation as `.md`.
5. Verify that your original prompts appear in full.
6. Upload the downloaded file here.

I can then push the original file into your GitHub `ai-chats` folder. I cannot directly export this conversation myself. Their instructions specifically prohibit AI-reconstructed transcripts.

Review the conversation for sensitive information before publishing it publicly.

## 4. Project demonstration video ⏳

Record approximately five minutes while sharing your screen and explaining your project.

| Duration | What to demonstrate |
|---|---|
| 0:00–0:30 | Introduction and problem statement |
| 0:30–1:15 | Website design and user experience |
| 1:15–2:15 | Exact, former-name, number and typo searches |
| 2:15–3:00 | Filters, reset and no-result handling |
| 3:00–3:30 | CSV download and data integrity |
| 3:30–4:30 | Technical implementation and AI usage |
| 4:30–5:00 | GitHub, testing and conclusion |

**Send me the remaining instructions under “How to make it” from the assignment.** I'll prepare your complete five-minute speaking script, including exactly what to click, what to explain and how to discuss your use of AI honestly and confidently.