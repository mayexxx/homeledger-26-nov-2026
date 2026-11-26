const CATEGORIES = [
  {
    id: "housing",
    name: "Housing",
    type: "expense",
    description: "Monthly rent, renter insurance, and basic home upkeep.",
  },
  {
    id: "groceries",
    name: "Groceries",
    type: "expense",
    description: "Supermarket runs, fresh produce, and household pantry staples.",
  },
  {
    id: "transport",
    name: "Transport",
    type: "expense",
    description: "Fuel, transit passes, parking, and routine vehicle service.",
  },
  {
    id: "dining",
    name: "Dining",
    type: "expense",
    description: "Restaurants, coffee shops, takeout meals, and casual lunches.",
  },
  {
    id: "utilities",
    name: "Utilities",
    type: "expense",
    description: "Electricity, water, natural gas, home internet, and mobile plan.",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    type: "expense",
    description: "Movies, concerts, books, museum tickets, and weekend outings.",
  },
  {
    id: "savings",
    name: "Savings",
    type: "expense",
    description: "Scheduled monthly transfers toward emergency and goal reserves.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    type: "expense",
    description: "Pharmacy prescriptions, dental visits, copays, and wellness care.",
  },
  {
    id: "subscriptions",
    name: "Subscriptions",
    type: "expense",
    description: "Recurring media streaming, cloud storage, and software memberships.",
  },
  {
    id: "clothing",
    name: "Clothing",
    type: "expense",
    description: "Everyday apparel, seasonal footwear, and wardrobe essentials.",
  },
  {
    id: "salary",
    name: "Salary",
    type: "income",
    description: "Primary biweekly and monthly take-home pay from full-time employment.",
  },
  {
    id: "freelance",
    name: "Freelance",
    type: "income",
    description: "Independent consulting, design work, and short-term project invoices.",
  },
];

const ACCOUNTS = [
  {
    id: "checking",
    name: "Primary Checking",
    type: "checking",
    openingBalance: 4850.0,
  },
  {
    id: "savings",
    name: "High-Yield Savings",
    type: "savings",
    openingBalance: 14200.0,
  },
  {
    id: "credit-card",
    name: "Everyday Rewards Card",
    type: "credit-card",
    openingBalance: -620.5,
  },
  {
    id: "cash",
    name: "Household Cash",
    type: "cash",
    openingBalance: 340.0,
  },
];

const BUDGETS = {
  housing: 1500,
  groceries: 550,
  transport: 240,
  dining: 220,
  utilities: 260,
  entertainment: 140,
  savings: 800,
  healthcare: 150,
  subscriptions: 75,
  clothing: 160,
};

