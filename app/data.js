// Household Ledger data. Every figure is a SAMPLE for one illustrative
// household, the Hartono family of four in Jakarta, and is labelled sample
// on the site. Nothing here is quoted from a real household or a real
// source. All totals are the sum of their parts, checked by hand:
//
// Income, November 2026: 12,000,000 + 4,500,000 + 2,000,000 = 18,500,000.
// Spending, November (8 categories, no savings): planned 13,600,000,
// actual 13,800,000. Savings transfer 3,000,000 both planned and actual.
// Leftover: 18,500,000 - 13,800,000 - 3,000,000 = 1,700,000.
// Set aside in November: 3,000,000 + 1,700,000 = 4,700,000.
//
// Monthly series, Jan-Nov 2026: saved = income - spending, each month.
// Total saved Jan-Nov: 51,600,000. Savings balance: 17,500,000 (start of
// 2026) + 51,600,000 = 69,100,000, split across the three goals
// (50,000,000 + 9,100,000 + 10,000,000 = 69,100,000).
//
// 50/30/20 for November: needs 11,520,000 (62%), wants 2,280,000 (12%),
// savings 4,700,000 (25%) of the 18,500,000 income.

export const HOUSEHOLD = {
  name: 'The Hartono family',
  place: 'Jakarta',
  members: 'Two adults, two children',
  month: 'November 2026',
};

// Monthly income, IDR.
export const INCOME = [
  { source: 'Andi, salary (IT support)', amount: 12000000 },
  { source: 'Sari, salary (part-time admin)', amount: 4500000 },
  { source: 'Side income (weekend catering)', amount: 2000000 },
];

export const TOTAL_INCOME = 18500000;

// Budget categories, November 2026, IDR. "spending" is the eight everyday
// categories; the savings transfer is its own row.
export const CATEGORIES = [
  { name: 'Housing', note: 'Rent, electricity, water', planned: 4000000, actual: 3950000 },
  { name: 'Groceries & food', note: 'Market, supermarket, rice', planned: 3500000, actual: 3720000 },
  { name: 'Transport', note: 'Fuel, tolls, bus', planned: 1200000, actual: 1150000 },
  { name: 'School & children', note: 'Fees, books, activities', planned: 2000000, actual: 2050000 },
  { name: 'Health', note: 'Clinic, pharmacy', planned: 800000, actual: 650000 },
  { name: 'Eating out & fun', note: 'Restaurants, cafe, movies', planned: 1000000, actual: 1280000 },
  { name: 'Clothing & home', note: 'Clothes, shoes, household', planned: 600000, actual: 540000 },
  { name: 'Other', note: 'Phone credit, gifts, fees', planned: 500000, actual: 460000 },
];

export const SAVINGS_TRANSFER = { name: 'Savings transfer', note: 'Auto-transfer on payday', planned: 3000000, actual: 3000000 };

export const PLANNED_SPENDING = 13600000;
export const ACTUAL_SPENDING = 13800000;
export const PLANNED_LEFTOVER = 1900000;
export const ACTUAL_LEFTOVER = 1700000;
export const SET_ASIDE_NOV = 4700000;

// Income, spending (no savings transfer) and saved, IDR, Jan-Nov 2026.
export const MONTHS = [
  { month: 'Jan', income: 18500000, spending: 13900000, saved: 4600000 },
  { month: 'Feb', income: 18500000, spending: 14400000, saved: 4100000 },
  { month: 'Mar', income: 19000000, spending: 14600000, saved: 4400000 },
  { month: 'Apr', income: 18500000, spending: 13500000, saved: 5000000 },
  { month: 'May', income: 18500000, spending: 14100000, saved: 4400000 },
  { month: 'Jun', income: 21500000, spending: 15100000, saved: 6400000 },
  { month: 'Jul', income: 18500000, spending: 14700000, saved: 3800000 },
  { month: 'Aug', income: 18500000, spending: 14200000, saved: 4300000 },
  { month: 'Sep', income: 19200000, spending: 14000000, saved: 5200000 },
  { month: 'Oct', income: 18500000, spending: 13800000, saved: 4700000 },
  { month: 'Nov', income: 18500000, spending: 13800000, saved: 4700000 },
];

// Savings balance, IDR millions, at the end of each month. Starts at 17.5
// (1 Jan 2026) and adds each month's saved figure above.
export const BALANCE_SERIES = [
  { month: 'Jan', value: 22.1 },
  { month: 'Feb', value: 26.2 },
  { month: 'Mar', value: 30.6 },
  { month: 'Apr', value: 35.6 },
  { month: 'May', value: 40.0 },
  { month: 'Jun', value: 46.4 },
  { month: 'Jul', value: 50.2 },
  { month: 'Aug', value: 54.5 },
  { month: 'Sep', value: 59.7 },
  { month: 'Oct', value: 64.4 },
  { month: 'Nov', value: 69.1 },
];

export const SAVED_JAN_NOV = 51600000;
export const BALANCE_START_2026 = 17500000;
export const BALANCE_NOW = 69100000;

// Savings goals, IDR. The three saved amounts add to BALANCE_NOW.
export const GOALS = [
  { name: 'Emergency fund', detail: 'Six months of spending, for a job loss or a hospital bill', target: 50000000, saved: 50000000, note: 'Reached in October 2026' },
  { name: 'Family holiday', detail: 'A week in Bali in December', target: 12000000, saved: 9100000, note: 'Rp 2,900,000 to go' },
  { name: 'New motorbike', detail: 'Replace the 2016 bike before it gives up', target: 25000000, saved: 10000000, note: 'Rp 15,000,000 to go' },
];

// Latest transactions in November 2026, a subset, newest first.
export const TRANSACTIONS = [
  { date: '24 Nov', category: 'Groceries & food', what: 'Weekly market shop', amount: 485000 },
  { date: '23 Nov', category: 'Transport', what: 'Fuel', amount: 200000 },
  { date: '22 Nov', category: 'Eating out & fun', what: 'Family dinner out', amount: 320000 },
  { date: '21 Nov', category: 'School & children', what: 'School fees, second child', amount: 1250000 },
  { date: '20 Nov', category: 'Housing', what: 'Electricity bill', amount: 385000 },
  { date: '19 Nov', category: 'Groceries & food', what: 'Supermarket top-up', amount: 310000 },
  { date: '18 Nov', category: 'Health', what: 'Pharmacy', amount: 145000 },
  { date: '17 Nov', category: 'Transport', what: 'Toll top-up', amount: 150000 },
  { date: '15 Nov', category: 'Eating out & fun', what: 'Weekend cafe', amount: 210000 },
  { date: '14 Nov', category: 'Clothing & home', what: 'School shoes', amount: 275000 },
  { date: '12 Nov', category: 'Other', what: 'Phone credit', amount: 85000 },
  { date: '10 Nov', category: 'Groceries & food', what: 'Rice and cooking oil', amount: 420000 },
];

// The 50/30/20 rule applied to the Hartono November income, IDR.
export const RULE_50_30_20 = { needs: 9250000, wants: 5550000, savings: 3700000 };

// The Hartono November actuals, grouped the same way, IDR.
export const ACTUAL_50_30_20 = { needs: 11520000, wants: 2280000, savings: 4700000 };
