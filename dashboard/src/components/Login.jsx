const handleLogin = () => {
  axios.post("http://localhost:3002/login", {
    email,
    password
  })
  .then(res => {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("username", res.data.name);
    navigate("/dashboard");
  })
  .catch(err => {
    alert("Login failed");
  });
};