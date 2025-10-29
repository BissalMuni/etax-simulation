import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/StepIndicator';

const Step01 = () => {
  const navigate = useNavigate();
  const [showAgentLayer, setShowAgentLayer] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('⚠️ 시뮬레이션 모드입니다. 실제 조회는 불가능합니다.');
    navigate('/step02');
  };

  const handleAgentCheckChange = (e) => {
    setShowAgentLayer(e.target.checked);
  };

  return (
    <div className="contents">
      <p className="location">
        <a href="/">홈</a> &gt; 신고납부 &gt; 취득세 &gt; <span>취득세(부동산)</span>
      </p>

      <div className="real_contents">
        <StepIndicator currentStep={1} />

        <form name="actForm" method="post" onSubmit={handleSubmit}>
          <div className="heading_wrap">
            <h4>&#9658; 납세의무자정보입력</h4>
            <p className="notice_txt">* 부동산거래계약신고필증의 관리번호와 접수번호를 입력하여 주십시오.</p>
          </div>

          <div className="table_top">
            <div className="left_sec">
              <input
                name="AGENT_CHECK"
                id="AGENT_CHECK"
                value=""
                type="checkbox"
                onChange={handleAgentCheckChange}
              />
              <label htmlFor="AGENT_CHECK">타인 납부 여부</label>
            </div>
            <div className="right_sec">
              <a href="#" className="layer_open_btn">감면신청서조회</a>
            </div>
          </div>

          <table>
            
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '68%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" colSpan="2" className="left">
                  <label htmlFor="NAP_ID1">주민(법인)등록번호</label> <em>*</em>
                </th>
                <td className="last">
                  <input
                    type="text"
                    className="txt"
                    size="7"
                    name="NAP_ID1"
                    id="NAP_ID1"
                    maxLength="6"
                    defaultValue=""
                    title="주민(법인)등록번호 앞자리"
                  />{' '}
                  -
                  <input
                    type="password"
                    className="txt"
                    size="15"
                    name="NAP_ID2"
                    id="NAP_ID2"
                    maxLength="7"
                    defaultValue=""
                    title="주민(법인)등록번호 뒷자리"
                  />
                </td>
              </tr>
              <tr>
                <th scope="row" rowSpan="2" className="left">
                  <label htmlFor="SINGOPIL_NO1">신고필증관리번호</label>
                </th>
                <th scope="row" className="left">
                  관리번호 <em>*</em>
                </th>
                <td className="last">
                  <input
                    name="SINGOPIL_NO1"
                    id="SINGOPIL_NO1"
                    type="text"
                    size="5"
                    className="txt"
                    maxLength="5"
                    defaultValue=""
                    title="신고필증접수번호 관리번호 첫번째"
                  />{' '}
                  -
                  <input
                    name="SINGOPIL_NO2"
                    type="text"
                    size="4"
                    className="txt"
                    maxLength="4"
                    defaultValue=""
                    title="신고필증접수번호 관리번호 두번째"
                  />{' '}
                  -
                  <input
                    name="SINGOPIL_NO3"
                    type="text"
                    size="1"
                    className="txt"
                    maxLength="1"
                    defaultValue=""
                    title="신고필증접수번호 관리번호 세번째"
                  />{' '}
                  -
                  <input
                    name="SINGOPIL_JNO"
                    type="password"
                    size="14"
                    className="txt"
                    maxLength="7"
                    defaultValue=""
                    title="신고필증접수번호 관리번호 네번째"
                  />
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  접수번호 <em>*</em>
                </th>
                <td className="last">
                  <input
                    name="SINGOPIL_NO4"
                    type="text"
                    size="8"
                    className="txt"
                    maxLength="7"
                    defaultValue=""
                    title="신고필증접수번호 접수번호"
                  />
                </td>
              </tr>
            </tbody>
          </table>

          {/* 신고인 사항 레이어 */}
          <div id="layer" style={{ display: showAgentLayer ? 'block' : 'none' }}>
            <div className="heading_wrap">
              <h4>&#9658; 신고인 사항</h4>
              <p className="notice_txt">* 표시 항목은 반드시 모두 입력하여 주시기 바랍니다.</p>
            </div>
            <table>
              
              <colgroup>
                <col style={{ width: '20%' }} />
                <col style={{ width: '30%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '35%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_NAP_ID1">주민(법인)등록번호</label>
                  </th>
                  <td>
                    <input
                      id="AGENT_NAP_ID1"
                      name="AGENT_NAP_ID1"
                      type="text"
                      size="8"
                      className="readonly"
                      readOnly
                      maxLength="6"
                      title="주민(법인)등록번호 앞자리"
                    />{' '}
                    -
                    <input
                      id="AGENT_NAP_ID2"
                      name="AGENT_NAP_ID2"
                      type="password"
                      size="13"
                      className="readonly"
                      readOnly
                      maxLength="7"
                      title="주민(법인)등록번호 뒷자리"
                    />
                  </td>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_NAP_NM">성명(법인명)</label>
                  </th>
                  <td className="last">
                    <input
                      id="AGENT_NAP_NM"
                      name="AGENT_NAP_NM"
                      type="text"
                      size="20"
                      className="readonly"
                      readOnly
                      maxLength="19"
                      defaultValue=""
                    />
                  </td>
                </tr>
                <tr>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_REGNO1">사업자번호</label>
                  </th>
                  <td>
                    <input
                      type="text"
                      id="AGENT_REGNO1"
                      name="AGENT_REGNO1"
                      size="6"
                      className="readonly"
                      style={{ width: '40px' }}
                      readOnly
                      title="사업자번호 앞자리"
                    />{' '}
                    -
                    <input
                      type="text"
                      id="AGENT_REGNO2"
                      name="AGENT_REGNO2"
                      size="4"
                      className="readonly"
                      style={{ width: '30px' }}
                      readOnly
                      title="사업자번호 중간자리"
                    />{' '}
                    -
                    <input
                      type="text"
                      id="AGENT_REGNO3"
                      name="AGENT_REGNO3"
                      size="8"
                      className="readonly"
                      style={{ width: '70px' }}
                      readOnly
                      title="사업자등록번호 뒷자리"
                    />
                    <input type="hidden" id="AGENT_REGNO_DIS" name="AGENT_REGNO_DIS" value="" />
                  </td>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_SANGHO">상호</label>
                  </th>
                  <td className="last">
                    <input
                      name="AGENT_SANGHO"
                      id="AGENT_SANGHO"
                      type="text"
                      size="30"
                      className="txt"
                      maxLength="19"
                      defaultValue=""
                    />
                  </td>
                </tr>
                <tr>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_TEL_NO">전화번호</label> <em>*</em>
                  </th>
                  <td>
                    <input
                      type="text"
                      id="AGENT_TEL_NO"
                      name="AGENT_TEL_NO"
                      className="txt"
                      size="16"
                      maxLength="16"
                    />
                  </td>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_TEL_HD">휴대폰번호</label> <em>*</em>
                  </th>
                  <td className="last">
                    <input
                      name="AGENT_TEL_HD"
                      id="AGENT_TEL_HD"
                      type="text"
                      size="30"
                      className="txt"
                      maxLength="13"
                      defaultValue=""
                    />
                  </td>
                </tr>
                <tr>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_ADDR">주소</label> <em>*</em>
                  </th>
                  <td className="last" colSpan="3">
                    <input
                      type="text"
                      id="AGENT_ZIP_CD1"
                      className="disabled"
                      size="3"
                      name="AGENT_ZIP_CD1"
                      maxLength="3"
                      defaultValue=""
                      title="우편번호 앞자리"
                    />{' '}
                    -
                    <input
                      type="text"
                      id="AGENT_ZIP_CD2"
                      className="disabled"
                      size="3"
                      name="AGENT_ZIP_CD2"
                      maxLength="3"
                      defaultValue=""
                      title="우편번호 뒷자리"
                    />
                    <label htmlFor="zip_cd1">
                      <a
                        href="#zipcode"
                        className="table_btn"
                        id="btnAddr1"
                        title="우편번호 검색(팝업열림)"
                        onClick={(e) => {
                          e.preventDefault();
                          alert('⚠️ 시뮬레이션 모드입니다.');
                        }}
                      >
                        <span>우편번호검색</span>
                      </a>
                    </label>
                    <p className="address_long">
                      <input
                        type="hidden"
                        id="AGENT_ADDR"
                        className="txt"
                        name="AGENT_ADDR"
                        maxLength="30"
                        title="주소"
                        defaultValue="서울특별시 강남구 학동로"
                      />
                      <input
                        type="hidden"
                        id="AGENT_ADDR_DETAIL"
                        className="txt"
                        name="AGENT_ADDR_DETAIL"
                        maxLength="30"
                        title="상세주소"
                        defaultValue="426"
                      />
                    </p>
                    <div id="dvRoadInfo" className="address_form">
                      <input
                        type="text"
                        id="road_nm"
                        name="road_nm"
                        size="57"
                        className="txt disabled"
                        title="주소"
                        readOnly
                      />
                      <br />
                      <input
                        type="text"
                        id="road_addr"
                        name="road_addr"
                        size="75"
                        className="txt"
                        title="상세주소"
                      />
                      <p className="small_txt">
                        우편번호 선택 후 상세주소만 입력하세요. 예) 123-11 (시도 구청 동이름은 넣지마세요)
                      </p>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th className="left" scope="row">
                    <label htmlFor="AGENT_TYPE">자격</label>
                  </th>
                  <td className="last" colSpan="3">
                    <input
                      type="text"
                      className="txt"
                      name="AGENT_TYPE"
                      id="AGENT_TYPE"
                      maxLength="19"
                      size="19"
                    />
                    <span className="small_txt">예) 세무사, 배우자, 아들, 딸 등</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="btn_center">
            <button type="submit">조회</button>
          </div>
        </form>

        <div className="help_wrap">
          <h5>취득세 납부 도움말</h5>
          <p>취득세란 부동산, 차량, 기계장비, 회원권 등 취득을 하는 때에 납부하는 세금입니다.</p>

          <h6>일반사항 안내</h6>
          <ul>
            <li>구청을 방문하지 않고 인터넷으로 취득세를 신고, 납부하는 서비스입니다.</li>
            <li>납세자의 주민등록번호와 부동산거래계약신고필증의 관리번호와 접수번호를 입력</li>
            <li>이미 구청에서 취득세를 방문 신고하여 고지서를 발급받은 경우는 상단메뉴의 [조회납부]로 이동하여 납부하면 됩니다.</li>
            <li>인터넷 납부 후 납부확인서를 출력하여 등기신청에 사용할 수 있습니다.</li>
            <li>ETAX 전자신고건은 고지서(은행용 납부서) 출력 불가합니다.</li>
          </ul>

          <h6>신고납부 대상</h6>
          <ul>
            <li>실거래가 신고를 하여 「국토교통부 부동산거래관리시스템」에 등재되어 적정하다고 검증된 경우만 신고할 수 있습니다. (비적정인 경우에는 전자신고 불가)</li>
            <li>부동산내역란의 거래관계가 "개인 대 개인"으로 표시된 경우만 신고할 수 있습니다.(그 외의 경우에는 구청 방문신고)</li>
            <li>부동산내역란의 물건구분이 토지 또는 공동주택인 경우만 신고할 수 있습니다.</li>
            <li>※ 구청 방문신고 대상 : 공동주택의 일부 "지분"을 취득하는 경우, 고급주택, 분양(분양권 전매 포함)</li>
            <li>2020. 2. 10.(월)부터 1세대 4주택 이상의 취득세 인터넷 신고가 가능하도록 개선되었습니다.</li>
            <li>가족관계증명서는 필수로 첨부하셔야 합니다.
              <ul>
                <li>→ 계약일자 '20.7.10일 이전, 1세대 4주택 미만인 경우</li>
                <li>→ 계약일자 '20.7.11일, 취득일자 '20.8.12일 이후 이고, 1세대 3주택 미만인 경우</li>
              </ul>
            </li>
          </ul>

          <h6>신고시 참고사항</h6>
          <ul>
            <li>이중 신고 및 착오신고를 하는 경우 수정, 변경 불가하오니 각별히 유의해주십시오.</li>
            <li>신고납부 기간은 잔금지급일부터 60일 이내만 가능합니다.</li>
          </ul>

          <h6>가산세</h6>
          <ul>
            <li>무신고가산세 : 납부세액의 20%(단, 사기·부정한 행위 40%)</li>
            <li>과소신고가산세 : 과소신고납부세액의 10%(단, 사기·정한 행위 40%)</li>
            <li>납부지연 가산세 : 미납 또는 과소납 세액
              <ul>
                <li>* 납부기한의 다음날부터 자진납부일(납세고지일) 까지 기간</li>
                <li>납부세액 × 3/10,000 × 지연일수 (18.12.31 이전 기간)</li>
                <li>납부세액 × 25/100,000 × 지연일수 (19.01.01 이후 기간)</li>
                <li>납부세액 × 22/100,000 × 지연일수 (22.06.07 이후 기간)</li>
              </ul>
            </li>
          </ul>

          <h6>대리인 신고 방법 안내</h6>
          <ul>
            <li>납세자가 ETAX에서 취득세 대리인등록 화면에서 대리인 지정한 경우</li>
            <li>대리인이 직접 위임장을 스캔하여 첨부한 경우 (ㅁ타인납부여부 체크)</li>
            <li>납세자의 주민등록번호와 부동산거래계약신고필증의 관리번호와 접수번호를 입력</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Step01;
