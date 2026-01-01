function loadMarket() {
  const market = document.getElementById("market");
  market.innerHTML = "";

  const data = JSON.parse(localStorage.getItem("waste")) || [];

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <b>${item.type}</b><br>
      Mode: ${item.mode}<br>
      <button onclick="showContact('${item.phone}')">
        Contact ${item.mode === "sell" ? "Seller" : "Buyer"}
      </button>
    `;
    market.appendChild(div);
  });
}

function showContact(phone) {
  alert("Contact Number: " + phone);
}

loadMarket();
