import React from "react";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/helpers";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const { list, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (list.length === 0) return <div style={{padding:20}}>Your wishlist is empty.</div>;

  return (
    <div style={{padding:20}}>
      <h2>Your Wishlist</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12,marginTop:12}}>
        {list.map(p => (
          <div key={p.id} style={{border:"1px solid #eee",padding:12,borderRadius:8}}>
            <Link to={`/product/${p.id}`}><img src={p.img} alt="" style={{width:"100%",height:130,objectFit:"cover"}}/></Link>
            <h3>{p.title}</h3>
            <p>{formatCurrency(p.price)}</p>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>addToCart(p,1)}>Add to Cart</button>
              <button onClick={()=>removeFromWishlist(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
