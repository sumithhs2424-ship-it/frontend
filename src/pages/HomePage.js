import { useNavigate } from "react-router-dom";
import { Package, Search, Receipt, ShoppingCart, CircleDollarSign, CreditCard } from "lucide-react";

export default function HomePage({
  userInfo,
  dashboard,
  products,
  cart,
  totalAmount,
  formatCurrency,
}) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      

      {/* Stats Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[22px] border border-white/10 bg-slate-950/40 px-4 py-4">
          <div className="flex items-center gap-3">
            <Package className="text-cyan-300" size={20} />
            <div>
              <p className="text-sm text-slate-300">Products</p>
              <p className="mt-1 text-2xl font-bold text-white">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-[22px] border border-white/10 bg-slate-950/40 px-4 py-4">
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-emerald-300" size={20} />
            <div>
              <p className="text-sm text-slate-300">Cart Items</p>
              <p className="mt-1 text-2xl font-bold text-white">{cart.length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-[22px] border border-white/10 bg-slate-950/40 px-4 py-4 sm:col-span-2 lg:col-span-2">
          <div className="flex items-center gap-3">
            <CircleDollarSign className="text-amber-300" size={20} />
            <div>
              <p className="text-sm text-slate-300">Current Total</p>
              <p className="mt-1 text-2xl font-bold text-white">{formatCurrency(totalAmount)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <section className="mb-8">
        <h2 className="mb-6 text-2xl font-bold text-white">Quick Access</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* Inventory Card */}
          <button
            onClick={() => navigate("/inventory")}
            className="group rounded-[16px] border border-white/10 bg-slate-950/60 p-6 shadow-lg backdrop-blur transition hover:border-cyan-400/40 hover:bg-slate-900/80"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-[20px] bg-cyan-500/20 p-4 group-hover:bg-cyan-500/30">
                <Package className="text-cyan-400" size={28} />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-white">Manage Inventory</h3>
                <p className="mt-1 text-sm text-slate-400">Add and manage products</p>
              </div>
            </div>
          </button>

          {/* Search Card */}
          <button
            onClick={() => navigate("/search")}
            className="group rounded-[28px] border border-white/10 bg-slate-950/60 p-6 shadow-lg backdrop-blur transition hover:border-emerald-400/40 hover:bg-slate-900/80"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-[20px] bg-emerald-500/20 p-4 group-hover:bg-emerald-500/30">
                <Search className="text-emerald-400" size={28} />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-white">Search Products</h3>
                <p className="mt-1 text-sm text-slate-400">Find and add items</p>
              </div>
            </div>
          </button>

          {/* Billing Card */}
          <button
            onClick={() => navigate("/billing")}
            className="group rounded-[28px] border border-white/10 bg-slate-950/60 p-6 shadow-lg backdrop-blur transition hover:border-fuchsia-400/40 hover:bg-slate-900/80"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-[20px] bg-fuchsia-500/20 p-4 group-hover:bg-fuchsia-500/30">
                <CreditCard className="text-fuchsia-400" size={28} />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-white">Create Billing</h3>
                <p className="mt-1 text-sm text-slate-400">Open billing desk</p>
              </div>
            </div>
          </button>

          {/* History Card */}
          <button
            onClick={() => navigate("/history")}
            className="group rounded-[28px] border border-white/10 bg-slate-950/60 p-6 shadow-lg backdrop-blur transition hover:border-amber-400/40 hover:bg-slate-900/80"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-[20px] bg-amber-500/20 p-4 group-hover:bg-amber-500/30">
                <Receipt className="text-amber-400" size={28} />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-white">Invoice History</h3>
                <p className="mt-1 text-sm text-slate-400">View past invoices</p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Sales Dashboard */}
      <section className="mb-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* DAILY SALES */}
          <div className="rounded-[7px] border border-cyan-400/20 bg-cyan-500/10 p-6 shadow-lg backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">
              Daily Sales
            </p>
            <h1 className="mt-2 text-1xl font-black text-white">
              {formatCurrency(dashboard.daily_sales)}
            </h1>
          </div>

          {/* WEEKLY SALES */}
          <div className="rounded-[7px] border border-emerald-400/20 bg-emerald-500/10 p-6 shadow-lg backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-200">
              Weekly Sales
            </p>
            <h2 className="mt-2 text-1xl font-black text-white">
              {formatCurrency(dashboard.weekly_sales)}
            </h2>
          </div>

          {/* MONTHLY SALES */}
          <div className="rounded-[7px] border border-violet-400/20 bg-violet-500/10 p-6 shadow-lg backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-violet-200">
              Monthly Sales
            </p>
            <h2 className="mt-2 text-1xl font-black text-white">
              {formatCurrency(dashboard.monthly_sales)}
            </h2>
          </div>

          {/* TOTAL BILLS */}
          <div className="rounded-[7px] border border-amber-200/20 bg-amber-500/10 p-6 shadow-lg backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200">
              Total Bills
            </p>
            <h2 className="mt-2 text-1xl font-black text-white">
              {dashboard.total_bills}
            </h2>
          </div>
        </div>
      </section>

      
    </div>
  );
}
