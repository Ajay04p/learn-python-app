import type { LessonContent } from '../../types'

export const csv: LessonContent = {
  id: 'csv',
  title: 'Reading a CSV',
  intro: [
    "BAs live in exports — CSV files are just plain text with commas. Python's built-in `csv` module lets you read rows without leaving Python. (We'll use `io.StringIO` to stand in for a real file — on your own machine you'd `open()` an actual file instead, everything after that is identical.)",
  ],
  tryIt: {
    description: 'Read a small CSV and print two fields from each row.',
    code: `import csv\nfrom io import StringIO\n\ndata = """name,total,region\nPriya Patel,249.99,West\nSam Lee,88.50,East\nMaria Chen,312.00,West"""\n\nreader = csv.DictReader(StringIO(data))\nfor row in reader:\n    print(row["name"], row["total"])`,
  },
  predict: {
    description: 'What does this print?',
    code: `import csv\nfrom io import StringIO\n\ndata = "a,b\\n1,2\\n3,4"\nrows = list(csv.reader(StringIO(data)))\nprint(len(rows))`,
    options: ['2', '3', '1', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'Given this CSV text, read it with `csv.DictReader` and print the `total` for every customer whose total is over `100` (just the value, nothing else).',
    initialCode: `import csv\nfrom io import StringIO\n\ndata = "customer,total\\nJordan Kim,540\\nAlex Rivera,95"\nreader = csv.DictReader(StringIO(data))\n\n# your loop here`,
    expectedOutput: '540',
  },
  recap: [
    'CSV files are plain text with comma-separated values',
    '`csv.DictReader` turns each row into a dict keyed by the header',
    '`io.StringIO` lets you treat a text string like a file — a real `open(filename)` gives you the same kind of object',
  ],
  completeXp: 40,
}

export const excel: LessonContent = {
  id: 'excel',
  title: 'Reading an Excel file',
  intro: [
    "Most BAs live in `.xlsx`, not CSV. `pandas.read_excel()` reads one directly; `.to_excel()` writes one out. Here we'll build a small Excel file in memory and read it right back — the same round trip you'd do with a real file on disk.",
  ],
  tryIt: {
    description:
      'Round-trip a small table through an in-memory Excel file. (The `micropip.install` line fetches the Excel engine — a one-time setup step this app needs since it runs in a browser sandbox.)',
    code: `import micropip\nawait micropip.install("openpyxl")\n\nimport pandas as pd\nfrom io import BytesIO\n\ndf = pd.DataFrame({\n    "customer": ["Priya Patel", "Sam Lee"],\n    "total": [249.99, 88.50],\n})\n\nbuffer = BytesIO()\ndf.to_excel(buffer, index=False)\nbuffer.seek(0)\n\nloaded = pd.read_excel(buffer)\nprint(loaded)`,
    packages: ['pandas', 'micropip'],
  },
  predict: {
    description: 'How many rows does this table have?',
    code: `import pandas as pd\n\ndf = pd.DataFrame({"a": [1, 2, 3]})\nprint(len(df))`,
    options: ['1', '2', '3', 'Error'],
    correctIndex: 2,
  },
  scenario: {
    description:
      'A DataFrame is written to an in-memory Excel buffer for you. Read the buffer back into a DataFrame called `loaded`, then print the sum of its `"amount"` column.',
    initialCode: `import micropip\nawait micropip.install("openpyxl")\n\nimport pandas as pd\nfrom io import BytesIO\n\ndf = pd.DataFrame({"vendor": ["Acme", "Globex"], "amount": [500, 730]})\nbuffer = BytesIO()\ndf.to_excel(buffer, index=False)\nbuffer.seek(0)\n\n# Read the buffer back into a DataFrame called \`loaded\`\nloaded = ...\n\nprint(loaded["amount"].sum())`,
    expectedOutput: '1230',
    packages: ['pandas', 'micropip'],
  },
  recap: [
    '`pd.read_excel()` reads an `.xlsx` file into a DataFrame; `.to_excel()` writes one out',
    "On a real machine you'd pass a filename — here an in-memory buffer keeps the lesson self-contained",
    "A DataFrame is pandas' table type — rows and named columns, like a spreadsheet",
  ],
  completeXp: 40,
}

export const pandasIntro: LessonContent = {
  id: 'pandas-intro',
  title: 'Intro to pandas',
  intro: [
    'pandas is the tool that turns "manually filtering a spreadsheet" into a few lines of code: filter, group, summarize.',
  ],
  tryIt: {
    description: 'Filter rows and summarize a column.',
    code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "region": ["West", "East", "West", "South"],\n    "total": [420, 88, 650, 199],\n})\n\nwest_orders = df[df["region"] == "West"]\nprint(west_orders)\nprint(df["total"].mean())`,
    packages: ['pandas'],
  },
  predict: {
    description: 'What does this print?',
    code: `import pandas as pd\ndf = pd.DataFrame({"total": [100, 200, 300]})\nbig = df[df["total"] > 150]\nprint(len(big))`,
    options: ['1', '2', '3', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'Given `orders` with columns `region` and `total`, filter to only `"West"` rows and print the sum of their totals with `.sum()`.',
    initialCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "region": ["West", "East", "West", "South"],\n    "total": [420, 88, 650, 199],\n})\n\nwest_total = ...\n\nprint(west_total)`,
    expectedOutput: '1070',
    packages: ['pandas'],
  },
  recap: [
    'A DataFrame is pandas\' table type: rows + named columns',
    'Boolean filtering: `df[df["col"] == value]` keeps only matching rows',
    '`.sum()`, `.mean()`, `.count()` summarize a column',
    'pandas replaces most manual spreadsheet filtering and formula work',
  ],
  completeXp: 45,
}

