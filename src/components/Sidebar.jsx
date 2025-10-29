import React, { useState, useEffect } from 'react';

const Sidebar = () => {
  const [timeLeft, setTimeLeft] = useState(517); // 8분 37초 = 517초

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}분 ${secs}초`;
  };

  const handleExtendLogin = () => {
    alert('⚠️ 시뮬레이션 모드입니다. 로그인 연장 기능은 동작하지 않습니다.');
    setTimeLeft(600); // 10분으로 리셋
  };

  return (
    <div className="aside">
      <div className="loginbox">
        <p className="hello_txt">
          시뮬레이션<span>님 반갑습니다.</span>
        </p>
        <span className="type_login">[개인]</span>
        <ul className="login_extend">
          <li className="fc_red fw_bold">
            <span id="login_text">{formatTime(timeLeft)}</span>
          </li>
          <li className="btn">
            <button onClick={handleExtendLogin}>로그인연장</button>
          </li>
        </ul>
        <div className="login_btn_set">
          <a href="#" className="grey" onClick={(e) => { e.preventDefault(); alert('시뮬레이션 모드입니다.'); }}>
            로그아웃
          </a>
          <a href="#" className="grey" onClick={(e) => { e.preventDefault(); alert('시뮬레이션 모드입니다.'); }}>
            회원정보수정
          </a>
        </div>
      </div>

      <div className="lnb menu02">
        <h2>신고납부</h2>
        <ul>
          <li>
            <a href="#">전자신고납부프로그램</a>
            <ul>
              <li><a href="#">프로그램 다운로드</a></li>
              <li><a href="#">사용설명서 다운로드</a></li>
              <li><a href="#">자치구 담당 연락처</a></li>
            </ul>
          </li>
          <li>
            <a href="#" className="on">취득세</a>
            <ul>
              <li><a href="#" className="on">취득세(부동산)</a></li>
              <li><a href="#">취득세대리인등록</a></li>
            </ul>
          </li>
          <li>
            <a href="#">등록면허세</a>
            <ul>
              <li><a href="#">등록면허세(등록분)</a></li>
              <li><a href="#">등록면허세(면허분)</a></li>
              <li><a href="#">등록면허세(차량)</a></li>
            </ul>
          </li>
          <li>
            <a href="#">지방소득세</a>
            <ul>
              <li><a href="#">특별징수분</a></li>
              <li><a href="#">특별징수분일괄납부</a></li>
              <li><a href="#">종합소득분</a></li>
              <li><a href="#">양도소득분</a></li>
              <li><a href="#">법인세분(2013년이전신고)</a></li>
              <li><a href="#">법인소득분(일반법인)</a></li>
              <li><a href="#">법인소득분(비영리법인)</a></li>
              <li><a href="#">법인소득분(파일신고)</a></li>
              <li><a href="#">법인 특별징수명세서제출</a></li>
              <li><a href="#">종합소득분(파일신고)</a></li>
            </ul>
          </li>
          <li>
            <a href="#">주민세종업원분</a>
            <ul>
              <li><a href="#">주민세종업원분</a></li>
            </ul>
          </li>
          <li>
            <a href="#">주민세사업소분</a>
            <ul>
              <li><a href="#">주민세재산분(2020년이전신고)</a></li>
              <li><a href="#">건물사용명세서 신고</a></li>
              <li><a href="#">주민세사업소분</a></li>
              <li><a href="#">주민세사업소분 수정신고</a></li>
            </ul>
          </li>
          <li>
            <a href="#">재산세</a>
            <ul>
              <li><a href="#">주택 수 산정 제외 신청</a></li>
              <li><a href="#">재산세 분할납부 신청</a></li>
            </ul>
          </li>
          <li>
            <a href="#">자동차세연납</a>
            <ul>
              <li><a href="#">건별납부</a></li>
            </ul>
          </li>
          <li>
            <a href="#">환경개선부담금연납</a>
          </li>
          <li>
            <a href="#">서울시 채용수수료(임기제)</a>
          </li>
          <li>
            <a href="#">레저세</a>
          </li>
          <li>
            <a href="#">담배소비세</a>
            <ul>
              <li><a href="#">납세담보확인 발급신청</a></li>
              <li><a href="#">반출신고(과세)</a></li>
              <li><a href="#">반출전 신고납부</a></li>
              <li><a href="#">반출신고(면세)</a></li>
              <li><a href="#">신고납부(수입판매업자)</a></li>
              <li><a href="#">공제환급증명 발급신청</a></li>
              <li><a href="#">환급신청</a></li>
            </ul>
          </li>
          <li className="last">
            <a href="#">총포수수료</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
