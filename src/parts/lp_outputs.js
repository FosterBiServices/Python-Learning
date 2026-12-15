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
  },
  "a1": {
   "steps": [
    {
     "out": "customer_id order_date  amount  previous_amount\n        C01 2026-01-05   250.0              NaN\n        C01 2026-01-09  1200.0            250.0\n        C01 2026-01-25    15.0           1200.0\n        C02 2026-01-06    80.5              NaN\n        C02 2026-01-15     NaN             80.5\n        C03 2026-01-10     NaN              NaN"
    },
    {
     "out": "order_date  amount  running_total\n2026-01-05   250.0          250.0\n2026-01-09  1200.0         1450.0\n2026-01-25    15.0         1465.0"
    },
    {
     "out": "region  order_id  amount  rank_in_region\n  East      1003 1200.00             1.0\n  East      1007  310.25             2.0\n  East      1001  250.00             3.0\n  East      1010   15.00             4.0\n North      1009  640.00             1.0"
    },
    {
     "out": "customer_id order_date  days_since_last\n        C01 2026-01-05              NaN\n        C01 2026-01-09              4.0\n        C01 2026-01-25             16.0\n        C02 2026-01-06              NaN\n        C02 2026-01-15              9.0"
    },
    {
     "out": "10 rows\n order_id  amount  region_total  share\n     1001  250.00       1775.25   14.1\n     1003 1200.00       1775.25   67.6\n     1010   15.00       1775.25    0.8\n     1007  310.25       1775.25   17.5"
    }
   ],
   "quiz": [
    {
     "out": "10"
    },
    {
     "out": "[nan, 5.0, 7.0]"
    },
    {
     "out": "[4.0, 1.0, 1.0, 3.0]"
    }
   ],
   "exercise": {
    "out": "[1, 2, 3]"
   }
  },
  "a3": {
   "steps": [
    {
     "out": "{'orders': '2026-01-10'}"
    },
    {
     "out": "6 new row(s) after 2026-01-10\n[1005, 1006, 1007, 1008, 1009, 1010]"
    },
    {
     "out": "Watermark is now 2026-01-25"
    },
    {
     "out": "0 new row(s)"
    },
    {
     "out": "2 row(s) in the window, 0 not loaded yet"
    },
    {
     "out": "Full load"
    }
   ],
   "quiz": [
    {
     "out": "False"
    },
    {
     "out": "False"
    },
    {
     "out": "2026-01-25"
    }
   ],
   "exercise": {
    "out": "[1009, 1010]\n2026-01-25"
   }
  },
  "a5": {
   "steps": [
    {
     "out": "3 tables: ['orders', 'customers', 'products']"
    },
    {
     "out": "(5, 4)"
    },
    {
     "out": "    table status  rows                                                                  error\n   orders     ok    10                                                                       \ncustomers     ok     5                                                                       \n products failed     0 FileNotFoundError: [Errno 2] No such file or directory: 'products.csv'"
    },
    {
     "out": "RuntimeError: 1 of 3 table(s) failed: ['products']"
    },
    {
     "out": "customers_by_region -> missing column(s) ['region']"
    }
   ],
   "quiz": [
    {
     "out": "['order_id', 'customer_id']"
    },
    {
     "out": "15"
    },
    {
     "out": "['orders', 'customers']"
    }
   ],
   "exercise": {
    "out": "['orders', 'customers']"
   }
  },
  "a6": {
   "steps": [
    {
     "out": "<class 'list'> 2\n   id customer.id customer.tier\n0   1         C01          Gold\n1   2         C02        Silver"
    },
    {
     "out": "2 2"
    },
    {
     "out": "try 1 failed (the server took too long); waiting and trying again\n4 rows on page 2"
    },
    {
     "out": "page 1 : 4 rows\ntry 1 failed (the server took too long); waiting and trying again\npage 2 : 4 rows\npage 3 : 2 rows\n10 rows in all"
    },
    {
     "out": "(10, 6)\nTrue True"
    }
   ],
   "quiz": [
    {
     "out": "2"
    },
    {
     "out": "['a.b']"
    },
    {
     "out": "[0.01, 0.02, 0.04]"
    }
   ],
   "exercise": {
    "out": "10"
   }
  },
  "a7": {
   "steps": [
    {
     "out": "['order_id', 'amount']\n[1250.5, -15.0, nan]"
    },
    {
     "out": "all checks passed"
    },
    {
     "out": "AssertionError: expected [12.0], got [nan]"
    },
    {
     "out": "3 passed"
    },
    {
     "out": "['order_id', 'customer_id', 'order_date', 'amount', 'status', 'region']"
    }
   ],
   "quiz": [
    {
     "out": "['net_amount_($)']"
    },
    {
     "out": "[1000.0]"
    },
    {
     "out": "test_clean_columns"
    }
   ],
   "exercise": {
    "out": "ok"
   }
  },
  "a8": {
   "steps": [
    {
     "out": "(200000, 6)"
    },
    {
     "out": "loop 4.80s, column 0.0011s, about 4,364 times faster",
     "varies": true
    },
    {
     "out": "{'small': 140000, 'large': 60000}\n amount   band\n  250.0 medium\n   80.5  small\n 1200.0    big\n    NaN  small"
    },
    {
     "out": "chunk 1 : 3 row(s)\nchunk 2 : 3 row(s)\nchunk 3 : 3 row(s)\nchunk 4 : 1 row(s)\n10 rows, total 2640.74"
    },
    {
     "out": "['amount', 'region'] category\nTrue"
    }
   ],
   "quiz": [
    {
     "out": "3"
    },
    {
     "out": "['small', 'big']"
    },
    {
     "out": "['b']"
    }
   ],
   "exercise": {
    "out": "2640.74"
   }
  }
 },
 "files": {
  "orders.xlsx": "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"
 }
}; if (typeof module !== "undefined") module.exports = root.LP_OUT; })(typeof window !== "undefined" ? window : globalThis);
