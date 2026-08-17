import type { LessonContent } from '../../types'

export const variables: LessonContent = {
  id: 'variables',
  title: 'Variables & data types',
  intro: [
    "A variable is just a labeled box that holds a piece of data — a customer's name, an order total, a region code. Instead of re-typing a value every time, you give it a name and reuse it.",
    "You'll use three data types constantly: text (`str`), whole numbers (`int`), and decimals (`float`).",
  ],
  tryIt: {
    description:
      'Press Run — first run loads Python in your browser, so it takes a few seconds.',
    code: `customer_name = "Priya Patel"\norder_total = 249.99\nitems_ordered = 3\n\nprint(customer_name)\nprint(order_total)\nprint(items_ordered)`,
  },
  predict: {
    description: "Read the code below — don't run it yet. What do you think it prints?",
    code: `region = "West"\nregion = "East"\nprint(region)`,
    options: ['West', 'East', 'WestEast', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'A vendor invoice needs three fields captured. Store the vendor name `"Acme Supplies"` in a variable called `vendor_name`, the invoice amount `1450.50` in `invoice_amount`, and print them both, amount second.',
    initialCode: `# Your code here\nvendor_name = ...\ninvoice_amount = ...\n\nprint(vendor_name)\nprint(invoice_amount)`,
    expectedOutput: 'Acme Supplies\n1450.5',
  },
  recap: [
    'Variables store data under a reusable name',
    'The three core data types: `str`, `int`, `float`',
    'Reassigning a variable overwrites its previous value',
  ],
  completeXp: 40,
}

export const operators: LessonContent = {
  id: 'operators',
  title: 'Operators & expressions',
  intro: [
    "BAs constantly need to compute things — a discount, a tax, whether an order qualifies for a threshold. Arithmetic operators (`+ - * / // % **`) do the math; comparison operators (`== != < > <= >=`) ask true/false questions; `and`/`or`/`not` combine those questions.",
  ],
  tryIt: {
    description: 'Compute a subtotal, tax, and total for an order.',
    code: `price = 80\ntax_rate = 0.0825\nquantity = 3\n\nsubtotal = price * quantity\ntax = subtotal * tax_rate\ntotal = subtotal + tax\n\nprint(subtotal)\nprint(round(tax, 2))\nprint(round(total, 2))`,
  },
  predict: {
    description: "What does this print?",
    code: `budget = 500\nspent = 620\nprint(spent > budget)`,
    options: ['True', 'False', 'Error', '620'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'A customer qualifies for free shipping if their order total is at least `75` AND they\'re in the `"West"` or `"East"` region. Given `order_total = 82` and `region = "West"`, store the eligibility check in `free_shipping` using `and`/`in`, then print it.',
    initialCode: `order_total = 82\nregion = "West"\n\nfree_shipping = ...\n\nprint(free_shipping)`,
    expectedOutput: 'True',
  },
  recap: [
    'Arithmetic operators compute totals, taxes, discounts',
    'Comparison operators (`>`, `<`, `==`, ...) return `True`/`False`',
    '`and`/`or`/`not` combine conditions into one check',
  ],
  completeXp: 35,
}

export const strings: LessonContent = {
  id: 'strings',
  title: 'Strings & cleaning text',
  intro: [
    'Text data is almost never clean — extra spaces, wrong case, fields that need combining. String methods handle this: `.strip()`, `.lower()`, `.upper()`, `.title()`, `.split()` — and f-strings build formatted messages.',
  ],
  tryIt: {
    description: 'Clean up a messy name and build a greeting from it.',
    code: `raw_name = "  Bob SMITH  "\nclean_name = raw_name.strip().title()\nprint(clean_name)\n\nfirst, last = clean_name.split()\nprint(f"Hello, {first}! Your last name is {last}.")`,
  },
  predict: {
    description: 'What does this print?',
    code: `email = "PRIYA@Example.com"\nprint(email.lower())`,
    options: ['PRIYA@Example.com', 'priya@example.com', 'Priya@example.com', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'A vendor field arrived as `"  acme supplies co.  "` (extra spaces, all lowercase). Clean it up: strip whitespace and convert to title case, storing the result in `vendor_name`, then print it.',
    initialCode: `raw = "  acme supplies co.  "\nvendor_name = ...\nprint(vendor_name)`,
    expectedOutput: 'Acme Supplies Co.',
  },
  recap: [
    '`.strip()` removes leading/trailing whitespace',
    '`.lower()` / `.upper()` / `.title()` change case',
    'f-strings (`f"...{var}..."`) build formatted messages',
    '`.split()` breaks a string into a list on whitespace',
  ],
  completeXp: 35,
}

export const listsDicts: LessonContent = {
  id: 'lists-dicts',
  title: 'Lists & dicts',
  intro: [
    'A list is an ordered collection — like a column of values. A dict maps keys to values — like one row\'s fields (field name → value). Together, a list of dicts represents a whole table of records.',
  ],
  tryIt: {
    description: 'Access values from a dict and a list.',
    code: `order = {"customer": "Priya Patel", "total": 249.99, "region": "West"}\nprint(order["customer"])\nprint(order["total"])\n\nregions = ["West", "East", "West", "North"]\nprint(len(regions))\nprint(regions[0])`,
  },
  predict: {
    description: 'What does this print?',
    code: `sizes = [10, 20, 30]\nsizes.append(40)\nprint(sizes[-1])`,
    options: ['10', '30', '40', 'Error'],
    correctIndex: 2,
  },
  scenario: {
    description:
      'Represent one order as a dict with keys `"customer"` (`"Maria Chen"`), `"total"` (`312.50`), and `"region"` (`"South"`). Store it in `order`, then print `order["customer"]` followed by `order["total"]`.',
    initialCode: `order = ...\n\nprint(order["customer"])\nprint(order["total"])`,
    expectedOutput: 'Maria Chen\n312.5',
  },
  recap: [
    'Lists hold ordered values, indexed from `0` (or `-1` for the last item)',
    'Dicts map keys to values — like one row\'s fields',
    'A list of dicts represents a whole table',
  ],
  completeXp: 35,
}

export const loopsConditionals: LessonContent = {
  id: 'loops-conditionals',
  title: 'Loops & conditionals',
  intro: [
    'Loops repeat an action for every item — check every order, one at a time. Conditionals (`if`/`elif`/`else`) make decisions. Together they let you flag, filter, or count real data.',
  ],
  tryIt: {
    description: 'Flag every order over $500.',
    code: `orders = [420, 88, 650, 199]\n\nfor amount in orders:\n    if amount > 500:\n        print(f"{amount} — flagged: over $500")\n    else:\n        print(f"{amount} — ok")`,
  },
  predict: {
    description: 'What does this print?',
    code: `count = 0\nfor n in [1, 2, 3, 4, 5]:\n    if n % 2 == 0:\n        count += 1\nprint(count)`,
    options: ['2', '3', '5', '0'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'Given `regions = ["West", "East", "West", "South", "West"]`, count how many are `"West"` using a loop, storing the result in `west_count`, then print it.',
    initialCode: `regions = ["West", "East", "West", "South", "West"]\nwest_count = 0\n\n# your loop here\n\nprint(west_count)`,
    expectedOutput: '3',
  },
  recap: [
    '`for` loops repeat code once per item in a list',
    '`if`/`elif`/`else` branch based on a condition',
    'Loops + conditionals together let you filter, flag, or count real data',
  ],
  completeXp: 40,
}

export const functions: LessonContent = {
  id: 'functions',
  title: 'Functions',
  intro: [
    "Functions package up reusable logic so you don't repeat yourself — define once with `def`, call it as many times as you want with different inputs.",
  ],
  tryIt: {
    description: 'Write a reusable discount calculator.',
    code: `def apply_discount(price, percent_off):\n    return price * (1 - percent_off / 100)\n\nprint(apply_discount(100, 20))\nprint(apply_discount(50, 10))`,
  },
  predict: {
    description: 'What does this print?',
    code: `def greet(name):\n    return f"Hi {name}"\n\nmessage = greet("Sam")\nprint(message)`,
    options: ['Hi Sam', 'name', 'greet', 'Error'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'Write a function `flag_large_order` that takes an `amount` and returns `True` if it\'s over `500`, else `False`. Call it with `620` and print the result.',
    initialCode: `def flag_large_order(amount):\n    # your code here\n    ...\n\nprint(flag_large_order(620))`,
    expectedOutput: 'True',
  },
  recap: [
    '`def` defines a function; `return` sends back a value',
    'Functions take parameters and can be called many times with different inputs',
    'Wrapping logic in a function avoids copy-pasting the same code everywhere',
  ],
  completeXp: 40,
}

export const dates: LessonContent = {
  id: 'dates',
  title: 'Working with dates',
  intro: [
    "Reporting periods, deadlines, \"days since\" calculations — Python's `datetime` module handles all of it.",
  ],
  tryIt: {
    description: 'Compute days between two dates and format one nicely.',
    code: `from datetime import date\n\ntoday = date(2026, 8, 16)\norder_date = date(2026, 7, 1)\n\ndays_since_order = (today - order_date).days\nprint(days_since_order)\nprint(today.strftime("%B %d, %Y"))`,
  },
  predict: {
    description: 'What does this print?',
    code: `from datetime import date\nd = date(2026, 1, 31)\nprint(d.month)`,
    options: ['1', '31', '2026', 'Error'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'An invoice was issued on `2026-06-15` and is due 30 days later. Using `timedelta`, compute the due date and print it formatted as `YYYY-MM-DD` with `.isoformat()`.',
    initialCode: `from datetime import date, timedelta\n\nissued = date(2026, 6, 15)\ndue = ...\n\nprint(due.isoformat())`,
    expectedOutput: '2026-07-15',
  },
  recap: [
    '`date(year, month, day)` creates a date',
    'Subtracting two dates gives a `timedelta` with `.days`',
    '`timedelta(days=n)` lets you add/subtract time from a date',
    '`.strftime()` formats a date as text; `.isoformat()` gives `YYYY-MM-DD`',
  ],
  completeXp: 35,
}

export const errorHandling: LessonContent = {
  id: 'error-handling',
  title: 'Error handling',
  intro: [
    "Real data has bad rows, blanks, wrong types. `try`/`except` catches errors so one bad row doesn't crash the whole script.",
  ],
  tryIt: {
    description: 'Skip values that fail to convert instead of crashing.',
    code: `values = ["120", "85", "n/a", "300"]\n\ntotal = 0\nfor v in values:\n    try:\n        total += int(v)\n    except ValueError:\n        print(f"Skipping bad value: {v}")\n\nprint(total)`,
  },
  predict: {
    description: 'What does this print?',
    code: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    result = 0\nprint(result)`,
    options: ['0', '10', 'Error', 'ZeroDivisionError'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'Given `amounts = ["200", "oops", "150"]`, sum only the values that successfully convert to `int`, using `try`/`except`, storing the result in `total`, then print it.',
    initialCode: `amounts = ["200", "oops", "150"]\ntotal = 0\n\n# your loop with try/except here\n\nprint(total)`,
    expectedOutput: '350',
  },
  recap: [
    '`try`/`except` lets code keep running after an error instead of crashing',
    'Catch specific error types (like `ValueError`) rather than swallowing everything',
    "Common in data cleaning: skip or log bad rows instead of stopping the whole script",
  ],
  completeXp: 40,
}

export const module1Lessons: LessonContent[] = [
  variables,
  operators,
  strings,
  listsDicts,
  loopsConditionals,
  functions,
  dates,
  errorHandling,
]