export const joins: LessonContent = {
  id: 'joins',
  title: 'Joining tables',
  intro: [
    'The VLOOKUP moment. `pandas.merge()` combines two tables on a shared key column — the same idea as VLOOKUP/INDEX-MATCH, but for the whole table at once instead of one cell at a time.',
  ],
  tryIt: {
    description: 'Merge orders with customer names.',
    code: `import pandas as pd\n\norders = pd.DataFrame({"order_id": [1, 2, 3], "customer_id": [101, 102, 101]})\ncustomers = pd.DataFrame({"customer_id": [101, 102], "name": ["Priya Patel", "Sam Lee"]})\n\nmerged = orders.merge(customers, on="customer_id")\nprint(merged)`,
    packages: ['pandas'],
  },
  predict: {
    description: 'How many columns does the merged table have?',
    code: `import pandas as pd\na = pd.DataFrame({"id": [1, 2], "val": ["x", "y"]})\nb = pd.DataFrame({"id": [1, 2], "label": ["A", "B"]})\nmerged = a.merge(b, on="id")\nprint(len(merged.columns))`,
    options: ['2', '3', '4', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'Merge `orders` (order_id, customer_id, total) with `customers` (customer_id, name) on `customer_id`, then print the `name` of the order with the highest total.',
    initialCode: `import pandas as pd\n\norders = pd.DataFrame({"order_id": [1, 2], "customer_id": [101, 102], "total": [300, 150]})\ncustomers = pd.DataFrame({"customer_id": [101, 102], "name": ["Priya Patel", "Sam Lee"]})\n\nmerged = ...\n\nprint(merged.loc[merged["total"].idxmax(), "name"])`,
    expectedOutput: 'Priya Patel',
    packages: ['pandas'],
  },
  recap: [
    '`.merge(other, on="key_column")` joins two tables on a shared column — the pandas equivalent of VLOOKUP',
    'Every matching row combination gets combined into one row with all columns from both tables',
    'This replaces manually dragging VLOOKUP formulas down a spreadsheet',
  ],
  completeXp: 45,
}

export const pivots: LessonContent = {
  id: 'pivots',
  title: 'Pivot tables',
  intro: [
    'Excel pivot tables summarize data by grouping rows. pandas does this with `.groupby()` (or `.pivot_table()`), directly in code.',
  ],
  tryIt: {
    description: 'Sum totals by region.',
    code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "region": ["West", "East", "West", "East"],\n    "total": [420, 88, 650, 199],\n})\n\nsummary = df.groupby("region")["total"].sum()\nprint(summary)`,
    packages: ['pandas'],
  },
  predict: {
    description: 'What does this print?',
    code: `import pandas as pd\ndf = pd.DataFrame({"region": ["A", "A", "B"], "n": [1, 2, 3]})\nresult = df.groupby("region")["n"].sum()\nprint(result["A"])`,
    options: ['1', '2', '3', 'Error'],
    correctIndex: 2,
  },
  scenario: {
    description:
      'Compute the average total per region with `.groupby()`, then print the average for `"West"` by indexing the result with `["West"]`.',
    initialCode: `import pandas as pd\n\ndf = pd.DataFrame({\n    "region": ["West", "East", "West", "East"],\n    "total": [420, 80, 650, 200],\n})\n\nregion_avg = ...\n\nprint(region_avg["West"])`,
    expectedOutput: '535.0',
    packages: ['pandas'],
  },
  recap: [
    '`.groupby("col")` groups rows that share a value, like a pivot table\'s row labels',
    'Chain an aggregation (`.sum()`, `.mean()`, `.count()`) to summarize each group',
    '`.pivot_table()` does the same thing with Excel-pivot-like syntax (`index=`, `values=`, `aggfunc=`)',
  ],
  completeXp: 45,
}

export const cleaning: LessonContent = {
  id: 'cleaning',
  title: 'Cleaning messy data',
  intro: [
    'Real data has missing values, duplicates, and wrong types. Before analysis, you clean it: `.dropna()`, `.fillna()`, `.drop_duplicates()`.',
  ],
  tryIt: {
    description: 'Find and remove missing values and duplicate rows.',
    code: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    "customer": ["Priya", "Sam", "Priya", None],\n    "total": [249.99, np.nan, 249.99, 88.5],\n})\n\nprint(df.isna().sum())\ncleaned = df.dropna().drop_duplicates()\nprint(cleaned)`,
    packages: ['pandas', 'numpy'],
  },
  predict: {
    description: 'What does this print?',
    code: `import pandas as pd\ndf = pd.DataFrame({"a": [1, 1, 2]})\nprint(len(df.drop_duplicates()))`,
    options: ['1', '2', '3', 'Error'],
    correctIndex: 1,
  },
  scenario: {
    description:
      "A `total` column has a missing value. Fill missing values with `0` using `.fillna(0)`, then print the sum of the column.",
    initialCode: `import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({"total": [100, np.nan, 50]})\n\nfilled = ...\n\nprint(filled["total"].sum())`,
    expectedOutput: '150.0',
    packages: ['pandas', 'numpy'],
  },
  recap: [
    '`.isna()` flags missing values; `.sum()` on that counts them per column',
    '`.dropna()` removes rows with missing values; `.fillna(value)` replaces them instead',
    '`.drop_duplicates()` removes exact duplicate rows',
    "Clean data before summarizing it, or your totals will be wrong (or the script will crash)",
  ],
  completeXp: 45,
}

