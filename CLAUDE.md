# Learn Python for Data

A standalone learning aid (owner, Dec 2026: "a tool that will help beginners learn and understand Python better... a set
of basic skills, some intermediate skills, and some advanced skills"; "its own standalone tool, an actual learning aid,
separate from my data engineering toolkit"). It grew out of the Data Engineering Toolkit's Python Snippets page, which
stays there as a code generator. Same branding and build style as the toolkits.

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

- `lp_data.js`: orders.csv and customers.csv, with problems on purpose ("N/A" and an empty amount, "shipped" in small
  letters, "East " with a space, customer C09 who doesn't exist). Changing them changes outputs.
- `lp_lessons.js`: the lessons. `{id, level, title, minutes, files?, learn[], why, steps[{title, text, code, error?}],
  quiz[{q, code, answer, wrong[3], explain}], exercise{task, start, hint, solution}, mistakes[], done}`. Code uses
  String.raw. Quiz code runs after the lesson's steps, in a copy of their variables; the exercise solution runs alone.
  `L.soon` lists the lessons still to write; `L.LEVELS` the three levels.
- `lp_ui.js`: hash routes (`#/` home, `#/<id>` a lesson); progress in `localStorage` `lpy.done`; questions shuffle in a
  fixed order, a wrong answer gets a nudge and the reason only after two tries; the exercise compares pasted output
  (trailing spaces and blank edge lines ignored, pandas 2 or 3 output accepted); each lesson downloads as an .ipynb.

## Written so far (Dec 2026)

Basic 1-7 and Intermediate 8 (missing values). Next, per the plan the owner agreed: converting types, group and
aggregate, merge, referential integrity, validating types, every file in a folder, errors and logging, latest row per key;
then Advanced (window functions, PySpark, watermarks, Delta MERGE, config-driven loops, APIs, tests, speed), with PySpark
lessons of their own and "See it in PySpark" where it fits.
