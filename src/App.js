import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import InventoryPage from "./pages/InventoryPage";
import SearchPage from "./pages/SearchPage";
import HistoryPage from "./pages/HistoryPage";
import ModifyInvoicePage from "./pages/ModifyInvoicePage";
import BillingPage from "./pages/BillingPage";
import {
  ShoppingCart,
  Package,
  Receipt,
  Trash2,
  Sparkles,
  Hash,
  Search,
  Eye,
  FileText,
  ShieldCheck,
  CircleDollarSign,
  Send,
} from "lucide-react";

function AppContent() {
  const [products, setProducts] = useState([]);
  const [authToken, setAuthToken] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [productId, setProductId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [newProductId, setNewProductId] = useState("");
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductBuyingPrice, setNewProductBuyingPrice] = useState("");
  const [newProductQuantity, setNewProductQuantity] = useState("");
  const [newProductOwner, setNewProductOwner] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [editingInvoiceNo, setEditingInvoiceNo] = useState(null);
  const [shopName, setShopName] = useState("Billing Hub");
  const [shopAddress, setShopAddress] = useState("");
  const [smsStatus, setSmsStatus] = useState("");
  const [smsSending, setSmsSending] = useState(false);
  const [bills, setBills] = useState([]);
  const [billTotalSales, setBillTotalSales] = useState(0);
  const [billDate, setBillDate] = useState("");
  const [billMonth, setBillMonth] = useState("");
  const [billStartDate, setBillStartDate] = useState("");
  const [billEndDate, setBillEndDate] = useState("");
  const [billsLoading, setBillsLoading] = useState(false);
  const [billsError, setBillsError] = useState("");
  const [stockSort, setStockSort] = useState("none");
  const [dashboard, setDashboard] = useState({
    daily_sales: 0,
    weekly_sales: 0,
    monthly_sales: 0,
    total_bills: 0,
  });
  const [activeTab, setActiveTab] = useState("inventory");
  const [gstRate, setGstRate] = useState(18);

  const [dailySales, setDailySales] = useState(0);
  const [weeklySales, setWeeklySales] = useState(0);
  const [monthlySales, setMonthlySales] = useState(0);
   
  


  const calculateGstAmount = (amount) =>
    Math.round(Number(amount) * (gstRate / 100));

  const getItemDiscountRate = (item) =>
    Math.max(0, Math.min(100, Number(item.discountRate) || 0));

  const getItemGstRate = (item) =>
    Math.max(0, Math.min(100, Number(item.gstRate) || gstRate));

  const getItemLineSubtotal = (item) => Number(item.price) * item.cartQuantity;

  const getItemDiscountAmount = (item) =>
    Math.round(getItemLineSubtotal(item) * (getItemDiscountRate(item) / 100));

  const getItemDiscountedSubtotal = (item) =>
    getItemLineSubtotal(item) - getItemDiscountAmount(item);

  const getItemGstAmount = (item) =>
    Math.round(getItemDiscountedSubtotal(item) * (getItemGstRate(item) / 100));

  const subtotalAmount = cart.reduce(
    (total, item) => total + getItemLineSubtotal(item),
    0
  );

  const discountAmount = cart.reduce(
    (total, item) => total + getItemDiscountAmount(item),
    0
  );

  const gstTotal = cart.reduce(
    (total, item) => total + getItemGstAmount(item),
    0
  );

  const totalAmount = cart.reduce(
    (total, item) =>
      total + getItemDiscountedSubtotal(item) + getItemGstAmount(item),
    0
  );

  const cgstRate = gstRate / 2;
  const sgstRate = gstRate / 2;

  const taxableAmount = subtotalAmount - discountAmount;

  const cgstAmount = (taxableAmount * cgstRate) / 100;
  const sgstAmount = (taxableAmount * sgstRate) / 100;
   
  
  const fetchProducts = async (token) => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/products", {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      setProducts(response.data);
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401) {
        sessionStorage.removeItem("billing_jwt");
        sessionStorage.removeItem("billing_user");
        setAuthToken("");
        setIsLoggedIn(false);
        setUserInfo({ username: "", email: "", role: "" });
      }
    }
  };


  const fetchBills = async (token, params = {}) => {
    setBillsLoading(true);
    setBillsError("");
    console.log("TOKEN:", token);

    try {
      const response = await axios.get("http://127.0.0.1:8000/bills", {
        params,
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      setBills(response.data.bills || []);
      setBillTotalSales(response.data.total_sales || 0);
    } catch (error) {
      console.error(error);
      setBills([]);
      setBillTotalSales(0);
      setBillsError("Unable to load bill history.");
      if (error.response?.status === 401) {
        sessionStorage.removeItem("billing_jwt");
        sessionStorage.removeItem("billing_user");
        setAuthToken("");
        setIsLoggedIn(false);
        setUserInfo({ username: "", email: "", role: "" });
      }
    } finally {
      setBillsLoading(false);
    }
  };
  const fetchDashboardSales = async (token) => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/dashboard-sales",
        {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : undefined,
        }
      );

      setDashboard(response.data);

    } catch (error) {
      console.log(error);
    }
  }; 

  const handleBillFilter = () => {
    const token = authToken || sessionStorage.getItem("billing_jwt");
    const params = {};
    if (billDate) params.date = billDate;
    if (billMonth) params.month = billMonth;
    if (billStartDate) params.start_date = billStartDate;
    if (billEndDate) params.end_date = billEndDate;
    fetchBills(token, params);
  };

  const sanitizeInvoiceId = (invoiceNo) =>
    invoiceNo
      .replace(/\s+/g, "-")
      .replace(/\//g, "-")
      .replace(/[^a-zA-Z0-9-_]/g, "") || `invoice-${Math.random().toString(36).slice(2, 10)}`;

  const openBill = (invoiceNo) => {
    const safeInvoiceId = sanitizeInvoiceId(invoiceNo);
    const url = `http://127.0.0.1:8000/download-bill/${safeInvoiceId}`;
    window.location.href = url;
  };

  const generateProductId = (productName) => {
    const trimmedName = productName.trim();

    if (!trimmedName) {
      return "";
    }

    const existingIds = products
      .map((product) => product.product_id)
      .filter((productId) => /^P\d+$/.test(productId))
      .map((productId) => Number(productId.replace(/^P/, "")));

    const nextSequence = existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;

    return `P${String(nextSequence).padStart(3, "0")}`;
  };

  const addNewProduct = async () => {
    if (!newProductId || !newProductName || !newProductPrice || !newProductQuantity) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/products",
        {
          product_id: newProductId,
          name: newProductName,
          price: Number(newProductPrice),
          buying_price: Number(newProductBuyingPrice),
          quantity: Number(newProductQuantity),
          owner: newProductOwner,
        },
        {
          headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
        }
      );

      alert("Product Added Successfully");

      setNewProductId("");
      setNewProductName("");
      setNewProductPrice("");
      setNewProductQuantity("");
      setNewProductOwner("");

      fetchProducts(authToken);
    } catch (error) {
      console.log(error);
      alert("Failed To Add Product");
    }
  };

  const updateProductStock = async (productId, currentQuantity) => {
    const updatedStock = window.prompt(
      `Update stock for ${productId}`,
      String(currentQuantity)
    );

    if (updatedStock === null) {
      return;
    }

    const parsedQuantity = Number(updatedStock);

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
      alert("Please enter a valid non-negative whole number for stock.");
      return;
    }

    try {
      await axios.put(`http://127.0.0.1:8000/products/${productId}`, {
        quantity: parsedQuantity,
      });

      fetchProducts();
      alert(`Stock updated successfully for ${productId}.`);
    } catch (error) {
      console.log(error);
      alert("Failed to update stock.");
    }
  };

  useEffect(() => {
    const storedToken = sessionStorage.getItem("billing_jwt");
    const storedUser = sessionStorage.getItem("billing_user");
    if (storedToken) {
      setAuthToken(storedToken);
      axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
      setIsLoggedIn(true);
      fetchProducts(storedToken);
      fetchBills(storedToken);
      fetchDashboardSales(storedToken);
    }

    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUserInfo({
          username: parsed.username || parsed.email || "",
          email: parsed.email || "",
          role: parsed.role || "",
        });
      } catch (e) {
        console.log("Failed to parse stored user", e);
      }
    }
  }, []);

  useEffect(() => {
    if (authToken) {
      axios.defaults.headers.common.Authorization = `Bearer ${authToken}`;
    }
  }, [authToken]);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);

  const createInvoiceDoc = () => {
    const doc = new jsPDF();
    const today = new Date();
   const invoiceNo =
  editingInvoiceNo || `INV-${Math.floor(Math.random() * 100000)}`;
    const currentShopName = (shopName || "").trim() || "Billing Hub";

const currentShopAddress = (shopAddress || "").trim();

const currentCustomerName =
  (customerName || "").trim() || "Walk-in Customer";

const currentCustomerPhone =
  (customerPhone || "").trim() || "Not provided";

    doc.setFillColor(240, 249, 255);
    doc.rect(0, 0, 220, 40, "F");

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(24);
    doc.text(currentShopName, 20, 24);
    doc.setFontSize(11);
    doc.text("Professional Billing Software", 20, 32);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    doc.text(`Invoice No: ${invoiceNo}`, 20, 50);
    doc.text(`Invoice Date: ${today.toLocaleString()}`, 20, 58);
    doc.text(`Customer Name: ${currentCustomerName}`, 120, 50);
    doc.text(`Customer Phone: ${currentCustomerPhone}`, 120, 58);
    doc.text(`Shop Name: ${currentShopName}`, 120, 66);
    if (currentShopAddress) {
      doc.setFontSize(10);
      doc.text(currentShopAddress, 120, 74);
    }

    doc.setDrawColor(200);
    doc.line(20, 74, 190, 74);

    doc.setFillColor(59, 130, 246);
    doc.rect(20, 82, 170, 10, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.text("Item", 24, 89);
    doc.text("Qty", 68, 89);
    doc.text("Rate", 94, 89);
    doc.text("Disc", 120, 89);
    doc.text("CGST+SGST", 140, 89);
    doc.text("Amount", 168, 89);

    let y = 98;
    doc.setTextColor(0, 0, 0);

    cart.forEach((item) => {
      const lineDiscount = getItemDiscountAmount(item);
      const lineDiscountedSubtotal = getItemDiscountedSubtotal(item);
      const lineCgst = (lineDiscountedSubtotal * cgstRate) / 100;
      const lineSgst = (lineDiscountedSubtotal * sgstRate) / 100;
      const lineGst = lineCgst + lineSgst;

      doc.text(item.name, 24, y);
      doc.text(String(item.cartQuantity), 68, y);
      doc.text(`₹${item.price}`, 94, y);
      doc.text(`₹${lineDiscount}`, 120, y);
      doc.text(`₹${lineGst.toFixed(2)}`, 146, y);
      doc.text(`₹${lineDiscountedSubtotal}`, 168, y);
      y += 10;
    });

    doc.setDrawColor(200);
    doc.line(20, y, 190, y);

    y += 12;
    doc.setFontSize(11);
    doc.text("Subtotal", 130, y);
    doc.text(`₹${subtotalAmount}`, 168, y);

    y += 9;
    doc.text("Discount", 130, y);
    doc.text(`-₹${discountAmount}`, 168, y);

    y += 9;
      doc.text(`CGST @${cgstRate}%`, 130, y);
      doc.text(`₹${cgstAmount.toFixed(2)}`, 168, y);

      y += 9;
      doc.text(`SGST @${sgstRate}%`, 130, y);
      doc.text(`₹${sgstAmount.toFixed(2)}`, 168, y);

      y += 9;
      doc.text(`Total GST`, 130, y);
      doc.text(`₹${gstTotal.toFixed(2)}`, 168, y);

      y += 10;
      doc.setFontSize(13);
      doc.setTextColor(16, 185, 129);
      doc.text("Grand Total", 130, y);
      doc.text(`₹${totalAmount.toFixed(2)}`, 168, y);

    

    y += 18;
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text("Thank you for shopping with us!", 20, y);
    doc.text("Powered by Billing Hub", 20, y + 9);

    return { doc, invoiceNo, currentShopName, currentCustomerName, currentCustomerPhone, currentShopAddress };
  };

  const clearSelection = () => {
    setProductId("");
    setName("");
    setPrice("");
    setQuantity("");
  };

  const findProduct = (value) =>
    products.find((item) => item.product_id.toLowerCase() === value.toLowerCase());

  const handleProductInput = (e) => {
    const value = e.target.value;
    setProductId(value);

    const foundProduct = findProduct(value);

    if (foundProduct) {
      setName(foundProduct.name);
      setPrice(foundProduct.price);
      setQuantity(foundProduct.quantity);
    } else {
      setName("");
      setPrice("");
      setQuantity("");
    }
  };

  const handleQuickAdd = () => {
    const foundProduct = findProduct(productId);

    if (!foundProduct) {
      return;
    }

    addToCart(foundProduct);
    clearSelection();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleQuickAdd();
    }
  };

  const addToCart = (product) => {
    if (product.quantity <= 0) {
      alert("Out Of Stock");
      return;
    }

    const existingItem = cart.find((item) => item.product_id === product.product_id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.product_id === product.product_id
            ? {
                ...item,
                cartQuantity: item.cartQuantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          cartQuantity: 1,
          discountRate: 0,
          gstRate,
        },
      ]);
    }

    setProducts(
      products.map((item) =>
        item.product_id === product.product_id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
    );
  };

  const removeFromBill = (index) => {
    const itemToRemove = cart[index];

    setProducts(
      products.map((item) =>
        item.product_id === itemToRemove.product_id
          ? {
              ...item,
              quantity: item.quantity + itemToRemove.cartQuantity,
            }
          : item
      )
    );

    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

    const updateCartItem = (productId, field, value) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.product_id === productId
        ? {
            ...item,
            [field]: value,
          }
        : item
    )
  );
};

 const downloadBill = async () => {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  try {
    const {
      doc,
      invoiceNo,
      currentShopName,
      currentCustomerName,
      currentCustomerPhone,
      currentShopAddress,
    } = createInvoiceDoc();

    const pdfBlob = doc.output("blob");
    const reader = new FileReader();

    reader.readAsDataURL(pdfBlob);

    reader.onloadend = async () => {
      const base64data = reader.result.split(",")[1];

      

      try {
        if (editingInvoiceNo) {

    await axios.put(
        `http://127.0.0.1:8000/invoice/${editingInvoiceNo}`,
        {
            invoice_no: editingInvoiceNo,
            customer_name: currentCustomerName,
            customer_phone: currentCustomerPhone,
            shop_name: currentShopName,
            shop_address: currentShopAddress,
            total_amount: totalAmount,
            pdf_base64: base64data,
            invoice_items: JSON.stringify(cart)
        },
        {
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem("billing_jwt")}`,
            },
        }
    );

} else {

    await axios.post(
        "http://127.0.0.1:8000/bills",
        {
            invoice_no: invoiceNo,
            customer_name: currentCustomerName,
            customer_phone: currentCustomerPhone,
            shop_name: currentShopName,
            shop_address: currentShopAddress,
            total_amount: totalAmount,
            pdf_base64: base64data,
            invoice_items: JSON.stringify(cart)
        },
        {
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem("billing_jwt")}`,
            },
        }
    );

}

       doc.save(`${invoiceNo}.pdf`);

fetchBills(authToken);

setEditingInvoiceNo(null);

setCart([]);

setCustomerName("");
setCustomerPhone("");
setShopName("");
setShopAddress("");

alert("Bill Saved Successfully");

        // REFRESH BILL HISTORY
        fetchBills(authToken);

        alert("Bill Saved Successfully");
      } catch (error) {
        console.log(error);
        alert("Failed To Save Bill");
      }
    };
  } catch (error) {
    console.log(error);
    alert("Error generating bill");
  }
};

 const exportBills = async () => {
  try {
    const params = {};
    if (billDate) params.date = billDate;
    if (billMonth) params.month = billMonth;
    if (billStartDate) params.start_date = billStartDate;
    if (billEndDate) params.end_date = billEndDate;

    const response = await axios.get(
      "http://127.0.0.1:8000/export-bills",
      {
        params,
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("billing_jwt")}`,
        },
      }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));

    const link = document.createElement("a");

    link.href = url;

    link.download = "Invoice_Report.xlsx";

    document.body.appendChild(link);

    link.click();

    link.remove();

  } catch (err) {
    console.error(err);
    alert("Failed to export Excel");
  }
};



    



  const sendBillBySms = async () => {
    if (cart.length === 0) {
      alert("Add at least one product before finalizing the invoice.");
      return;
    }

    if (!customerPhone.trim()) {
      setSmsStatus("Enter a customer phone number to send the bill link.");
      return;
    }

    const normalizedPhone = customerPhone.trim();
    const phoneRegex = /^\+?[0-9]{10,15}$/;

    if (!phoneRegex.test(normalizedPhone)) {
      setSmsStatus("Enter a valid phone number for SMS delivery.");
      return;
    }

    setSmsSending(true);
    setSmsStatus("Preparing your invoice and sending SMS...");

    try {
      const { doc, invoiceNo, currentShopName, currentCustomerName } = createInvoiceDoc();
      const pdfDataUri = doc.output("datauristring");
      const pdfBase64 = pdfDataUri.split(",")[1];

      const response = await axios.post("http://127.0.0.1:8000/send-bill-sms", {
        invoice_no: invoiceNo,
        customer_name: currentCustomerName,
        shop_name: currentShopName,
        customer_phone: normalizedPhone,
        pdf_base64: pdfBase64,
      });

      setSmsStatus(response?.data?.message || "Bill SMS sent successfully.");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.detail ||
        error?.message ||
        "Unable to send the bill SMS right now.";
      setSmsStatus(errorMessage);
    } finally {
      setSmsSending(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.product_id.toLowerCase().includes(query)
    );
  });

  const [userInfo, setUserInfo] = useState({
  username: "",
  email: "",
  role: "",
});

  const handleLoginSuccess = (data) => {

  sessionStorage.setItem(
    "billing_jwt",
    data.access_token
  );

  sessionStorage.setItem(
    "billing_user",
    JSON.stringify(data)
  );

  setAuthToken(data.access_token);

  setUserInfo({
    username: data.username,
    email: data.email,
    role: data.role,
  });

  setIsLoggedIn(true);

  fetchProducts(data.access_token);

  fetchBills(data.access_token);

  fetchDashboardSales(data.access_token);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("billing_jwt");
    sessionStorage.removeItem("billing_user");
    setAuthToken("");
    setIsLoggedIn(false);
    setUserInfo({ username: "", email: "", role: "" });
    try {
      delete axios.defaults.headers.common.Authorization;
    } catch (e) {
      // ignore
    }
  };
  
  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.22),_transparent_20%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.18),_transparent_18%),linear-gradient(180deg,_#090f18,_#111827_40%,_#0b1120)] text-slate-50">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <Header userInfo={userInfo} onLogout={handleLogout} />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                userInfo={userInfo}
                dashboard={dashboard}
                products={products}
                cart={cart}
                totalAmount={totalAmount}
                formatCurrency={formatCurrency}
              />
            }
          />
          <Route
            path="/inventory"
            element={
              <InventoryPage
                products={products}
                cart={cart}
                setProducts={setProducts}
                fetchProducts={fetchProducts}
                authToken={authToken}
                newProductId={newProductId}
                newProductName={newProductName}
                newProductPrice={newProductPrice}
                newProductQuantity={newProductQuantity}
                setNewProductName={setNewProductName}
                setNewProductId={setNewProductId}
                setNewProductPrice={setNewProductPrice}
                setNewProductQuantity={setNewProductQuantity}
                newProductOwner={newProductOwner}
                setNewProductOwner={setNewProductOwner}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
                shopName={shopName}
                setShopName={setShopName}
                shopAddress={shopAddress}
                setShopAddress={setShopAddress}
                smsStatus={smsStatus}
                smsSending={smsSending}
                addNewProduct={addNewProduct}
                updateProductStock={updateProductStock}
                addToCart={addToCart}
                removeFromBill={removeFromBill}
                onPreview={() => setShowPreview(true)}
                onDownloadBill={downloadBill}
                onSendBillBySms={sendBillBySms}
                generateProductId={generateProductId}
                formatCurrency={formatCurrency}
                getItemLineSubtotal={getItemLineSubtotal}
                getItemDiscountAmount={getItemDiscountAmount}
                getItemDiscountRate={getItemDiscountRate}
                getItemDiscountedSubtotal={getItemDiscountedSubtotal}
                subtotalAmount={subtotalAmount}
                discountAmount={discountAmount}
                gstTotal={gstTotal}
                gstRate={gstRate}
                cgstRate={cgstRate}
                sgstRate={sgstRate}
                cgstAmount={cgstAmount}
                sgstAmount={sgstAmount}
                setGstRate={setGstRate}
                totalAmount={totalAmount}
                setCart={setCart}
                taxableAmount={taxableAmount}
                updateCartItem={updateCartItem}
                stockSort={stockSort}
                setStockSort={setStockSort}
                newProductBuyingPrice={newProductBuyingPrice}
                setNewProductBuyingPrice={setNewProductBuyingPrice}
              />
            }
          />
          <Route
            path="/search"
            element={
              <SearchPage
                products={products}
                search={search}
                setSearch={setSearch}
                addToCart={addToCart}
                formatCurrency={formatCurrency}
              />
            }
          />
          <Route
            path="/history"
            element={
              <HistoryPage
                bills={bills}
                billDate={billDate}
                setBillDate={setBillDate}
                billMonth={billMonth}
                setBillMonth={setBillMonth}
                billStartDate={billStartDate}
                setBillStartDate={setBillStartDate}
                billEndDate={billEndDate}
                setBillEndDate={setBillEndDate}
                billTotalSales={billTotalSales}
                billsLoading={billsLoading}
                billsError={billsError}
                onBillFilter={handleBillFilter}
                onOpenBill={openBill}
                formatCurrency={formatCurrency}
                exportBills={exportBills}
              />
            }
          />
             <Route
path="/modify-invoice/:invoiceNo"
element={
<ModifyInvoicePage
cart={cart}
setCart={setCart}
setCustomerName={setCustomerName}
setCustomerPhone={setCustomerPhone}
setShopName={setShopName}
setShopAddress={setShopAddress}
setEditingInvoiceNo={setEditingInvoiceNo}
/>
}
/>
          
          <Route path="*" element={<Navigate to="/" />} />
          <Route
  path="/billing"
  element={
    <BillingPage
      customerName={customerName}
      setCustomerName={setCustomerName}
      customerPhone={customerPhone}
      setCustomerPhone={setCustomerPhone}
      shopName={shopName}
      setShopName={setShopName}
      shopAddress={shopAddress}
      setShopAddress={setShopAddress}
      products={products}
      search={search}
      setSearch={setSearch}
      addToCart={addToCart}
      cart={cart}
      removeFromBill={removeFromBill}
      updateCartItem={updateCartItem}
      formatCurrency={formatCurrency}
      subtotalAmount={subtotalAmount}
      totalAmount={totalAmount}
      onPreview={() => setShowPreview(true)}
      onDownloadBill={downloadBill}
    />
  }
/>


        </Routes>

        {/* Invoice Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-slate-50 p-6 text-slate-950 shadow-[0_24px_60px_rgba(15,23,42,0.45)] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-700">Preview</p>
                  <h2 className="mt-2 text-3xl font-black">{shopName || "Billing Hub"}</h2>
                  <p className="mt-2 text-sm text-slate-400">Professional Billing Software</p>
                </div>
                <div className="rounded-[20px] border border-cyan-100 bg-cyan-50 px-4 py-3 text-sm text-slate-900 shadow-[0_12px_30px_rgba(14,165,233,0.08)]">
                  <p className="font-semibold">Invoice No: INV-{Math.floor(Math.random() * 100000)}</p>
                  <p className="mt-1">Date: {new Date().toLocaleString()}</p>
                  <p className="mt-1">Customer Name: {customerName || "Walk-in Customer"}</p>
                  <p className="mt-1">Customer Phone: {customerPhone || "Not provided"}</p>
                  <p className="mt-1">Shop Name: {shopName || "Billing Hub"}</p>
                  {shopAddress && <p className="mt-1">Shop Address: {shopAddress}</p>}
                </div>
              </div>

              <div className="mt-6 rounded-[24px] border border-slate-200 bg-white px-4 py-4">
                <div className="grid grid-cols-[1.8fr_0.7fr_1fr_1fr_1fr_1fr] gap-3 border-b border-slate-200 pb-3 text-sm font-semibold text-slate-700">
                  <span>Item</span>
                  <span>Qty</span>
                  <span>Rate</span>
                  <span>Disc</span>
                  <span>GST</span>
                  <span>Total</span>
                </div>

                <div className="mt-3 space-y-3">
                  {cart.map((item, index) => (
                    <div
                      key={`${item.product_id}-${index}`}
                      className="grid grid-cols-[1.8fr_0.7fr_1fr_1fr_1fr_1fr] gap-3 text-sm text-slate-800"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.product_id}</p>
                      </div>
                      <span>{item.cartQuantity}</span>
                      <span>{formatCurrency(item.price)}</span>
                      <span>{formatCurrency(getItemDiscountAmount(item))}</span>
                      <span>{formatCurrency(getItemGstAmount(item))}</span>
                      <span className="font-semibold">{formatCurrency(getItemDiscountedSubtotal(item) + getItemGstAmount(item))}</span>
                    </div>
                  ))}

                  {cart.length === 0 && (
                    <div className="rounded-[20px] border border-dashed border-slate-300 px-5 py-8 text-center text-slate-600">
                      Add items to your cart to generate a preview.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 rounded-[22px] border border-amber-100 bg-amber-50 px-5 py-4 text-slate-900">
                <div className="space-y-2 text-sm">
                  <div className="bill-summary">
  <p>Subtotal: {formatCurrency(subtotalAmount)}</p>

  <p>Discount: {formatCurrency(discountAmount)}</p>

  <p>Taxable Amount: {formatCurrency(taxableAmount)}</p>

  <p>
    CGST ({cgstRate}%): {formatCurrency(cgstAmount)}
  </p>

  <p>
    SGST ({sgstRate}%): {formatCurrency(sgstAmount)}
  </p>

  <p>
    Total GST: {formatCurrency(gstTotal)}
  </p>

  <h3>
    Grand Total: {formatCurrency(totalAmount)}
  </h3>
</div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={downloadBill}
                  className="rounded-[20px] bg-emerald-500 px-4 py-4 font-bold text-white transition hover:bg-emerald-400"
                >
                  Create or Download PDF
                </button>
                <button
                  onClick={() => setShowPreview(false)}
                  className="rounded-[20px] bg-slate-200 px-4 py-4 font-bold text-slate-950 transition hover:bg-slate-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
