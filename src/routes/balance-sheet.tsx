import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/balance-sheet")({
  head: () => ({ meta: [{ title: "Balance Sheet 20X5 | Kissena Baked Goods" }] }),
  component: BalanceSheet,
})

function BalanceSheet() {
  return (
    <div>
      <p className="text-ink-soft">Kissena Baked Goods Inc.</p>
      <h1 className="font-display text-4xl leading-tight">Balance Sheet</h1>
      <p className="mt-2 text-lg text-ink-soft">December 31, 20X5</p>
      <p className="mt-4 text-ink-soft">
        Amounts are whole US dollars. Equipment and vehicles are shown net of accumulated depreciation.
      </p>
      <div className="max-w-2xl mx-auto mt-8 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-edge text-ink-soft">
              <th scope="col" className="text-left px-5 py-3">Assets</th>
              <th scope="col" className="text-right px-5 py-3 whitespace-nowrap">Amount (USD)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Cash</th>
              <td id="cash" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$200,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Accounts receivable</th>
              <td id="accounts-receivable" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">150,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Inventory</th>
              <td id="inventory" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">50,000</td>
            </tr>
            <tr className="border-b border-edge font-semibold">
              <th scope="row" className="text-left px-5 py-3">Total current assets</th>
              <td id="total-current-assets" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">400,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Equipment and vehicles, net</th>
              <td id="equipment" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">400,000</td>
            </tr>
            <tr className="border-t-4 border-double border-edge font-semibold bg-raised">
              <th scope="row" className="text-left px-5 py-3">Total assets</th>
              <td id="total-assets" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$800,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-ink-soft">
        This example assumes retained earnings equal net income for 20X5 and no dividends were declared.
      </p>
      <div className="max-w-2xl mx-auto mt-8 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-edge text-ink-soft">
              <th scope="col" className="text-left px-5 py-3">Liabilities and stockholders&apos; equity</th>
              <th scope="col" className="text-right px-5 py-3 whitespace-nowrap">Amount (USD)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Accounts payable</th>
              <td id="accounts-payable" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$70,000</td>
            </tr>
            <tr className="border-b border-edge font-semibold">
              <th scope="row" className="text-left px-5 py-3">Total liabilities</th>
              <td id="total-liabilities" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">70,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Common stock</th>
              <td id="common-stock" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">500,000</td>
            </tr>
            <tr className="border-b border-edge/50">
              <th scope="row" className="text-left font-normal px-5 py-3">Retained earnings</th>
              <td id="retained-earnings" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">230,000</td>
            </tr>
            <tr className="border-b border-edge font-semibold">
              <th scope="row" className="text-left px-5 py-3">Total equity</th>
              <td id="total-equity" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">730,000</td>
            </tr>
            <tr className="border-t-4 border-double border-edge font-semibold bg-raised">
              <th scope="row" className="text-left px-5 py-3">Total liabilities and equity</th>
              <td id="total-liab-equity" className="text-right px-5 py-3 tabular-nums whitespace-nowrap">$800,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-ink-soft">
        Total assets ($800,000) equal total liabilities and stockholders&apos; equity ($800,000) at December 31, 20X5.
      </p>
    </div>
  )
}
