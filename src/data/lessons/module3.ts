import type { LessonContent } from '../../types'

export const charts: LessonContent = {
  id: 'charts',
  title: 'Charts',
  intro: [
    "A number buried in a script convinces no one — a chart does. `matplotlib` turns a list or DataFrame into a plot you can drop straight into a report.",
    "One quirk: there's no popup window in a browser sandbox, so instead of `plt.show()` we render the figure to an image and display it inline. On your own machine, `plt.show()` works directly.",
  ],
  tryIt: {
    description: 'Build a bar chart of sales by region.',
    code: `import matplotlib\nmatplotlib.use("AGG")\nimport matplotlib.pyplot as plt\nimport io, base64\n\nregions = ["West", "East", "South"]\ntotals = [1070, 288, 199]\n\nplt.figure(figsize=(5, 3))\nplt.bar(regions, totals, color="#10b981")\nplt.title("Total sales by region")\n\nbuf = io.BytesIO()\nplt.savefig(buf, format="png", bbox_inches="tight")\nbuf.seek(0)\nprint("data:image/png;base64," + base64.b64encode(buf.read()).decode())\nplt.close()`,
    packages: ['matplotlib', 'numpy'],
  },
  predict: {
    description:
      "Before plotting, you'd often want the largest value (for axis scaling or highlighting the top bar). What does this print?",
    code: `totals = [1070, 288, 199]\nprint(max(totals))`,
    options: ['1070', '288', '199', 'Error'],
    correctIndex: 0,
  },
  scenario: {
    description:
      'A chart of quarterly revenue is built for you. After it renders, find which quarter had the highest revenue and print `"Best quarter: Q4"`-style using an f-string.',
    initialCode: `import matplotlib\nmatplotlib.use("AGG")\nimport matplotlib.pyplot as plt\nimport io, base64\n\nquarters = ["Q1", "Q2", "Q3", "Q4"]\nrevenue = [42000, 51000, 39000, 60000]\n\nplt.figure(figsize=(5, 3))\nplt.bar(quarters, revenue, color="#10b981")\nplt.title("Quarterly revenue")\n\nbuf = io.BytesIO()\nplt.savefig(buf, format="png", bbox_inches="tight")\nbuf.seek(0)\nprint("data:image/png;base64," + base64.b64encode(buf.read()).decode())\nplt.close()\n\nbest_quarter = ...\nprint(f"Best quarter: {best_quarter}")`,
    expectedOutput: 'Best quarter: Q4',
    packages: ['matplotlib', 'numpy'],
  },
  recap: [
    '`matplotlib.pyplot` builds charts: `.bar()`, `.plot()`, `.scatter()`, `.title()`',
    "In this browser sandbox, figures are rendered to an image instead of popped into a window",
    'On your own machine, `plt.show()` or `plt.savefig("chart.png")` works directly',
    'A chart turns a table of numbers into something a stakeholder can read in five seconds',
  ],
  completeXp: 45,
}

export const capstone: LessonContent = {
  id: 'capstone',
  title: 'Capstone project',
  intro: [
    'This project ties every earlier lesson together: take raw, messy data, clean it, summarize it, and produce a chart — the same path a BA follows for a real report.',
  ],
  tryIt: {
    description: 'Walk through the full pipeline: read → clean → summarize → chart.',
    code: `import pandas as pd\nimport matplotlib\nmatplotlib.use("AGG")\nimport matplotlib.pyplot as plt\nimport io, base64\nfrom io import StringIO\n\nraw = """region,total\nWest,420\nEast,\nWest,650\nSouth,199\nWest,"""\n\ndf = pd.read_csv(StringIO(raw))\ndf["total"] = pd.to_numeric(df["total"], errors="coerce")\ncleaned = df.dropna()\n\nsummary = cleaned.groupby("region")["total"].sum()\nprint(summary)\n\nplt.figure(figsize=(5, 3))\nsummary.plot(kind="bar", color="#10b981")\nplt.title("Total sales by region")\n\nbuf = io.BytesIO()\nplt.savefig(buf, format="png", bbox_inches="tight")\nbuf.seek(0)\nprint("data:image/png;base64," + base64.b64encode(buf.read()).decode())\nplt.close()`,
    packages: ['pandas', 'matplotlib', 'numpy'],
  },
  predict: {
    description: "How many values fail to convert to a number here?",
    code: `import pandas as pd\ndf = pd.DataFrame({"total": ["100", "n/a", "50"]})\nnumeric = pd.to_numeric(df["total"], errors="coerce")\nprint(numeric.isna().sum())`,
    options: ['0', '1', '2', '3'],
    correctIndex: 1,
  },
  scenario: {
    description:
      'Given raw sales data with a missing value, clean it, group by product, and print the top-selling product using `.idxmax()` on the summary.',
    initialCode: `import pandas as pd\nfrom io import StringIO\n\nraw = """product,units_sold\nWidget A,120\nWidget B,\nWidget A,80\nWidget C,45\nWidget B,60"""\n\ndf = pd.read_csv(StringIO(raw))\ndf["units_sold"] = pd.to_numeric(df["units_sold"], errors="coerce")\ncleaned = df.dropna()\n\nsummary = cleaned.groupby("product")["units_sold"].sum()\n\ntop_product = ...\nprint(f"Top product: {top_product}")`,
    expectedOutput: 'Top product: Widget A',
    packages: ['pandas'],
  },
  recap: [
    'Every messy-data pipeline follows the same shape: read → clean → summarize → communicate',
    '`pd.to_numeric(..., errors="coerce")` converts a column to numbers, turning anything unparseable into `NaN` so you can drop or fill it',
    '`.idxmax()` finds the label (not the value) of the largest entry — useful for "which X had the highest Y"',
    "This is the same workflow you'd run on a real CSV export at work",
  ],
  completeXp: 60,
}

export const module3Lessons: LessonContent[] = [charts, capstone]
