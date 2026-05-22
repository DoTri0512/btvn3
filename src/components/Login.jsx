import React from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";
import "./Register.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLoginSubmit = (data) => {
    const usersStr = localStorage.getItem("userList");
    let users = [];
    if (usersStr) {
      try {
        users = JSON.parse(usersStr);
      } catch (error) {
        console.error(
          "Lỗi khi đọc danh sách người dùng từ localStorage",
          error,
        );
      }
    }

    const matchedUser = users.find(
      (user) => user.email === data.email && user.password === data.password,
    );

    if ((data.email === "admin" && data.password === "123456") || matchedUser) {
      alert("Đăng nhập thành công!");
      navigate("/users");
    } else {
      alert("Tài khoản hoặc mật khẩu không chính xác!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Đăng nhập</h2>
          <p className="auth-subtitle">Vui lòng đăng nhập để tiếp tục</p>
        </div>

        <LoginForm onSubmit={handleLoginSubmit} />

        <div className="auth-footer">
          Chưa có tài khoản?{" "}
          <Link to="/register" className="auth-link">
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
