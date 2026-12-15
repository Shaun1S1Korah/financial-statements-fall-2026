import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/income-statement")({
  head: () => ({ meta: [{ title: "Income Statement 20X5 | Kissena Baked Goods" }] }),
  component: IncomeStatement,
})

function IncomeStatement() {
  return (
    <div>
      <p className="text-ink-soft">Kissena Baked Goods Inc.</p>
      <h1 className="font-display text-4xl leading-tight">Income Statement</h1>
      <p className="mt-2 text-lg text-ink-soft">For the year ended December 31, 20X5</p>
      <p className="mt-4 text-ink-soft">
        Amounts are whole US dollars. Expenses are deductions shown in parentheses. This
        example assumes no other income, expenses, interest, or income taxes.
      </p>
      <div className="max-w-2xl mx-auto mt-10 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-edge text-ink-soft">
              <th scope="col" className="text-left px-5 py-3">Account</th>
              <th scope="col" className="text-right px-5 py-3 whitespace-nowrap">Amount (USD)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Net sales</th>
              <td id="net-sales" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$1,500,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Cost of goods sold</th>
              <td id="cogs" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">(600,000)</td>
            </tr>
            <tr className="border-b border-edge font-semibold">
              <th scope="row" className="text-left px-5 py-3">Gross profit</th>
              <td id="gross-profit" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">900,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Selling, general, and administrative expenses</th>
              <td id="sga" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">(670,000)</td>
            </tr>
            <tr className="border-t-4 border-double border-edge font-semibold bg-raised">
              <th scope="row" className="text-left px-5 py-3">Net income</th>
              <td id="net-income" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$230,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
