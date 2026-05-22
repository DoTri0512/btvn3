import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import './Users.css';

const Users = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const storedUsers = localStorage.getItem('userList');
        if (storedUsers) {
            try {
                setUsers(JSON.parse(storedUsers));
            } catch (error) {
                console.error("Lỗi khi đọc danh sách người dùng", error);
            }
        }
    }, []);

    return (
        <div className="users-container">
            <div className="users-card">
                <div className="users-header">
                    <h2 className="users-title">Danh sách người dùng</h2>
                    <p className="users-subtitle">Quản lý các tài khoản đã đăng ký trong hệ thống</p>
                </div>
                
                <UserList users={users} />
            </div>
        </div>
    );
};

export default Users;