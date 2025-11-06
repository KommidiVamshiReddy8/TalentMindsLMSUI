import React from "react";
import { useAppState } from "../../state/AppState.jsx";

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useAppState();

  return (
    <div className="page-wrap">
      <header className="page-head"><h1>Wishlist</h1><p className="muted">Saved courses</p></header>

      <div className="list">
        {wishlist.length === 0 && <div className="empty">No items saved.</div>}
        {wishlist.map(it => (
          <div className="row" key={it.id}>
            <div>
              <strong>{it.title}</strong>
              <div className="muted">Price: ₹{it.price}</div>
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" onClick={() => addToCart(it)}>Add to cart</button>
              <button className="btn alt" onClick={() => removeFromWishlist(it.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .page-wrap{ max-width:900px; margin:18px auto; padding:12px; }
        .empty{ background:#fff; padding:18px; border-radius:10px; box-shadow:0 8px 24px rgba(2,6,23,0.04); text-align:center; }
        .row{ background:#fff; padding:12px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; box-shadow:0 8px 20px rgba(2,6,23,0.04); }
        .btn{ background:#2563eb; color:#fff; padding:8px 10px; border-radius:8px; border:none; cursor:pointer; font-weight:700; }
        .btn.alt{ background:#ef4444; }
      `}</style>
    </div>
  );
}