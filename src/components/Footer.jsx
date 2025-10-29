import React from 'react';

const Footer = () => {
  return (
    <div id="footer">
      <div className="footer_inner">
        <p className="simulation_footer">
          ⚠️ 이것은 시뮬레이션 사이트입니다. 실제 신고 및 납부는{' '}
          <a href="https://etax.seoul.go.kr" target="_blank" rel="noopener noreferrer">
            https://etax.seoul.go.kr
          </a>
          에서 가능합니다.
        </p>
        <p>Copyright © Seoul Metropolitan Government All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
