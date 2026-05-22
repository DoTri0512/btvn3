import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Giới thiệu Gokisoft</h1>
        <p className="home-subtitle">
          Chào mừng bạn đến với Gokisoft. Nền tảng học tập và phát triển kỹ năng lập trình hàng đầu.
          Hãy tham gia cùng chúng tôi để bắt đầu hành trình của bạn!
        </p>
        <div className="button-group">
          <Link to="/login" className="btn btn-primary">
            Đăng nhập
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Đăng ký
          </Link>
        </div>
      </div>
    </div>
  );
}
