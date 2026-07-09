import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function ModifyInvoicePage({
  setCart,
  setCustomerName,
  setCustomerPhone,
  setShopName,
  setShopAddress,
  setEditingInvoiceNo,
}) {

  const { invoiceNo } = useParams();
  const navigate = useNavigate();


  useEffect(() => {

    axios
      .get(`http://127.0.0.1:8000/invoice/${invoiceNo}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("billing_jwt")}`,
        },
      })
      .then((res) => {

    console.log(res.data);

    const items = JSON.parse(res.data.invoice_items);

    setCart(items);

    setCustomerName(res.data.customer_name || "");

    setCustomerPhone(res.data.customer_phone || "");

    setShopName(res.data.shop_name || "");

    setShopAddress(res.data.shop_address || "");

    setEditingInvoiceNo(res.data.invoice_no);

    navigate("/inventory");

});

  }, [invoiceNo]);

  return <h2>Loading Invoice...</h2>;
  
}