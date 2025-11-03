import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link, useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";
import { getUsers, setCurrentUser, setToken } from "../utils/auth";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
     e.preventDefault();
  const users = getUsers();
  if (users.length === 0) {
    setError("Chưa có tài khoản, hãy đăng ký!");
    return;
  }

  const hashed = btoa(password);
  const found = users.find(
    (u: any) => u.username === username && u.password === hashed
  );

  if (found) {
    const fakeToken = "token_" + new Date().getTime();
    setToken(fakeToken);
    setCurrentUser(found);
    alert("Đăng nhập thành công!");
    navigate("/home");
  } else {
    setError("Sai tên người dùng hoặc mật khẩu!");
  }
  };
  return (
    <div>
      <Header />
      <div className="container_dk">
        <h2>Đăng Nhập</h2>
        <form style={{ marginBottom: "10px" }} onSubmit={handleLogin}>
          <label htmlFor="username">Tên Người Dùng:</label>
          <input type="text" id="username" name="username" onChange={(e) => setUsername(e.target.value)} />

          <label htmlFor="password">Mật Khẩu:</label>
          <input type="password" id="password" name="password" onChange={(e) => setPassword(e.target.value)} />
  
          {error && <p style={{ color: "red" }}>{error}</p>}

          <div
            style={{
              display: "flex",
              margin: "8px 0px",
              gap: 10,
            }}
          >
            <input type="checkbox" name="" id="save-password" />
            <label htmlFor="save-password">Lưu mật khẩu </label>
          </div>

          <button type="submit">Đăng Nhập</button>
        </form>
        <p>
          Chưa có tài khoản? <Link to="/register">Đăng Ký</Link>
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
