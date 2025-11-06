import React from "react";
import { useAppState } from "../../state/AppState.jsx";

export default function MyCart() {
  const { cart, removeFromCart } = useAppState();

  return (
    <div className="page-wrap">
      <header className="page-head">
        <h1>My Cart</h1>
        <p className="muted">Items you intend to purchase</p>
      </header>

      <div className="list">
        {cart.length === 0 && <div className="empty">No items in cart yet.</div>}
        {cart.map(it => (
          <div className="row" key={it.id}>
            <div>
              <strong>{it.title}</strong>
              <div className="muted">Price: ₹{it.price}</div>
            </div>
            <div>
              <button className="btn" onClick={() => removeFromCart(it.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .page-wrap{ max-width:900px; margin:18px auto; padding:12px; font-family:Inter,system-ui,Arial; }
        .empty{ background:#fff; padding:20px; border-radius:10px; box-shadow:0 8px 24px rgba(2,6,23,0.04); text-align:center; }
        .row{ background:#fff; padding:12px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 8px 20px rgba(2,6,23,0.04); margin-bottom:10px; }
        .btn{ background:#ef4444; color:#fff; padding:8px 10px; border-radius:8px; border:none; cursor:pointer; font-weight:700; }
      `}</style>
    </div>
  );
}