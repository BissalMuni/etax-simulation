import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/StepIndicator';

const Step02 = () => {
  const navigate = useNavigate();
  const [showDetailView, setShowDetailView] = useState(false);
  const [showHousingInfo, setShowHousingInfo] = useState(false);
  const [selectedHouseCount, setSelectedHouseCount] = useState('');
  const [showSmallCheck, setShowSmallCheck] = useState(false);
  const [hvyExceptCdOption, setHvyExceptCdOption] = useState('');
  const [hvyExceptChecked, setHvyExceptChecked] = useState(false);
  const [showExceptOptions, setShowExceptOptions] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();

    // 계약일자 유효성 검사
    const year = document.getElementById('contract_y').value;
    const month = document.querySelector('select[name="contract_m"]').value;
    const day = document.querySelector('select[name="contract_d"]').value;

    if (!year || !month || !day) {
      alert('계약일자를 입력하세요.');
      return;
    }

    navigate('/step03');
  };

  const handleBack = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const toggleDetailView = (e) => {
    e.preventDefault();
    setShowDetailView(!showDetailView);
  };

  const handleDateChange = (e) => {
    // 년, 월, 일 중 하나라도 선택되면 체크
    const year = document.getElementById('contract_y').value;
    const month = document.querySelector('select[name="contract_m"]').value;
    const day = document.querySelector('select[name="contract_d"]').value;

    // 모든 날짜가 선택되었을 때만 표시
    if (year && month && day) {
      setShowHousingInfo(true);
    }
  };

  const handleHouseCountChange = (e) => {
    const value = e.target.value;
    setSelectedHouseCount(value);
    setHvyExceptChecked(false); // 주택수 변경 시 중과제외 체크 초기화

    // 주택 수에 따른 처리
    if (value === '1') {
      // 1주택
      setShowSmallCheck(false);
      setHvyExceptCdOption('00:해당없음');
      setShowExceptOptions(false);
    } else if (value === '2') {
      // 일시적 1세대2주택
      setShowSmallCheck(false);
      setHvyExceptCdOption('2803:(유상)일시적 2주택');
      setShowExceptOptions(false);
    } else if (value === '3') {
      // 2주택
      setShowSmallCheck(true);
      setHvyExceptCdOption('중과제외 체크시 사유목록이 나열됩니다.');
      setShowExceptOptions(false);
    } else if (value === '4') {
      // 3주택이상
      setShowSmallCheck(true);
      setHvyExceptCdOption('중과제외 체크시 사유목록이 나열됩니다.');
      setShowExceptOptions(false);
    }
  };

  const handleHvyExceptChange = (e) => {
    const checked = e.target.checked;
    setHvyExceptChecked(checked);

    // 2주택 또는 3주택이상이고 중과제외 체크 시 옵션 목록 표시
    if (checked && (selectedHouseCount === '3' || selectedHouseCount === '4')) {
      setShowExceptOptions(true);
    } else {
      setShowExceptOptions(false);
    }
  };

  return (
    <div className="contents">
      <p className="location">
        <a href="/">홈</a> &gt; 신고납부 &gt; 취득세 &gt; <span>취득세(부동산)</span>
      </p>

      <div className="real_contents">
        <h3>취득세(부동산)</h3>
        <StepIndicator currentStep={2} />

        <form name="actForm" method="post" onSubmit={handleNext}>
          <div className="heading_wrap">
            <h4>&#9658; 납세의무자 인적사항</h4>
            <p className="notice_txt">* 표시항목은 반드시 모두 입력하여 주시기 바랍니다.</p>
          </div>

          <table>
            
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_CMPNO1">주민(법인)<br />등록번호</label>
                </th>
                <td>
                  <input
                    id="DEALER_CMPNO1"
                    name="DEALER_CMPNO1"
                    type="text"
                    size="8"
                    className="readonly"
                    maxLength="6"
                    defaultValue="930313"
                    title="주민(법인)등록번호 앞자리"
                    readOnly
                    style={{width: '60px'}}
                  />{' '}
                  -
                  <input
                    id="DEALER_CMPNO2"
                    name="DEALER_CMPNO2"
                    type="password"
                    size="13"
                    className="readonly"
                    maxLength="7"
                    defaultValue="1234567"
                    title="주민(법인)등록번호 뒷자리"
                    readOnly
                    style={{width: '80px'}}
                  />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_NM">성명(법인명)</label>
                </th>
                <td className="last">
                  <input
                    id="DEALER_NM"
                    name="DEALER_NM"
                    type="text"
                    size="20"
                    className="readonly"
                    defaultValue="김철수"
                    maxLength="19"
                    readOnly
                  />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_TELNO">전화번호</label> <em>*</em>
                </th>
                <td>
                  <input id="DEALER_TELNO" name="DEALER_TELNO" type="text" className="txt" defaultValue="" maxLength="16" />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_MTELNO">휴대폰번호</label> <em>*</em>
                </th>
                <td className="last">
                  <input id="DEALER_MTELNO" name="DEALER_MTELNO" type="text" className="txt" defaultValue="" maxLength="13" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="addr_Dis">주소</label> <em>*</em>
                </th>
                <td className="last" colSpan="3">
                  <input id="zip_cd1" name="zip_cd1" type="text" size="3" className="disabled" defaultValue="" readOnly maxLength="3" title="우편번호 앞자리" /> -
                  <input id="zip_cd2" name="zip_cd2" type="text" size="3" className="disabled" defaultValue="" readOnly maxLength="3" title="우편번호 뒷자리" />
                  <a href="#" className="table_btn" title="우편번호 검색">
                    <span>우편번호검색</span>
                  </a>
                  <div className="address_form">
                    <input type="text" id="road_nm" name="road_nm" size="157" className="txt disabled" title="주소" readOnly /> <br />
                    <input type="text" id="road_addr" name="road_addr" size="275" className="txt" title="상세주소" />
                    <p className="small_txt">우편번호 선택 후 상세주소만 입력하세요.</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <h4>&#9658; 매도자 정보</h4>
          <table>
            
            <colgroup>
              <col style={{ width: '25%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '20%' }} />
              <col width="15%" />
              <col style={{ width: '5%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="res_presoyu_id">주민(법인)<br />등록번호</label>
                </th>
                <td>
                  <input type="text" className="readonly" defaultValue="700921-*******" readOnly name="res_presoyu_id" id="res_presoyu_id" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="res_presoyu_nm">성명<br />(법인명)</label>
                </th>
                <td className="row">
                  <input type="text" className="readonly left" defaultValue="홍길동" readOnly name="res_presoyu_nm" id="res_presoyu_nm" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="res_presoyu_cnt">인원</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly center" defaultValue="1" readOnly name="res_presoyu_cnt" id="res_presoyu_cnt" />
                </td>
              </tr>
            </tbody>
          </table>

          <h4>&#9658; 매수자 정보</h4>
          <table>
            
            <colgroup>
              <col style={{ width: '25%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '5%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="REG_NO_2">주민(법인)등록번호</label>
                </th>
                <td>
                  <input type="text" className="readonly" defaultValue="930313-*******" readOnly name="REG_NO" id="REG_NO_2" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="REG_NM_2">성명(법인명)</label>
                </th>
                <td>
                  <input type="text" className="readonly left" defaultValue="김철수" readOnly name="REG_NM" id="REG_NM_2" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="REG_CNT_2">인원</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly center" size="2" defaultValue="1" readOnly name="REG_CNT" id="REG_CNT_2" />
                </td>
              </tr>
            </tbody>
          </table>

          <h4>&#9658; 부동산 내역</h4>
          <table>
            
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '220px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: 'auto' }} />
            </colgroup>
            <tbody>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="SINGOPIL_NO1">신고필증접수번호</label>
                </th>
                <td>
                  <input type="text" name="SINGOPIL_NO1" id="SINGOPIL_NO1" size="5" className="readonly" defaultValue="11680" readOnly title="신고필증접수번호 첫번째" style={{width: '30px'}} /> -
                  <input type="text" name="SINGOPIL_NO2" id="SINGOPIL_NO2" size="4" className="readonly" defaultValue="2025" readOnly title="신고필증접수번호 두번째" style={{width: '30px'}} /> -
                  <input type="text" name="SINGOPIL_NO3" id="SINGOPIL_NO3" size="2" className="readonly" defaultValue="4" readOnly title="신고필증접수번호 세번째" style={{width: '10px'}} /> -
                  <input type="text" name="SINGOPIL_NO4" id="SINGOPIL_NO4" size="7" className="readonly" defaultValue="9000417" readOnly title="신고필증접수번호 네번째" style={{width: '50px'}} />
                  <input type="hidden" name="SINGOPIL_NO_DIS" />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DATE_SIN_DIS">신고일자</label>
                </th>
                <td className="last">
                  <input name="DATE_SIN_DIS" id="DATE_SIN_DIS" readOnly type="text" size="15" className="readonly" defaultValue="2025.10.28" maxLength="6" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="DEAL_END_YMD_DIS">취득일자</label>
                </th>
                <td>
                  <input name="DEAL_END_YMD_DIS" id="DEAL_END_YMD_DIS" readOnly type="text" size="15" className="readonly" defaultValue="2025.10.23" maxLength="6" />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DATE_NAPGI_DIS">납기일자</label>
                </th>
                <td className="last">
                  <input name="DATE_NAPGI_DIS" id="DATE_NAPGI_DIS" readOnly type="text" size="15" className="readonly" defaultValue="2025.12.22" maxLength="6" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="">물건명</label>
                </th>
                <td colSpan="3" className="last">
                  서울 강남구 압구정동 369-1 현대아파트 25동 801호
                  <a href="#detailview" onClick={toggleDetailView} className="table_btn">
                    <span>물건상세보기</span>
                  </a>
                  <br />
                  <input type="hidden" id="dong_cd" name="dong_cd" defaultValue="0025" />
                  <input type="hidden" id="hosu_cd" name="hosu_cd" defaultValue="0080100" />
                </td>
              </tr>
            </tbody>
          </table>

          <div className="detail_view" id="detailView" style={{ display: showDetailView ? 'block' : 'none' }}>
            <h5>
              <em>*</em> [1] 건물정보
            </h5>

            <table className="center">
              <caption>건물정보</caption>
              <colgroup>
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '16%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">
                    <label htmlFor="LAWD_CD_SANGSE_1">법정동</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="LAND_GBN_SANGSE_1">특수지</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="BOBN_SANGSE_1">본번</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="BUBN_SANGSE_1">부번</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="DONG_SANGSE_1">동</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="HO_SANGSE_1">호수</label>
                  </th>
                  <th scope="col" className="last">
                    <label htmlFor="USE_CD_NM_1">용도</label>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="text" className="readonly data" defaultValue="압구정동" name="LAWD_CD_SANGSE" id="LAWD_CD_SANGSE_1" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="일반번지" name="LAND_GBN_SANGSE" id="LAND_GBN_SANGSE_1" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="0369" name="BOBN_SANGSE" id="BOBN_SANGSE_1" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="0001" name="BUBN_SANGSE" id="BUBN_SANGSE_1" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="25" name="DONG_SANGSE" id="DONG_SANGSE_1" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="801" name="HO_SANGSE" id="HO_SANGSE_1" readOnly />
                  </td>
                  <td className="last">
                    <input type="text" className="readonly data" defaultValue="아파트용지" name="USE_CD_NM" id="USE_CD_NM_1" readOnly />
                  </td>
                </tr>
              </tbody>
            </table>

            <h5>
              <em>*</em> [2] 토지정보
            </h5>

            <table className="center">
              <caption>토지정보</caption>
              <colgroup>
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '16%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">
                    <label htmlFor="tLAWD_CD_SANGSE_0">법정동</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="tLAND_GBN_SANGSE_0">특수지</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="tBOBN_SANGSE_0">본번</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="tBUBN_SANGSE_0">부번</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="tJIMOK_G_0">법정지목</label>
                  </th>
                  <th scope="col">
                    <label htmlFor="tJIMOK_H_0">현황지목</label>
                  </th>
                  <th className="last" scope="col"></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="text" className="readonly data" defaultValue="압구정동" name="LAWD_CD_SANGSE" id="tLAWD_CD_SANGSE_0" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="일반번지" name="LAND_GBN_SANGSE" id="tLAND_GBN_SANGSE_0" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="0369" name="BOBN_SANGSE" id="tBOBN_SANGSE_0" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="0001" name="BUBN_SANGSE" id="tBUBN_SANGSE_0" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="대" name="JIMOK_G" id="tJIMOK_G_0" readOnly />
                  </td>
                  <td>
                    <input type="text" className="readonly data" defaultValue="대" name="JIMOK_H" id="tJIMOK_H_0" readOnly />
                  </td>
                  <td className="last"></td>
                </tr>
              </tbody>
            </table>

            <button type="button" className="small" onClick={toggleDetailView}>
              물건상세보기닫기
            </button>
          </div>

          <table className="no_line">            
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '220px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: 'auto' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="col" className="left">
                  <label htmlFor="OBJ_GBN_NM">거래유형</label>
                </th>
                <td colSpan="3" className="last">
                  <input name="OBJ_GBN_NM" id="OBJ_GBN_NM" type="text" size="30" className="readonly" defaultValue="[개인간] 유상거래 - 공동주택" />
                  농어촌특별세(10%) <input type="checkbox" id="farmtx_gbn_dis" name="farmtx_gbn_dis" className="type_checkbox" /> <label htmlFor="farmtx_gbn_dis">비과세</label>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(전용면적85m²이하)
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="BLDG_AREA">전용면적</label>
                </th>
                <td>
                  <input name="BLDG_AREA" id="BLDG_AREA" readOnly type="text" className="readonly right" size="15" defaultValue="160.28" maxLength="13" />
                  m²
                </td>
                <th className="left" scope="row">
                  <label htmlFor="TOT_AREA">토지면적</label>
                </th>
                <td className="last">
                  <input name="TOT_AREA" id="TOT_AREA" readOnly type="text" className="readonly right" size="15" defaultValue="72.63" maxLength="13" />
                  m²
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="OBJ_AMT_CHECK">신고가액</label>
                </th>
                <td className="last" colSpan="3">
                  <input name="OBJ_AMT_CHECK" id="OBJ_AMT_CHECK" maxLength="13" type="text" size="15" className="readonly right" defaultValue="9,800,000,000" />원
                </td>
              </tr>

              <tr>
                <th className="left" scope="row">
                  <label htmlFor="contract_y">계약일자</label>
                </th>
                <td className="last" colSpan="3">
                  <input type="hidden" name="req_cond_dt" id="req_cond_dt" />
                  <select name="contract_y" id="contract_y" title="계약일자 년도 선택" onChange={handleDateChange}>
                    <option value="" defaultValue>
                      년
                    </option>
                    <option value="2025">2025년</option>
                    <option value="2024">2024년</option>
                    <option value="2023">2023년</option>
                    <option value="2022">2022년</option>
                    <option value="2021">2021년</option>
                    <option value="2020">2020년</option>
                    <option value="2019">2019년</option>
                    <option value="2018">2018년</option>
                    <option value="2017">2017년</option>
                  </select>
                  <select name="contract_m" title="계약일자 월 선택" onChange={handleDateChange}>
                    <option value="" defaultValue>
                      월
                    </option>
                    <option value="01"> 1월</option>
                    <option value="02"> 2월</option>
                    <option value="03"> 3월</option>
                    <option value="04"> 4월</option>
                    <option value="05"> 5월</option>
                    <option value="06"> 6월</option>
                    <option value="07"> 7월</option>
                    <option value="08"> 8월</option>
                    <option value="09"> 9월</option>
                    <option value="10">10월</option>
                    <option value="11">11월</option>
                    <option value="12">12월</option>
                  </select>
                  <select name="contract_d" title="계약일자 일 선택" onChange={handleDateChange}>
                    <option value="" defaultValue>
                      일
                    </option>
                    <option value="01"> 1일</option>
                    <option value="02"> 2일</option>
                    <option value="03"> 3일</option>
                    <option value="04"> 4일</option>
                    <option value="05"> 5일</option>
                    <option value="06"> 6일</option>
                    <option value="07"> 7일</option>
                    <option value="08"> 8일</option>
                    <option value="09"> 9일</option>
                    <option value="10">10일</option>
                    <option value="11">11일</option>
                    <option value="12">12일</option>
                    <option value="13">13일</option>
                    <option value="14">14일</option>
                    <option value="15">15일</option>
                    <option value="16">16일</option>
                    <option value="17">17일</option>
                    <option value="18">18일</option>
                    <option value="19">19일</option>
                    <option value="20">20일</option>
                    <option value="21">21일</option>
                    <option value="22">22일</option>
                    <option value="23">23일</option>
                    <option value="24">24일</option>
                    <option value="25">25일</option>
                    <option value="26">26일</option>
                    <option value="27">27일</option>
                    <option value="28">28일</option>
                    <option value="29">29일</option>
                    <option value="30">30일</option>
                    <option value="31">31일</option>
                  </select>
                  <input type="text" className="readonly" size="1" aria-hidden="true" tabIndex="-1" />
                </td>
              </tr>
              <tr id="houseCntTr_1" style={{ display: 'none' }}>
                <th className="left" scope="row">
                  <label htmlFor="">4주택이상 여부</label>
                </th>
                <td className="last" colSpan="3">
                  &nbsp;4주택 이상 &nbsp;&nbsp;
                  <input type="checkbox" name="house4Yn" />
                  &nbsp;&nbsp;
                  <input type="text" className="readonly" size="1" />
                </td>
              </tr>
              <tr className="houseCntTr_2" style={{ display: showHousingInfo ? '' : 'none' }}>
                <th className="left" scope="row">
                  <label htmlFor="">조정대상지역여부</label>
                </th>
                <td className="last" colSpan="3" id="jojungYn">
                  조정대상지역임
                </td>
              </tr>
              <tr className="houseCntTr_2" style={{ display: showHousingInfo ? '' : 'none' }}>
                <th className="left" scope="row">
                  <label htmlFor="">취득주택포함주택수</label>
                </th>
                <td className="last" colSpan="3" style={{ textAlign: 'center' }}>
                  <input type="radio" name="houseCnt" id="houseCnt1" value="1" onChange={handleHouseCountChange} />
                  <label htmlFor="houseCnt1" id="houseCnt1Text">
                    1주택&nbsp;
                  </label>
                  <input type="radio" name="houseCnt" id="houseCnt2" value="2" onChange={handleHouseCountChange} />
                  <label htmlFor="houseCnt2" id="houseCnt2Text">
                    일시적 1세대2주택&nbsp;
                  </label>
                  <input type="radio" name="houseCnt" id="houseCnt3" value="3" onChange={handleHouseCountChange} />
                  <label htmlFor="houseCnt3" id="houseCnt3Text">
                    2주택&nbsp;
                  </label>
                  <input type="radio" name="houseCnt" id="houseCnt4" value="4" onChange={handleHouseCountChange} />
                  <label htmlFor="houseCnt4" id="houseCnt4Text">
                    3주택이상&nbsp;
                  </label>
                  <input type="radio" name="houseCnt" id="houseCnt5" value="5" style={{ display: 'none' }} />
                  <label htmlFor="houseCnt5" id="houseCnt5Text" style={{ display: 'none' }}>
                    3주택&nbsp;
                  </label>
                  <input type="radio" name="houseCnt" id="houseCnt6" value="6" style={{ display: 'none' }} />
                  <label htmlFor="houseCnt6" id="houseCnt6Text" style={{ display: 'none' }}>
                    4주택이상
                  </label>
                  <input type="text" className="readonly" size="1" aria-hidden="true" tabIndex="-1" />
                  <div id="exceptYn" style={{ display: 'block' }}>
                    <label htmlFor="hvyExceptYn">중과제외</label>
                    <input
                      type="checkbox"
                      name="hvyExceptYn"
                      id="hvyExceptYn"
                      checked={hvyExceptChecked}
                      onChange={handleHvyExceptChange}
                    />
                  </div>
                  <div id="smallCheck" style={{ display: showSmallCheck ? 'block' : 'none' }}>
                    <label htmlFor="hvyExceptSmallYn">신축소형주택 등</label>
                    <input type="checkbox" name="hvyExceptSmallYn" id="hvyExceptSmallYn" />
                  </div>
                  <br />
                  <a
                    href="#"
                    className="table_btn"
                    id="btnShowInfoPopup"
                    name="btnShowInfoPopup"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('⚠️ 시뮬레이션 모드입니다.');
                    }}
                  >
                    <span>주택수 계산 및 세율 안내('25.1.1. 기준)</span>
                  </a>
                </td>
              </tr>
              <tr className="houseCntTr_2" style={{ display: showHousingInfo ? '' : 'none' }}>
                <th className="left" scope="row">
                  <label htmlFor="ch_hvy_except_cd">중과제외사유</label>
                </th>
                <td className="last" colSpan="3">
                  <select name="ch_hvy_except_cd" className="type_select2" id="ch_hvy_except_cd">
                    {showExceptOptions ? (
                      <>
                        <option value="">중과제외사유 선택</option>
                        <option value="2801">(유상)조정대상지역의 1주택</option>
                        <option value="2803">(유상)일시적 2주택</option>
                        <option value="2821">(유상)시가표준액이 1억원 이하인 주택</option>
                        <option value="2822">(유상)공공매입임대주택으로 공급하기 위하여 취득하는 주택</option>
                        <option value="2823">(유상)노인복지주택으로 운영하기 위하여 취득하는 주택</option>
                        <option value="2824">(유상)국가등록문화재에 해당하는 주택</option>
                        <option value="2825">(유상)공공지원민간임대주택으로 공급하기 위하여 취득하는 주택</option>
                        <option value="2826">(유상)가정어린이집으로 운영하기 위하여 취득하는 주택</option>
                        <option value="2828">(유상)공익사업 또는 주택건설사업을 위하여 멸실시킬 목적으로 취득하는 주택</option>
                        <option value="2829">(유상)공사대금으로 취득한 미분양 주택</option>
                        <option value="2831">(유상)농어촌주택</option>
                        <option value="2832">(유상)사원에 대한 임대용으로 직접 사용할 목적으로 취득하는 주택</option>
                      </>
                    ) : (
                      <option value="">{hvyExceptCdOption || '중과제외사유 선택'}</option>
                    )}
                  </select>
                  <input type="text" className="readonly" size="1" aria-hidden="true" tabIndex="-1" />
                </td>
              </tr>
            </tbody>
          </table>

          <div className="reason_reduce">
            <div>
              <span style={{ fontWeight: 'bold', paddingRight: '5px' }}>
                <label htmlFor="ch_house_txrt_cd">주택단계별세율</label>
              </span>
              <select name="ch_house_txrt_cd" style={{ position: 'static' }} className="type_select2" id="ch_house_txrt_cd">
                {selectedHouseCount === '4' && !hvyExceptChecked ? (
                  <option value="00">00:해당없음</option>
                ) : (
                  <>
                    <option value="">주택단계별세율를 선택하여 주시기 바랍니다.</option>
                    <option value="11">11:(1주택)3억이하 (1%)</option>
                    <option value="12">12:(1주택)3억초과6억이하 (1%)</option>
                    <option value="13">13:(1주택)6억초과9억이하 (1.01% ~ 3%)</option>
                    <option value="14">14:(1주택)9억초과12억이하 (3%)</option>
                    <option value="15">15:(1주택)12억초과 (3%)</option>
                  </>
                )}
              </select>
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span id="house_txrt_mnt" style={{ fontWeight: 'bold' }}>
                {selectedHouseCount === '4' && !hvyExceptChecked ? '세율12%' : ''}
              </span>
              <hr style={{ display: 'block', marginTop: '10px', border: '1px solid #c0d9dd' }} />
              <dl>
                <dt>취득세주택단계별세율 안내</dt>
                <dd>
                  <ol id="txtGuideTaxRate">
                    <li>11:(1주택)3억이하 (1%)</li>
                    <li>12:(1주택)3억초과6억이하 (1%)</li>
                    <li>13:(1주택)6억초과9억이하 (1.01% ~ 3%)</li>
                    <li>14:(1주택)9억초과12억이하 (3%)</li>
                    <li>15:(1주택)12억초과 (3%)</li>
                  </ol>
                </dd>
              </dl>
              <dl id="layerAddInfoTxt" style={{ display: 'none' }}>
                <dd>
                  <div style={{ lineHeight: '23px', border: '1px solid #dd1100', padding: '15px' }}>
                    <b>2019년 12월 31일까지 매매계약을 체결</b>하고, <b>2020년 3월 31일까지</b>
                    <b>잔금을 지급</b>하여 취득하는 경우에만 선택 가능합니다. (<b>1세대 4주택 이상</b>인 경우, <b>2019년 12월 3일까지 매매계약 체결</b>)
                    <div className="center" style={{ border: '0' }}>
                      <input type="checkbox" id="btnChkConfirm" /> 위 내용을 확인하였음
                    </div>
                  </div>
                </dd>
              </dl>
            </div>
          </div>

          <div className="btn_center">
            <button type="button" onClick={handleBack}>
              이전단계
            </button>
            <button type="submit">세액계산</button>
          </div>
        </form>

        <div className="help_wrap">
          <span>
            <img alt="※안내를 꼭 확인하세요!" src="/static/open_images/sub/txt_notice_help.gif" />
          </span>
          <dl>
            <dt>취득세 납부 도움말</dt>
            <dd>
              <ul>
                <li className="first">
                  <strong>취득세</strong>란 부동산, 차량, 기계장비, 회원권 등 취득을 하는 때에 납부하는 세금입니다.
                </li>
                <li>
                  일반사항 안내
                  <ul>
                    <li>구청을 방문하지 않고 인터넷으로 취득세를 신고, 납부하는 서비스입니다.</li>
                    <li>납세자의 주민등록번호와 부동산거래계약신고필증의 관리번호와 접수번호를 입력</li>
                    <li>이미 구청에서 취득세를 방문 신고하여 고지서를 발급받은 경우는 상단메뉴의 [조회납부]로 이동하여 납부하면 됩니다.</li>
                    <li>인터넷 납부 후 납부확인서를 출력하여 등기신청에 사용할 수 있습니다.</li>
                    <li>ETAX 전자신고건은 고지서(은행용 납부서) 출력 불가합니다.</li>
                  </ul>
                </li>
                <li>
                  신고납부 대상
                  <ul>
                    <li>
                      실거래가 신고를 하여 「국토교통부 부동산거래관리시스템」에 등재되어 적정하다고 검증된 경우만 신고할 수 있습니다.
                      <br />
                      (비적정인 경우에는 전자신고 불가)
                    </li>
                    <li>부동산내역란의 거래관계가 "개인 대 개인"으로 표시된 경우만 신고할 수 있습니다.(그 외의 경우에는 구청 방문신고)</li>
                    <li>
                      부동산내역란의 물건구분이 토지 또는 공동주택인 경우만 신고할 수 있습니다.
                      <br />※ 구청 방문신고 대상 : 공동주택의 일부 "지분"을 취득하는 경우, 고급주택, 분양(분양권 전매 포함)
                    </li>
                    <li>2020. 2. 10.(월)부터 1세대 4주택 이상의 취득세 인터넷 신고가 가능하도록 개선되었습니다.</li>
                    <li>
                      가족관계증명서는 필수로 첨부하셔야 합니다.
                      <br />→ 계약일자 '20.7.10일 이전, 1세대 4주택 미만인 경우
                      <br />→ 계약일자 '20.7.11일, 취득일자 '20.8.12일 이후 이고, 1세대 3주택 미만인 경우
                    </li>
                  </ul>
                </li>
                <li>
                  신고시 참고사항
                  <ul>
                    <li>이중 신고 및 착오신고를 하는 경우 수정, 변경 불가하오니 각별히 유의해주십시오.</li>
                    <li>신고납부 기간은 잔금지급일부터 60일 이내만 가능합니다.</li>
                  </ul>
                </li>
                <li>
                  가산세
                  <ul>
                    <li>무신고가산세 : 납부세액의 20%(단, 사기·부정한 행위 40%)</li>
                    <li>과소신고가산세 : 과소신고납부세액의 10%(단, 사기·정한 행위 40%)</li>
                    <li>
                      납부지연 가산세 : 미납 또는 과소납 세액
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; * 납부기한의 다음날부터 자진납부일(납세고지일) 까지 기간
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;납부세액 × 3/10,000 × 지연일수 (18.12.31 이전 기간)
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;납부세액 × 25/100,000 × 지연일수 (19.01.01 이후 기간)
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;납부세액 × 22/100,000 × 지연일수 (22.06.07 이후 기간)
                      <br />
                    </li>
                  </ul>
                </li>
                <li>
                  대리인 신고 방법 안내
                  <ul>
                    <li>납세자가 ETAX에서 취득세 대리인등록 화면에서 대리인 지정한 경우</li>
                    <li>대리인이 직접 위임장을 스캔하여 첨부한 경우 (ㅁ타인납부여부 체크)</li>
                    <li>납세자의 주민등록번호와 부동산거래계약신고필증의 관리번호와 접수번호를 입력</li>
                  </ul>
                </li>
              </ul>
            </dd>
          </dl>
        </div>

        <div id="satisfy" style={{ display: 'block' }}>
          <form name="satisform" method="post">
            <fieldset className="research_wrap">
              <legend>
                <img src="/static/open_images/sub/research_tit.gif" alt="만족도 조사" />
              </legend>
              <div className="score_wrap">
                <p>
                  <img src="/static/open_images/sub/txt_title_score.gif" alt="이 페이지에서 제공하는 정보에 만족하십니까?" />
                </p>
                <ul>
                  <li>
                    <input type="radio" name="score" id="score0" value="0" defaultChecked /> <label htmlFor="score0">매우만족</label>
                  </li>
                  <li>
                    <input type="radio" name="score" id="score1" value="0" /> <label htmlFor="score1">만족</label>
                  </li>
                  <li>
                    <input type="radio" name="score" id="score2" value="0" /> <label htmlFor="score2">보통</label>
                  </li>
                  <li>
                    <input type="radio" name="score" id="score3" value="0" /> <label htmlFor="score3">불만족</label>
                  </li>
                  <li>
                    <input type="radio" name="score" id="score4" value="0" /> <label htmlFor="score4">매우불만족</label>
                  </li>
                </ul>
                <input type="hidden" name="menu_id" id="menu_id" defaultValue="020101" />
              </div>
              <div className="btn_sec">
                <p>만족도 조사결과는 서비스 개선을 위한 자료로 활용합니다.</p>
                <div>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('⚠️ 시뮬레이션 모드입니다.');
                    }}
                  >
                    <img src="/static/open_images/sub/btn_evaluation.gif" alt="평가하기" />
                  </a>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('⚠️ 시뮬레이션 모드입니다.');
                    }}
                  >
                    <img src="/static/open_images/sub/btn_ask.gif" alt="문의 및 제안하기" />
                  </a>
                </div>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Step02;