const TRANSACTIONS = [
  // June 2026
  {
    id: "tx-202606-01",
    date: "2026-06-01",
    description: "June apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202606-02",
    date: "2026-06-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202606-03",
    date: "2026-06-04",
    description: "Trader Market weekly groceries",
    category: "groceries",
    account: "credit-card",
    amount: 142.65,
    type: "expense"
  },
  {
    id: "tx-202606-04",
    date: "2026-06-09",
    description: "City electric and fiber internet",
    category: "utilities",
    account: "checking",
    amount: 218.4,
    type: "expense"
  },
  {
    id: "tx-202606-05",
    date: "2026-06-14",
    description: "Regional transit pass and fuel",
    category: "transport",
    account: "credit-card",
    amount: 168.0,
    type: "expense"
  },
  {
    id: "tx-202606-06",
    date: "2026-06-18",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202606-07",
    date: "2026-06-22",
    description: "Fresh Valley supermarket",
    category: "groceries",
    account: "credit-card",
    amount: 118.9,
    type: "expense"
  },
  {
    id: "tx-202606-08",
    date: "2026-06-26",
    description: "Brand identity freelance milestone",
    category: "freelance",
    account: "checking",
    amount: 650.0,
    type: "income"
  },
  // July 2026
  {
    id: "tx-202607-01",
    date: "2026-07-01",
    description: "July apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202607-02",
    date: "2026-07-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202607-03",
    date: "2026-07-05",
    description: "Greenleaf grocery run",
    category: "groceries",
    account: "credit-card",
    amount: 156.3,
    type: "expense"
  },
  {
    id: "tx-202607-04",
    date: "2026-07-10",
    description: "Summer electric and water bill",
    category: "utilities",
    account: "checking",
    amount: 244.15,
    type: "expense"
  },
  {
    id: "tx-202607-05",
    date: "2026-07-13",
    description: "Neighborhood bistro dinner",
    category: "dining",
    account: "credit-card",
    amount: 84.5,
    type: "expense"
  },
  {
    id: "tx-202607-06",
    date: "2026-07-18",
    description: "Dental cleaning copay",
    category: "healthcare",
    account: "checking",
    amount: 95.0,
    type: "expense"
  },
  {
    id: "tx-202607-07",
    date: "2026-07-21",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202607-08",
    date: "2026-07-27",
    description: "Outdoor concert tickets",
    category: "entertainment",
    account: "credit-card",
    amount: 112.0,
    type: "expense"
  },
  // August 2026
  {
    id: "tx-202608-01",
    date: "2026-08-01",
    description: "August apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202608-02",
    date: "2026-08-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202608-03",
    date: "2026-08-06",
    description: "Supermarket pantry restock",
    category: "groceries",
    account: "credit-card",
    amount: 164.2,
    type: "expense"
  },
  {
    id: "tx-202608-04",
    date: "2026-08-11",
    description: "Electric, gas, and mobile service",
    category: "utilities",
    account: "checking",
    amount: 252.8,
    type: "expense"
  },
  {
    id: "tx-202608-05",
    date: "2026-08-15",
    description: "Running shoes and work shirts",
    category: "clothing",
    account: "credit-card",
    amount: 138.75,
    type: "expense"
  },
  {
    id: "tx-202608-06",
    date: "2026-08-19",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202608-07",
    date: "2026-08-24",
    description: "Web analytics audit invoice",
    category: "freelance",
    account: "checking",
    amount: 480.0,
    type: "income"
  },
  // September 2026
  {
    id: "tx-202609-01",
    date: "2026-09-01",
    description: "September apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202609-02",
    date: "2026-09-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202609-03",
    date: "2026-09-05",
    description: "Harvest Co-op groceries",
    category: "groceries",
    account: "credit-card",
    amount: 134.4,
    type: "expense"
  },
  {
    id: "tx-202609-04",
    date: "2026-09-09",
    description: "Streaming and cloud subscriptions",
    category: "subscriptions",
    account: "credit-card",
    amount: 64.99,
    type: "expense"
  },
  {
    id: "tx-202609-05",
    date: "2026-09-14",
    description: "Oil change and commuter rail pass",
    category: "transport",
    account: "credit-card",
    amount: 194.5,
    type: "expense"
  },
  {
    id: "tx-202609-06",
    date: "2026-09-18",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202609-07",
    date: "2026-09-25",
    description: "Farmers market produce and bakery",
    category: "groceries",
    account: "cash",
    amount: 68.0,
    type: "expense"
  },
  // October 2026
  {
    id: "tx-202610-01",
    date: "2026-10-01",
    description: "October apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202610-02",
    date: "2026-10-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202610-03",
    date: "2026-10-04",
    description: "Weekly grocery shopping",
    category: "groceries",
    account: "credit-card",
    amount: 149.85,
    type: "expense"
  },
  {
    id: "tx-202610-04",
    date: "2026-10-10",
    description: "Autumn utilities and internet",
    category: "utilities",
    account: "checking",
    amount: 229.6,
    type: "expense"
  },
  {
    id: "tx-202610-05",
    date: "2026-10-15",
    description: "Ramen house dinner with friends",
    category: "dining",
    account: "credit-card",
    amount: 76.25,
    type: "expense"
  },
  {
    id: "tx-202610-06",
    date: "2026-10-19",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202610-07",
    date: "2026-10-23",
    description: "Technical copywriting retainer",
    category: "freelance",
    account: "checking",
    amount: 720.0,
    type: "income"
  },
  {
    id: "tx-202610-08",
    date: "2026-10-28",
    description: "Autumn jacket and wool socks",
    category: "clothing",
    account: "credit-card",
    amount: 124.0,
    type: "expense"
  },
  // November 2026
  {
    id: "tx-202611-01",
    date: "2026-11-01",
    description: "November apartment rent",
    category: "housing",
    account: "checking",
    amount: 1450.0,
    type: "expense"
  },
  {
    id: "tx-202611-02",
    date: "2026-11-01",
    description: "Monthly payroll deposit",
    category: "salary",
    account: "checking",
    amount: 5200.0,
    type: "income"
  },
  {
    id: "tx-202611-03",
    date: "2026-11-02",
    description: "Renter insurance policy",
    category: "housing",
    account: "checking",
    amount: 32.0,
    type: "expense"
  },
  {
    id: "tx-202611-03b",
    date: "2026-11-03",
    description: "Trader Market grocery run",
    category: "groceries",
    account: "credit-card",
    amount: 148.35,
    type: "expense"
  },
  {
    id: "tx-202611-04",
    date: "2026-11-05",
    description: "Monthly commuter rail pass",
    category: "transport",
    account: "credit-card",
    amount: 118.0,
    type: "expense"
  },
  {
    id: "tx-202611-05",
    date: "2026-11-07",
    description: "Streaming, music, and cloud bundle",
    category: "subscriptions",
    account: "credit-card",
    amount: 68.5,
    type: "expense"
  },
  {
    id: "tx-202611-06",
    date: "2026-11-09",
    description: "Electric, gas, and fiber internet",
    category: "utilities",
    account: "checking",
    amount: 238.9,
    type: "expense"
  },
  {
    id: "tx-202611-07",
    date: "2026-11-11",
    description: "Corner cafe lunch and coffee",
    category: "dining",
    account: "cash",
    amount: 42.75,
    type: "expense"
  },
  {
    id: "tx-202611-08",
    date: "2026-11-13",
    description: "Fresh Valley weekly groceries",
    category: "groceries",
    account: "credit-card",
    amount: 162.1,
    type: "expense"
  },
  {
    id: "tx-202611-09",
    date: "2026-11-15",
    description: "Pharmacy prescription and vitamins",
    category: "healthcare",
    account: "credit-card",
    amount: 64.3,
    type: "expense"
  },
  {
    id: "tx-202611-10",
    date: "2026-11-16",
    description: "Highway fuel fill-up",
    category: "transport",
    account: "credit-card",
    amount: 54.6,
    type: "expense"
  },
  {
    id: "tx-202611-11",
    date: "2026-11-18",
    description: "Emergency fund monthly transfer",
    category: "savings",
    account: "savings",
    amount: 800.0,
    type: "expense"
  },
  {
    id: "tx-202611-12",
    date: "2026-11-20",
    description: "Website accessibility consulting invoice",
    category: "freelance",
    account: "checking",
    amount: 540.0,
    type: "income"
  },
  {
    id: "tx-202611-13",
    date: "2026-11-21",
    description: "Cinema tickets and bookstore",
    category: "entertainment",
    account: "credit-card",
    amount: 78.4,
    type: "expense"
  },
  {
    id: "tx-202611-14",
    date: "2026-11-22",
    description: "Winter sweater and gloves",
    category: "clothing",
    account: "credit-card",
    amount: 96.5,
    type: "expense"
  },
  {
    id: "tx-202611-15",
    date: "2026-11-24",
    description: "Holiday week supermarket haul",
    category: "groceries",
    account: "credit-card",
    amount: 174.8,
    type: "expense"
  },
  {
    id: "tx-202611-16",
    date: "2026-11-25",
    description: "Family Thai takeout dinner",
    category: "dining",
    account: "credit-card",
    amount: 92.4,
    type: "expense"
  },
];