export const writingOutput: LessonContent = {
  id: 'writing-output',
  title: 'Writing results back out',
  intro: [
    "Analysis stuck in a script is useless to a stakeholder. `.to_csv()` / `.to_excel()` save cleaned or summarized results back out so someone else can open them.",
  ],
  tryIt: {
    description: 'Turn a summary DataFrame into CSV text.',
    code: `import pandas as pd\n\ndf = pd.DataFrame({"region": ["West", "East"], "total": [1070, 288]})\n\ncsv_text = df.to_csv(index=False)\nprint(csv_text)`,
    packages: ['pandas'],
  },
  predict: {
    description: 'What does this print?',
    code: `import pandas as pd\ndf = pd.DataFrame({"a": [1, 2]})\nout = df.to_csv(index=False)\nprint("a" in out)`,
    options: ['True', 'False', 'Error', 'None'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'Write the DataFrame out with `.to_csv(index=False)` into `csv_text`, then print whether it contains `"West"` using the `in` operator.',
    initialCode: `import pandas as pd\n\ndf = pd.DataFrame({"region": ["West", "East"], "total": [1070, 288]})\n\ncsv_text = ...\n\nprint("West" in csv_text)`,
    expectedOutput: 'True',
    packages: ['pandas'],
  },
  recap: [
    '`.to_csv(index=False)` turns a DataFrame into CSV text (or writes straight to a file if you pass a filename)',
    '`.to_excel()` does the same for `.xlsx`',
    '`index=False` skips writing pandas\' internal row-number column, which you almost never want in the output',
    'This is the step that turns "a script" into "a deliverable"',
  ],
  completeXp: 40,
}

export const module2Lessons: LessonContent[] = [
  csv,
  excel,
  pandasIntro,
  joins,
  pivots,
  cleaning,
  writingOutput,
]
