import React from "react";
import { useCart } from "../hooks/useCart";
import { formatCurrency, calcCartTotals } from "../utils/helpers";

export default function CartSidebar({ open, onClose }) {
  const { items, updateQty, removeFromCart, clearCart } = useCart();
  const { subtotal, tax, total } = calcCartTotals(items);

  if (!open) return null;

  return (
    <div style={{
      position:"fixed", right:0, top:0, height:"100vh", width:360, background:"#fff", boxShadow:"-4px 0 16px rgba(0,0,0,0.12)", padding:20, zIndex:1000
    }}>
      <button onClick={onClose} style={{marginBottom:12}}>Close</button>
      <h3>Shopping Cart</h3>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <div style={{display:"grid",gap:12,marginTop:12}}>
            {items.map(it => (
              <div key={it.id} style={{display:"flex",gap:12,alignItems:"center"}}>
                <img src={it.img} alt="" style={{width:64,height:48,objectFit:"cover",borderRadius:6}}/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700}}>{it.title}</div>
                  <div>{formatCurrency(it.price)} x {it.qty}</div>
                  <div style={{display:"flex",gap:8,marginTop:6}}>
                    <button onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
                    <span>{it.qty}</span>
                    <button onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
                    <button onClick={() => removeFromCart(it.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:18}}>
            <div>Subtotal: {formatCurrency(subtotal)}</div>
            <div>Tax: {formatCurrency(tax)}</div>
            <div style={{fontWeight:700}}>Total: {formatCurrency(total)}</div>
            <div style={{display:"flex",gap:8,marginTop:10}}>
              <button onClick={()=>{ alert("Proceeding to checkout (demo)"); clearCart(); onClose(); }}>Checkout</button>
              <button onClick={clearCart}>Clear</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
