import { CodeRunner } from '../components/CodeRunner'
import { PredictOutput } from '../components/PredictOutput'

export function Lesson1() {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <header>
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Variables & data types
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-300">
          A variable is just a labeled box that holds a piece of data — a customer's
          name, an order total, a region code. Instead of re-typing a value every
          time, you give it a name and reuse it.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
          1. Try it yourself
        </h2>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm">
          Here are the three data types you'll use constantly: text (<code>str</code>),
          whole numbers (<code>int</code>), and decimals (<code>float</code>). Press
          Run — first run loads Python in your browser, so it takes a few seconds.
        </p>
        <CodeRunner
          initialCode={`customer_name = "Priya Patel"\norder_total = 249.99\nitems_ordered = 3\n\nprint(customer_name)\nprint(order_total)\nprint(items_ordered)`}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
          2. Predict the output
        </h2>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm">
          Read the code below — don't run it yet. What do you think it prints?
        </p>
        <PredictOutput
          code={`region = "West"\nregion = "East"\nprint(region)`}
          options={['West', 'East', 'WestEast', 'Error']}
          correctIndex={1}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
          3. Business scenario
        </h2>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm">
          A vendor invoice needs three fields captured. Store the vendor name{' '}
          <code>"Acme Supplies"</code> in a variable called <code>vendor_name</code>,
          the invoice amount <code>1450.50</code> in <code>invoice_amount</code>, and
          then print them both on separate lines, amount second.
        </p>
        <CodeRunner
          initialCode={`# Your code here\nvendor_name = ...\ninvoice_amount = ...\n\nprint(vendor_name)\nprint(invoice_amount)`}
          expectedOutput={'Acme Supplies\n1450.5'}
        />
      </section>
    </div>
  )
}
