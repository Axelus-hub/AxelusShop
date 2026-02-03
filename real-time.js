const list = document.getElementById("testi-list");

function renderTesti(data) {
  const div = document.createElement("div");
  div.className = "content-card content-3d";
  div.innerHTML = `<b>${data.name}</b><p>${data.text}</p>`;
  list.prepend(div);
}

sendTesti.onclick = () => {
  const data = {
    name: testiName.value,
    text: testiText.value,
    time: Date.now()
  };

  localStorage.setItem("testi_" + data.time, JSON.stringify(data));
  renderTesti(data);
};

/* LOAD REALTIME */
Object.keys(localStorage)
  .filter(k => k.startsWith("testi_"))
  .forEach(k => renderTesti(JSON.parse(localStorage[k])));