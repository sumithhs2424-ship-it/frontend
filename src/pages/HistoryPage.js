import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function HistoryPage({
  bills,
  billDate,
  setBillDate,
  billMonth,
  setBillMonth,
  billStartDate,
  setBillStartDate,
  billEndDate,
  setBillEndDate,
  billTotalSales,
  billsLoading,
  billsError,
  onBillFilter,
  onOpenBill,
  exportBills,
  formatCurrency,
}) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
      >
        <ArrowLeft size={16} />
        Back to Home
      </button>

      <section className="rounded-[30px] border border-white/10 bg-slate-950/60 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.5)] backdrop-blur sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Sales History</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Invoice history</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Filter invoices by date, month, or range and click any invoice to open its bill.</p>
          </div>
          <button
            onClick={onBillFilter}
            className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-400"
          >
            Apply filter
          </button>

          <button
          onClick={exportBills}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Export Excel
        </button>
      
        </div>

        <div className="grid gap-3 lg:grid-cols-5">
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Date</span>
            <input
              type="date"
              value={billDate}
              onChange={(e) => setBillDate(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Month</span>
            <input
              type="month"
              value={billMonth}
              onChange={(e) => setBillMonth(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">Start date</span>
            <input
              type="date"
              value={billStartDate}
              onChange={(e) => setBillStartDate(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">End date</span>
            <input
              type="date"
              value={billEndDate}
              onChange={(e) => setBillEndDate(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
          </label>
        </div>

        <div className="mt-6 rounded-[22px] border border-slate-800 bg-slate-900/80 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-400">Total sales</p>
              <p className="mt-1 text-2xl font-bold text-white">{formatCurrency(billTotalSales)}</p>
            </div>
            <div className="text-sm text-slate-400">{bills.length} invoice{bills.length === 1 ? "" : "s"} loaded</div>
          </div>
        </div>

        {billsError && (
          <div className="mt-4 rounded-[20px] border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">
            {billsError}
          </div>
        )}

        {billsLoading ? (
          <div className="mt-5 text-sm text-slate-300">Loading invoices...</div>
        ) : bills.length === 0 ? (
          <div className="mt-5 rounded-[20px] border border-dashed border-slate-700 px-5 py-8 text-center text-slate-400">
            No invoices found. Generate or filter bills to see them here.
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto rounded-[24px] border border-white/10 bg-slate-950/80">
            <table className="min-w-full text-left text-sm text-slate-200">
              <thead className="border-b border-white/10 bg-slate-900/80 text-slate-400">
                <tr>
                  <th className="px-5 py-4">INVOICE</th>
                  <th className="px-5 py-4">CUSTOMER</th>
                  <th className="px-5 py-4">PHONE</th>
                  <th className="px-5 py-4">TOTAL</th>
                  <th className="px-5 py-4">DATE</th>
                  <th className="px-5 py-4">ACTION</th>
                </tr>
                  </thead>
              <tbody>
                {bills.map((bill) => (
                  <tr key={bill.invoice_no} className="border-b border-white/5 hover:bg-slate-900/70">
                    <td className="px-4 py-4 font-semibold text-white">{bill.invoice_no}</td>
                    <td className="px-4 py-4">{bill.customer_name}</td>
                    <td className="px-4 py-4">{bill.customer_phone}</td>
                    <td className="px-4 py-4">{formatCurrency(bill.total_amount)}</td>
                    <td className="px-4 py-4">{new Date(bill.created_at).toLocaleString()}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => onOpenBill(bill.invoice_no)}
                        className="rounded-full bg-cyan-500 px-2 py-1 text-sm font-semibold text-white transition hover:bg-cyan-400"
                      >
                        Open Bill
                      </button>

                      <button
                        onClick={() => navigate(`/modify-invoice/${bill.invoice_no}`)}
                        className="ml-3 rounded-full bg-slate-700 px-3 py-1 text-sm font-semibold text-white transition hover:bg-slate-600"
                      >
                        Modify Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      
    </div>
  );
}
