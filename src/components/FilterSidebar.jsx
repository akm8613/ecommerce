import React from "react";

export default function FilterSidebar({ categories, onFilter }) {
  // simple control; you can expand
  return (
    <aside style={{padding:12,border:"1px solid #eee",borderRadius:8}}>
      <h4>Filters</h4>
      <div style={{marginTop:8}}>
        <label>Category</label>
        <select onChange={(e)=>onFilter({ category: e.target.value || null })} style={{width:"100%",marginTop:6}}>
          <option value="">All</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{marginTop:12}}>
        <label>Max price</label>
        <input type="number" onChange={e=>onFilter({ maxPrice: e.target.value ? Number(e.target.value) : null })} placeholder="No limit" style={{width:"100%",marginTop:6}}/>
      </div>

      <div style={{marginTop:12}}>
        <label>Sort</label>
        <select onChange={e=>onFilter({ sort: e.target.value })} style={{width:"100%",marginTop:6}}>
          <option value="">None</option>
          <option value="price-asc">Price low → high</option>
          <option value="price-desc">Price high → low</option>
        </select>
      </div>
    </aside>
  )
}
