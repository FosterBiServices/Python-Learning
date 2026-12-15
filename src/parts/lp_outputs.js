/* Written by src/tools/make_outputs.js from running the lessons. Do not edit by hand. */
(function (root) { root.LP_OUT = {
 "pandas": "2.2.3",
 "pandas3": "3.0.5",
 "lessons": {
  "r1": {
   "steps": [
    {
     "out": "C:\\Users\\you\\Documents\\python-lessons",
     "varies": true
    },
    {
     "out": "(10, 6)\n   order_id customer_id  order_date  amount   status region\n0      1001         C01  2026-01-05   250.0  Shipped   East\n1      1002         C02  2026-01-06    80.5     Open   West\n2      1003         C01  2026-01-09  1200.0  Shipped   East"
    },
    {
     "out": "C:\new_data\table.csv\nC:\\new_data\\table.csv\nC:/new_data/table.csv"
    },
    {
     "out": "True\nFalse"
    },
    {
     "out": "(10, 6)\n['order_id', 'customer_id', 'order_date', 'amount', 'status', 'region']\n(5, 4)"
    },
    {
     "out": "FileNotFoundError: [Errno 2] No such file or directory: 'ordrs.csv'"
    },
    {
     "out": "(10, 1)\norder_id,customer_id,order_date,amount,status,region"
    }
   ],
   "quiz": [
    {
     "out": "(5, 4)"
    },
    {
     "out": "Orders export"
    },
    {
     "out": "True"
    }
   ],
   "exercise": {
    "out": "(10, 6)\norder_id"
   }
  },
  "b6": {
   "steps": [
    {
     "out": "(10, 6)"
    },
    {
     "out": "   order_id customer_id  order_date  amount   status region\n0      1001         C01  2026-01-05   250.0  Shipped   East\n1      1002         C02  2026-01-06    80.5     Open   West\n2      1003         C01  2026-01-09  1200.0  Shipped   East\n3      1004         C03  2026-01-10     NaN     Open  North\n4      1005         C04  2026-01-12    45.0  shipped   West"
    },
    {
     "out": "['order_id', 'customer_id', 'order_date', 'amount', 'status', 'region']\norder_id         int64\ncustomer_id     object\norder_date      object\namount         float64\nstatus          object\nregion          object\ndtype: object",
     "out3": "['order_id', 'customer_id', 'order_date', 'amount', 'status', 'region']\norder_id         int64\ncustomer_id        str\norder_date         str\namount         float64\nstatus             str\nregion             str\ndtype: object"
    },
    {
     "out": "2640.74\nstatus\nShipped      4\nOpen         4\nshipped      1\nCancelled    1\nName: count, dtype: int64"
    },
    {
     "out": "['East', 'West', 'North', 'East ', 'South']\n['Shipped', 'Open', 'shipped', 'Cancelled']\n5 regions"
    }
   ],
   "quiz": [
    {
     "out": "(10, 6)"
    },
    {
     "out": "5"
    },
    {
     "out": "4"
    }
   ],
   "exercise": {
    "out": "5\ntier\nGold      2\nSilver    2\nBronze    1\nName: count, dtype: int64"
   }
  },
  "b1": {
   "steps": [
    {
     "out": "<class 'int'> <class 'float'> <class 'str'> <class 'bool'> <class 'NoneType'>"
    },
    {
     "out": "False\nTrue\n105 15"
    },
    {
     "out": "80.5\n43\n1001-A"
    },
    {
     "out": "ValueError: invalid literal for int() with base 10: 'N/A'"
    },
    {
     "out": "0.30000000000000004\n0.3\nTrue"
    },
    {
     "out": "True\nFalse"
    }
   ],
   "quiz": [
    {
     "out": "34"
    },
    {
     "out": "<class 'float'>"
    },
    {
     "out": "1212"
    }
   ],
   "exercise": {
    "out": "59.97"
   }
  },
  "b2": {
   "steps": [
    {
     "out": "order_id\namount\n3\n['order_id', 'customer_id', 'amount', 'status']"
    },
    {
     "out": "True\nFalse\nMissing: ['region']"
    },
    {
     "out": "order_id\n{'source': 'orders.csv', 'key': 'order_id', 'load_type': 'incremental'}\nnot set"
    },
    {
     "out": "KeyError: 'schedule'"
    },
    {
     "out": "2\ncustomer_id"
    }
   ],
   "quiz": [
    {
     "out": "b"
    },
    {
     "out": "2"
    },
    {
     "out": "0"
    }
   ],
   "exercise": {
    "out": "4\nTrue"
   }
  },
  "b3": {
   "steps": [
    {
     "out": "Loading orders\nLoading customers\nLoading products\nDone"
    },
    {
     "out": "large"
    },
    {
     "out": "2 of 5 orders are 300 or more\nTotal: 1885.75"
    },
    {
     "out": "1 orders\n2 customers\n3 products\norders has 10 rows\ncustomers has 5 rows"
    },
    {
     "out": "Loading orders\nStopping: customers isn't ready"
    }
   ],
   "quiz": [
    {
     "out": "0\n1\n2"
    },
    {
     "out": "6"
    },
    {
     "out": "medium"
    }
   ],
   "exercise": {
    "out": "3"
   }
  },
  "b4": {
   "steps": [
    {
     "out": "120.0"
    },
    {
     "out": "96.6\n84.53"
    },
    {
     "out": "East\nNone"
    },
    {
     "out": "order_id\ncustomer_name\namount"
    },
    {
     "out": "['region']\n[]"
    }
   ],
   "quiz": [
    {
     "out": "8"
    },
    {
     "out": "3\nNone"
    },
    {
     "out": "11"
    }
   ],
   "exercise": {
    "out": "37.5"
   }
  },
  "b5": {
   "steps": [
    {
     "out": "'  east '\n'east'\nEast\norder_id"
    },
    {
     "out": "False\nTrue\nFalse\nTrue"
    },
    {
     "out": "Loaded 10 rows into orders\nTotal: 1,234.50\n25.6% of orders"
    },
    {
     "out": "Avery Lee\norders | customers\n['2026', '01', '05']"
    },
    {
     "out": "orders_2026_01.csv\norders_2026_02.csv\nTrue"
    }
   ],
   "quiz": [
    {
     "out": "'a b'"
    },
    {
     "out": "['A', 'B', 'C']"
    },
    {
     "out": "3 rows"
    }
   ],
   "exercise": {
    "out": "total_amount"
   }
  },
  "b7": {
   "steps": [
    {
     "out": "   order_id  amount\n0      1001   250.0\n1      1002    80.5\n2      1003  1200.0"
    },
    {
     "out": "[False, False, True, False, False, False, True, False, True, False]\n   order_id   amount\n2      1003  1200.00\n6      1007   310.25\n8      1009   640.00"
    },
    {
     "out": "[1001, 1003]\n2 rows"
    },
    {
     "out": "ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all()."
    },
    {
     "out": "[1002, 1004, 1006, 1008, 1010]\n   order_id   amount\n2      1003  1200.00\n8      1009   640.00\n6      1007   310.25"
    }
   ],
   "quiz": [
    {
     "out": "4"
    },
    {
     "out": "4"
    },
    {
     "out": "[1002, 1004]"
    }
   ],
   "exercise": {
    "out": "[1002]"
   }
  },
  "i8": {
   "steps": [
    {
     "out": "order_id       0\ncustomer_id    0\norder_date     0\namount         2\nstatus         0\nregion         0\ndtype: int64\n[1004, 1006]"
    },
    {
     "out": "   order_id amount\n3      1004    N/A\n5      1006       \nobject",
     "out3": "   order_id amount\n3      1004    N/A\n5      1006       \nstr"
    },
    {
     "out": "2640.74\n8 of 10\n330.09"
    },
    {
     "out": "264.07\n8 rows with an amount"
    },
    {
     "out": "False\nTrue"
    }
   ],
   "quiz": [
    {
     "out": "2"
    },
    {
     "out": "8"
    },
    {
     "out": "True"
    }
   ],
   "exercise": {
    "out": "[1004]"
   }
  },
  "i9": {
   "steps": [
    {
     "out": "['250.00', '80.50', '1200.00', 'N/A', '45.00', '', '310.25', '99.99', '640.00', '15.00']"
    },
    {
     "out": "ValueError: Unable to parse string \"N/A\" at position 3"
    },
    {
     "out": "2640.74\n1 value(s) couldn't be read: ['N/A']"
    },
    {
     "out": "['1250.50', '80', '-15.00', '12']\n[1250.5, 80.0, -15.0, 12.0]"
    },
    {
     "out": "2026-01-05 00:00:00 to 2026-01-25 00:00:00\n['2026-01-05', '2026-01-07', '2026-01-09']"
    },
    {
     "out": "[3.0, nan, 5.0]\n[3, <NA>, 5]"
    }
   ],
   "quiz": [
    {
     "out": "1"
    },
    {
     "out": "NaT"
    },
    {
     "out": "[nan]"
    }
   ],
   "exercise": {
    "out": "2640.74\n1"
   }
  },
  "i10": {
   "steps": [
    {
     "out": "region\nEast     1465.00\nEast      310.25\nNorth     640.00\nSouth      99.99\nWest      125.50\nName: amount, dtype: float64"
    },
    {
     "out": "region\nEast     1775.25\nNorth     640.00\nSouth      99.99\nWest      125.50\nName: amount, dtype: float64\nstatus\nCancelled    1\nOpen         4\nShipped      5\ndtype: int64"
    },
    {
     "out": "  region  orders    total  average  customers\n0   East       4  1775.25   443.81          2\n1  North       2   640.00   640.00          1\n2  South       1    99.99    99.99          1\n3   West       3   125.50    62.75          2"
    },
    {
     "out": "{'East': 4, 'North': 2, 'South': 1, 'West': 3}\n{'East': 4, 'North': 1, 'South': 1, 'West': 2}"
    },
    {
     "out": "  region   status  orders\n0   East     Open       1\n1   East  Shipped       3\n2  North     Open       1\n3  North  Shipped       1\n  region    total\n0   East  1775.25\n1  North   640.00\n3   West   125.50\n2  South    99.99\n['East', 'West']"
    }
   ],
   "quiz": [
    {
     "out": "4"
    },
    {
     "out": "5"
    },
    {
     "out": "1"
    }
   ],
   "exercise": {
    "out": "customer_id\nC01    1465.0\nC03     640.0\nName: amount, dtype: float64"
   }
  },
  "i11": {
   "steps": [
    {
     "out": "(10, 9)\n   order_id customer_id customer_name    tier\n0      1001         C01     Acme Corp    Gold\n1      1002         C02     Birch Ltd  Silver\n2      1003         C01     Acme Corp    Gold\n3      1004         C03     Cedar Inc    Gold"
    },
    {
     "out": "_merge\nboth          9\nleft_only     1\nright_only    0\nName: count, dtype: int64\n   order_id customer_id\n7      1008         C09"
    },
    {
     "out": "left 10\ninner 9\nouter 10"
    },
    {
     "out": "ValueError: You are trying to merge on int64 and object columns for key 'id'. If you wish to proceed you should use pd.concat",
     "out3": "ValueError: You are trying to merge on int64 and str columns for key 'id'. If you wish to proceed you should use pd.concat"
    },
    {
     "out": "   id  x  y\n0   1  a  c\n1   2  b  d"
    },
    {
     "out": "13 rows instead of 10\npandas.errors.MergeError: Merge keys are not unique in right dataset; not a many-to-one merge",
     "out3": "13 rows instead of 10\npandas.errors.MergeError: Merge keys are not unique in right dataset; not a many-to-one merge\n\nDuplicates in right:\n customer_id\n        C01 ..."
    }
   ],
   "quiz": [
    {
     "out": "9"
    },
    {
     "out": "1"
    },
    {
     "out": "1"
    }
   ],
   "exercise": {
    "out": "tier\nBronze      45.00\nGold      2105.00\nSilver     390.75\nName: amount, dtype: float64"
   }
  },
  "i12": {
   "steps": [
    {
     "out": "1 orphan(s)\n   order_id customer_id\n7      1008         C09"
    },
    {
     "out": "[True, False, True]\n[True, True, True]"
    },
    {
     "out": "True\n0 repeated id(s)"
    },
    {
     "out": "0 customer(s) with no orders"
    },
    {
     "out": "ValueError: 1 order(s) point at customers that don't exist: ['C09']"
    }
   ],
   "quiz": [
    {
     "out": "2"
    },
    {
     "out": "9"
    },
    {
     "out": "False"
    }
   ],
   "exercise": {
    "out": "[1008]"
   }
  },
  "i13": {
   "steps": [
    {
     "out": "6 columns expected, 6 found"
    },
    {
     "out": "Missing: []\nExtra: []"
    },
    {
     "out": "order_id     whole    0 bad  []\ncustomer_id  text     0 bad  []\norder_date   date     0 bad  []\namount       decimal  1 bad  ['N/A']\nstatus       text     0 bad  []\nregion       text     0 bad  []"
    },
    {
     "out": "order_id 0 empty\ncustomer_id 0 empty\norder_date 0 empty\nstatus 0 empty\nstatus not allowed: ['shipped']"
    },
    {
     "out": "column     problem  rows  examples\namount not decimal     1     [N/A]\nstatus not allowed     1 [shipped]"
    }
   ],
   "quiz": [
    {
     "out": "2"
    },
    {
     "out": "['a']"
    },
    {
     "out": "2"
    }
   ],
   "exercise": {
    "out": "2"
   }
  },
  "i14": {
   "steps": [
    {
     "out": "['orders_east.csv', 'orders_north.csv', 'orders_south.csv', 'orders_west.csv', 'readme.txt']"
    },
    {
     "out": "['orders_east.csv', 'orders_north.csv', 'orders_south.csv', 'orders_west.csv']"
    },
    {
     "out": "orders_east.csv 4 row(s)\norders_north.csv 2 row(s)\norders_south.csv 1 row(s)\norders_west.csv 3 row(s)\n(10, 7)"
    },
    {
     "out": "True\nsource_file\norders_east.csv     4\norders_north.csv    2\norders_south.csv    1\norders_west.csv     3\nName: count, dtype: int64"
    },
    {
     "out": "Skipped: ['orders_broken.csv']\n10 rows"
    }
   ],
   "quiz": [
    {
     "out": "5"
    },
    {
     "out": "orders_east"
    },
    {
     "out": "3"
    }
   ],
   "exercise": {
    "out": "orders_east.csv 4"
   }
  },
  "i15": {
   "steps": [
    {
     "out": "[250.0, None, None, 80.5]"
    },
    {
     "out": "12\nNot a number: invalid literal for int() with base 10: 'x'\nNot text at all: TypeError"
    },
    {
     "out": "Columns ok\nValueError: Missing column(s): ['net_amount']. The file has: ['order_id', 'customer_id', 'order_date', 'amount', 'status', 'region']"
    },
    {
     "out": "INFO Reading orders.csv\nINFO Read 10 rows\nWARNING 2 order(s) have no amount"
    },
    {
     "out": "INFO Loaded orders.csv: 10 rows\nERROR File not found: missing.csv\nFileNotFoundError: [Errno 2] No such file or directory: 'missing.csv'"
    }
   ],
   "quiz": [
    {
     "out": "good"
    },
    {
     "out": "no such position"
    },
    {
     "out": "1000.0"
    }
   ],
   "exercise": {
    "out": "3"
   }
  },
  "i16": {
   "steps": [
    {
     "out": "{'C01': 3, 'C02': 2, 'C03': 2, 'C04': 1, 'C05': 1, 'C09': 1}\n6 customers"
    },
    {
     "out": "customer_id  order_id order_date\n        C01      1010 2026-01-25\n        C02      1006 2026-01-15\n        C03      1009 2026-01-22\n        C04      1005 2026-01-12\n        C05      1007 2026-01-18\n        C09      1008 2026-01-20"
    },
    {
     "out": "6 rows\nTrue"
    },
    {
     "out": "[1010, 1006, 1009, 1005, 1007, 1008]"
    },
    {
     "out": "1006 nan\n80.5"
    }
   ],
   "quiz": [
    {
     "out": "6"
    },
    {
     "out": "1010"
    },
    {
     "out": "3"
    }
   ],
   "exercise": {
    "out": "[1001, 1002, 1004, 1005, 1007, 1008]"
   }
  }
 },
 "files": {
  "orders.xlsx": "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"
 }
}; if (typeof module !== "undefined") module.exports = root.LP_OUT; })(typeof window !== "undefined" ? window : globalThis);
