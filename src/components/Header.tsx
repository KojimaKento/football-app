import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="header">
          <div className="logo">⚽ FOOTBALL LIVE</div>
          <nav>
            <a href="#">ホーム</a>
            <a href="#">リーグ</a>
            <a href="#">試合</a>
            <a href="#">チーム</a>
            <a href="#">ニュース</a>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Header;
