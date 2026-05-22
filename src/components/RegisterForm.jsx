import React, { useState } from "react";

export default function RegisterForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.password
    ) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (onSubmit) {
      onSubmit(formData);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        password: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form-group">
        <label className="form-label" htmlFor="fullName">
          Họ và tên
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          className="form-input"
          placeholder="Nhập họ và tên của bạn"
          value={formData.fullName}
          onChange={handleChange}
          // required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="email">
          Địa chỉ Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="form-input"
          placeholder="Nhập địa chỉ email"
          value={formData.email}
          onChange={handleChange}
          // required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="phone">
          Số điện thoại
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="form-input"
          placeholder="Nhập số điện thoại"
          value={formData.phone}
          onChange={handleChange}
          // required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="address">
          Địa chỉ
        </label>
        <input
          type="text"
          id="address"
          name="address"
          className="form-input"
          placeholder="Nhập địa chỉ của bạn"
          value={formData.address}
          onChange={handleChange}
          // required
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
          placeholder="Tạo mật khẩu"
          value={formData.password}
          onChange={handleChange}
          // required
        />
      </div>

      <button type="submit" className="btn-submit">
        Đăng ký tài khoản
      </button>
    </form>
  );
}
