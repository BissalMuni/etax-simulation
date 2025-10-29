import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
      {/* 상단 공지 배너 */}
      <div className="top-notice-bar">
        <div className="top-notice-left">
          <div className="seoul-logo-small">
            <Link to="/">
              <img src="/seoul.jpg" alt="서울특별시" style={{ height: '25px' }} />
            </Link>
          </div>
          <span className="notice-icon">🔊</span>
          <span className="notice-text">[외로움 없는 서울 X 교보문고] 마음여행 독서챌린지 5탄</span>
        </div>
        <div className="top-links">
          <Link to="/" className="top-link">서울소식</Link>
          <Link to="/" className="top-link">홈답소</Link>
          <Link to="/" className="top-link">정보공개</Link>
          <Link to="/" className="top-link">분야별정보</Link>
        </div>
      </div>

      {/* 메인 헤더 */}
      <div id="header">
        <div className="header_inner">
          <div className="header-top-row">
            <div className="seoul-logo">

            </div>
            <div className="header-right-menu">
              <Link to="/">서울소식</Link>
              <Link to="/">홈답소</Link>
              <Link to="/">정보공개</Link>
              <Link to="/" className="highlight">분야별정보</Link>
            </div>
          </div>
          <div className="header-bottom-row">
            <div className="etax-title-section">
              <h1 className="etax-title">
                <Link to="/">
                  <span className="title-seoul">서울시</span>
                  <span className="title-etax">ETAX</span>
                </Link>
              </h1>
              <span className="subtitle">인터넷 세금납부 시스템</span>
            </div>
            <div className="header-nav-menu">
              <Link to="/">첫화면</Link>
              <Link to="/">로그인</Link>
              <Link to="/">회원정보수정</Link>
              <Link to="/">인증센터</Link>
              <Link to="/">ENGLISH</Link>
              <Link to="/">전체메뉴</Link>
              <button className="menu-toggle">☰</button>
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
};

export default Header;
