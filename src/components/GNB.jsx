import React from 'react';

const GNB = () => {
  return (
    <div id="gnb">
      <div className="gnb_inner">
        <ul>
          <li><a href="#">조회납부</a></li>
          <li className="on"><a href="#">신고납부</a></li>
          <li><a href="#">납부(영수증)확인</a></li>
          <li><a href="#">환급</a></li>
          <li><a href="#">나의ETAX</a></li>
          <li><a href="#">지방세정보</a></li>
          <li><a href="#">ETAX이용안내</a></li>
        </ul>
      </div>
    </div>
  );
};

export default GNB;
