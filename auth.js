function login() {
  const user = {
    name: name.value,
    phone: phone.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  location.href = "dashboard.html";
}
