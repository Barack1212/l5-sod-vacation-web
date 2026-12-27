"use client";

import { useState, useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function LoginPage() {
  const savedUser = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("currentUser"),
    () => null
  );
  const currentUser = savedUser ? JSON.parse(savedUser) : null;

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regError, setRegError] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();
    setRegError("");
    setMessage("");

    const name = regName.trim();
    const email = regEmail.trim();
    const password = regPassword;

    if (!name || !email || !password.trim()) {
      setRegError("Please fill in name, email, and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setRegError("Please enter a valid email address.");
      return;
    }

    const savedUsers = localStorage.getItem("users");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
    if (existingUser) {
      setRegError("An account with this email already exists.");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    const activeUser = { name, email };
    localStorage.setItem("currentUser", JSON.stringify(activeUser));
    window.dispatchEvent(new Event("storage"));

    setRegName("");
    setRegEmail("");
    setRegPassword("");
    setMessage("Account created and you are now logged in.");
  }

  function handleLogin(e) {
    e.preventDefault();
    setLoginError("");
    setMessage("");

    const email = loginEmail.trim();
    const password = loginPassword;

    if (!email || !password.trim()) {
      setLoginError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setLoginError("Please enter a valid email address.");
      return;
    }

    const savedUsers = localStorage.getItem("users");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (!foundUser) {
      setLoginError("Invalid email or password.");
      return;
    }

    const activeUser = { name: foundUser.name, email: foundUser.email };
    localStorage.setItem("currentUser", JSON.stringify(activeUser));
    window.dispatchEvent(new Event("storage"));

    setLoginEmail("");
    setLoginPassword("");
    setMessage("Login successful.");
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("storage"));
    setMessage("You have been logged out.");
  }

  return (
    <main>
      <h1>Login and Register</h1>

      {currentUser ? (
        <section>
          <p>
            Currently logged in as: {currentUser.name} ({currentUser.email})
          </p>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </section>
      ) : (
        <p>No user is currently logged in.</p>
      )}

      {message && <p>{message}</p>}

      <hr />

      <h2>Login</h2>
      <form onSubmit={handleLogin} noValidate>
        <p>
          <label htmlFor="login-email">Email: </label>
          <input
            id="login-email"
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="login-password">Password: </label>
          <input
            id="login-password"
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
        </p>
        {loginError && <p>{loginError}</p>}
        <button type="submit">Login</button>
      </form>

      <hr />

      <h2>Register</h2>
      <form onSubmit={handleRegister} noValidate>
        <p>
          <label htmlFor="reg-name">Name: </label>
          <input
            id="reg-name"
            type="text"
            value={regName}
            onChange={(e) => setRegName(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="reg-email">Email: </label>
          <input
            id="reg-email"
            type="email"
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="reg-password">Password: </label>
          <input
            id="reg-password"
            type="password"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
          />
        </p>
        {regError && <p>{regError}</p>}
        <button type="submit">Register</button>
      </form>
    </main>
  );
}
