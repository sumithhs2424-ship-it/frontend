import { Eye, FileText, Plus, Search, Sparkles, Trash2 } from "lucide-react";

export default function BillingPage({
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  shopName,
  setShopName,
  shopAddress,
  setShopAddress,
  products,
  search,
  setSearch,
  addToCart,
  cart = [],
  removeFromBill,
  updateCartItem,
  formatCurrency,
  subtotalAmount = 0,
  totalAmount = 0,
  onPreview,
  onDownloadBill,
}) {
  const filteredProducts = (products || []).filter((product) => {
    const term = (search || "").toLowerCase();
    if (!term) return true;

    return (
      product?.name?.toLowerCase().includes(term) ||
      product?.product_id?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.14),_transparent_22%),radial-gradient(circle_at_top_right,_rgba(167,139,250,0.16),_transparent_18%),linear-gradient(135deg,_#060816,_#111827_45%,_#0f172a)] px-4 py-6 text-slate-50">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.55fr_0.75fr] lg:items-start">
        <div className="flex min-h-0 flex-col space-y-6">
          <div className="flex min-h-0 flex-col rounded-[28px] border border-white/10 bg-slate-950/90 p-6 shadow-[0_24px_80px_rgba(8,15,34,0.5)] backdrop-blur-xl">
            <div className="mb-5 flex flex-col gap-4 rounded-3xl bg-slate-900/80 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.25)] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-300">Billing Cart</p>
                <h3 className="text-3xl font-semibold text-white">Create the invoice</h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10">
                <span className="text-slate-100">{cart.length}</span>
                <span className="text-slate-400">item(s)</span>
              </div>
            </div>

            <div className="relative mb-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-800/80 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/30"
                type="text"
                placeholder="Search by product name or id"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="grid flex-1 min-h-0 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-3 pr-1">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <div
                      key={product.product_id}
                      className="flex items-center justify-between rounded-[28px] border border-white/10 bg-gradient-to-r from-slate-900/90 via-slate-950 to-slate-900/90 px-4 py-4 transition ring-1 ring-white/5 shadow-sm shadow-cyan-500/10 hover:border-cyan-400/40 hover:shadow-cyan-500/20"
                    >
                      <div>
                        <p className="font-semibold text-white">{product.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                          <span className="rounded-full bg-slate-700/70 px-2 py-1">{product.product_id}</span>
                          <span>{formatCurrency(product.price)}</span>
                          <span>Stock: {product.quantity}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-3 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        <Plus size={16} />
                        Add
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-600 bg-slate-800/60 px-4 py-8 text-center text-slate-400">
                    No products match your search.
                  </div>
                )}
              </div>

              <div className="flex min-h-0 flex-col rounded-[26px] border border-emerald-400/15 bg-slate-950/80 p-4 shadow-[0_10px_30px_rgba(8,15,34,0.25)]">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">Cart</p>
                    <h3 className="text-2xl font-semibold text-white">Current Sale</h3>
                  </div>
                  <div className="rounded-full bg-emerald-500/15 px-3 py-2 text-sm font-semibold text-emerald-100 ring-1 ring-emerald-200/10">
                    {cart.length} items
                  </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto pr-2 space-y-3 max-h-[45vh] sm:max-h-[50vh] lg:max-h-[calc(100vh-26rem)]">
                  {cart.length > 0 ? (
                    cart.map((item, index) => (
                      <div key={`${item.product_id}-${index}`} className="rounded-[28px] border border-white/10 bg-slate-950/85 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.25)]">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="font-semibold text-white">{item.name}</p>
                            <p className="mt-1 text-sm text-slate-400">{formatCurrency(item.price)} each</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromBill(index)}
                            className="rounded-xl p-2 text-rose-300 transition hover:bg-rose-500/10"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateCartItem(item.product_id, "cartQuantity", Math.max(1, Number(item.cartQuantity || 1) - 1))}
                              className="rounded-lg border border-white/10 bg-slate-700 px-2.5 py-1 text-white"
                            >
                              −
                            </button>
                            <span className="min-w-[2rem] text-center font-semibold text-white">{item.cartQuantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartItem(item.product_id, "cartQuantity", Number(item.cartQuantity || 1) + 1)}
                              className="rounded-lg border border-white/10 bg-slate-700 px-2.5 py-1 text-white"
                            >
                              +
                            </button>
                          </div>
                          <div className="text-sm font-semibold text-cyan-300">{formatCurrency(Number(item.price) * Number(item.cartQuantity || 1))}</div>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <label className="block text-sm text-slate-300">
                            Discount %
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={item.discountRate ?? 0}
                              onChange={(e) =>
                                updateCartItem(
                                  item.product_id,
                                  "discountRate",
                                  Number(e.target.value)
                                )
                              }
                              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-800/80 px-3 py-2 text-white outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30"
                            />
                          </label>

                          <label className="block text-sm text-slate-300">
                            GST %
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={item.gstRate ?? 0}
                              onChange={(e) =>
                                updateCartItem(
                                  item.product_id,
                                  "gstRate",
                                  Number(e.target.value)
                                )
                              }
                              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-800/80 px-3 py-2 text-white outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30"
                            />
                          </label>
                        </div>

                        <div className="mt-3 space-y-1 text-sm text-slate-300">
                          <p>
                            Discount: <span className="font-semibold text-white">{formatCurrency(Number(item.discountRate || 0) / 100 * Number(item.price) * Number(item.cartQuantity || 1))}</span>
                          </p>
                          <p>
                            GST: <span className="font-semibold text-white">{formatCurrency(Math.round((Number(item.price) * Number(item.cartQuantity || 1) - Number(item.discountRate || 0) / 100 * Number(item.price) * Number(item.cartQuantity || 1)) * (Number(item.gstRate || 0) / 100)))}</span>
                          </p>
                          <p className="font-semibold text-white">
                            Total: {formatCurrency(Math.round((Number(item.price) * Number(item.cartQuantity || 1) - Number(item.discountRate || 0) / 100 * Number(item.price) * Number(item.cartQuantity || 1)) + Math.round((Number(item.price) * Number(item.cartQuantity || 1) - Number(item.discountRate || 0) / 100 * Number(item.price) * Number(item.cartQuantity || 1)) * (Number(item.gstRate || 0) / 100))))}
                          </p>
                        </div>
                        </div>
                      
                    ))
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-600 bg-slate-800/60 px-4 py-8 text-center text-slate-400">
                      Your cart is empty. Search and add products to begin billing.
                    </div>
                  )}
                </div>

                <div className="mt-5 shrink-0 rounded-[26px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_14px_35px_rgba(8,15,34,0.2)]">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-950/80 p-4">
                      <p className="text-sm text-slate-400">Subtotal</p>
                      <p className="mt-2 text-xl font-semibold text-white">{formatCurrency(subtotalAmount)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-950/80 p-4">
                      <p className="text-sm text-slate-400">Estimated Total</p>
                      <p className="mt-2 text-2xl font-semibold text-emerald-300">{formatCurrency(totalAmount)}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={onPreview}
                      disabled={cart.length === 0}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Eye size={16} />
                      Preview Invoice
                    </button>
                    <button
                      type="button"
                      onClick={onDownloadBill}
                      disabled={cart.length === 0}
                      className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FileText size={16} />
                      Save / Create Invoice
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside
              className="
              sticky
              top-4
              h-[calc(100vh-2rem)]
              flex
              flex-col
              rounded-3xl
              bg-slate-950
              p-6
              "
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Customer</p>
              <h3 className="text-2xl font-semibold text-white">Details</h3>
            </div>
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">
              Quick edit
            </span>
          </div>

          <div className="space-y-4">
            <label className="block text-sm text-slate-300">
              Customer Name
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                type="text"
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </label>

            <label className="block text-sm text-slate-300">
              Customer Phone
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                type="text"
                placeholder="Enter phone number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </label>

            <label className="block text-sm text-slate-300">
              Shop Name
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                type="text"
                placeholder="Enter shop name"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
              />
            </label>

            <label className="block text-sm text-slate-300">
              Shop Address
              <textarea
                className="mt-2 h-28 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                placeholder="Enter shop address"
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
              />
            </label>
          </div>
        </aside>
      </div>
    </div>
  );
}


