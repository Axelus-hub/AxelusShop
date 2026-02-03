/* =====================
   DATA & USER ROLE
===================== */

const USERS = {
  owner: { pass: "owner123", role: "owner" },
  admin: { pass: "admin123", role: "admin" }
};

let currentUser = {
  name: "Tamu",
  role: "guest"
};

const products = [
  { id:1, name:"Axelux Pro", price:"2.500.000" },
  { id:2, name:"Quantum Z", price:"3.900.000" }
];

/* =====================
   LOGIN SYSTEM
===================== */

document.getElementById("login-form").addEventListener("submit", e => {
  e.preventDefault();

  const u = username.value;
  const p = password.value;

  if (USERS[u] && USERS[u].pass === p) {
    currentUser = { name: u.toUpperCase(), role: USERS[u].role };
    alert("Login sebagai " + currentUser.role);
  } else {
    currentUser = { name: "Pengguna", role: "guest" };
    alert("Login sebagai Tamu");
  }

  document.querySelector(".user-name").innerText = currentUser.name;
  checkAccess();
});

/* =====================
   ACCESS CONTROL
===================== */

function checkAccess() {
  if (currentUser.role !== "guest") {
    document.getElementById("admin-panel").style.display = "block";
  }
}

/* =====================
   RENDER PRODUK
===================== */

function renderProducts() {
  const el = document.getElementById("products");
  el.innerHTML = "";

  products.forEach(p => {
    el.innerHTML += `
      <div class="content-card content-3d">
        <strong>${p.name}</strong>
        <p>Rp ${p.price}</p>
      </div>
    `;
  });
}

renderProducts();