/* Written by src/tools/make_outputs.js from running the lessons. Do not edit by hand. */
(function (root) { root.LP_OUT = {
 "pandas": "2.2.3",
 "pandas3": "3.0.5",
 "lessons": {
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
  }
 }
}; if (typeof module !== "undefined") module.exports = root.LP_OUT; })(typeof window !== "undefined" ? window : globalThis);
