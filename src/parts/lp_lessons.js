/* The lessons. Each one: what you'll learn, why it matters, worked steps (text + code), "What will this print?" questions,
   an exercise (task, starting code, hint, solution), common mistakes, and what you can do now. All output shown on the page
   comes from running this code (src/tools/run_lessons.py writes lp_outputs.js), never from typing it in.
   Code is written with String.raw so backslashes stay as Python wrote them. No DOM here. */
(function (root) {
  const R = String.raw;
  const L = [];

  L.push({
    id: 'r1', level: 'basic', title: 'Bring in your own data', minutes: 25, files: ['orders.csv', 'orders.xlsx'],
    learn: ['Where Python looks for a file, and how to give it the full path', 'Reading a CSV and an Excel sheet into a table (a DataFrame)', 'The errors you’ll meet first, and what each one means'],
    why: 'Everything else starts with your data in Python. The first hour usually goes on getting a file to open: the wrong folder, a Windows path, a sheet with a title above the columns. Once your own file is in, every lesson after this one has a part that runs on it.',
    steps: [
      { title: 'Where is Python looking?', text: 'A file name on its own, like "orders.csv", means “in the folder Python is working in”. os.getcwd() (get current working directory) shows which folder that is. In Jupyter it’s the folder the notebook is saved in.', code: R`import os
print(os.getcwd())`, varies: 'C:\\Users\\you\\Documents\\python-lessons' },
      { title: 'Read a CSV in that folder', text: 'pandas is the library for tables; pd is its usual short name. read_csv reads the file into a DataFrame. shape is (rows, columns): the quickest check that it worked.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.shape)
print(orders.head(3))` },
      { title: 'Windows paths and the backslash trap', text: 'In Python text, a backslash starts a special character: \\n is a new line and \\t a tab. So a Windows path can turn into something else. Put an r before the quotes (a raw string) and backslashes stay backslashes. Forward slashes work on Windows too.', code: R`print("C:\new_data\table.csv")
print(r"C:\new_data\table.csv")
print("C:/new_data/table.csv")` },
      { title: 'Check the file is there', text: 'Path from pathlib joins folder and file names for you. exists() says whether the file is really there, before pandas fails on it.', code: R`from pathlib import Path

folder = Path(".")
print((folder / "orders.csv").exists())
print((folder / "ordrs.csv").exists())` },
      { title: 'An Excel sheet', text: 'read_excel reads one sheet. sheet_name picks it. Exports often have a title above the column names: header says which row holds them, counting from 0, so header=2 means row 3 in Excel.', code: R`orders_x = pd.read_excel("orders.xlsx", sheet_name="Orders", header=2)
print(orders_x.shape)
print(list(orders_x.columns))
customers = pd.read_excel("orders.xlsx", sheet_name="Customers")
print(customers.shape)` },
      { title: 'File not found', text: 'The most common first error. Check the spelling, the extension and the folder from step 1. The last line names the file Python looked for.', code: R`pd.read_csv("ordrs.csv")`, error: true },
      { title: 'The wrong separator', text: 'No error, but everything lands in one column. If shape says 1 column, the file uses another separator: try sep=";" or sep="\\t". (A UnicodeDecodeError means another kind of problem: try encoding="cp1252", the usual Windows encoding.)', code: R`wrong = pd.read_csv("orders.csv", sep=";")
print(wrong.shape)
print(wrong.columns[0])` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(pd.read_excel("orders.xlsx", sheet_name="Customers").shape)`, answer: '(5, 4)', wrong: ['(4, 5)', '(6, 4)', '(5, 6)'], explain: 'Five customers (the header row isn’t counted) and four columns.' },
      { q: 'What does this print?', code: R`print(pd.read_excel("orders.xlsx", sheet_name="Orders").columns[0])`, answer: 'Orders export', wrong: ['order_id', 'Orders', 'Unnamed: 0'], explain: 'Without header=2, pandas takes the first row, the title, as the column names.' },
      { q: 'What does this print?', code: R`print(r"C:\temp" == "C:\\temp")`, answer: 'True', wrong: ['False', 'An error', 'C:\\temp'], explain: 'Two ways to write the same text: a raw string, or a doubled backslash.' }
    ],
    exercise: { task: 'Read the Orders sheet of orders.xlsx so the column names are right, and print its shape and its first column name.', start: R`import pandas as pd

`, hint: 'read_excel with sheet_name="Orders". The column names are on row 3 in Excel, which is header=2.', solution: R`import pandas as pd

orders = pd.read_excel("orders.xlsx", sheet_name="Orders", header=2)
print(orders.shape)
print(orders.columns[0])` },
    own: { text: 'Set up your file in “Your data” above, then run this: it reads your file and shows its size and first rows. If it fails, the last line of the error tells you which of the problems above it is.', code: '{READ}\nprint(df.shape)\nprint(df.head())' },
    mistakes: ['A plain Windows path in quotes: \\n or \\t inside it turns into a new line or a tab. Use r"…" or forward slashes.', 'A file name without the folder when the file isn’t where Python is looking.', 'Reading a sheet with a title above the columns without header=: the title becomes the column name.', 'Not checking shape: one column means the wrong separator.'],
    done: 'You can read your own CSV or Excel file into pandas, wherever it is, and you know the first errors and their fixes.'
  });

  L.push({
    id: 'b6', level: 'basic', title: 'Look at a table', minutes: 25, files: ['orders.csv', 'customers.csv'],
    learn: ['Shape, first rows and columns', 'dtypes: what pandas made of each column', 'A column is a Series: sum, count, value_counts'],
    why: 'Before you change anything, look. Most mistakes later (a wrong total, a merge that finds nothing) were visible in the first five minutes: a column read as text, a value with a space after it.',
    steps: [
      { title: 'Read the file', text: 'As in lesson 1: read the file into a DataFrame, then check its shape (rows, columns).', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.shape)` },
      { title: 'The first rows', text: 'head(n) shows the first n rows. The numbers on the left are the index: pandas’ own row labels, starting at 0. NaN means a missing value.', code: R`print(orders.head(5))` },
      { title: 'Columns and their types', text: 'dtypes shows what pandas made of each column. int64 is whole numbers, float64 decimals, object (or str in pandas 3) means text. amount is float64 even though the file had N/A in it: pandas turned that into NaN.', code: R`print(list(orders.columns))
print(orders.dtypes)` },
      { title: 'A column is a Series', text: 'orders["amount"] is one column. Its methods work on every value at once: no loop needed. sum() skips missing values; value_counts() counts each distinct value.', code: R`print(orders["amount"].sum())
print(orders["status"].value_counts())` },
      { title: 'Look for surprises', text: 'unique() lists the distinct values. Look closely: "East " with a space and "shipped" in small letters are different values to pandas.', code: R`print(orders["region"].unique().tolist())
print(orders["status"].unique().tolist())
print(orders["region"].nunique(), "regions")` }
    ],
    quiz: [
      { q: 'How many rows and columns does orders.csv have?', code: R`print(orders.shape)`, answer: '(10, 6)', wrong: ['(6, 10)', '(11, 6)', '10'], explain: 'shape is (rows, columns); the header row isn’t counted.' },
      { q: 'How many different regions does pandas count?', code: R`print(orders["region"].nunique())`, answer: '5', wrong: ['4', '3', '10'], explain: 'East, West, North, South, and "East " with a space after it: pandas counts it as a fifth region.' },
      { q: 'How many orders have status "Shipped" exactly?', code: R`print((orders["status"] == "Shipped").sum())`, answer: '4', wrong: ['5', '3', '10'], explain: 'Order 1005 is "shipped" in small letters, so it doesn’t match.' }
    ],
    exercise: { task: 'Read customers.csv. Print how many rows it has, then how many customers are in each tier.', start: R`import pandas as pd

customers = pd.read_csv("customers.csv")
`, hint: 'len(customers) is the number of rows. customers["tier"].value_counts() counts each tier.', solution: R`import pandas as pd

customers = pd.read_csv("customers.csv")
print(len(customers))
print(customers["tier"].value_counts())` },
    own: { text: "Look at your own table the same way: the types pandas chose, and the values in your category column. Look for spellings that should be the same.", code: "{READ}\nprint(df.dtypes)\nprint(df[{CAT}].value_counts())\nprint(df[{CAT}].unique().tolist()[:20])" },
    mistakes: ['Not looking at dtypes: an amount column read as text won’t add up.', 'Trusting that a value is clean: print unique() for the columns you group or match on.', 'Thinking NaN is zero: it means missing, and sum() just skips it.'],
    done: 'You can read a file, look at its shape, columns and types, and spot odd values.'
  });

  L.push({
    id: 'b1', level: 'basic', title: 'Values and types', minutes: 15,
    learn: ['The five kinds of value you’ll meet most: whole numbers, decimals, text, true/false and None', 'Why "1001" (text) and 1001 (a number) are not equal', 'How to convert from one type to another, and what happens when you can’t'],
    why: 'Almost every data problem starts here. Files arrive as text, so a column of ids or amounts can look like numbers and still be text. Knowing which type you have is how you avoid totals that join text together, or keys that never match.',
    steps: [
      { title: 'Every value has a type', text: 'A name on the left, = , then a value: that stores the value under the name (a variable). type() tells you what kind of value it is. int is a whole number, float a number with decimals, str text, bool True or False, and None means “no value”.', code: R`order_id = 1001
amount = 250.0
status = "Shipped"
is_paid = True
discount = None
print(type(order_id), type(amount), type(status), type(is_paid), type(discount))` },
      { title: 'Text that looks like a number is still text', text: 'Quotes make text. Python doesn’t guess: "1001" and 1001 are different values, and comparing them gives False without any error. + joins text but adds numbers.', code: R`from_file = "1001"
print(from_file == 1001)
print(int(from_file) == 1001)
print("10" + "5", 10 + 5)` },
      { title: 'Converting between types', text: 'int(), float() and str() convert a value. They work when the text really is a number.', code: R`print(float("80.50"))
print(int("42") + 1)
print(str(1001) + "-A")` },
      { title: 'When a conversion fails', text: 'Text that isn’t a number stops the program with an error. The last line of the error says what went wrong: read it first. (The lesson Converting types safely shows how to convert a whole column without stopping.)', code: R`int("N/A")`, error: true },
      { title: 'Decimals aren’t exact', text: 'Computers store decimals in binary, so some can’t be stored exactly. Round money before you show it or compare it.', code: R`print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
print(round(0.1 + 0.2, 2) == 0.3)` },
      { title: 'None means “no value”', text: 'None isn’t zero and isn’t empty text. Check for it with “is None”.', code: R`discount = None
print(discount is None)
print(discount == 0)` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print("3" + "4")`, answer: '34', wrong: ['7', 'An error', '3 4'], explain: 'Both are text (in quotes), so + joins them.' },
      { q: 'What does this print?', code: R`print(type(2.0))`, answer: "<class 'float'>", wrong: ["<class 'int'>", "<class 'str'>", '2'], explain: 'A number with a decimal point is a float, even when the decimal part is 0.' },
      { q: 'What does this print?', code: R`x = "12"
print(x * 2)`, answer: '1212', wrong: ['24', 'An error', '12 12'], explain: 'Text times a number repeats the text. Convert first: int(x) * 2 is 24.' }
    ],
    exercise: { task: 'A file gave you the quantity and the price as text. Work out the total as a number, rounded to 2 decimals, and print it.', start: R`qty = "3"
price = "19.99"
# total = ...
`, hint: 'Convert each value first: int() for the quantity, float() for the price. Then multiply and round(…, 2).', solution: R`qty = "3"
price = "19.99"
total = int(qty) * float(price)
print(round(total, 2))` },
    own: { text: "Which of your columns did pandas read as text (object, or str in pandas 3)? An amount or a date read as text is the first thing to fix.", code: "{READ}\nprint(df.dtypes)\nprint(df[{NUM}].dtype)\nprint(df[{ID}].head().tolist())   # are your ids numbers or text? leading zeros?" },
    mistakes: ['Comparing text with a number ("1001" == 1001): it’s just False, no error, so a check quietly fails.', 'Adding text: "10" + "5" is "105".', 'Comparing decimals exactly: round them first.', 'Treating None as 0: None means there is no value at all.'],
    done: 'You can tell what type a value is, convert it, and spot the text-versus-number problem before it bites.'
  });

  L.push({
    id: 'b2', level: 'basic', title: 'Lists and dictionaries', minutes: 15,
    learn: ['Lists: items in order, such as the columns to keep', 'Dictionaries: names mapped to values, such as a load’s settings', 'Lists of dictionaries: how rows and config tables look in Python'],
    why: 'Data engineering code is full of both. A list says which columns or tables; a dictionary holds settings (a source path, a key, a load type) so the code itself doesn’t change from one table to the next.',
    steps: [
      { title: 'A list holds items in order', text: 'Square brackets make a list. Positions start at 0, and -1 is the last item. len() counts the items; append() adds one at the end.', code: R`columns = ["order_id", "customer_id", "amount"]
print(columns[0])
print(columns[-1])
print(len(columns))
columns.append("status")
print(columns)` },
      { title: 'Is it in the list?', text: '“in” checks whether a value is there. You’ll use it to check a file has the columns you need before you use them.', code: R`print("amount" in columns)
print("region" in columns)
needed = ["order_id", "region"]
missing = [c for c in needed if c not in columns]
print("Missing:", missing)` },
      { title: 'A dictionary maps names to values', text: 'Curly brackets make a dictionary of key: value pairs. Look a value up by its key, change it the same way. get() gives a default instead of an error when the key isn’t there.', code: R`config = {"source": "orders.csv", "key": "order_id", "load_type": "full"}
print(config["key"])
config["load_type"] = "incremental"
print(config)
print(config.get("schedule", "not set"))` },
      { title: 'A key that isn’t there', text: 'Square brackets with a missing key stop with a KeyError. Use get() when the key may be missing.', code: R`config["schedule"]`, error: true },
      { title: 'A list of dictionaries', text: 'Each dictionary is one item with named parts, like a row. This is how a config of several tables looks.', code: R`tables = [
    {"name": "orders", "key": "order_id"},
    {"name": "customers", "key": "customer_id"},
]
print(len(tables))
print(tables[1]["key"])` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`cols = ["a", "b", "c"]
print(cols[1])`, answer: 'b', wrong: ['a', 'c', '1'], explain: 'Positions start at 0, so [1] is the second item.' },
      { q: 'What does this print?', code: R`d = {"x": 1}
d["y"] = 2
print(len(d))`, answer: '2', wrong: ['1', '3', 'An error'], explain: 'Setting a new key adds it, so there are two pairs.' },
      { q: 'What does this print?', code: R`print({"a": 1}.get("b", 0))`, answer: '0', wrong: ['None', 'An error', '1'], explain: 'get() returns the default (0) when the key isn’t there.' }
    ],
    exercise: { task: 'Add "region" to the list of columns, then print how many columns there are, and whether "amount" is one of them.', start: R`columns = ["order_id", "amount", "status"]
`, hint: 'append() adds to a list, len() counts, and "amount" in columns is True or False.', solution: R`columns = ["order_id", "amount", "status"]
columns.append("region")
print(len(columns))
print("amount" in columns)` },
    own: { text: "Your columns as a list, a check that the ones you need are there, and one row as a dictionary.", code: "{READ}\ncolumns = list(df.columns)\nprint(len(columns), \"columns\")\nneeded = [{ID}, {NUM}]\nprint(\"Missing:\", [c for c in needed if c not in columns])\nfirst_row = df.iloc[0].to_dict()   # one row as a dictionary\nprint(first_row)" },
    mistakes: ['Counting from 1: the first item is [0].', 'Looking up a key that may be missing with [ ]: use get().', 'Changing a list inside a loop over the same list.'],
    done: 'You can hold columns in a list, settings in a dictionary, and check something is there before you use it.'
  });

  L.push({
    id: 'b3', level: 'basic', title: 'Loops and conditions', minutes: 20,
    learn: ['for: do the same thing for every item in a list', 'if / elif / else: do different things depending on a value', 'Counting and adding up inside a loop'],
    why: 'Loading every table in a list, checking every file in a folder, retrying a call: all loops. In pandas you rarely loop over rows (a whole column changes at once: see Choosing columns and filtering rows), but you loop over files, tables and columns all the time.',
    steps: [
      { title: 'for: once per item', text: 'The indented lines run once for every item, with the name (table) holding the current item. Indentation (4 spaces) is how Python knows which lines are inside the loop.', code: R`tables = ["orders", "customers", "products"]
for table in tables:
    print("Loading", table)
print("Done")` },
      { title: 'if / elif / else', text: 'Python checks each condition in order and runs the first one that is True. elif means “else if”. Comparisons: == equal, != not equal, > < >= <=.', code: R`amount = 1200.0
if amount >= 1000:
    size = "large"
elif amount >= 100:
    size = "medium"
else:
    size = "small"
print(size)` },
      { title: 'A loop that counts', text: 'Start a counter at 0 before the loop and add to it inside. += 1 means “add 1 to it”.', code: R`amounts = [250.0, 80.5, 1200.0, 45.0, 310.25]
large = 0
total = 0
for a in amounts:
    total += a
    if a >= 300:
        large += 1
print(large, "of", len(amounts), "orders are 300 or more")
print("Total:", total)` },
      { title: 'Numbering, and looping over a dictionary', text: 'enumerate() gives a number with each item. items() gives each key and value of a dictionary.', code: R`for i, table in enumerate(tables, start=1):
    print(i, table)
row_counts = {"orders": 10, "customers": 5}
for name, n in row_counts.items():
    print(name, "has", n, "rows")` },
      { title: 'Stopping early', text: 'break leaves the loop; continue skips to the next item. Here: skip empty names, stop at the first table that isn’t ready.', code: R`ready = {"orders": True, "": True, "customers": False, "products": True}
for name, ok in ready.items():
    if name == "":
        continue
    if not ok:
        print("Stopping:", name, "isn't ready")
        break
    print("Loading", name)` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`for i in range(3):
    print(i)`, answer: '0\n1\n2', wrong: ['1\n2\n3', '0\n1\n2\n3', '3'], explain: 'range(3) is 0, 1, 2: three numbers, starting at 0.' },
      { q: 'What does this print?', code: R`total = 0
for n in [1, 2, 3]:
    total += n
print(total)`, answer: '6', wrong: ['3', '123', '0'], explain: 'Each pass adds the number: 1 + 2 + 3.' },
      { q: 'What does this print?', code: R`x = 50
if x > 100:
    print("big")
elif x > 10:
    print("medium")
else:
    print("small")`, answer: 'medium', wrong: ['big', 'small', 'medium\nsmall'], explain: '50 isn’t over 100, but it is over 10; only the first true branch runs.' }
    ],
    exercise: { task: 'Count how many orders are "Shipped" and print the number.', start: R`statuses = ["Shipped", "Open", "Shipped", "Cancelled", "Shipped"]
`, hint: 'Start shipped = 0, loop over statuses, and add 1 when the status == "Shipped".', solution: R`statuses = ["Shipped", "Open", "Shipped", "Cancelled", "Shipped"]
shipped = 0
for s in statuses:
    if s == "Shipped":
        shipped += 1
print(shipped)` },
    own: { text: "A loop over your columns: which ones have missing values, and how many.", code: "{READ}\nfor col in df.columns:\n    missing = df[col].isna().sum()\n    if missing > 0:\n        print(col, \"has\", missing, \"missing value(s)\")\nprint(\"Checked\", len(df.columns), \"columns\")" },
    mistakes: ['Wrong indentation: a line not indented runs once, after the loop.', 'Using = (set) instead of == (compare) in an if.', 'Forgetting to start the counter at 0 before the loop.', 'Looping over pandas rows one by one: slow and rarely needed.'],
    done: 'You can repeat work for a list of things, choose what to do with if, and count as you go.'
  });

  L.push({
    id: 'b4', level: 'basic', title: 'Functions', minutes: 20,
    learn: ['def: give a piece of code a name and reuse it', 'Parameters, default values and return', 'Why return is not the same as print'],
    why: 'The moment you copy the same lines twice, make a function. A function for cleaning column names or checking a table is written once, tested once, and used for every file.',
    steps: [
      { title: 'def, parameters, return', text: 'def names the function; the names in brackets are its parameters (the inputs). return sends a value back to whoever called it.', code: R`def add_tax(amount, rate):
    return amount * (1 + rate)

print(add_tax(100, 0.2))` },
      { title: 'Default values and a docstring', text: 'A parameter with = has a default, so you can leave it out. The text in triple quotes (a docstring) says what the function does: write one for every function.', code: R`def add_tax(amount, rate=0.2):
    """The amount with tax added, rounded to cents. rate 0.2 means 20%."""
    return round(amount * (1 + rate), 2)

print(add_tax(80.5))
print(add_tax(80.5, rate=0.05))` },
      { title: 'return, not print', text: 'print only shows a value. A function that prints and doesn’t return gives back None, so nothing is left to use.', code: R`def clean(text):
    print(text.strip())

result = clean("  East ")
print(result)` },
      { title: 'A function you’ll reuse', text: 'One function to tidy column names, used in a loop. Each line of the function does one small thing (Working with text explains them).', code: R`def clean_column_name(name):
    """ "Order ID " -> "order_id" """
    return name.strip().lower().replace(" ", "_")

for c in ["Order ID", " Customer Name", "AMOUNT"]:
    print(clean_column_name(c))` },
      { title: 'A function that checks', text: 'Functions can return True/False, or a list of problems. This one says which required columns are missing.', code: R`def missing_columns(have, need):
    """The names in need that aren't in have."""
    return [c for c in need if c not in have]

print(missing_columns(["order_id", "amount"], ["order_id", "region", "amount"]))
print(missing_columns(["a", "b"], ["a"]))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`def double(x):
    return x * 2

print(double(4))`, answer: '8', wrong: ['4', '44', 'None'], explain: 'The function returns 4 * 2.' },
      { q: 'What does this print?', code: R`def show(x):
    print(x)

y = show(3)
print(y)`, answer: '3\nNone', wrong: ['3\n3', '3', 'None'], explain: 'show prints 3 but returns nothing, so y is None.' },
      { q: 'What does this print?', code: R`def total(a, b=10):
    return a + b

print(total(1))`, answer: '11', wrong: ['1', 'An error', '10'], explain: 'b wasn’t given, so it uses its default of 10.' }
    ],
    exercise: { task: 'Write a function pct(part, whole) that returns part as a percentage of whole, rounded to 1 decimal. Then print pct(3, 8).', start: R`def pct(part, whole):
    ...

print(pct(3, 8))
`, hint: 'A percentage is part / whole * 100. Wrap it in round(…, 1) and return it.', solution: R`def pct(part, whole):
    """part as a percentage of whole, to 1 decimal."""
    return round(part / whole * 100, 1)

print(pct(3, 8))` },
    own: { text: "Your column names, tidied by a function you wrote. (After this, use the new names in your code.)", code: "{READ}\n\ndef clean_column_name(name):\n    \"\"\" \"Order ID \" -> \"order_id\" \"\"\"\n    return str(name).strip().lower().replace(\" \", \"_\")\n\ndf.columns = [clean_column_name(c) for c in df.columns]\nprint(list(df.columns))" },
    mistakes: ['Printing instead of returning: the caller gets None.', 'Forgetting the brackets: add_tax is the function, add_tax(100) runs it.', 'A function that does five things: split it so each part can be checked.'],
    done: 'You can wrap code in a function with inputs and a result, and reuse it.'
  });

  L.push({
    id: 'b5', level: 'basic', title: 'Working with text', minutes: 20,
    learn: ['Cleaning text: strip, lower, upper, title, replace', 'f-strings: putting values into text', 'Splitting and joining, and checking how text starts or ends'],
    why: 'Most messy data is messy text: a trailing space, "shipped" in small letters, a name in one column that should be two. These few methods fix most of it.',
    steps: [
      { title: 'Cleaning methods', text: 'A method is a function that belongs to a value: value.method(). Text methods return new text; the original doesn’t change. repr() shows the quotes, so spaces are visible.', code: R`region = "  east "
print(repr(region))
print(repr(region.strip()))
print(region.strip().title())
print("Order ID".lower().replace(" ", "_"))` },
      { title: 'Same word, different spelling', text: 'Text comparison is exact: capitals and spaces count. Compare cleaned versions when the meaning is the same.', code: R`print("Shipped" == "shipped")
print("Shipped".lower() == "shipped".lower())
print("East " == "East")
print("East ".strip() == "East")` },
      { title: 'f-strings', text: 'An f before the quotes lets you put values inside { }. After a colon you can format: ,.2f means thousands separators and 2 decimals.', code: R`table = "orders"
rows = 10
print(f"Loaded {rows} rows into {table}")
amount = 1234.5
print(f"Total: {amount:,.2f}")
print(f"{0.256:.1%} of orders")` },
      { title: 'split and join', text: 'split() cuts text into a list at a separator; join() glues a list back together with one.', code: R`name = "Lee, Avery"
last, first = name.split(", ")
print(first, last)
print(" | ".join(["orders", "customers"]))
print("2026-01-05".split("-"))` },
      { title: 'Starts with, ends with, contains', text: 'Handy for picking files: only the order files, only CSVs.', code: R`files = ["orders_2026_01.csv", "customers.csv", "orders_2026_02.csv", "orders_notes.txt"]
for f in files:
    if f.startswith("orders_") and f.endswith(".csv"):
        print(f)
print("2026" in files[0])` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(repr("  a b ".strip()))`, answer: "'a b'", wrong: ["'ab'", "'  a b'", "'a b '"], explain: 'strip() removes spaces at the start and end only, not in the middle.' },
      { q: 'What does this print?', code: R`print("A-B-C".split("-"))`, answer: "['A', 'B', 'C']", wrong: ['A B C', "['A-B-C']", 'ABC'], explain: 'split gives a list of the pieces between the separators.' },
      { q: 'What does this print?', code: R`n = 3
print(f"{n} rows")`, answer: '3 rows', wrong: ['{n} rows', 'n rows', 'An error'], explain: 'The f makes Python fill in {n} with the value of n.' }
    ],
    exercise: { task: 'Turn the header " Total Amount ($) " into total_amount and print it.', start: R`header = " Total Amount ($) "
`, hint: 'strip() the outside spaces, lower() it, replace() the " ($)" with nothing, then replace the remaining space with _.', solution: R`header = " Total Amount ($) "
clean = header.strip().lower().replace(" ($)", "").replace(" ", "_")
print(clean)` },
    own: { text: "Your category column, cleaned: how many values have spaces around them, and how the counts change once spaces and capitals are gone.", code: "{READ}\ntext = df[{CAT}].astype(str)\nprint((text != text.str.strip()).sum(), \"value(s) with spaces around them\")\nprint(text.value_counts().head(10))\nprint(text.str.strip().str.lower().value_counts().head(10))" },
    mistakes: ['Expecting a method to change the original: name.strip() returns a new value; assign it (name = name.strip()).', 'Comparing text without cleaning it first.', 'Forgetting the f in an f-string: you get {n} printed.'],
    done: 'You can clean text, compare it safely, and build messages with f-strings.'
  });

  L.push({
    id: 'b7', level: 'basic', title: 'Choosing columns and filtering rows', minutes: 25, files: ['orders.csv'],
    learn: ['Choosing columns with a list', 'Filtering rows with a condition, and combining conditions with & and |', 'isin, sorting, and counting what a filter kept'],
    why: 'Filtering is the most common thing you’ll do: only the open orders, only this month, only one region. A condition makes a True/False for every row at once, and pandas keeps the True ones.',
    steps: [
      { title: 'Choose columns', text: 'A list of names inside [ ] gives a new DataFrame with just those columns, in that order. Note the double brackets: the outer ones are pandas’, the inner ones make the list.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
small = orders[["order_id", "amount"]]
print(small.head(3))` },
      { title: 'A condition is a column of True / False', text: 'Comparing a column gives True or False for every row. Put that inside [ ] and only the True rows stay.', code: R`is_big = orders["amount"] >= 300
print(is_big.tolist())
big = orders[is_big]
print(big[["order_id", "amount"]])` },
      { title: 'Two conditions: & and |', text: '& means both, | means either. Each condition needs its own brackets. Order 1007 is missing here: its region is "East " with a space (see Working with text).', code: R`east_big = orders[(orders["region"] == "East") & (orders["amount"] >= 100)]
print(east_big["order_id"].tolist())
print(len(east_big), "rows")` },
      { title: 'and/or don’t work on columns', text: 'Python’s own and / or ask “is this whole column true?”, which has no answer, so pandas stops with an error. Use & and | with brackets.', code: R`orders[orders["region"] == "East" and orders["amount"] >= 100]`, error: true },
      { title: 'isin and sort', text: 'isin keeps rows whose value is in a list. sort_values sorts; ascending=False puts the biggest first.', code: R`open_or_cancelled = orders[orders["status"].isin(["Open", "Cancelled"])]
print(open_or_cancelled["order_id"].tolist())
print(orders.sort_values("amount", ascending=False)[["order_id", "amount"]].head(3))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(orders[orders["amount"] < 100]))`, answer: '4', wrong: ['3', '6', '2'], explain: '80.50, 45.00, 99.99 and 15.00. The two missing amounts aren’t less than 100: a comparison with NaN is False.' },
      { q: 'What does this print?', code: R`print(len(orders[orders["region"].str.strip() == "East"]))`, answer: '4', wrong: ['3', '5', '1'], explain: 'With the spaces stripped, order 1007 counts as East too.' },
      { q: 'What does this print?', code: R`print(orders[orders["status"] != "Shipped"]["order_id"].tolist()[:2])`, answer: '[1002, 1004]', wrong: ['[1001, 1003]', '[1002, 1005]', '[1004, 1006]'], explain: 'The first two rows whose status isn’t exactly "Shipped".' }
    ],
    exercise: { task: 'Print the order_id of every West order with an amount over 50, as a list.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'Two conditions joined with &, each in brackets. Then ["order_id"].tolist().', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
west = orders[(orders["region"] == "West") & (orders["amount"] > 50)]
print(west["order_id"].tolist())` },
    own: { text: "Filter your own table: rows above the middle value of your number column, and the rows for one value of your category.", code: "{READ}\nbig = df[df[{NUM}] > df[{NUM}].median()]\nprint(len(big), \"rows above the median of\", {NUM})\nfirst_value = df[{CAT}].dropna().iloc[0]\nprint(first_value, \":\", len(df[df[{CAT}] == first_value]), \"rows\")" },
    mistakes: ['and / or instead of & / | (an error), or & without brackets around each condition (a confusing error).', 'Single brackets for several columns: orders["a", "b"] fails; use orders[["a", "b"]].', 'Forgetting that missing values never pass a comparison.', 'Changing a filtered copy and expecting the original to change.'],
    done: 'You can keep the columns and rows you need, and check how many a filter kept.'
  });

  L.push({
    id: 'i8', level: 'intermediate', title: 'Missing values (and the N/A trap)', minutes: 25, files: ['orders.csv'],
    learn: ['What pandas counts as missing, and how to count it', 'The trap: pandas turns "N/A", "NA" and "null" into missing by itself', 'How missing values change sums, counts and averages; filling and dropping'],
    why: 'Missing values decide whether a total is right. A blank amount and an amount that said “N/A” may mean different things to the business, but after a default read_csv you can’t tell them apart.',
    steps: [
      { title: 'Count what’s missing', text: 'isna() is True where a value is missing. sum() of True/False counts the Trues.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.isna().sum())
print(orders.loc[orders["amount"].isna(), "order_id"].tolist())` },
      { title: 'The trap: pandas decided for you', text: 'In the file, order 1004 says N/A and 1006 is empty. read_csv turned both into NaN. keep_default_na=False reads them as they are, so you can see the difference.', code: R`raw = pd.read_csv("orders.csv", keep_default_na=False)
print(raw.loc[raw["order_id"].isin([1004, 1006]), ["order_id", "amount"]])
print(raw["amount"].dtype)` },
      { title: 'Missing changes the maths', text: 'sum() and mean() skip missing values; count() counts only values that are there. So the average is over 8 orders, not 10.', code: R`print(orders["amount"].sum())
print(orders["amount"].count(), "of", len(orders))
print(round(orders["amount"].mean(), 2))` },
      { title: 'Fill or drop, on purpose', text: 'fillna gives missing values a value; dropna removes rows. Filling amounts with 0 changes the average: decide which one is true for the business.', code: R`filled = orders["amount"].fillna(0)
print(round(filled.mean(), 2))
kept = orders.dropna(subset=["amount"])
print(len(kept), "rows with an amount")` },
      { title: 'NaN isn’t equal to anything', text: 'Not even to itself. That’s why you test with isna(), never with ==.', code: R`nan = orders.loc[3, "amount"]
print(nan == nan)
print(pd.isna(nan))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(orders["amount"].isna().sum())`, answer: '2', wrong: ['1', '0', '10'], explain: 'The empty amount and the N/A: read_csv made both NaN.' },
      { q: 'What does this print?', code: R`print(len(orders.dropna()))`, answer: '8', wrong: ['10', '9', '0'], explain: 'dropna() with no subset drops any row with a missing value: the two orders with no amount.' },
      { q: 'What does this print?', code: R`print(pd.isna(None))`, answer: 'True', wrong: ['False', 'None', 'An error'], explain: 'pandas treats None as missing too.' }
    ],
    exercise: { task: 'Print the order_id of every Open order with a missing amount, as a list.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'Two conditions with &: orders["amount"].isna() and orders["status"] == "Open".', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
missing_open = orders[orders["amount"].isna() & (orders["status"] == "Open")]
print(missing_open["order_id"].tolist())` },
    own: { text: "What’s missing in your file, and which words pandas would have turned into missing for you.", code: "{READ}\nprint(df.isna().sum())\n\n{READ_RAW}\nfor col in raw.columns:\n    words = raw[col].astype(str).str.strip().str.upper()\n    n = words.isin([\"N/A\", \"NA\", \"NULL\", \"NONE\", \"NAN\", \"-\"]).sum()\n    if n:\n        print(col, \":\", n, \"placeholder value(s) in the file\")" },
    mistakes: ['Trusting the default read: "N/A", "NA", "null" and a few others silently become missing.', 'Testing with == NaN: it’s always False.', 'Filling with 0 without thinking: it changes averages and counts.', 'Forgetting that the average only covers values that are there.'],
    done: 'You can find missing values, see what the file really held, and choose how to treat them.'
  });

  L.push({
    id: 'i9', level: 'intermediate', title: 'Converting types safely', minutes: 25, files: ['orders.csv'],
    learn: ['Reading everything as text first, so nothing is changed behind your back', 'to_numeric and to_datetime with errors="coerce", and counting what didn’t convert', 'Numbers written with $ , % or brackets; whole numbers with gaps (Int64)'],
    why: 'Converting is where data quietly goes missing. A conversion that stops at the first bad value is annoying; one that turns bad values into blanks without telling you is worse. The safe way converts everything it can and counts the rest.',
    steps: [
      { title: 'Read everything as text', text: 'dtype=str keeps every value exactly as it was in the file, and keep_default_na=False stops pandas turning “N/A” into a blank. Now you decide what each column becomes.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv", dtype=str, keep_default_na=False)
print(orders["amount"].tolist())` },
      { title: 'Converting can stop at the first bad value', text: 'to_numeric on its own stops with an error at the first value that isn’t a number, here the "N/A".', code: R`pd.to_numeric(orders["amount"])`, error: true },
      { title: 'Convert what you can, count the rest', text: 'errors="coerce" makes a value it can’t read empty (NaN) instead of stopping. Then compare with the original: a value that was there but is now empty didn’t convert. That count is the important part.', code: R`amount = pd.to_numeric(orders["amount"], errors="coerce")
failed = amount.isna() & (orders["amount"].str.strip() != "")
print(amount.sum())
print(failed.sum(), "value(s) couldn't be read:", orders.loc[failed, "amount"].tolist())` },
      { title: 'Numbers with symbols', text: 'Remove what isn’t part of the number first. replace with regex=True uses a pattern: [$,%] means “any of these characters”, and the second line turns (15.00) into -15.00, the accounting way of writing a negative.', code: R`prices = pd.Series(["$1,250.50", "80", "(15.00)", "12%"])
clean = prices.str.replace(r"[$,%]", "", regex=True).str.replace(r"^\((.*)\)$", r"-\1", regex=True)
print(clean.tolist())
print(pd.to_numeric(clean, errors="coerce").tolist())` },
      { title: 'Dates', text: 'to_datetime turns text into dates you can sort, compare and take parts from. format="mixed" (pandas 2 and later) reads each value on its own, so different formats in one column work.', code: R`dates = pd.to_datetime(orders["order_date"], errors="coerce")
print(dates.min(), "to", dates.max())
mixed = pd.Series(["2026-01-05", "1/7/2026", "Jan 9, 2026"])
print(pd.to_datetime(mixed, format="mixed").dt.strftime("%Y-%m-%d").tolist())` },
      { title: 'Whole numbers with gaps', text: 'A normal whole-number column can’t hold a missing value, so pandas makes it decimals (3.0). The Int64 type (capital I) keeps whole numbers and allows missing ones (<NA>).', code: R`qty = pd.to_numeric(pd.Series(["3", "", "5"]), errors="coerce")
print(qty.tolist())
print(qty.astype("Int64").tolist())` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(pd.to_numeric(pd.Series(["1", "x", "2.5"]), errors="coerce").isna().sum())`, answer: '1', wrong: ['0', '2', 'An error'], explain: 'Only "x" can’t be read; it becomes NaN.' },
      { q: 'What does this print?', code: R`print(pd.to_datetime("2026-02-30", errors="coerce"))`, answer: 'NaT', wrong: ['2026-03-02 00:00:00', 'An error', 'None'], explain: 'There is no 30 February; with coerce it becomes NaT, “not a time”, the date version of NaN.' },
      { q: 'What does this print?', code: R`print(pd.to_numeric(pd.Series(["1,000"]), errors="coerce").tolist())`, answer: '[nan]', wrong: ['[1000.0]', '[1.0]', "['1,000']"], explain: 'The comma isn’t part of a number to pandas. Remove it first, as in step 4.' }
    ],
    exercise: { task: 'orders is read as text. Turn amount into numbers, then print the total rounded to 2 decimals, and how many non-empty values couldn’t be read.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv", dtype=str, keep_default_na=False)
`, hint: 'pd.to_numeric(..., errors="coerce"), then round(….sum(), 2). Failed = now empty, but not empty in the file.', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv", dtype=str, keep_default_na=False)
amount = pd.to_numeric(orders["amount"], errors="coerce")
print(round(amount.sum(), 2))
print((amount.isna() & (orders["amount"] != "")).sum())` },
    own: { text: 'Convert your number and date columns safely, and see how many values didn’t make it.', code: '{READ}\nnum_text = df[{NUM}].astype(str).str.strip()\nnum = pd.to_numeric(num_text.str.replace(r"[$,%]", "", regex=True), errors="coerce")\nprint({NUM}, ":", (num.isna() & df[{NUM}].notna()).sum(), "value(s) aren\'t numbers")\ndates = pd.to_datetime(df[{DATE}], errors="coerce")\nprint({DATE}, ":", (dates.isna() & df[{DATE}].notna()).sum(), "value(s) aren\'t dates")\nprint(dates.min(), "to", dates.max())' },
    mistakes: ['Converting without counting: errors="coerce" hides bad values unless you compare with the original.', 'astype(float) on a column with "N/A": it stops with an error.', 'Ids as numbers: 00123 becomes 123. Keep codes as text.', 'Day and month swapped: 03/04/2026 reads both ways. Say dayfirst=True when the file is day first.'],
    done: 'You can turn text into numbers and dates without losing values silently, and say exactly which ones didn’t convert.'
  });

  L.push({
    id: 'i10', level: 'intermediate', title: 'Group and aggregate', minutes: 25, files: ['orders.csv'],
    learn: ['groupby: one row per group, like a pivot table', 'Several results at once with agg and named results', 'count versus size, and why the groups have to be clean first'],
    why: 'Totals per region, orders per customer, the average per month: this is most reporting. The maths is easy; the mistakes come from groups that should be one but aren’t, and from counting the wrong thing.',
    steps: [
      { title: 'One number per group', text: 'groupby("region") splits the rows by region; ["amount"].sum() adds up each group. Look at the result: "East " with a space is a group of its own.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.groupby("region")["amount"].sum())` },
      { title: 'Clean the groups first', text: 'Groups are only as good as the values. Strip the spaces and make the capitals the same, then group again.', code: R`orders["region"] = orders["region"].str.strip()
orders["status"] = orders["status"].str.title()
print(orders.groupby("region")["amount"].sum())
print(orders.groupby("status").size())` },
      { title: 'Several results with agg', text: 'agg works out several results per group. Each one reads name=(column, what to do). reset_index() turns the groups back into an ordinary column.', code: R`summary = (orders.groupby("region")
           .agg(orders=("order_id", "count"),
                total=("amount", "sum"),
                average=("amount", "mean"),
                customers=("customer_id", "nunique"))
           .reset_index())
print(summary.round(2))` },
      { title: 'count or size?', text: 'size counts rows. count counts values that are there, so missing amounts aren’t counted. West has 3 orders but only 2 amounts.', code: R`print(orders.groupby("region").size().to_dict())
print(orders.groupby("region")["amount"].count().to_dict())` },
      { title: 'Two columns, sorting and filtering groups', text: 'Group by a list of columns for one row per combination. Sort the result, or keep only some groups: that’s a filter on the summary, not on the rows.', code: R`by_two = orders.groupby(["region", "status"]).size().reset_index(name="orders")
print(by_two.head(4))
print(summary.sort_values("total", ascending=False)[["region", "total"]])
print(summary[summary["orders"] >= 3]["region"].tolist())` }
    ],
    quiz: [
      { q: 'With the spaces stripped, how many regions are there?', code: R`print(orders["region"].nunique())`, answer: '4', wrong: ['5', '3', '10'], explain: 'East, West, North and South; "East " joined East.' },
      { q: 'What does this print?', code: R`print(orders.groupby("status").size()["Shipped"])`, answer: '5', wrong: ['4', '6', '1'], explain: 'With title() "shipped" became "Shipped", so it counts too.' },
      { q: 'What does this print?', code: R`print(orders.groupby("region")["amount"].count()["North"])`, answer: '1', wrong: ['2', '0', '640.0'], explain: 'North has 2 orders, but one amount is missing, and count only counts values that are there.' }
    ],
    exercise: { task: 'Print the total amount per customer_id, biggest first, and show only the top 2.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'groupby("customer_id")["amount"].sum(), then .sort_values(ascending=False).head(2).', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
totals = orders.groupby("customer_id")["amount"].sum().sort_values(ascending=False)
print(totals.head(2))` },
    own: { text: 'Summarize your own table by your category column: rows, total and average of your number column, biggest first.', code: '{READ}\nsummary = (df.groupby({CAT}, dropna=False)\n           .agg(rows=({CAT}, "size"), total=({NUM}, "sum"), average=({NUM}, "mean"))\n           .sort_values("total", ascending=False))\nprint(summary.head(15))' },
    mistakes: ['Grouping on values that aren’t clean: "East" and "East " are two groups.', 'count when you meant size, or the other way round.', 'Rows with an empty group value vanish: pandas leaves them out unless you add dropna=False.', 'Summing a number column that was read as text: convert it first.'],
    done: 'You can summarize any table by one or more columns, with several results at once, and you know what each count means.'
  });

  L.push({
    id: 'i11', level: 'intermediate', title: 'Merge two tables', minutes: 30, files: ['orders.csv', 'customers.csv'],
    learn: ['merge: columns of two tables side by side where a key matches', 'left, inner and outer, and counting what didn’t match', 'The two traps: keys of different types, and keys that repeat'],
    why: 'Bringing the customer’s tier onto each order, the product name onto each sale: merges are everywhere, and a bad one doesn’t fail. It just leaves blanks or repeats rows, and every total after it is wrong.',
    steps: [
      { title: 'A left merge', text: 'how="left" keeps every order and adds the customer columns where customer_id matches. on names the key column, which both tables have.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
merged = orders.merge(customers, on="customer_id", how="left")
print(merged.shape)
print(merged[["order_id", "customer_id", "customer_name", "tier"]].head(4))` },
      { title: 'What didn’t match?', text: 'indicator=True adds a _merge column: both, left_only (only in orders) or right_only. Count it every time. Order 1008 is for customer C09, who isn’t in customers.', code: R`check = orders.merge(customers, on="customer_id", how="left", indicator=True)
print(check["_merge"].value_counts())
print(check.loc[check["_merge"] == "left_only", ["order_id", "customer_id"]])` },
      { title: 'left, inner, outer', text: 'inner keeps only rows that match on both sides; outer keeps everything from both. With one row per customer, a left merge has exactly as many rows as orders.', code: R`for how in ["left", "inner", "outer"]:
    print(how, len(orders.merge(customers, on="customer_id", how=how)))` },
      { title: 'Keys must be the same type', text: 'A number 1 and the text "1" are different keys. pandas refuses to merge a number column with a text column. Convert one side so they match.', code: R`a = pd.DataFrame({"id": [1, 2], "x": ["a", "b"]})
b = pd.DataFrame({"id": ["1", "2"], "y": ["c", "d"]})
a.merge(b, on="id")`, error: true },
      { title: 'Convert, then merge', text: 'astype(int) turns the text ids into numbers, and now they match. (Going the other way, astype(str), is safer for codes with leading zeros.)', code: R`b["id"] = b["id"].astype(int)
print(a.merge(b, on="id"))` },
      { title: 'A repeated key multiplies rows', text: 'If C01 were in customers twice, each of C01’s orders would come out twice, with no error. validate="many_to_one" makes pandas check there’s one row per key on the right, and stop if not.', code: R`dup = pd.concat([customers, customers[customers["customer_id"] == "C01"]])
print(len(orders.merge(dup, on="customer_id", how="left")), "rows instead of", len(orders))
orders.merge(dup, on="customer_id", how="left", validate="many_to_one")`, error: true }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(orders.merge(customers, on="customer_id", how="inner")))`, answer: '9', wrong: ['10', '5', '11'], explain: 'Every order but 1008 has a matching customer.' },
      { q: 'What does this print?', code: R`print((check["_merge"] == "left_only").sum())`, answer: '1', wrong: ['0', '2', '9'], explain: 'Only order 1008 (customer C09) has no match.' },
      { q: 'What does this print?', code: R`print(merged["tier"].isna().sum())`, answer: '1', wrong: ['0', '2', '5'], explain: 'The left merge kept order 1008 and left its customer columns empty.' }
    ],
    exercise: { task: 'Bring each order’s tier from customers, then print the total amount per tier.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
`, hint: 'merge on "customer_id" with how="left", then groupby("tier")["amount"].sum().', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
merged = orders.merge(customers, on="customer_id", how="left")
print(merged.groupby("tier")["amount"].sum())` },
    own: { text: 'Before you merge your table with anything, check its key: its type, and whether any value repeats (a repeated key multiplies rows on the other side).', code: '{READ}\nprint({ID}, "is stored as", df[{ID}].dtype)\nrepeats = df[df.duplicated(subset={ID}, keep=False)]\nprint(len(repeats), "row(s) share an id with another row")\nprint(repeats[{ID}].value_counts().head(10))' },
    mistakes: ['Not counting what didn’t match: a left merge never fails.', 'A key that repeats on the right: rows multiply and totals grow. Use validate="many_to_one".', 'Keys of different types, or with spaces and different capitals: clean and convert both sides first.', 'Two columns with the same name: pandas adds _x and _y. Use suffixes= to choose better names.'],
    done: 'You can merge two tables, choose which rows to keep, and prove the merge didn’t lose or repeat rows.'
  });

  L.push({
    id: 'i12', level: 'intermediate', title: 'Check referential integrity', minutes: 20, files: ['orders.csv', 'customers.csv'],
    learn: ['Orphans: rows whose key points at nothing', 'isin and sets for fast lookups', 'Turning a check into a step that stops a load'],
    why: 'Databases can refuse an order for a customer that doesn’t exist; files and lakes can’t. So you check: every customer_id in orders should be a customer. The ones that aren’t are orphans, and they’re why a report total doesn’t match.',
    steps: [
      { title: 'Which keys exist?', text: 'A set holds each value once and answers “is this in it?” very fast. isin asks that for every row at once.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
known = set(customers["customer_id"])
orphan = ~orders["customer_id"].isin(known)
print(orphan.sum(), "orphan(s)")
print(orders.loc[orphan, ["order_id", "customer_id"]])` },
      { title: 'The same key, written differently', text: 'A key with a space or other capitals looks like an orphan when it isn’t. Clean both sides the same way before comparing.', code: R`ids = pd.Series(["C01", "c01 ", "C02"])
print(ids.isin(known).tolist())
print(ids.str.strip().str.upper().isin(known).tolist())` },
      { title: 'Is the parent key unique?', text: 'Each customer should be in customers once. If not, a merge later repeats rows. is_unique answers in one word.', code: R`print(customers["customer_id"].is_unique)
print(customers["customer_id"].duplicated().sum(), "repeated id(s)")` },
      { title: 'Parents nothing points at', text: 'The other direction: customers with no orders. Not an error, but often worth knowing. Here every customer has an order, so the result is empty.', code: R`unused = customers[~customers["customer_id"].isin(orders["customer_id"])]
print(len(unused), "customer(s) with no orders")` },
      { title: 'Make it a check that stops', text: 'In a load, an orphan may mean the customers file is late. raise stops the run with a message that says what and how many, so whoever reads the error knows what to do.', code: R`if orphan.any():
    missing = sorted(orders.loc[orphan, "customer_id"].unique())
    raise ValueError(f"{orphan.sum()} order(s) point at customers that don't exist: {missing}")`, error: true }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(set(["C01", "C02", "C01"])))`, answer: '2', wrong: ['3', '1', 'An error'], explain: 'A set keeps each value once.' },
      { q: 'What does this print?', code: R`print(orders["customer_id"].isin(known).sum())`, answer: '9', wrong: ['10', '1', '5'], explain: 'Nine orders point at a known customer; one (C09) doesn’t.' },
      { q: 'What does this print?', code: R`print("c09" in known)`, answer: 'False', wrong: ['True', 'None', 'An error'], explain: 'C09 isn’t a customer at all, and in any case the capitals don’t match.' }
    ],
    exercise: { task: 'Print, as a list, the order_id of every order whose customer isn’t in customers.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
`, hint: 'orders[~orders["customer_id"].isin(customers["customer_id"])], then ["order_id"].tolist().', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")
orphans = orders[~orders["customer_id"].isin(customers["customer_id"])]
print(orphans["order_id"].tolist())` },
    own: { text: 'Check your own key column the way a parent table should be: unique, never empty, and the same after trimming spaces.', code: '{READ}\nkey = df[{ID}].astype(str).str.strip()\nprint("Unique:", df[{ID}].is_unique)\nprint(df[{ID}].isna().sum(), "row(s) with no id")\nprint(key.duplicated().sum(), "repeated id(s) once spaces are trimmed")' },
    mistakes: ['Comparing keys with spaces or other capitals: everything looks like an orphan.', 'Forgetting the parent key may repeat.', 'Stopping without saying which keys: put the count and examples in the error.', 'Checking against an old copy of the parent table.'],
    done: 'You can find rows that point at nothing, check a key is unique, and stop a load with a clear message.'
  });

  L.push({
    id: 'i13', level: 'intermediate', title: 'Validate data types', minutes: 30, files: ['orders.csv'],
    learn: ['Writing down what you expect from each column: a small data contract', 'Checking types, required values and allowed values with one function', 'A report you can read, with examples'],
    why: 'Files change without warning: a new column, a date in a new format, “TBC” in an amount. Checking against what you expect, every time, catches it on day one instead of in next month’s report.',
    steps: [
      { title: 'Write down what you expect', text: 'Dictionaries hold the contract: a type for each column, which ones must have a value, and the values allowed in a column.', code: R`import pandas as pd

EXPECTED = {"order_id": "whole", "customer_id": "text", "order_date": "date",
            "amount": "decimal", "status": "text", "region": "text"}
REQUIRED = ["order_id", "customer_id", "order_date", "status"]
ALLOWED = {"status": ["Shipped", "Open", "Cancelled"]}
raw = pd.read_csv("orders.csv", dtype=str, keep_default_na=False)
print(len(EXPECTED), "columns expected,", len(raw.columns), "found")` },
      { title: 'Missing and extra columns', text: 'Sets make this one line each: what you expected but didn’t get, and what arrived that you didn’t expect.', code: R`print("Missing:", sorted(set(EXPECTED) - set(raw.columns)))
print("Extra:", sorted(set(raw.columns) - set(EXPECTED)))` },
      { title: 'One function for every type', text: 'For each value that’s there, can it be read as the type? The function returns the values that can’t.', code: R`def bad_values(s, kind):
    """The non-empty values of s that can't be read as kind."""
    s = s.astype(str).str.strip()
    present = s != ""
    if kind in ("whole", "decimal"):
        n = pd.to_numeric(s, errors="coerce")
        ok = n.notna() & (n % 1 == 0) if kind == "whole" else n.notna()
    elif kind == "date":
        ok = pd.to_datetime(s, errors="coerce", format="mixed").notna()
    else:
        ok = pd.Series(True, index=s.index)
    return s[present & ~ok]

for col, kind in EXPECTED.items():
    bad = bad_values(raw[col], kind)
    print(f"{col:12} {kind:8} {len(bad)} bad  {bad.tolist()[:3]}")` },
      { title: 'Required and allowed values', text: 'Required: no empty values. Allowed: only values from the list. "shipped" isn’t allowed, because capitals count.', code: R`for col in REQUIRED:
    print(col, (raw[col].str.strip() == "").sum(), "empty")
for col, allowed in ALLOWED.items():
    wrong = raw.loc[~raw[col].isin(allowed), col]
    print(col, "not allowed:", wrong.tolist())` },
      { title: 'One report', text: 'Collect each problem as a dictionary, then make a DataFrame of them: a report you can print, save or email.', code: R`problems = []
for col, kind in EXPECTED.items():
    bad = bad_values(raw[col], kind)
    if len(bad):
        problems.append({"column": col, "problem": "not " + kind, "rows": len(bad), "examples": bad.tolist()[:3]})
for col, allowed in ALLOWED.items():
    wrong = raw.loc[~raw[col].isin(allowed), col]
    if len(wrong):
        problems.append({"column": col, "problem": "not allowed", "rows": len(wrong), "examples": wrong.tolist()[:3]})
report = pd.DataFrame(problems)
print(report.to_string(index=False))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(bad_values(pd.Series(["1", "2.5", "x", ""]), "whole")))`, answer: '2', wrong: ['1', '3', '0'], explain: '"2.5" isn’t whole and "x" isn’t a number; the empty value isn’t checked.' },
      { q: 'What does this print?', code: R`print(sorted({"a", "b"} - {"b", "c"}))`, answer: "['a']", wrong: ["['c']", "['a', 'c']", "['b']"], explain: 'The values in the first set that aren’t in the second.' },
      { q: 'What does this print?', code: R`print(len(report))`, answer: '2', wrong: ['1', '3', '6'], explain: 'Two problems: amount has "N/A", and status has "shipped".' }
    ],
    exercise: { task: 'Count how many of these values aren’t dates (empty values don’t count) and print the number.', start: R`import pandas as pd

dates = pd.Series(["2026-01-05", "2026-13-01", "", "soon", "1/7/2026"])
`, hint: 'Strip, keep the non-empty ones, then pd.to_datetime(..., errors="coerce", format="mixed") and count the NaT.', solution: R`import pandas as pd

dates = pd.Series(["2026-01-05", "2026-13-01", "", "soon", "1/7/2026"])
present = dates[dates.str.strip() != ""]
parsed = pd.to_datetime(present, errors="coerce", format="mixed")
print(parsed.isna().sum())` },
    own: { text: 'Check three of your columns against what they should be. Add the rest of your columns to EXPECTED as you go.', code: 'import pandas as pd\n\n{READ_RAW}\n\ndef bad_values(s, kind):\n    s = s.astype(str).str.strip()\n    present = s != ""\n    if kind in ("whole", "decimal"):\n        n = pd.to_numeric(s.str.replace(r"[$,%]", "", regex=True), errors="coerce")\n        ok = n.notna() & (n % 1 == 0) if kind == "whole" else n.notna()\n    elif kind == "date":\n        ok = pd.to_datetime(s, errors="coerce").notna()\n    else:\n        ok = pd.Series(True, index=s.index)\n    return s[present & ~ok]\n\nEXPECTED = {{ID}: "text", {NUM}: "decimal", {DATE}: "date"}\nfor col, kind in EXPECTED.items():\n    bad = bad_values(raw[col], kind)\n    print(col, kind, len(bad), "bad", bad.tolist()[:3])' },
    mistakes: ['Checking only the first rows: problems hide further down.', 'Treating an empty value as a type error: check required separately.', 'A report with counts but no examples: you can’t fix what you can’t see.', 'Writing the expectations inside the code: keep them in one dictionary at the top.'],
    done: 'You can write down what a file should look like and check every column against it, with a report that shows what’s wrong.'
  });

  L.push({
    id: 'i14', level: 'intermediate', title: 'Every file in a folder', minutes: 25, files: ['orders.csv'],
    learn: ['Listing files with pathlib and a pattern (glob)', 'A loop that reads each file and stacks them into one table, with the file name', 'Skipping a file that doesn’t fit, and saying so'],
    why: 'Data often arrives as a file a day, a month or a region. Loading them is a loop over files, not over rows. The important parts are knowing which file each row came from, and not letting one bad file spoil the rest.',
    steps: [
      { title: 'Make a practice folder', text: 'This splits orders.csv into one file per region in a folder called exports, plus a file that isn’t data. It empties the folder first, so you can run it again.', code: R`import pandas as pd
from pathlib import Path

orders = pd.read_csv("orders.csv")
folder = Path("exports")
folder.mkdir(exist_ok=True)
for old in folder.glob("*"):
    old.unlink()
for region, part in orders.groupby(orders["region"].str.strip()):
    part.to_csv(folder / f"orders_{region.lower()}.csv", index=False)
(folder / "readme.txt").write_text("not data")
print(sorted(p.name for p in folder.iterdir()))` },
      { title: 'List the files you want', text: 'glob finds the files matching a pattern: * stands for anything. sorted() gives the same order every time.', code: R`files = sorted(folder.glob("orders_*.csv"))
print([f.name for f in files])` },
      { title: 'Read each one and stack them', text: 'Read every file into a list, add the file name as a column, then concat puts them one under the other. ignore_index=True numbers the rows again from 0.', code: R`parts = []
for f in files:
    df = pd.read_csv(f)
    df["source_file"] = f.name
    parts.append(df)
    print(f.name, len(df), "row(s)")
combined = pd.concat(parts, ignore_index=True)
print(combined.shape)` },
      { title: 'Check nothing was lost', text: 'The rows in all the files should add up to the rows in the result. Rows per file shows where each one came from.', code: R`print(sum(len(p) for p in parts) == len(combined))
print(combined["source_file"].value_counts().sort_index())` },
      { title: 'A file that doesn’t fit', text: 'One file with other columns would put blanks everywhere. Check each file’s columns, skip the ones that don’t match, and list what you skipped.', code: R`(folder / "orders_broken.csv").write_text("id,total\n1,5\n")
expected = list(orders.columns)
parts, skipped = [], []
for f in sorted(folder.glob("orders_*.csv")):
    df = pd.read_csv(f)
    if list(df.columns) != expected:
        skipped.append(f.name)
        continue
    parts.append(df.assign(source_file=f.name))
print("Skipped:", skipped)
print(len(pd.concat(parts, ignore_index=True)), "rows")` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(list(Path("exports").glob("*.csv"))))`, answer: '5', wrong: ['4', '6', '1'], explain: 'Four region files and the broken one; readme.txt doesn’t end in .csv.' },
      { q: 'What does this print?', code: R`print(Path("exports/orders_east.csv").stem)`, answer: 'orders_east', wrong: ['orders_east.csv', 'exports', '.csv'], explain: 'stem is the file name without its extension; name keeps it, suffix is just .csv.' },
      { q: 'What does this print?', code: R`print(len(pd.concat([pd.DataFrame({"a": [1]}), pd.DataFrame({"a": [2, 3]})])))`, answer: '3', wrong: ['2', '1', '5'], explain: 'concat stacks the rows: 1 + 2.' }
    ],
    exercise: { task: 'Using the files in exports, find the file with the most rows (skip files whose columns don’t match orders.csv) and print its name and row count.', start: R`import pandas as pd
from pathlib import Path

expected = list(pd.read_csv("orders.csv").columns)
`, hint: 'Loop over sorted(Path("exports").glob("orders_*.csv")), skip when list(df.columns) != expected, and keep the name and count of the biggest so far.', solution: R`import pandas as pd
from pathlib import Path

expected = list(pd.read_csv("orders.csv").columns)
best, most = None, -1
for f in sorted(Path("exports").glob("orders_*.csv")):
    df = pd.read_csv(f)
    if list(df.columns) != expected:
        continue
    if len(df) > most:
        best, most = f.name, len(df)
print(best, most)` },
    own: { text: 'List the files next to yours that have the same extension: the start of a loop that loads them all.', code: 'from pathlib import Path\n\nfile = Path({PATH})\nfiles = sorted(file.parent.glob("*" + file.suffix))\nprint(len(files), "file(s) like yours in", file.parent.resolve())\nfor f in files[:10]:\n    print(" ", f.name)' },
    mistakes: ['Not adding the file name: when a number looks wrong, you can’t tell which file it came from.', 'Trusting every file has the same columns.', 'Reading files in whatever order the folder gives: sort them.', 'Looping over rows instead of files: one file at a time is enough.'],
    done: 'You can load a whole folder of files into one table, know where each row came from, and set aside the files that don’t fit.'
  });

  L.push({
    id: 'i15', level: 'intermediate', title: 'Errors and logging', minutes: 25, files: ['orders.csv'],
    learn: ['try / except: handle an error you expect, and only that one', 'raise: stop with a message that says what to fix', 'logging: a record of what a run did, instead of scattered prints'],
    why: 'Code that runs every night needs to say what it did and fail clearly when it can’t. Catching every error and carrying on hides problems; a log with counts makes them easy to find the next morning.',
    steps: [
      { title: 'try / except', text: 'Python runs the try part; if that kind of error happens, it runs the except part instead of stopping. Here a value that isn’t a number becomes None.', code: R`import pandas as pd

def to_amount(text):
    try:
        return float(text)
    except ValueError:
        return None

print([to_amount(x) for x in ["250.00", "N/A", "", "80.5"]])` },
      { title: 'Catch only what you expect', text: 'Name the error you’re ready for. A bare except catches everything, including your own typos, and hides them. If you must catch more, at least print what it was.', code: R`for value in ["12", "x", None]:
    try:
        print(int(value))
    except ValueError as e:
        print("Not a number:", e)
    except TypeError as e:
        print("Not text at all:", type(e).__name__)` },
      { title: 'raise a clear error', text: 'When something is wrong that the code can’t fix, stop, and say what and how to fix it. The message is for the person reading it at 7am.', code: R`def check_columns(df, needed):
    missing = [c for c in needed if c not in df.columns]
    if missing:
        raise ValueError(f"Missing column(s): {missing}. The file has: {list(df.columns)}")

orders = pd.read_csv("orders.csv")
check_columns(orders, ["order_id", "amount"])
print("Columns ok")
check_columns(orders, ["order_id", "net_amount"])`, error: true },
      { title: 'Logging instead of print', text: 'A logger labels each line (INFO, WARNING, ERROR) and can write to a file later without changing your code. stream=sys.stdout shows it like a print; force=True lets you set it up again in a notebook.', code: R`import logging, sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s %(message)s", force=True)
log = logging.getLogger("orders_load")
log.info("Reading %s", "orders.csv")
orders = pd.read_csv("orders.csv")
log.info("Read %d rows", len(orders))
missing = orders["amount"].isna().sum()
if missing:
    log.warning("%d order(s) have no amount", missing)
log.debug("You won't see this: the level is INFO")` },
      { title: 'Log, then fail', text: 'Put the two together: log what happened, and let the error stop the run (raise on its own re-raises it). The log line says where; the error says what.', code: R`def load(path):
    try:
        df = pd.read_csv(path)
    except FileNotFoundError:
        log.error("File not found: %s", path)
        raise
    log.info("Loaded %s: %d rows", path, len(df))
    return df

load("orders.csv")
load("missing.csv")`, error: true }
    ],
    quiz: [
      { q: 'What does this print?', code: R`try:
    int("5")
except ValueError:
    print("bad")
else:
    print("good")`, answer: 'good', wrong: ['bad', '5', 'bad\ngood'], explain: 'No error happened, so else runs.' },
      { q: 'What does this print?', code: R`try:
    [1, 2][5]
except IndexError:
    print("no such position")`, answer: 'no such position', wrong: ['2', 'None', 'An error'], explain: 'Position 5 doesn’t exist in a list of two, which is an IndexError.' },
      { q: 'What does this print?', code: R`print(to_amount("1e3"))`, answer: '1000.0', wrong: ['None', '1e3', 'An error'], explain: '1e3 is how Python writes 1 × 10³, so float reads it. That’s worth knowing when an “id” turns into a number.' }
    ],
    exercise: { task: 'Count how many of these values can’t be turned into a number with float(), using try / except, and print the count.', start: R`values = ["12", "x", "3.5", "", "N/A"]
`, hint: 'Start a counter at 0. In a loop, try float(v); in except ValueError, add 1.', solution: R`values = ["12", "x", "3.5", "", "N/A"]
failed = 0
for v in values:
    try:
        float(v)
    except ValueError:
        failed += 1
print(failed)` },
    own: { text: 'Read your file inside try / except with a log: what it read, and a warning for each column with missing values.', code: 'import logging, sys\nimport pandas as pd\n\nlogging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s %(message)s", force=True)\nlog = logging.getLogger("my_load")\ntry:\n    {READ_LINE}\nexcept FileNotFoundError:\n    log.error("Can\'t find the file: check the path in lesson 1")\n    raise\nlog.info("Read %d rows and %d columns", *df.shape)\nfor col in df.columns:\n    n = df[col].isna().sum()\n    if n:\n        log.warning("%s: %d missing", col, n)' },
    mistakes: ['except: with nothing after it: it hides every error, including bugs.', 'Catching an error and carrying on as if nothing happened: at least log it, usually stop.', 'Error messages without detail: name the file, the column and the values.', 'In real jobs, leaving the time out of the log format: add %(asctime)s.'],
    done: 'You can handle the errors you expect, stop clearly on the ones you can’t fix, and keep a log of what a run did.'
  });

  L.push({
    id: 'i16', level: 'intermediate', title: 'Keep the latest row per key', minutes: 20, files: ['orders.csv'],
    learn: ['Sort, then drop_duplicates(keep="last"): the latest row per key', 'Breaking ties so the result is the same every run', 'Why groupby().last() isn’t the same thing'],
    why: 'Files often hold several versions of the same thing: a customer updated twice, an order changed. Most reports want the latest one. Getting it wrong means old values in the report, or a different answer each run.',
    steps: [
      { title: 'Several rows per key', text: 'Some customers have several orders. Count them first so you know what to expect: the result should have one row per customer.', code: R`import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.groupby("customer_id").size().to_dict())
print(orders["customer_id"].nunique(), "customers")` },
      { title: 'Sort, then keep the last', text: 'Sort by date so the latest is last, then drop_duplicates keeps one row per customer_id: the last. The dates are written year-month-day, so sorting them as text works; convert other formats to dates first.', code: R`latest = (orders.sort_values("order_date")
          .drop_duplicates(subset="customer_id", keep="last"))
print(latest[["customer_id", "order_id", "order_date"]].sort_values("customer_id").to_string(index=False))` },
      { title: 'Break ties', text: 'If two rows have the same date, which one is last depends on chance. Sort by a second column too, so the answer is the same every run.', code: R`latest = (orders.sort_values(["order_date", "order_id"])
          .drop_duplicates(subset="customer_id", keep="last"))
print(len(latest), "rows")
print(latest["customer_id"].is_unique)` },
      { title: 'With real dates', text: 'idxmax gives the row label of the biggest value in each group; loc then picks those rows. It needs real dates, not text.', code: R`orders["order_date"] = pd.to_datetime(orders["order_date"])
rows = orders.groupby("customer_id")["order_date"].idxmax()
print(orders.loc[rows, "order_id"].tolist())` },
      { title: 'last() isn’t the latest row', text: 'groupby().last() takes the last value that’s there in each column separately, skipping missing ones. For C02 the latest order (1006) has no amount, so last() quietly takes the amount from an older order.', code: R`row = latest.set_index("customer_id").loc["C02"]
print(row["order_id"], row["amount"])
print(orders.sort_values("order_date").groupby("customer_id")["amount"].last()["C02"])` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(latest))`, answer: '6', wrong: ['5', '10', '3'], explain: 'One row per customer, and orders has six different customer_ids (C09 too).' },
      { q: 'What does this print?', code: R`print(latest.set_index("customer_id").loc["C01", "order_id"])`, answer: '1010', wrong: ['1001', '1003', '1008'], explain: 'C01’s orders are 1001, 1003 and 1010; 1010 is the latest.' },
      { q: 'What does this print?', code: R`print(len(orders.drop_duplicates(subset="customer_id", keep=False)))`, answer: '3', wrong: ['6', '0', '4'], explain: 'keep=False drops every row whose customer appears more than once, leaving the customers with exactly one order: C04, C05 and C09.' }
    ],
    exercise: { task: 'Print, as a sorted list, the order_id of each customer’s earliest order.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'Sort by order_date, then drop_duplicates on customer_id with keep="first". sorted(…["order_id"].tolist()).', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")
first = orders.sort_values(["order_date", "order_id"]).drop_duplicates(subset="customer_id", keep="first")
print(sorted(first["order_id"].tolist()))` },
    own: { text: 'Keep the latest row per id in your table, by your date column.', code: '{READ}\nwhen = pd.to_datetime(df[{DATE}], errors="coerce")\nlatest = (df.assign(_when=when)\n          .sort_values("_when", na_position="first")\n          .drop_duplicates(subset={ID}, keep="last")\n          .drop(columns="_when"))\nprint(len(df), "rows ->", len(latest), "rows, one per", {ID})' },
    mistakes: ['Sorting dates stored as text in a month-first format: 12/1 sorts after 2/1. Convert to dates first.', 'Not breaking ties: the result can change from run to run.', 'Using groupby().last() and expecting a whole row: it mixes values from different rows.', 'Forgetting to check the result has one row per key.'],
    done: 'You can keep one row per key, the latest, and get the same answer every time.'
  });

  L.push({
    id: 'a1', level: 'advanced', title: 'Window functions', minutes: 30, files: ['orders.csv'],
    learn: ['Looking at other rows of the same group: the previous value, a running total, a rank', 'transform: a group result on every row, without losing rows', 'Why the order of the rows matters, and how to set it'],
    why: 'Grouping squeezes many rows into one; window functions keep every row and add something about its group: the order before this one, the running total so far, the rank in its region. In SQL these are OVER (PARTITION BY ... ORDER BY ...); in pandas, groupby with shift, cumsum, rank and transform.',
    steps: [
      { title: 'The previous row in each group', text: 'Sort first, so “previous” means earlier. shift(1) moves each value down one row within each customer; the first order of a customer has nothing before it (NaN).', code: R`import pandas as pd

orders = pd.read_csv("orders.csv").sort_values(["customer_id", "order_date"])
orders["previous_amount"] = orders.groupby("customer_id")["amount"].shift(1)
print(orders[["customer_id", "order_date", "amount", "previous_amount"]].head(6).to_string(index=False))` },
      { title: 'A running total', text: 'cumsum adds up as it goes, starting again for each customer. A missing amount stays missing on its own row, and adds nothing to the total.', code: R`orders["running_total"] = orders.groupby("customer_id")["amount"].cumsum()
print(orders.loc[orders["customer_id"] == "C01", ["order_date", "amount", "running_total"]].to_string(index=False))` },
      { title: 'A rank within the group', text: 'rank numbers the rows within each group: here 1 = the biggest order of each region. method="min" gives ties the same rank.', code: R`orders["region"] = orders["region"].str.strip()
orders["rank_in_region"] = orders.groupby("region")["amount"].rank(method="min", ascending=False)
print(orders.sort_values(["region", "rank_in_region"])[["region", "order_id", "amount", "rank_in_region"]].head(5).to_string(index=False))` },
      { title: 'Days since the previous order', text: 'With real dates, diff() is the difference from the row before, in the same group. .dt.days turns it into a number of days.', code: R`orders["order_date"] = pd.to_datetime(orders["order_date"])
orders["days_since_last"] = orders.groupby("customer_id")["order_date"].diff().dt.days
print(orders.loc[orders["customer_id"].isin(["C01", "C02"]), ["customer_id", "order_date", "days_since_last"]].to_string(index=False))` },
      { title: 'A group total on every row', text: 'agg gives one row per group; transform gives the same result on every row of the group, so you can compare a row with its group: here each order’s share of its region.', code: R`orders["region_total"] = orders.groupby("region")["amount"].transform("sum")
orders["share"] = (orders["amount"] / orders["region_total"] * 100).round(1)
print(len(orders), "rows")
print(orders.loc[orders["region"] == "East", ["order_id", "amount", "region_total", "share"]].to_string(index=False))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(len(orders.groupby("region")["amount"].transform("sum")))`, answer: '10', wrong: ['4', '5', '1'], explain: 'transform keeps one value per row; agg would give one per region.' },
      { q: 'What does this print?', code: R`print(pd.Series([5, 7, 9]).shift(1).tolist())`, answer: '[nan, 5.0, 7.0]', wrong: ['[5, 7, 9]', '[7, 9, nan]', '[0, 5, 7]'], explain: 'Each value moves down one; the first has nothing before it. The NaN makes the numbers decimals.' },
      { q: 'What does this print?', code: R`print(pd.Series([10, 30, 30, 20]).rank(method="min", ascending=False).tolist())`, answer: '[4.0, 1.0, 1.0, 3.0]', wrong: ['[4.0, 1.0, 2.0, 3.0]', '[1.0, 3.0, 3.0, 2.0]', '[4.0, 1.5, 1.5, 3.0]'], explain: 'The two 30s share first place; the next value gets rank 3, not 2.' }
    ],
    exercise: { task: 'Number each customer’s orders 1, 2, 3… by order date, then print the numbers for customer C01 as a list.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'Sort by customer_id and order_date, then groupby("customer_id").cumcount() + 1 (cumcount starts at 0).', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv").sort_values(["customer_id", "order_date"])
orders["order_no"] = orders.groupby("customer_id").cumcount() + 1
print(orders.loc[orders["customer_id"] == "C01", "order_no"].tolist())` },
    own: { text: 'For each value of your category, in date order: the previous value and the running total of your number column.', code: '{READ}\ndf["_when"] = pd.to_datetime(df[{DATE}], errors="coerce")\ndf = df.sort_values([{CAT}, "_when"])\ndf["previous"] = df.groupby({CAT})[{NUM}].shift(1)\ndf["running_total"] = df.groupby({CAT})[{NUM}].cumsum()\nprint(df[[{CAT}, {DATE}, {NUM}, "previous", "running_total"]].head(10).to_string(index=False))' },
    mistakes: ['Not sorting first: “previous” and “running” follow the rows as they happen to be.', 'Using agg when you need every row: use transform.', 'A running total over a number column read as text: it joins the text.', 'Forgetting that the first row of each group has no previous value.'],
    done: 'You can add previous values, running totals, ranks and group totals to every row, in the order you choose.'
  });

  L.push({
    id: 'a3', level: 'advanced', title: 'Incremental loads with a watermark', minutes: 30, files: ['orders.csv'],
    learn: ['A watermark: the newest date (or id) you’ve already loaded, kept in a small file', 'Loading only rows after it, and moving it only when the load worked', 'Running twice safely, late rows, and the very first run'],
    why: 'Reloading everything every night gets slow and expensive as tables grow. An incremental load takes only what’s new since last time. The whole trick is remembering where you got to, and never moving that mark until the new rows are safely stored.',
    steps: [
      { title: 'Where the last load got to', text: 'The watermark lives in a small JSON file: one entry per table. Here we pretend the last load reached 10 January. json turns a dictionary into text and back.', code: R`import json
from pathlib import Path
import pandas as pd

state_file = Path("load_state.json")
state_file.write_text(json.dumps({"orders": "2026-01-10"}))
state = json.loads(state_file.read_text())
print(state)` },
      { title: 'Only the new rows', text: 'parse_dates reads order_date as real dates. Rows after the watermark are new. (Dates written year-month-day would also compare correctly as text; other formats wouldn’t.)', code: R`orders = pd.read_csv("orders.csv", parse_dates=["order_date"])
mark = pd.Timestamp(state["orders"])
new = orders[orders["order_date"] > mark]
print(len(new), "new row(s) after", mark.date())
print(new["order_id"].tolist())` },
      { title: 'Move the mark after the load', text: 'Store the new rows first (here, just a list). Only then save the newest date as the new watermark: if the load fails halfway, the mark stays put and the next run tries again.', code: R`loaded = []
loaded.extend(new["order_id"].tolist())          # in real life: write to the table
state["orders"] = str(new["order_date"].max().date())
state_file.write_text(json.dumps(state))
print("Watermark is now", json.loads(state_file.read_text())["orders"])` },
      { title: 'Running again loads nothing', text: 'With the mark moved, the same file gives no new rows. A load you can run twice without doubling data is called idempotent, and it’s what makes reruns safe.', code: R`mark = pd.Timestamp(json.loads(state_file.read_text())["orders"])
print(len(orders[orders["order_date"] > mark]), "new row(s)")` },
      { title: 'Late rows: look back a little', text: 'Rows can arrive late with an older date. Looking back a couple of days catches them; then you must drop the ones already loaded, by key, or they’re loaded twice.', code: R`since = mark - pd.Timedelta(days=5)
window = orders[orders["order_date"] > since]
fresh = window[~window["order_id"].isin(loaded)]
print(len(window), "row(s) in the window,", len(fresh), "not loaded yet")` },
      { title: 'The first run', text: 'A table with no watermark yet gets a full load. get() with a default handles it in one line.', code: R`start = state.get("customers")
print("Full load" if start is None else "Load after " + start)` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print("2026-01-09" > "2026-01-10")`, answer: 'False', wrong: ['True', 'An error', '2026-01-10'], explain: 'Year-month-day text compares like dates, character by character.' },
      { q: 'What does this print?', code: R`print("12/1/2026" > "2/1/2026")`, answer: 'False', wrong: ['True', 'An error', '12/1/2026'], explain: 'As text, "1" comes before "2", so 12 December looks earlier than 2 January. Convert to dates.' },
      { q: 'What does this print?', code: R`print(json.loads('{"orders": "2026-01-25"}')["orders"])`, answer: '2026-01-25', wrong: ['{"orders": "2026-01-25"}', 'orders', 'None'], explain: 'json.loads turns the text into a dictionary; ["orders"] looks the value up.' }
    ],
    exercise: { task: 'The watermark is 2026-01-20. Print the order_ids that are new, then the new watermark.', start: R`import pandas as pd

orders = pd.read_csv("orders.csv", parse_dates=["order_date"])
mark = pd.Timestamp("2026-01-20")
`, hint: 'Filter order_date > mark, print the order_id list, then str(new["order_date"].max().date()).', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv", parse_dates=["order_date"])
mark = pd.Timestamp("2026-01-20")
new = orders[orders["order_date"] > mark]
print(new["order_id"].tolist())
print(str(new["order_date"].max().date()))` },
    own: { text: 'Your date column as a watermark: where a load would have got to, and how many rows came after the middle date.', code: '{READ}\nwhen = pd.to_datetime(df[{DATE}], errors="coerce")\nprint("Newest date (the watermark after a full load):", when.max())\nmiddle = when.quantile(0.5)\nprint((when > middle).sum(), "row(s) after", middle, "would be the next load")' },
    mistakes: ['Saving the new watermark before the rows are stored: a failed load skips data for ever.', 'Comparing dates as text in a month-first format.', 'Using “today” as the watermark: rows stamped later than they arrive are missed. Use the newest date you actually loaded.', 'A look-back without removing rows already loaded: they’re loaded twice.'],
    done: 'You can load only what’s new, keep the mark safe, rerun without duplicates and catch late rows.'
  });

  L.push({
    id: 'a5', level: 'advanced', title: 'One job for a list of tables', minutes: 30, files: ['orders.csv', 'customers.csv'],
    learn: ['A config: the tables and their settings as data, not code', 'One function that does the job for one table, and a loop that runs it for all', 'One table failing without stopping the others, and a summary at the end'],
    why: 'Ten tables loaded by ten copies of the same code become ten slightly different jobs. One function plus a list of settings (metadata-driven, as data engineers say) means a new table is a new line, and a fix is made once.',
    steps: [
      { title: 'The tables, as a list of settings', text: 'Each dictionary describes one table: where it comes from, its key, the columns it must have. products.csv doesn’t exist, on purpose.', code: R`import pandas as pd
from pathlib import Path

CONFIG = [
    {"name": "orders", "file": "orders.csv", "key": "order_id", "required": ["order_id", "customer_id", "amount"]},
    {"name": "customers", "file": "customers.csv", "key": "customer_id", "required": ["customer_id", "tier"]},
    {"name": "products", "file": "products.csv", "key": "product_id", "required": ["product_id"]},
]
print(len(CONFIG), "tables:", [c["name"] for c in CONFIG])` },
      { title: 'One function for one table', text: 'Everything a table needs happens here, driven by its settings: read, check the columns, check the key. Problems raise an error with a clear message.', code: R`def load_table(cfg):
    """Read one table and check it against its settings."""
    df = pd.read_csv(cfg["file"])
    missing = [c for c in cfg["required"] if c not in df.columns]
    if missing:
        raise ValueError(f"missing column(s) {missing}")
    if not df[cfg["key"]].is_unique:
        raise ValueError(f"{cfg['key']} isn't unique")
    return df

print(load_table(CONFIG[1]).shape)` },
      { title: 'The loop: one failure doesn’t stop the rest', text: 'try / except around each table: a failure is recorded and the loop goes on. The results list says what happened to each one.', code: R`results, tables = [], {}
for cfg in CONFIG:
    try:
        tables[cfg["name"]] = load_table(cfg)
        results.append({"table": cfg["name"], "status": "ok", "rows": len(tables[cfg["name"]]), "error": ""})
    except Exception as e:
        results.append({"table": cfg["name"], "status": "failed", "rows": 0, "error": f"{type(e).__name__}: {e}"})
print(pd.DataFrame(results).to_string(index=False))` },
      { title: 'Fail the run at the end', text: 'Carrying on is right for the other tables; finishing “successfully” isn’t. After the loop, stop if anything failed, so the scheduler shows a failure.', code: R`failed = [r["table"] for r in results if r["status"] == "failed"]
if failed:
    raise RuntimeError(f"{len(failed)} of {len(CONFIG)} table(s) failed: {failed}")`, error: true },
      { title: 'A new table is a new line', text: 'Add a dictionary and the same code handles it. Here a second view of customers that needs a region column, which it doesn’t have.', code: R`CONFIG.append({"name": "customers_by_region", "file": "customers.csv", "key": "customer_id", "required": ["customer_id", "region"]})
try:
    load_table(CONFIG[-1])
except ValueError as e:
    print(CONFIG[-1]["name"], "->", e)` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print([c["key"] for c in CONFIG[:2]])`, answer: "['order_id', 'customer_id']", wrong: ["['orders', 'customers']", "['order_id']", 'An error'], explain: 'The key of each of the first two settings.' },
      { q: 'What does this print?', code: R`print(sum(r["rows"] for r in results))`, answer: '15', wrong: ['10', '5', '0'], explain: '10 orders and 5 customers; products failed with 0 rows.' },
      { q: 'What does this print?', code: R`print(list(tables))`, answer: "['orders', 'customers']", wrong: ["['orders', 'customers', 'products']", '[]', "['products']"], explain: 'Only the tables that loaded were stored; a list of a dictionary gives its keys.' }
    ],
    exercise: { task: 'Using CONFIG, print the names of the tables whose file exists.', start: R`from pathlib import Path

CONFIG = [
    {"name": "orders", "file": "orders.csv"},
    {"name": "customers", "file": "customers.csv"},
    {"name": "products", "file": "products.csv"},
]
`, hint: 'A list comprehension with Path(c["file"]).exists() as the condition.', solution: R`from pathlib import Path

CONFIG = [
    {"name": "orders", "file": "orders.csv"},
    {"name": "customers", "file": "customers.csv"},
    {"name": "products", "file": "products.csv"},
]
print([c["name"] for c in CONFIG if Path(c["file"]).exists()])` },
    own: { text: 'Your file as one entry in a config, checked by the same kind of function. Add more entries for your other files.', code: 'import pandas as pd\n\nCONFIG = [\n    {"name": "my_table", "key": {ID}, "required": [{ID}, {NUM}]},\n]\n\ndef check_table(df, cfg):\n    missing = [c for c in cfg["required"] if c not in df.columns]\n    if missing:\n        return f"missing column(s) {missing}"\n    if not df[cfg["key"]].is_unique:\n        return f"{cfg[\'key\']} isn\'t unique"\n    return "ok"\n\n{READ_LINE}\nfor cfg in CONFIG:\n    print(cfg["name"], len(df), "rows:", check_table(df, cfg))' },
    mistakes: ['Copying the job per table instead of adding a line of settings.', 'Letting one bad table stop all the others.', 'Catching every failure and then reporting success: fail the run at the end.', 'Settings spread through the code: keep them in one list (or a file, or a control table).'],
    done: 'You can drive one job from a list of tables, keep going past a failure, and still end the run honestly.'
  });

  L.push({
    id: 'a6', level: 'advanced', title: 'APIs: paging and retries', minutes: 30, files: ['orders.csv'],
    learn: ['What an API sends back (JSON) and how it becomes a table', 'Paging: asking again until there are no more pages', 'Retrying a call that failed for a moment, with a wait that grows'],
    why: 'Many sources are APIs rather than files: a CRM, a ticketing system, a payments service. They hand data out a page at a time and fail now and then. Code that pages through to the end and retries sensibly is what makes an API load reliable.',
    steps: [
      { title: 'JSON is dictionaries and lists', text: 'An API answers with JSON text. json.loads turns it into Python dictionaries and lists; json_normalize turns a list of them into a table, nested parts becoming customer.tier and so on.', code: R`import json
import pandas as pd

reply = '{"data": [{"id": 1, "customer": {"id": "C01", "tier": "Gold"}}, {"id": 2, "customer": {"id": "C02", "tier": "Silver"}}], "next_page": null}'
body = json.loads(reply)
print(type(body["data"]), len(body["data"]))
print(pd.json_normalize(body["data"]))` },
      { title: 'A pretend API', text: 'So the lesson runs without a network, this function plays the API: it hands out the orders 4 at a time and says which page comes next. It also fails once on page 2, as real services do. With a real API, requests.get(url, params={"page": n}, timeout=30).json() takes its place.', code: R`orders = pd.read_csv("orders.csv")
calls = {"count": 0}

def get_page(page, size=4):
    """Pretend API: one page of orders, and the number of the next page (None at the end)."""
    calls["count"] += 1
    if page == 2 and calls["count"] == 2:
        raise TimeoutError("the server took too long")
    rows = orders.iloc[(page - 1) * size: page * size]
    more = page * size < len(orders)
    return {"data": json.loads(rows.to_json(orient="records")), "next_page": page + 1 if more else None}

print(get_page(1)["next_page"], len(get_page(3)["data"]))` },
      { title: 'Retry with a growing wait', text: 'A short failure often goes away. Try again a few times, waiting longer each time (1, 2, 4… seconds in real life; tiny here). After the last try, let the error stop the run.', code: R`import time

def with_retries(call, attempts=3, wait=0.01):
    for attempt in range(1, attempts + 1):
        try:
            return call()
        except TimeoutError as e:
            if attempt == attempts:
                raise
            print(f"try {attempt} failed ({e}); waiting and trying again")
            time.sleep(wait * 2 ** (attempt - 1))

calls["count"] = 1    # so the next call of page 2 fails once
print(len(with_retries(lambda: get_page(2))["data"]), "rows on page 2")` },
      { title: 'Page until the end', text: 'Ask for page 1, then whatever page the answer says is next, until it says None. Collect every page’s rows in one list.', code: R`calls["count"] = 0
rows, page = [], 1
while page is not None:
    answer = with_retries(lambda: get_page(page))
    rows.extend(answer["data"])
    print("page", page, ":", len(answer["data"]), "rows")
    page = answer["next_page"]
print(len(rows), "rows in all")` },
      { title: 'Into a table, and check', text: 'The rows become a DataFrame. Check you got what the source has: the count, and no repeated ids (a page asked for twice would repeat them).', code: R`api_orders = pd.DataFrame(rows)
print(api_orders.shape)
print(api_orders["order_id"].is_unique, len(api_orders) == len(orders))` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(json.loads('[1, 2, 3]')[1])`, answer: '2', wrong: ['1', "'2'", '[1, 2, 3]'], explain: 'A JSON list becomes a Python list; position 1 is the second item.' },
      { q: 'What does this print?', code: R`print(list(pd.json_normalize([{"a": {"b": 1}}]).columns))`, answer: "['a.b']", wrong: ["['a']", "['b']", "['a', 'b']"], explain: 'Nested keys are joined with a dot.' },
      { q: 'What does this print?', code: R`print([0.01 * 2 ** (n - 1) for n in [1, 2, 3]])`, answer: '[0.01, 0.02, 0.04]', wrong: ['[0.01, 0.01, 0.01]', '[0.01, 0.02, 0.03]', '[0.02, 0.04, 0.08]'], explain: 'The wait doubles each time: that’s exponential backoff.' }
    ],
    exercise: { task: 'With get_page as defined below (no failures this time), page through to the end and print the total number of rows.', start: R`import json
import pandas as pd

orders = pd.read_csv("orders.csv")

def get_page(page, size=3):
    rows = orders.iloc[(page - 1) * size: page * size]
    more = page * size < len(orders)
    return {"data": json.loads(rows.to_json(orient="records")), "next_page": page + 1 if more else None}
`, hint: 'page = 1; while page is not None: add len(answer["data"]) and move to answer["next_page"].', solution: R`import json
import pandas as pd

orders = pd.read_csv("orders.csv")

def get_page(page, size=3):
    rows = orders.iloc[(page - 1) * size: page * size]
    more = page * size < len(orders)
    return {"data": json.loads(rows.to_json(orient="records")), "next_page": page + 1 if more else None}

total, page = 0, 1
while page is not None:
    answer = get_page(page)
    total += len(answer["data"])
    page = answer["next_page"]
print(total)` },
    own: { text: 'Your first rows as the JSON an API would send, and back into a table: the round trip every API load makes.', code: '{READ}\nimport json\n\npayload = df.head(3).to_json(orient="records", date_format="iso")\nprint(payload[:300])\nback = pd.json_normalize(json.loads(payload))\nprint(back.shape)' },
    mistakes: ['Stopping after the first page: check the answer for a next page.', 'Retrying everything forever: a few tries, a growing wait, then fail.', 'Retrying errors that won’t go away (a wrong password, a bad request): retry only the temporary ones.', 'No timeout on the call: one stuck request hangs the whole job.'],
    done: 'You can turn an API’s answers into a table, page through to the end, and ride out short failures.'
  });

  L.push({
    id: 'a7', level: 'advanced', title: 'Reusable code with tests', minutes: 30, files: ['orders.csv'],
    learn: ['Small functions that each do one job', 'assert: a test that checks a result, and what a failing one tells you', 'A module: your functions in a .py file you import from any notebook'],
    why: 'The cleaning code you copy from notebook to notebook drifts apart. Put it in functions, in one file, with a few tests, and every notebook uses the same tested version. When a file changes shape, a test fails before a report does.',
    steps: [
      { title: 'Functions that each do one job', text: 'Each function takes something in and gives something back, and touches nothing else. That’s what makes them easy to test.', code: R`import pandas as pd

def clean_columns(df):
    """Column names trimmed, lower case, spaces as _."""
    out = df.copy()
    out.columns = [str(c).strip().lower().replace(" ", "_") for c in out.columns]
    return out

def to_amount(s):
    """Text like $1,250.50 or (15.00) as numbers; anything else becomes NaN."""
    clean = s.astype(str).str.replace(r"[$,]", "", regex=True).str.replace(r"^\((.*)\)$", r"-\1", regex=True)
    return pd.to_numeric(clean, errors="coerce")

print(clean_columns(pd.DataFrame(columns=[" Order ID", "AMOUNT"])).columns.tolist())
print(to_amount(pd.Series(["$1,250.50", "(15.00)", "N/A"])).tolist())` },
      { title: 'A test is an assert', text: 'assert checks that something is true and does nothing when it is. Write down what the function must do, with the awkward cases.', code: R`assert clean_columns(pd.DataFrame(columns=[" A b "])).columns.tolist() == ["a_b"]
assert to_amount(pd.Series(["$1,250.50"])).tolist() == [1250.5]
assert to_amount(pd.Series(["(15.00)"])).tolist() == [-15.0]
print("all checks passed")` },
      { title: 'A failing test', text: 'When an assert is false it stops with AssertionError and your message. Here the expectation says % signs should be removed, and the function doesn’t do that yet.', code: R`result = to_amount(pd.Series(["12%"])).tolist()
assert result == [12.0], f"expected [12.0], got {result}"`, error: true },
      { title: 'Tests as functions', text: 'Name each test test_something and run them all in one go. This is exactly the shape pytest (the usual test tool) looks for, so these move to a test file unchanged.', code: R`def test_clean_columns():
    assert clean_columns(pd.DataFrame(columns=["Order ID"])).columns.tolist() == ["order_id"]

def test_to_amount_negative():
    assert to_amount(pd.Series(["(2.50)"])).tolist() == [-2.5]

def test_to_amount_not_a_number():
    assert to_amount(pd.Series(["N/A"])).isna().all()

tests = [test_clean_columns, test_to_amount_negative, test_to_amount_not_a_number]
for t in tests:
    t()
print(len(tests), "passed")` },
      { title: 'A module you import', text: 'Save the functions in a .py file next to your notebooks and import them anywhere. Here the code writes the file itself; normally you’d create it in your editor. importlib.reload picks up changes without restarting.', code: R`from pathlib import Path
import importlib

Path("my_cleaning.py").write_text('''import pandas as pd

def clean_columns(df):
    out = df.copy()
    out.columns = [str(c).strip().lower().replace(" ", "_") for c in out.columns]
    return out
''')
import my_cleaning
importlib.reload(my_cleaning)
orders = my_cleaning.clean_columns(pd.read_csv("orders.csv"))
print(orders.columns.tolist())` }
    ],
    quiz: [
      { q: 'What does this print?', code: R`print(clean_columns(pd.DataFrame(columns=["Net Amount ($)"])).columns.tolist())`, answer: "['net_amount_($)']", wrong: ["['net_amount']", "['Net_Amount_($)']", "['net amount ($)']"], explain: 'The function only trims, lowers and swaps spaces; the brackets and $ stay. A test would show that before a report does.' },
      { q: 'What does this print?', code: R`print(to_amount(pd.Series(["1e3"])).tolist())`, answer: '[1000.0]', wrong: ['[nan]', "['1e3']", '[1.0]'], explain: '1e3 is a number to Python (1 × 10³). Fine for amounts, a surprise for ids.' },
      { q: 'What does this print?', code: R`print([t.__name__ for t in tests][0])`, answer: 'test_clean_columns', wrong: ['clean_columns', 'tests', 't'], explain: 'Every function knows its own name; test tools use it to report which test failed.' }
    ],
    exercise: { task: 'Write a function no_repeats(df, key) that returns True when the key column has no repeated values. Test it on orders (order_id) and on a small table with a repeat, then print "ok".', start: R`import pandas as pd

orders = pd.read_csv("orders.csv")
`, hint: 'df[key].is_unique gives True or False. assert no_repeats(orders, "order_id"), and assert not no_repeats(a table with 1, 1).', solution: R`import pandas as pd

orders = pd.read_csv("orders.csv")

def no_repeats(df, key):
    return df[key].is_unique

assert no_repeats(orders, "order_id")
assert not no_repeats(pd.DataFrame({"id": [1, 1]}), "id")
print("ok")` },
    own: { text: 'The same functions on your file: tidy column names, and your number column read safely.', code: '{READ}\n\ndef clean_columns(df):\n    out = df.copy()\n    out.columns = [str(c).strip().lower().replace(" ", "_") for c in out.columns]\n    return out\n\ndef to_amount(s):\n    clean = s.astype(str).str.replace(r"[$,]", "", regex=True).str.replace(r"^\\((.*)\\)$", r"-\\1", regex=True)\n    return pd.to_numeric(clean, errors="coerce")\n\nprint(clean_columns(df).columns.tolist())\namount = to_amount(df[{NUM}])\nprint(amount.notna().sum(), "of", len(df), "values read as numbers")' },
    mistakes: ['Functions that read files, change globals and print: hard to test. Pass data in, return data out.', 'Only testing the easy case: the awkward values are the point.', 'Copying the function into each notebook: import it from one file.', 'Changing the module and wondering why nothing changed: reload it, or restart the kernel.'],
    done: 'You can write small functions, prove what they do with tests, and share them as a module.'
  });

  L.push({
    id: 'a8', level: 'advanced', title: 'Speed: columns, not rows; big files in chunks', minutes: 25, files: ['orders.csv'],
    learn: ['Why a whole-column operation beats a loop over rows, and by how much', 'Choosing between values without a loop (where and select)', 'Reading a file too big for memory in chunks, and reading only the columns you need'],
    why: 'Code that’s fine on 10 rows can take hours on 10 million. Most of the time the fix is the same: let pandas work on whole columns instead of looping over rows, and don’t load what you don’t need.',
    steps: [
      { title: 'A bigger table', text: 'concat repeats orders 20,000 times: 200,000 rows to make the difference visible.', code: R`import time
import numpy as np
import pandas as pd

orders = pd.read_csv("orders.csv")
big = pd.concat([orders] * 20000, ignore_index=True)
print(big.shape)` },
      { title: 'A loop over rows versus a column at once', text: 'Both add 20% tax. The loop asks Python to handle each row; the column version hands the whole column to fast compiled code. Your times will differ; the gap won’t.', code: R`start = time.perf_counter()
taxed = []
for _, row in big.iterrows():
    taxed.append(row["amount"] * 1.2)
loop_time = time.perf_counter() - start

start = time.perf_counter()
taxed_col = big["amount"] * 1.2
col_time = time.perf_counter() - start
print(f"loop {loop_time:.2f}s, column {col_time:.4f}s, about {loop_time / col_time:,.0f} times faster")`, varies: 'loop 4.80s, column 0.0011s, about 4,364 times faster' },
      { title: 'Choosing without a loop', text: 'np.where picks between two values for every row; np.select between several, by the first condition that’s true. No if, no loop.', code: R`big["size"] = np.where(big["amount"] >= 300, "large", "small")
big["band"] = np.select([big["amount"] >= 1000, big["amount"] >= 100], ["big", "medium"], default="small")
print(big["size"].value_counts().to_dict())
print(big.loc[:3, ["amount", "band"]].to_string(index=False))` },
      { title: 'A file in chunks', text: 'chunksize reads a few rows at a time instead of the whole file, so memory stays small. Keep running totals as the chunks go by. (3 rows here; 100,000 or so for a real file.)', code: R`total, rows = 0.0, 0
for i, chunk in enumerate(pd.read_csv("orders.csv", chunksize=3), start=1):
    rows += len(chunk)
    total += chunk["amount"].sum()
    print("chunk", i, ":", len(chunk), "row(s)")
print(rows, "rows, total", round(total, 2))` },
      { title: 'Only the columns you need', text: 'usecols reads just those columns, and the right types make them smaller still: category stores each region once instead of on every row.', code: R`all_cols = pd.read_csv("orders.csv").memory_usage(deep=True).sum()
some = pd.read_csv("orders.csv", usecols=["region", "amount"], dtype={"region": "category"})
print(list(some.columns), str(some["region"].dtype))
print(some.memory_usage(deep=True).sum() < all_cols)` }
    ],
    quiz: [
      { q: 'How many chunks does this read?', code: R`print(sum(1 for _ in pd.read_csv("orders.csv", chunksize=4)))`, answer: '3', wrong: ['4', '2', '10'], explain: '10 rows in chunks of 4: 4, 4 and 2.' },
      { q: 'What does this print?', code: R`print(np.where(pd.Series([50, 500]) >= 100, "big", "small").tolist())`, answer: "['small', 'big']", wrong: ["['big', 'small']", "['small', 'small']", '[False, True]'], explain: 'Each value gets the first choice where the condition is true, the second where it isn’t.' },
      { q: 'What does this print?', code: R`print(np.select([pd.Series([5]) > 10, pd.Series([5]) > 1], ["a", "b"], default="c").tolist())`, answer: "['b']", wrong: ["['a']", "['c']", "['a', 'b']"], explain: '5 isn’t over 10, but is over 1: the first true condition wins.' }
    ],
    exercise: { task: 'Read orders.csv in chunks of 3 rows and print the total amount, rounded to 2 decimals.', start: R`import pandas as pd

`, hint: 'Start total at 0, loop over pd.read_csv(..., chunksize=3), add each chunk["amount"].sum().', solution: R`import pandas as pd

total = 0.0
for chunk in pd.read_csv("orders.csv", chunksize=3):
    total += chunk["amount"].sum()
print(round(total, 2))` },
    own: { text: 'How much memory your table takes, and which columns take the most.', code: '{READ}\nsizes = df.memory_usage(deep=True).sort_values(ascending=False)\nprint(round(sizes.sum() / 1e6, 2), "MB in memory")\nprint((sizes / 1e6).round(3).head(5))' },
    mistakes: ['iterrows or apply(…, axis=1) for maths a column can do: thousands of times slower.', 'Loading a whole huge file to use three columns: usecols.', 'Text columns with few values (regions, statuses) left as text: category is far smaller.', 'Timing once, on tiny data: the difference shows on big tables.'],
    done: 'You can spot the slow pattern, replace it with column operations, and handle files bigger than your memory.'
  });

  /* the rest of the course, shown as coming next */
  L.soon = [
    ['advanced', 'PySpark: how it differs from pandas'], ['advanced', 'Upsert into Delta with MERGE']
  ];
  L.LEVELS = [['basic', 'Basic', 'Python itself, then your first table'], ['intermediate', 'Intermediate', 'The everyday data engineering jobs'], ['advanced', 'Advanced', 'Pipelines, PySpark and code you can trust']];
  root.LP_LESSONS = L;
  if (typeof module !== 'undefined') module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
