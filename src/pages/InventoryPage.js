import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import axios from "axios";
export default function InventoryPage({
  products,
  setProducts,
  cart,
  newProductId,
  newProductName,
  newProductPrice,
  newProductQuantity,
  setNewProductName,
  setNewProductId,
  setNewProductPrice,
  setNewProductQuantity,
  newProductOwner,
  setNewProductOwner,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  shopName,
  setShopName,
  shopAddress,
  setShopAddress,
  smsStatus,
  smsSending,
  addNewProduct,
  updateProductStock,
  addToCart,
  removeFromBill,
  onPreview,
  onDownloadBill,
  onSendBillBySms,
  generateProductId,
  formatCurrency,
  getItemLineSubtotal,
  getItemDiscountAmount,
  getItemDiscountRate,
  getItemDiscountedSubtotal,
  subtotalAmount,
  discountAmount,
  gstTotal,
  gstRate,
  setGstRate,
  cgstRate,
  sgstRate,
  cgstAmount,
  sgstAmount,
  totalAmount,
  setCart,
  updateCartItem,
  fetchProducts,
  authToken,
  stockSort,
  setStockSort,
  newProductBuyingPrice,
  setNewProductBuyingPrice,
  taxableAmount
})



{
  const navigate = useNavigate();

  // console.log(arguments[0]);
  // console.log("fetchProducts:", fetchProducts);
  // console.log("InventoryPage loaded");

  

  

  //  FOR UPDATING PRICE OF EXISTING PRODUCT

  

const editPrice = async (product) => {

  const newPrice = prompt(
    "Enter new price",
    product.price
  );

  if (!newPrice) return;

  try {

    await axios.put(
      `http://127.0.0.1:8000/products/${product.product_id}/price?price=${newPrice}`
    );

    setProducts(current =>
      current.map(p =>
        p.product_id === product.product_id
          ? { ...p, price: Number(newPrice) }
          : p
      )
    );

    alert("Price updated successfully");

  } catch (err) {
  console.log("UPDATE ERROR:", err);
  console.log(err.response);
  alert("Update failed");
}
};

 // DELETING PRODUCT FUNCTION
const deleteProduct = async (productId) => {
  try {
    await axios.delete(
      `http://127.0.0.1:8000/products/${productId}`
    );

    setProducts(current =>
      current.filter(
        product => product.product_id !== productId
      )
    );

    alert("Product deleted successfully");
  } catch (err) {
  console.log("DELETE ERROR:", err);
  console.log(err.response);
  alert("Delete failed");
}
};

 const sortedProducts = [...products];

if (stockSort === "asc") {
  sortedProducts.sort((a, b) => a.quantity - b.quantity);
}

if (stockSort === "desc") {
  sortedProducts.sort((a, b) => b.quantity - a.quantity);
}

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
      >
        <ArrowLeft size={16} />
        Back to Home
      </button>

      <main className="grid gap-8 xl:grid-cols-[1.05fr,0.95fr]">
        <section className="rounded-[30px] border border-white/10 bg-slate-950/60 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.5)] backdrop-blur sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Inventory</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Add products and manage stock</h2>
            </div>
            <div className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-100">
              Live updates
            </div>
          </div>

          <div className="mb-8 rounded-[24px] border border-white/10 bg-slate-900/50 p-5">
            <h2 className="text-2xl font-bold text-white mb-5">Add Product To Inventory</h2>
            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Product ID"
                value={newProductId}
                readOnly
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
              />
              <input
                type="text"
                placeholder="Product Name"
                value={newProductName}
                onChange={(e) => {
                  const nextProductName = e.target.value;
                  setNewProductName(nextProductName);
                  setNewProductId(generateProductId(nextProductName));
                }}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
              />
              <input
                type="number"
                placeholder="Selling Price"
                value={newProductPrice}
                onChange={(e) => setNewProductPrice(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
              />
              <input
                  type="number"
                  placeholder="purchased Price"
                  value={newProductBuyingPrice}
                  onChange={(e) => setNewProductBuyingPrice(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
                />
              <input
                type="number"
                placeholder="Quantity"
                value={newProductQuantity}
                onChange={(e) => setNewProductQuantity(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
              />
              <input
                type="text"
                placeholder="Owner (optional)"
                value={newProductOwner}
                onChange={(e) => setNewProductOwner(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white"
              />
              <button
                onClick={addNewProduct}
                className="rounded-2xl bg-emerald-500 px-5 py-4 text-lg font-bold text-white hover:bg-emerald-400"
              >
                Add Product
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center gap-3">

  <span className="text-white font-semibold">
    Sort by Stock
  </span>

  <select
    value={stockSort}
    onChange={(e) => setStockSort(e.target.value)}
    className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white"
  >
    <option value="none">Default</option>
    <option value="asc">Low → High</option>
    <option value="desc">High → Low</option>
  </select>

</div>

<div className="space-y-3">
            {products.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-slate-900/40 px-5 py-8 text-center text-slate-300">
                No inventory available yet. Add products to populate the stock list.
              </div>
            ) : (
              sortedProducts.map((product) => ( 
                <div
                  key={product.product_id}
                  className="rounded-[24px] border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-300/40"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-cyan-200">{product.product_id}</p>
                      <h3 className="mt-1 text-xl font-bold text-white">{product.name}</h3>
                      <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-200">

      <span className="rounded-full bg-green-700/20 px-3 py-1 border border-green-500">
        Selling: {formatCurrency(product.price)}
      </span>

      <span className="rounded-full bg-yellow-700/20 px-3 py-1 border border-yellow-500">
        Buying: {formatCurrency(product.buying_price)}
      </span>

      <span className="rounded-full bg-white/5 px-3 py-1">
        Owner: {product.owner || "—"}
      </span>

      <button
        type="button"
        onClick={() => updateProductStock(product.product_id, product.quantity)}
        className="rounded-full bg-white/5 px-3 py-1 transition hover:bg-cyan-400/20 hover:text-cyan-100"
      >
        Stock: {product.quantity}
      </button>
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
                                      <div className="flex gap-2 mt-3">

                      <button
                        onClick={() => editPrice(product)}
                        className="bg-yellow-500 px-3 py-2 rounded"
                      >
                        Edit Price
                      </button>

                      <button
                        onClick={() => deleteProduct(product.product_id)}
                        className="bg-red-500 px-3 py-2 rounded"
                      >
                        Delete
                      </button>

                    </div>
                </div>
              ))
            )}
          </div>
        </section>

        <aside className="rounded-[30px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.5)] backdrop-blur sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Cart</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Review and finalize the bill</h2>
            </div>
            <div className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-sm text-amber-100">
              {cart.length} selected
            </div>
          </div>

          <div className="mt-6 max-h-[560px] space-y-3 overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-slate-900/40 px-5 py-10 text-center text-slate-300">
                Your cart is empty. Add products to see the billing summary here.
              </div>
            ) : (
              cart.map((item, index) => (
                <div
                  key={`${item.product_id}-${index}`}
                  className="rounded-[24px] border border-white/10 bg-slate-900/60 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-cyan-200">{item.product_id}</p>
                      <h3 className="mt-1 text-lg font-bold text-white">{item.name}</h3>
                      <p className="mt-2 text-sm text-slate-200">
                        <td>
  <input
     className="bg-gray-800 text-white border border-gray-500 rounded px-2 py-1 w-16 text-center placeholder-gray-400"
    type="number"
    min="1"
    value={item.cartQuantity}
    onChange={(e) =>
      updateCartItem(
        item.product_id,
        "cartQuantity",
        Number(e.target.value)
      )
    }
    style={{ width: "60px" }}
  />
</td>
                      </p>
                      <div className="mt-4">
  <label className="block text-sm text-white mb-2">
    GST Percentage
  </label>

                  <input
                    type="number"
                    value={gstRate}
                    onChange={(e) => setGstRate(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-white"
                  />
                </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Line total: <span className="font-semibold">{formatCurrency(getItemLineSubtotal(item))}</span>
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Discount: <span className="font-semibold">{formatCurrency(getItemDiscountAmount(item))}</span> ({getItemDiscountRate(item)}%)
                      </p>
                      <p className="mt-1 text-sm text-slate-200">
                        Net after discount: <span className="font-semibold">{formatCurrency(getItemDiscountedSubtotal(item))}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromBill(index)}
                      className="inline-flex items-center gap-2 rounded-[18px] bg-rose-500/90 px-3 py-2 text-sm font-bold text-white transition hover:bg-rose-400"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                  <div className="mt-3 rounded-[18px] border border-white/10 bg-slate-950/45 px-3 py-3">
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">Discount %</span>
                      <input
                        aria-label={`Discount % for ${item.name}`}
                        type="number"
                        min="0"
                        max="100"
                        value={item.discountRate ?? 0}
                        onChange={(e) =>
                          setCart((currentCart) =>
                            currentCart.map((cartItem, cartIndex) =>
                              cartIndex === index
                                ? { ...cartItem, discountRate: e.target.value }
                                : cartItem
                            )
                          )
                        }
                        className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                      />
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 rounded-[26px] bg-gradient-to-br from-violet-500 to-cyan-500 p-5 text-slate-950">
  <div>
    <p className="text-sm font-semibold uppercase tracking-[0.2em]">
      Grand total
    </p>

    <p className="mt-2 text-4xl font-black">
      {formatCurrency(totalAmount)}
    </p>

    <p className="mt-2 text-sm">
      Taxable Amount: {formatCurrency(taxableAmount)}
    </p>

    <p className="text-sm">
      CGST ({cgstRate}%): {formatCurrency(cgstAmount)}
    </p>

    <p className="text-sm">
      SGST ({sgstRate}%): {formatCurrency(sgstAmount)}
    </p>

    <p className="text-sm">
      Total GST: {formatCurrency(gstTotal)}
    </p>

    <p className="text-sm">
      Discount: {formatCurrency(discountAmount)}
    </p>
  </div>
</div>

          <div className="mt-6 space-y-4 rounded-[26px] border border-white/10 bg-slate-900/50 p-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Bill details</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Add customer and shop information</h3>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-200">Customer Name</span>
              <input
                aria-label="Customer Name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-200">Customer Phone</span>
              <input
                aria-label="Customer Phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Enter customer phone number"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-200">Shop Name</span>
              <input
                aria-label="Shop Name"
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="Enter your shop name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-200">Shop Address</span>
              <input
                aria-label="Shop Address"
                type="text"
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
                placeholder="Enter your shop address"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              />
            </label>
          </div>

          {smsStatus && (
            <div className="mt-4 rounded-[22px] border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-50">
              {smsStatus}
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              onClick={onPreview}
              className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-white px-4 py-4 font-bold text-slate-950 transition hover:bg-cyan-100"
            >
              Preview invoice
            </button>
            <button
              onClick={onDownloadBill}
              className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-emerald-400 px-4 py-4 font-bold text-slate-950 transition hover:bg-emerald-300"
            >
              Create or Download PDF
            </button>
          </div>

          <div className="mt-3">
            <button
              onClick={onSendBillBySms}
              disabled={smsSending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[22px] bg-violet-500 px-4 py-4 font-bold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:bg-violet-300"
            >
              {smsSending ? "Sending SMS..." : "Send SMS with download link"}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

