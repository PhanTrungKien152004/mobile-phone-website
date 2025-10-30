import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import bcrypt from "bcryptjs";
import { saveUser } from "../untils/auth";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
  e.preventDefault();

  if (!username || !email || !password || !confirmPassword) {
    setError("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (password !== confirmPassword) {
    setError("Mật khẩu xác nhận không khớp!");
    return;
  }

  const hashed = btoa(password);

  const newUser = { username, email, password: hashed };
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const exists = users.some((u: any) => u.username === username);

  if (exists) {
    setError("Tên người dùng đã tồn tại!");
    return;
  }

  saveUser(newUser);
  alert("Đăng ký thành công!");
  navigate("/login");
  };

  return (
    <div>
      <div className="container_dk">
        <h2>Đăng Ký Tài Khoản</h2>
        <form id="registerForm" style={{ marginBottom: "10px" }} onSubmit={handleRegister}>
          <label htmlFor="username">Tên Người Dùng:</label>
          <input type="text" id="username" name="username" onChange={(e) => setUsername(e.target.value)} />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email"   onChange={(e) => setEmail(e.target.value)} />

          <label htmlFor="password">Mật Khẩu:</label>
          <input type="password" id="password" name="password" onChange={(e) => setPassword(e.target.value)} />

          <label htmlFor="confirm-password">Xác nhận mật khẩu: </label>
          <input type="password" name="" id="confirm-password"  onChange={(e) => setConfirmPassword(e.target.value)} />
           
           {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit">Đăng Ký</button>
        </form>
        <p>
          Đã có tài khoản? <Link to="/login">Đăng Nhập</Link>
        </p>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
