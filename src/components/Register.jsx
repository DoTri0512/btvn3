import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import RegisterForm from "./RegisterForm";
import "./Register.css";

export default function Register() {
  const [userList, setUserList] = useState([]);
  const handleRegisterSubmit = (data) => {
    const newUser = [...userList, data];
    setUserList(newUser);
    localStorage.setItem("userList", JSON.stringify(newUser));

    alert("Đăng ký thành công!");
  };

  useEffect(() => {
    const users = localStorage.getItem("userList");
    if (users) {
      setUserList(JSON.parse(users));
      console.log(users);
    }
  }, []);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Tạo tài khoản mới</h2>
          <p className="auth-subtitle">
            Điền thông tin của bạn để gia nhập Gokisoft
          </p>
        </div>

        <RegisterForm onSubmit={handleRegisterSubmit} />

        <div className="auth-footer">
          Đã có tài khoản?{" "}
          <Link to="/login" className="auth-link">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
