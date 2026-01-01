const user = JSON.parse(localStorage.getItem("user"));
document.getElementById("userName").innerText = user.name;

function submitWaste() {
  const item = {
    owner: user.name,
    phone: user.phone,
    type: type.value,
    mode: mode.value
  };

  let data = JSON.parse(localStorage.getItem("waste")) || [];
  data.push(item);
  localStorage.setItem("waste", JSON.stringify(data));
  alert("Waste Submitted");
  loadMarket();
}
