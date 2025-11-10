export function formatCurrency(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export function calcCartTotals(items = []) {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const tax = +(subtotal * 0.05).toFixed(2); // demo tax
  const total = +(subtotal + tax).toFixed(2);
  return { subtotal, tax, total };
}
