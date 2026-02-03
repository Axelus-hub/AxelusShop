document.getElementById("save-product").addEventListener("click", () => {
  if (currentUser.role === "guest") {
    alert("Admin only");
    return;
  }

  const name = editProductName.value;
  const price = editProductPrice.value;

  if (!name || !price) {
    alert("Isi semua field");
    return;
  }

  products.push({
    id: Date.now(),
    name,
    price
  });

  renderProducts();
  alert("Produk ditambahkan");
});