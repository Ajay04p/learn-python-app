import type { Quiz } from '../../types'

export const chartsCheckpointQuiz: Quiz = {
  id: 'charts-checkpoint',
  title: 'Checkpoint: Charts',
  passThreshold: 0.7,
  xpReward: 30,
  questions: [
    {
      id: 'ch-q1',
      type: 'predict-output',
      prompt: 'What does this print?',
      code: `values = [15, 42, 8, 23]\nprint(sorted(values)[-1])`,
      options: ['8', '15', '23', '42'],
      correctIndex: 3,
      explanation: 'sorted() puts values in ascending order, so [-1] is the largest: 42.',
    },
    {
      id: 'ch-q2',
      type: 'mcq',
      prompt: 'Which matplotlib function draws a bar chart?',
      options: ['plt.bar()', 'plt.line()', 'plt.chart()', 'plt.column()'],
      correctIndex: 0,
      explanation: 'plt.bar() draws a bar chart.',
    },
    {
      id: 'ch-q3',
      type: 'mcq',
      prompt: 'Why does this app call plt.savefig() into a buffer instead of plt.show()?',
      options: [
        'plt.show() is slower',
        "There's no popup window available in a browser sandbox, so the figure is rendered as an image instead",
        'savefig() is required by pandas',
        "plt.show() doesn't exist in Python",
      ],
      correctIndex: 1,
      explanation: 'A browser sandbox has no window to pop a chart into, so the figure is captured as an image instead.',
    },
    {
      id: 'ch-q4',
      type: 'fill-blank',
      prompt: "Which matplotlib.pyplot function sets the chart's title?",
      blankAnswer: 'title',
      explanation: 'plt.title() sets the chart title.',
    },
  ],
}

export const capstoneCheckpointQuiz: Quiz = {
  id: 'capstone-checkpoint',
  title: 'Checkpoint: Capstone project',
  passThreshold: 0.7,
  xpReward: 50,
  questions: [
    {
      id: 'cap-q1',
      type: 'predict-output',
      prompt: 'What does this print?',
      code: `import pandas as pd\ndf = pd.DataFrame({"v": ["1", "x", "3"]})\nn = pd.to_numeric(df["v"], errors="coerce")\nprint(n.sum())`,
      options: ['4.0', '3.0', '1.0', 'Error'],
      correctIndex: 0,
      explanation: '"x" becomes NaN and is ignored by sum(); 1 + 3 = 4.0.',
    },
    {
      id: 'cap-q2',
      type: 'mcq',
      prompt: "What does errors='coerce' do inside pd.to_numeric()?",
      options: [
        'Raises an error immediately',
        'Silently drops the row',
        'Turns unparseable values into NaN instead of crashing',
        'Rounds decimals',
      ],
      correctIndex: 2,
      explanation: 'errors="coerce" converts anything unparseable into NaN rather than raising.',
    },
    {
      id: 'cap-q3',
      type: 'mcq',
      prompt: 'Which method finds the label of the row/group with the largest value in a Series?',
      options: ['.max()', '.argmax()', '.idxmax()', '.top()'],
      correctIndex: 2,
      explanation: '.idxmax() returns the index/label of the largest value, not the value itself.',
    },
    {
      id: 'cap-q4',
      type: 'fill-blank',
      prompt: "What's the general 4-step shape of a data pipeline used throughout this capstone: read, clean, ____, communicate?",
      blankAnswer: 'summarize',
      explanation: 'read → clean → summarize → communicate is the recurring pattern.',
    },
  ],
}

export const module3Quiz: Quiz = {
  id: 'module-3-quiz',
  title: 'Module 3 Quiz: Communicating results',
  passThreshold: 0.7,
  xpReward: 70,
  questions: [
    {
      id: 'm3-q1',
      type: 'mcq',
      prompt: 'Which library is used to build charts in this app?',
      options: ['seaborn', 'matplotlib', 'plotly', 'bokeh'],
      correctIndex: 1,
      explanation: 'matplotlib.pyplot is used throughout the charts lesson and capstone.',
    },
    {
      id: 'm3-q2',
      type: 'mcq',
      prompt: "What does pd.to_numeric(col, errors='coerce') do to a value that can't convert?",
      options: ['Raises an error', 'Turns it into NaN', 'Deletes the row', 'Converts it to 0'],
      correctIndex: 1,
      explanation: 'Unparseable values become NaN rather than crashing the script.',
    },
    {
      id: 'm3-q3',
      type: 'fill-blank',
      prompt: 'Which method finds the label of the largest value in a Series (e.g. the top-selling product)?',
      blankAnswer: 'idxmax',
      explanation: '.idxmax() returns the label of the maximum value.',
    },
  ],
}
