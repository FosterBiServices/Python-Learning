/* The practice files every lesson uses. Generic orders and customers, with a few problems on purpose:
   "N/A" and an empty amount, "shipped" in small letters, a region with a space after it ("East "), and an order for a
   customer (C09) who isn't in customers.csv. Changing a value here changes lesson outputs: run src/tools/run_lessons.py. */
(function (root) {
  const D = {};
  D.files = {
    'orders.csv': 'order_id,customer_id,order_date,amount,status,region\n'
      + '1001,C01,2026-01-05,250.00,Shipped,East\n'
      + '1002,C02,2026-01-06,80.50,Open,West\n'
      + '1003,C01,2026-01-09,1200.00,Shipped,East\n'
      + '1004,C03,2026-01-10,N/A,Open,North\n'
      + '1005,C04,2026-01-12,45.00,shipped,West\n'
      + '1006,C02,2026-01-15,,Cancelled,West\n'
      + '1007,C05,2026-01-18,310.25,Shipped,East \n'
      + '1008,C09,2026-01-20,99.99,Open,South\n'
      + '1009,C03,2026-01-22,640.00,Shipped,North\n'
      + '1010,C01,2026-01-25,15.00,Open,East\n',
    'customers.csv': 'customer_id,customer_name,tier,signup_date\n'
      + 'C01,Acme Corp,Gold,2024-03-01\n'
      + 'C02,Birch Ltd,Silver,2025-07-15\n'
      + 'C03,Cedar Inc,Gold,2023-11-20\n'
      + 'C04,Delta Co,Bronze,2026-01-02\n'
      + 'C05,Echo LLC,Silver,2025-02-10\n'
  };
  root.LP_DATA = D;
  if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
