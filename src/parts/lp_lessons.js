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

  /* the rest of the course, shown as coming next */
  L.soon = [
    ['intermediate', 'Converting types safely'], ['intermediate', 'Group and aggregate'], ['intermediate', 'Merge two tables'], ['intermediate', 'Check referential integrity'],
    ['intermediate', 'Validate data types'], ['intermediate', 'Every file in a folder'], ['intermediate', 'Errors and logging'], ['intermediate', 'Keep the latest row per key'],
    ['advanced', 'Window functions'], ['advanced', 'PySpark: how it differs from pandas'], ['advanced', 'Incremental loads with a watermark'], ['advanced', 'Upsert into Delta with MERGE'],
    ['advanced', 'One job for a list of tables'], ['advanced', 'APIs: paging and retries'], ['advanced', 'Reusable code with tests'], ['advanced', 'Speed: columns, not rows; big files in chunks']
  ];
  L.LEVELS = [['basic', 'Basic', 'Python itself, then your first table'], ['intermediate', 'Intermediate', 'The everyday data engineering jobs'], ['advanced', 'Advanced', 'Pipelines, PySpark and code you can trust']];
  root.LP_LESSONS = L;
  if (typeof module !== 'undefined') module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
