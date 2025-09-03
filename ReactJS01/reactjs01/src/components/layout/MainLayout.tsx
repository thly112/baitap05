import React from 'react';
import { Layout, Menu } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Header, Content } = Layout;

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          position: 'fixed',
          width: '100%',
          zIndex: 1,
          backgroundColor: '#000000ff', // màu nền header
        }}
      >
        <Menu
          mode="horizontal"
          selectable={false}
          style={{ backgroundColor: 'transparent', color: '#fff' }} // menu chữ trắng
        >
          <Menu.Item key="home"><Link to="/" style={{ color: '#fff' }}>Home</Link></Menu.Item>
          {!user && <Menu.Item key="login"><Link to="/login" style={{ color: '#fff' }}>Login</Link></Menu.Item>}
          {!user && <Menu.Item key="products"><Link to="/products" style={{ color: '#fff' }}>Products</Link></Menu.Item>}
          {!user && <Menu.Item key="register"><Link to="/register" style={{ color: '#fff' }}>Register</Link></Menu.Item>}
          {user && <Menu.Item key="profile"><Link to="/profile" style={{ color: '#fff' }}>Profile</Link></Menu.Item>}
          {user && <Menu.Item key="logout" onClick={onLogout} style={{ color: '#fff' }}>Logout</Menu.Item>}
        </Menu>
      </Header>
      <Content
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100vw',
          height: 'calc(100vh - 64px)', // trừ header
        }}
      >
        {children}
      </Content>
    </Layout>
  );
}
