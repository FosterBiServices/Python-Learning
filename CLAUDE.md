# Learn Python for Data

A standalone learning aid (owner, Dec 2026: "a tool that will help beginners learn and understand Python better... a set
of basic skills, some intermediate skills, and some advanced skills"; "its own standalone tool, an actual learning aid,
separate from my data engineering toolkit"). No links to or from the Data Engineering Toolkit (owner, Dec 2026). Same
branding and build style as the toolkits.

## Rules (same as the Foster BI toolkits)

- Generic data only (orders, customers, sales). Nothing that ties back to the owner's company.
- One page, `index.html`, built from `src/parts`; never edit it by hand. Never rename or move it once published.
- No scripts from other servers (fonts are fine). Plain, short UI text. PC first, and no sideways scroll at 390px.
  Dark mode through the colour variables in base.css (`pagetest.js` checks contrast).
- The page runs no Python: Pyodide would load 10+ MB from another server. Learners run the code in Jupyter, VS Code or
  Databricks with the practice files from `lp_data.js`.
- **Every output on the page comes from running the code.** `src/tools/make_outputs.js` runs every step, question and
  exercise solution (`exec_lessons.py`) with pandas 2 (the reference: what most installs have) and pandas 3, and writes
  `lp_outputs.js`; where pandas 3 prints differently the page offers that too. It refuses to write when a quiz answer isn't
  what its code prints, a step fails, or a step marked `error` doesn't fail. Steps print explicitly (print), so plain
  Python, Jupyter and VS Code show the same thing.

## Build and check

```
node src/tools/make_outputs.js <python with pandas 2> <python with pandas 3>   # after changing a lesson or the data
python src/build.py                                                            # writes index.html
LP_PYTHONS=<py2>,<py3> node src/tests/lessonstest.js                           # lessons vs a fresh run
node src/tests/pagetest.js                                                     # the page (Playwright + Chrome)
```

## Parts

- **Own data first** (owner, Dec 2026: "when I was learning I wanted to know how to bring in my own data first... providing
  them an opportunity to read in their own data would be a huge asset"). Lesson 1 is "Bring in your own data" (working
  folder, raw strings for Windows paths, CSV and Excel with sheet_name/header, file not found, wrong separator) and holds
  the "Your data" panel: file type, path, sheet, separator, encoding, header row, pasted column names, and four roles (id,
  category, number, date) guessed from the names. Saved as `lpy.mine` (never the data). Every lesson has `own: {text,
  code}` with `{READ}` `{READ_RAW}` `{ID}` `{CAT}` `{NUM}` `{DATE}`, filled from the panel into a "Try it on your data"
  part (and the notebook download). lessonstest runs every own-data template on the practice file.
- **Your file, read in the page** (owner, Dec 2026: "I don't see where I am actually using my data"; Python in the browser
  (Pyodide, self-hosted) was offered and declined: "too risky as getting flagged"). "Open a file from your computer" in
  the Your data panel reads a CSV/text or .xlsx in the browser (`lp_own.js`; `lp_xlsx.js` is the toolkit's xlsx reader,
  copied): nothing uploaded, nothing kept (only the name and settings are saved; reopen after a reload). It fills in the
  kind, sheet (a list of the workbook's sheets), separator, encoding (strict UTF-8 else cp1252), the header row (the
  first row with the most filled cells; Excel rows keep their sheet row numbers, because pandas' header= counts every
  row; CSV blank lines are dropped first, as read_csv does), the column names, and the four roles from the data (unique
  -> id, mostly dates, mostly numbers, a text column with 2-50 values). Each lesson's "Try it on your data" then shows
  "What the page found in your file" (`facts(id)`): shape and first rows, pandas' dtype per column (`W.dtype` follows
  read_csv's defaults and its NA word list `W.NA`), missing per column and how much were NA words, values that aren't
  numbers / dates, rows and totals per category, key uniqueness, latest-row count. The learner still runs the code in
  Jupyter and compares. A value with spaces around it shows in quotes.
- Copy buttons: `codeBox` registers its code in `copies`; `copyCode` tries the clipboard API (secure pages only), then
  execCommand('copy'), then selects the code and says "press Ctrl+C" (owner's work PC refused the clipboard; the
  questions' buttons once copied "undefined"). pagetest checks every button in every lesson.
- `lp_data.js`: orders.csv and customers.csv, with problems on purpose ("N/A" and an empty amount, "shipped" in small
  letters, "East " with a space, customer C09 who doesn't exist). Changing them changes outputs.
- `orders.xlsx` (sheet Orders with a title above the column names on row 3, sheet Customers) is made by
  `src/tools/make_xlsx.py` (openpyxl, fixed zip dates so the bytes don't change) and kept base64 in `lp_outputs.js`.
- `lp_lessons.js`: the lessons, in course order. `{id, level, title, minutes, files?, learn[], why, steps[{title, text,
  code, error?, varies?}], own,`
  quiz[{q, code, answer, wrong[3], explain}], exercise{task, start, hint, solution}, mistakes[], done}`. Code uses
  String.raw; text that shows \n or \t must escape the backslash. A step with `varies` (its output depends on the
  machine, like os.getcwd()) must run, and the page shows the example given. Lessons refer to each other by title, not
  number, so the order can change. Ids stay put when lessons move (progress is kept by id). Quiz code runs after the lesson's steps, in a copy of their variables; the exercise solution runs alone.
  `L.soon` lists the lessons still to write; `L.LEVELS` the three levels.
- `exec_lessons.py` keeps ONE sys.stdout for the whole run (its target changes per step), as a notebook does: a logger
  set up with stream=sys.stdout in one step still prints in the next (redirect_stdout per step lost those lines).
- Own-data tokens: `{READ}` (import + read into df), `{READ_LINE}` (just the read line), `{READ_RAW}` (raw, everything
  as written), `{PATH}` (the path literal), `{ID}` `{CAT}` `{NUM}` `{DATE}` (column names).
- `lp_ui.js`: hash routes (`#/` home, `#/<id>` a lesson); progress in `localStorage` `lpy.done`; questions shuffle in a
  fixed order, a wrong answer gets a nudge and the reason only after two tries; the exercise compares pasted output
  (trailing spaces and blank edge lines ignored, pandas 2 or 3 output accepted); each lesson downloads as an .ipynb.

## Written so far (Dec 2026)

Basic: Bring in your own data, Look at a table, Values and types, Lists and dictionaries, Loops and conditions,
Functions, Working with text, Choosing columns and filtering rows. Intermediate (all 9): Missing values, Converting types
safely, Group and aggregate, Merge two tables, Check referential integrity, Validate data types, Every file in a folder
(makes its own exports/ folder, empties it first), Errors and logging, Keep the latest row per key. Advanced (6 of 8, all in pandas): Window functions, Incremental loads with a watermark
(writes load_state.json), One job for a list of tables, APIs: paging and retries (a pretend API function, no network;
the real requests call is named in the text), Reusable code with tests (writes my_cleaning.py; the runner puts the work
folder on sys.path as a notebook does), Speed (the timing step is `varies`). Still to write: PySpark: how it differs from
pandas, and Upsert into Delta with MERGE. Delta can't run here (Maven is blocked), so they wait for the owner's call on
how they're checked.
