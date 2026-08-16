export interface LessonMeta {
  id: string
  title: string
  hook: string
  available: boolean
}

export const curriculum: LessonMeta[] = [
  {
    id: 'variables',
    title: '1. Variables & data types',
    hook: 'Storing a customer name, order total, region',
    available: true,
  },
  {
    id: 'strings',
    title: '2. Strings & cleaning text',
    hook: '"  Bob SMITH  " → "Bob Smith"',
    available: false,
  },
  {
    id: 'lists-dicts',
    title: '3. Lists & dicts',
    hook: 'A spreadsheet row, as code',
    available: false,
  },
  {
    id: 'loops-conditionals',
    title: '4. Loops & conditionals',
    hook: 'Flag every order over $500',
    available: false,
  },
  {
    id: 'functions',
    title: '5. Functions',
    hook: 'A reusable discount calculator',
    available: false,
  },
  {
    id: 'file-io',
    title: '6. Reading a CSV',
    hook: 'Connecting code to real spreadsheets',
    available: false,
  },
  {
    id: 'pandas',
    title: '7. Intro to pandas',
    hook: 'Filter, group, summarize',
    available: false,
  },
  {
    id: 'charts',
    title: '8. Charts',
    hook: 'Turn code into a report',
    available: false,
  },
]
