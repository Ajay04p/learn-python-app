import type { Quiz } from '../types'

export const variablesCheckpointQuiz: Quiz = {
  id: 'variables-checkpoint',
  title: 'Checkpoint: Variables & data types',
  passThreshold: 0.7,
  xpReward: 30,
  questions: [
    {
      id: 'v-q1',
      type: 'predict-output',
      prompt: 'What does this print?',
      code: `order_total = 249.99\nprint(order_total)`,
      options: ['order_total', '249.99', '"order_total"', 'Error'],
      correctIndex: 1,
      explanation: 'print() shows the value stored in the variable, not its name.',
    },
    {
      id: 'v-q2',
      type: 'mcq',
      prompt: 'Which data type would you use to store a region name like "West"?',
      options: ['int', 'float', 'str', 'bool'],
      correctIndex: 2,
      explanation: '"West" is text, so it\'s a str (string).',
    },
    {
      id: 'v-q3',
      type: 'bug-hunt',
      prompt: 'Tap the line with the bug — this code is supposed to print the customer name.',
      code: `customer_name = "Priya Patel"\nprint(customer name)`,
      buggyLineIndex: 1,
      explanation: 'Variable names can\'t contain spaces — it should be print(customer_name).',
    },
    {
      id: 'v-q4',
      type: 'fill-blank',
      prompt: 'Fill in the blank: to store the number of items ordered (a whole number, e.g. 3), you\'d use the data type ____.',
      blankAnswer: 'int',
      explanation: 'Whole numbers use int; decimals use float.',
    },
  ],
}

export const module1Quiz: Quiz = {
  id: 'module-1-quiz',
  title: 'Module 1 Quiz: Core Python',
  passThreshold: 0.7,
  xpReward: 60,
  questions: [
    {
      id: 'm1-q1',
      type: 'predict-output',
      prompt: 'What does this print?',
      code: `vendor_name = "Acme Supplies"\ninvoice_amount = 1450.50\nprint(vendor_name)\nprint(invoice_amount)`,
      options: ['Acme Supplies\n1450.5', 'vendor_name\ninvoice_amount', '1450.5\nAcme Supplies', 'Error'],
      correctIndex: 0,
      explanation: 'Each print() call outputs on its own line, in the order they run.',
    },
    {
      id: 'm1-q2',
      type: 'mcq',
      prompt: 'Which of these is a valid Python variable name?',
      options: ['2nd_quarter', 'customer-name', 'region_total', 'class'],
      correctIndex: 2,
      explanation: 'Variable names can\'t start with a digit, can\'t contain hyphens, and can\'t be reserved words like "class".',
    },
    {
      id: 'm1-q3',
      type: 'fill-blank',
      prompt: 'What data type is 249.99?',
      blankAnswer: 'float',
      explanation: 'Numbers with a decimal point are floats.',
    },
  ],
}
