function getUser() {
    return JSON.parse(localStorage.getItem("users")) || [];
  }
  
  function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
  }
  
  function showError(id, message) {
    const err = document.getElementById(id);
    if (err) {
      err.innerText = message;
      err.style.display = "block";
    }
  }
  
  function handleSignup(e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const gender = document.getElementById("gender").value.trim();
    const city = document.getElementById("city").value.trim();
    const country = document.getElementById("country").value.trim();
    const date = document.getElementById("date").value.trim();
    const tel = document.getElementById("tel").value.trim();
  
    if (
      !name ||
      !email ||
      !password ||
      !gender ||
      !city ||
      !country ||
      !date ||
      !tel
    ) {
      showError("signupError", "All fields required!");
      return;
    }
  
    const users = getUser();
    if (users.find((u) => u.email === email)) {
      showError("signupError", "This email is already registered!");
      return;
    }
  
    users.push({ name, email, password, gender, city, country, date, tel });
    saveUsers(users);
  
    alert("Account created! Please log in.");
    window.location.href = "index.html";
  }
  
  function handleLogin(e) {
    e.preventDefault();
  
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
  
    if (!email || !password) {
      showError("loginError", "Please fill in all fields.");
      return;
    }
  
    const users = getUser();
    const user = users.find((u) => u.email === email && u.password === password);
  
    if (!user) {
      showError("loginError", "Invalid email or password.");
      return;
    }
  
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  }