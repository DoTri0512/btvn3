import React, { useState } from "react";

export default function LoginForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form-group">
        <label className="form-label" htmlFor="email">
          Email / Tài khoản
        </label>
        <input
          type="text"
          id="email"
          name="email"
          className="form-input"
          placeholder="Nhập email hoặc tài khoản"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="password">
          Mật khẩu
        </label>
        <input
          type="password"
          id="password"
          name="password"
          className="form-input"
          placeholder="Nhập mật khẩu"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn-submit">
        Đăng nhập
      </button>
    </form>
  );
}