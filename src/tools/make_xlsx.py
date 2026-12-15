"""Writes orders.xlsx for the lessons from orders.csv and customers.csv in the folder given.
Sheet "Orders" has a title and a date above the column names (they start on row 3), like many exports; sheet
"Customers" starts on row 1. Dates are real Excel dates, amounts real numbers, N/A stays text.
Usage: python make_xlsx.py folder      (needs openpyxl)"""
import csv, datetime, os, sys
from openpyxl import Workbook
folder = sys.argv[1]
def rows(name):
    with open(os.path.join(folder, name), newline="", encoding="utf-8") as f:
        return list(csv.reader(f))
def value(col, v):
    if v == "":
        return None
    if col.endswith("_date"):
        return datetime.date.fromisoformat(v)
    if col == "amount":
        try: return float(v)
        except ValueError: return v
    if col == "order_id":
        return int(v)
    return v
wb = Workbook()
ws = wb.active; ws.title = "Orders"
ws.append(["Orders export"]); ws.append(["Run on 2026-01-31"])
o = rows("orders.csv"); ws.append(o[0])
for r in o[1:]: ws.append([value(c, v) for c, v in zip(o[0], r)])
ws2 = wb.create_sheet("Customers"); c = rows("customers.csv"); ws2.append(c[0])
for r in c[1:]: ws2.append([value(h, v) for h, v in zip(c[0], r)])
for w in (ws, ws2):
    for cell in w["D"] if w is ws2 else w["C"]:
        if isinstance(cell.value, datetime.date): cell.number_format = "yyyy-mm-dd"
fixed = datetime.datetime(2026, 1, 31)
wb.properties.created = fixed; wb.properties.modified = fixed
wb.save(os.path.join(folder, "orders.xlsx"))
# the same bytes every time: zip entries get a fixed date, so lp_outputs.js only changes when the data does
import zipfile, io
src = os.path.join(folder, "orders.xlsx")
with zipfile.ZipFile(src) as z: items = [(i.filename, z.read(i.filename)) for i in z.infolist()]
buf = io.BytesIO()
with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
    for name, data in items: z.writestr(zipfile.ZipInfo(name, date_time=(2026, 1, 31, 0, 0, 0)), data, compress_type=zipfile.ZIP_DEFLATED)
open(src, "wb").write(buf.getvalue())
