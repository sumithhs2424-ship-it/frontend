import { useNavigate } from "react-router-dom";
import { Search, ShoppingCart, ArrowLeft } from "lucide-react";

export default function SearchPage({
  products,
  search,
  setSearch,
  addToCart,
  formatCurrency,
}) {
  const navigate = useNavigate();

  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      product.product_id.toLowerCase().includes(query)
    );
  });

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
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Product Search</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Search inventory instantly</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Type a product name or ID to locate items, then add them to your bill.</p>
          </div>
          <div className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-100">
            {filteredProducts.length} results
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or product ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 py-4 pl-11 pr-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
          />
        </div>

        <div className="space-y-3">
          {filteredProducts.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-white/10 bg-slate-900/40 px-5 py-8 text-center text-slate-300">
              No products match your search. Adjust the search term or add a new product in Inventory.
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.product_id}
                className="rounded-[24px] border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-300/40"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-cyan-200">{product.product_id}</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{product.name}</h3>
                    <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-200">
                      <span className="rounded-full bg-white/5 px-3 py-1">{formatCurrency(product.price)}</span>
                      <span className="rounded-full bg-white/5 px-3 py-1">Stock: {product.quantity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center justify-center gap-2 rounded-[18px] bg-white px-4 py-3 font-bold text-slate-950 transition hover:bg-cyan-100"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
