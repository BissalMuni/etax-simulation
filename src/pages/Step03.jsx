import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/StepIndicator';

const Step03 = () => {
  const navigate = useNavigate();
  const [selectedRelation, setSelectedRelation] = useState('');
  const [exemptionStatus, setExemptionStatus] = useState('0');

  const handleComplete = (e) => {
    e.preventDefault();
    alert('⚠️ 시뮬레이션이 완료되었습니다!\n\n실제 신고 및 납부는 https://etax.seoul.go.kr 에서 가능합니다.');
    navigate('/');
  };

  const handleBack = (e) => {
    e.preventDefault();
    navigate('/step02');
  };

  const handleRelationChange = (e) => {
    setSelectedRelation(e.target.value);
  };

  const handleExemptionChange = (e) => {
    setExemptionStatus(e.target.value);
  };

  return (
    <div className="contents">
      <p className="location">
        <a href="/">홈</a> &gt; 신고납부 &gt; 취득세 &gt; <span>취득세(부동산)</span>
      </p>

      <div className="real_contents">
        <StepIndicator currentStep={3} />

        <form name="actForm" method="post" onSubmit={handleComplete}>
          <div className="heading_wrap">
            <h4>납세의무자 인적사항</h4>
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
                  <label htmlFor="DEALER_CMPNO1">주민(법인)등록번호</label>
                </th>
                <td>
                  <input id="DEALER_CMPNO1" name="DEALER_CMPNO1" type="text" size="7" className="readonly" defaultValue="790823" readOnly title="주민(법인)등록번호 앞자리" /> -
                  <input id="DEALER_CMPNO2" name="DEALER_CMPNO2" type="password" size="13" className="readonly" defaultValue="1182615" readOnly title="주민(법인)등록번호 뒷자리" />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_NM">성명(법인명)</label>
                </th>
                <td className="last">
                  <input id="DEALER_NM" name="DEALER_NM" type="text" className="readonly" defaultValue="최광민" readOnly />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_TELNO">전화번호</label>
                </th>
                <td>
                  <input id="DEALER_TELNO" name="DEALER_TELNO" type="text" className="readonly" defaultValue="010-8025-2114" readOnly />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DEALER_MTELNO">휴대폰번호</label>
                </th>
                <td className="last">
                  <input id="DEALER_MTELNO" name="DEALER_MTELNO" type="text" className="readonly" defaultValue="010-8025-2114" readOnly />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="ADDR_DETL">주소</label> <em>*</em>
                </th>
                <td className="last" colSpan="3">
                  <input id="ADDR_DETL" name="ADDR_DETL" type="text" className="readonly long" defaultValue="서울특별시 강남구 압구정로29길 71(압구정동) 현대아파트" readOnly />
                </td>
              </tr>
            </tbody>
          </table>

          <h4>부동산 내역</h4>
          <table>
            
            <colgroup>
              <col style={{ width: '150px' }} />
              <col style={{ width: '240px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: 'auto' }} />
            </colgroup>
            <tbody>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="SINGOPIL_NO1">신고필증접수번호</label>
                </th>
                <td>
                  <input type="text" className="readonly" size="4" defaultValue="11680" name="SINGOPIL_NO1" id="SINGOPIL_NO1" title="신고필증접수번호 첫번째" readOnly /> -
                  <input type="text" className="readonly" size="4" defaultValue="2025" name="SINGOPIL_NO2" id="SINGOPIL_NO2" title="신고필증접수번호 두번째" readOnly /> -
                  <input type="text" className="readonly" size="1" defaultValue="4" name="SINGOPIL_NO3" id="SINGOPIL_NO3" title="신고필증접수번호 세번째" readOnly /> -
                  <input type="text" className="readonly" size="7" defaultValue="9000417" name="SINGOPIL_NO4" id="SINGOPIL_NO4" title="신고필증접수번호 네번째" readOnly />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DATE_SIN_DIS">신고일자</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly" defaultValue="2025.10.29" readOnly name="DATE_SIN_DIS" id="DATE_SIN_DIS" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="DEAL_END_YMD_DIS">취득일자</label>
                </th>
                <td>
                  <input type="text" className="readonly" size="15" defaultValue="2025.10.23" readOnly name="DEAL_END_YMD_DIS" id="DEAL_END_YMD_DIS" />
                </td>
                <th className="left" scope="row">
                  <label htmlFor="DATE_NAPGI_DIS">납기일자</label>
                </th>
                <td className="last">
                  <input name="DATE_NAPGI_DIS" id="DATE_NAPGI_DIS" className="readonly" size="15" type="text" readOnly defaultValue="2025.12.22" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label>물건명</label>
                </th>
                <td colSpan="3" className="last">
                  서울 강남구 압구정동 369-1 현대아파트 25동 801호
                </td>
              </tr>
              <tr>
                <th scope="col" className="left">
                  <label htmlFor="OBJ_GBN_NM">거래유형</label>
                </th>
                <td colSpan="3" className="last">
                  <input className="readonly" size="30" defaultValue="[개인간] 유상거래 - 공동주택" readOnly type="text" name="OBJ_GBN_NM" id="OBJ_GBN_NM" />
                  {' '}농어촌특별세(10%) 과세
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="BLDG_AREA">전용면적</label>
                </th>
                <td>
                  <input name="BLDG_AREA" id="BLDG_AREA" className="readonly right" size="15" type="text" readOnly defaultValue="160.28" /> m²
                </td>
                <th className="left" scope="row">
                  <label htmlFor="TOT_AREA">토지면적</label>
                </th>
                <td className="last">
                  <input name="TOT_AREA" id="TOT_AREA" className="readonly right" size="15" type="text" readOnly defaultValue="72.63" /> m²
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="OBJ_AMT_MARK">신고가액</label>
                </th>
                <td colSpan="3" className="last">
                  <input name="OBJ_AMT_MARK" id="OBJ_AMT_MARK" className="readonly right" size="70" type="text" readOnly defaultValue="9,800,000,000" /> 원
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="OBJ_AMT_MARK2">과세표준</label>
                </th>
                <td>
                  <input name="OBJ_AMT_MARK2" id="OBJ_AMT_MARK2" className="readonly right" size="15" type="text" readOnly defaultValue="9,800,000,000" /> 원
                </td>
                <th className="left" scope="row">
                  <label htmlFor="GWAPO_JUTEAK_MARK">시가표준액</label>
                </th>
                <td className="last">
                  <input id="GWAPO_JUTEAK_MARK" className="txt right" size="15" type="text" name="GWAPO_JUTEAK_MARK" defaultValue="4,833,000,000" readOnly /> 원
                </td>
              </tr>
            </tbody>
          </table>

          <h4>취득세 정보</h4>
          <table>
            
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="CHI_SAYU_NM">취득원인</label>
                </th>
                <td>
                  <input type="text" className="readonly" defaultValue="유상취득(농지외)" readOnly name="CHI_SAYU_NM" id="CHI_SAYU_NM" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="RATE_CHI_MAKE">취득세율</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly right" defaultValue="10/1000" readOnly name="RATE_CHI_MAKE" id="RATE_CHI_MAKE" />
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="AMT_SAN_CHI_MARK">산출세액</label>
                </th>
                <td>
                  <input type="text" className="readonly right" defaultValue="98,000,000" readOnly name="AMT_SAN_CHI_MARK" id="AMT_SAN_CHI_MARK" /> 원
                </td>
                <th scope="row" className="left">
                  <label htmlFor="AMT_DC_CHI_MARK">감면세액</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly right" defaultValue="0" readOnly name="AMT_DC_CHI_MARK" id="AMT_DC_CHI_MARK" /> 원
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label>주택단계별세율</label>
                </th>
                <td colSpan="3" className="last">
                  <input type="text" className="readonly long" defaultValue="취득주택포함주택수 : 1주택" readOnly title="주택단계별세율 취득주택포함주택수" />
                  <input type="text" className="readonly long" defaultValue="3억이하 주택(1%)" readOnly title="주택단계별세율" />
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="AMT_CHI_MARK">취득세</label>
                </th>
                <td>
                  <input type="text" className="readonly right" defaultValue="98,000,000" readOnly name="AMT_CHI_MARK" id="AMT_CHI_MARK" /> 원
                </td>
                <th scope="row" className="left">
                  <label htmlFor="AMT_NONG10_CHI_MARK">농어촌특별세(10%)</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly right" defaultValue="19,600,000" readOnly name="AMT_NONG10_CHI_MARK" id="AMT_NONG10_CHI_MARK" /> 원
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="AMT_NONG20_CHI_MARK">농어촌특별세(20%)</label>
                </th>
                <td>
                  <input type="text" className="readonly right" defaultValue="0" readOnly name="AMT_NONG20_CHI_MARK" id="AMT_NONG20_CHI_MARK" /> 원
                </td>
                <th scope="row" className="left">
                  <label htmlFor="AMT_KYO_DNG_MARK">지방 교육세</label>
                </th>
                <td className="last">
                  <input type="text" className="readonly right" defaultValue="9,800,000" readOnly name="AMT_KYO_DNG_MARK" id="AMT_KYO_DNG_MARK" /> 원
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="AMT_CHI_TOT_MARK">합계세액</label>
                </th>
                <td colSpan="3" className="last">
                  <input type="text" className="readonly right" defaultValue="127,400,000" readOnly name="AMT_CHI_TOT_MARK" id="AMT_CHI_TOT_MARK" /> 원
                </td>
              </tr>
            </tbody>
          </table>

          <h4>매도자 정보</h4>
          <table>
           
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="PRESOYU_ID">주민(법인)등록번호</label>
                </th>
                <td>
                  <input type="text" className="readonly" defaultValue="700921-*******" readOnly name="PRESOYU_ID" id="PRESOYU_ID" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="PRESOYU_NM">성명(법인명)</label>
                </th>
                <td scope="row" className="last">
                  <input type="text" className="readonly left" defaultValue="송승헌" readOnly name="PRESOYU_NM" id="PRESOYU_NM" />
                </td>
              </tr>
              <tr>
                <th colSpan="1" scope="row" className="left">
                  <label htmlFor="PRESOYU_GBN">관계</label>
                  <em>*</em>
                </th>
                <td colSpan="3" className="last">
                  <input name="PRESOYU_GBN" id="presoyu_gbn1" type="radio" value="1" checked={selectedRelation === '1'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn1">배우자</label> &nbsp;
                  <input name="PRESOYU_GBN" id="presoyu_gbn2" type="radio" value="2" checked={selectedRelation === '2'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn2">직계존비속</label> &nbsp;
                  <input name="PRESOYU_GBN" id="presoyu_gbn4" type="radio" value="4" checked={selectedRelation === '4'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn4">그 외 혈족·인척 등</label> &nbsp;
                  <input name="PRESOYU_GBN" id="presoyu_gbn5" type="radio" value="5" checked={selectedRelation === '5'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn5">임원·사용인 등</label> &nbsp;
                  <input name="PRESOYU_GBN" id="presoyu_gbn6" type="radio" value="6" checked={selectedRelation === '6'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn6">주주·출자자 등</label> &nbsp;
                  <input name="PRESOYU_GBN" id="presoyu_gbn9" type="radio" value="9" checked={selectedRelation === '9'} onChange={handleRelationChange} /> <label htmlFor="presoyu_gbn9">기타</label>
                </td>
              </tr>
            </tbody>
          </table>

          <h4>감면 신청 정보</h4>
          <table>
         
            <tbody>
              <tr>
                <td className="last">
                  <input type="radio" id="rdo_status_rdx1" name="rdo_status_rdx" value="1" checked={exemptionStatus === '1'} onChange={handleExemptionChange} /> <label htmlFor="rdo_status_rdx1">신청</label> &nbsp;&nbsp;&nbsp;&nbsp;
                  <input type="radio" id="rdo_status_rdx2" name="rdo_status_rdx" value="0" checked={exemptionStatus === '0'} onChange={handleExemptionChange} /> <label htmlFor="rdo_status_rdx2">신청 안함</label>
                </td>
              </tr>
              {exemptionStatus === '1' && (
                <tr>
                  <td className="last">
                    <select name="ch_exemption_yn" className="type_select2" id="ch_exemption_yn">
                      <option value="">감면사유를 선택하여 주시기 바랍니다.</option>
                      <option value="8031030119||100">100(취득세 100%)임대사업자가 임대형기숙사 또는 전용면적 60제곱미터 이하인 공동주택을 건축하기 위하여 취득하는 토지</option>
                      <option value="803103011A||100">100(취득세 100%)임대사업자가 임대형기숙사 또는 전용면적 60제곱미터 이하 임대목적으로 건축하여 취득하는 공동주택</option>
                      <option value="8031030125||50">50(취득세 50%)임대사업자가 장기임대주택 20호 이상 건축을 위해 취득하는 토지</option>
                      <option value="8031030126||50">50(취득세 50%)임대사업자가 장기임대주택 20호이상 건축하여 취득한 주택</option>
                    </select>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div style={{ width: '629px', border: '3px solid #3180c3', padding: '5px 20px', color: '#666', margin: '5px 0 0' }}>
            <strong>임대사업자 취득세 감면신청은 <span className="oran">건설임대사업자만 가능</span>하니 유의바랍니다.</strong>
          </div>

          <h4>주택 취득자의 세대원</h4>
          <table>
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="fmly_tmp4">세대원구분</label>
                </th>
                <td colSpan="3" className="last">
                  <select name="fmly_tmp4" id="fmly_tmp4">
                    <option value="">선택</option>
                    <option value="Y">세대주</option>
                    <option value="N">세대원</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="fmly_tmp0">성명</label>
                </th>
                <td>
                  <input type="text" className="txt" name="fmly_tmp0" id="fmly_tmp0" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="fmly_tmp1">주민등록번호</label>
                </th>
                <td className="last">
                  <input type="text" className="txt" name="fmly_tmp1" size="7" maxLength="6" title="주택 취득자의 세대원 정보 주민등록번호 앞자리" /> -
                  <input type="text" className="txt" name="fmly_tmp2" size="7" maxLength="7" title="주택 취득자의 세대원 정보 주민등록번호 뒷자리" />
                </td>
              </tr>
              <tr>
                <th colSpan="1" scope="row" className="left">
                  <label htmlFor="textbox">취득자와의 관계</label>
                  <em>*</em>
                </th>
                <td>
                  <input type="text" name="textbox" id="textbox" className="txt" size="8" />
                  <select name="fmly_tmp3" id="fmly_tmp3" title="취득자와의 관계 선택">
                    <option value="">선택</option>
                    <option value="001">본인 (001)</option>
                    <option value="002">처 (002)</option>
                    <option value="003">부 (003)</option>
                    <option value="004">모 (004)</option>
                    <option value="005">자 (005)</option>
                    <option value="006">자부 (006)</option>
                    <option value="007">남편 (007)</option>
                    <option value="008">사위 (008)</option>
                    <option value="010">시부 (010)</option>
                    <option value="011">시모 (011)</option>
                    <option value="012">장인 (012)</option>
                    <option value="013">장모 (013)</option>
                    <option value="014">백부 (014)</option>
                    <option value="015">백모 (015)</option>
                    <option value="016">숙부 (016)</option>
                    <option value="017">숙모 (017)</option>
                    <option value="018">양부 (018)</option>
                    <option value="019">양모 (019)</option>
                    <option value="020">형 (020)</option>
                    <option value="021">형수 (021)</option>
                    <option value="022">제 (022)</option>
                    <option value="023">제수 (023)</option>
                    <option value="024">시숙 (024)</option>
                    <option value="025">올케 (025)</option>
                    <option value="026">종형 (026)</option>
                    <option value="027">종형수 (027)</option>
                    <option value="028">종제 (028)</option>
                    <option value="029">종제수 (029)</option>
                    <option value="030">누이 (030)</option>
                    <option value="031">형부 (031)</option>
                    <option value="032">매 (032)</option>
                    <option value="033">매부 (033)</option>
                    <option value="034">시누이 (034)</option>
                    <option value="035">종매 (035)</option>
                    <option value="036">종매부 (036)</option>
                    <option value="037">제부 (037)</option>
                    <option value="038">조카 (038)</option>
                    <option value="039">동서 (039)</option>
                    <option value="040">손 (040)</option>
                    <option value="041">손부 (041)</option>
                    <option value="042">손서 (042)</option>
                    <option value="043">증손 (043)</option>
                    <option value="044">증손부 (044)</option>
                    <option value="045">고손 (045)</option>
                    <option value="046">고손부 (046)</option>
                    <option value="047">고종 (047)</option>
                    <option value="048">오빠 (048)</option>
                    <option value="049">재혼자녀 (049)</option>
                    <option value="050">조부 (050)</option>
                    <option value="051">조모 (051)</option>
                    <option value="052">시조부 (052)</option>
                    <option value="053">시조모 (053)</option>
                    <option value="054">증조부 (054)</option>
                    <option value="055">증조모 (055)</option>
                    <option value="056">고조부 (056)</option>
                    <option value="057">고조모 (057)</option>
                    <option value="058">장조부 (058)</option>
                    <option value="059">장조모 (059)</option>
                    <option value="060">고모 (060)</option>
                    <option value="061">고모부 (061)</option>
                    <option value="062">대고모 (062)</option>
                    <option value="063">당숙 (063)</option>
                    <option value="064">당숙모 (064)</option>
                    <option value="065">서모 (065)</option>
                    <option value="066">서조모 (066)</option>
                    <option value="067">이질 (067)</option>
                    <option value="068">당질 (068)</option>
                    <option value="069">질부 (069)</option>
                    <option value="070">외숙 (070)</option>
                    <option value="071">외숙모 (071)</option>
                    <option value="072">외종 (072)</option>
                    <option value="073">이모 (073)</option>
                    <option value="074">이모부 (074)</option>
                    <option value="075">이종 (075)</option>
                    <option value="076">외손 (076)</option>
                    <option value="077">외손부 (077)</option>
                    <option value="078">외조부 (078)</option>
                    <option value="079">외조모 (079)</option>
                    <option value="080">처형 (080)</option>
                    <option value="081">처제 (081)</option>
                    <option value="082">처남 (082)</option>
                    <option value="083">처남댁 (083)</option>
                    <option value="084">처조카 (084)</option>
                    <option value="085">처질부 (085)</option>
                    <option value="086">처숙부 (086)</option>
                    <option value="087">처숙모 (087)</option>
                    <option value="088">처사촌 (088)</option>
                    <option value="089">처고모 (089)</option>
                    <option value="090">처고모부 (090)</option>
                    <option value="091">처고종 (091)</option>
                    <option value="092">처이모 (092)</option>
                    <option value="093">처이모부 (093)</option>
                    <option value="094">처이종 (094)</option>
                    <option value="095">처가친척 (095)</option>
                    <option value="096">시가친척 (096)</option>
                    <option value="097">외가친척 (097)</option>
                    <option value="098">친척 (098)</option>
                    <option value="099">동거인 (099)</option>
                    <option value="100">외증손 (100)</option>
                    <option value="101">외증손부 (101)</option>
                    <option value="102">언니 (102)</option>
                    <option value="103">시외조부 (103)</option>
                    <option value="104">시외조모 (104)</option>
                    <option value="105">누나 (105)</option>
                    <option value="106">계부 (106)</option>
                    <option value="107">계모 (107)</option>
                    <option value="201">외증조부 (201)</option>
                    <option value="202">외증조모 (202)</option>
                  </select>
                </td>
                <th scope="row" className="left">
                  <label>1세대포함여부</label>
                </th>
                <td className="last">
                  &nbsp;<input type="checkbox" name="fmly_tmp5" id="fmly_tmp5" /> &nbsp;&nbsp;<label htmlFor="fmly_tmp5">포함</label>
                </td>
              </tr>
              
            </tbody>
          </table>

          <div className="btn_center" style={{ textAlign: 'right', paddingRight: '30px' }}>
            <button type="button" id="fmly_Addbtn">세대원추가+</button>
          </div>

          <div style={{ paddingTop: '5px' }}>
            <table id="fmly_tbl">
              <colgroup>
                <col style={{ width: '10%' }} />
                <col style={{ width: '25%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '10%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    <label htmlFor="">구분</label>
                  </th>
                  <th>
                    <label htmlFor="">성명</label>
                  </th>
                  <th>
                    <label htmlFor="">주민번호</label>
                  </th>
                  <th>
                    <label htmlFor="">취득자와의 관계</label>
                  </th>
                  <th>
                    <label htmlFor="">1세대포함</label>
                  </th>
                  <th className="last">
                    <label htmlFor="">삭제</label>
                  </th>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>소유주택 현황</h4>
          <table>
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '30%' }} />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="house_tmp0">주택유형</label>
                </th>
                <td colSpan="3" className="last">
                  <select name="house_tmp0" id="house_tmp0">
                    <option value="">선택</option>
                    <option value="1">단독,공동주택</option>
                    <option value="2">주택분양권('20.8.12.이후계약)</option>
                    <option value="3">주거용오피스텔('20.8.12.이후취득)</option>
                    <option value="4">조합원입주권('20.8.12.이후취득)</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="house_tmp1">소유자명</label>
                </th>
                <td>
                  <input type="text" className="txt" name="house_tmp1" id="house_tmp1" />
                </td>
                <th scope="row" className="left">
                  <label htmlFor="house_tmp2">소유자주민등록번호</label>
                </th>
                <td className="last">
                  <input type="text" className="txt" name="house_tmp2" size="7" maxLength="6" title="소유자 주민등록번호 앞자리" /> -
                  <input type="text" className="txt" name="house_tmp3" size="7" maxLength="7" title="소유자 주민등록번호 뒷자리" />
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="house_adr_tmp0">소재지주소</label>
                </th>
                <td colSpan="3" className="last">
                  <a href="#zipcode" className="table_btn" title="우편번호 검색(팝업열림)" target="_blank" onClick={(e) => e.preventDefault()}>
                    <span>우편번호</span>
                  </a>
                  <input type="text" name="house_adr_tmp0" size="5" className="disabled" readOnly title="소재지주소 우편번호" />
                  <input type="text" name="house_adr_tmp1" size="50" className="txt disabled" readOnly title="소재지주소 주소" /> <br />
                  <input type="text" name="house_adr_tmp2" size="60" className="txt" style={{ marginTop: '2px' }} title="소재지주소 상세주소" />
                  <input type="hidden" name="house_adr_tmp3" />
                </td>
              </tr>
              <tr>
                <th scope="row" className="left">
                  <label htmlFor="house_date">취득일</label>
                </th>
                <td>
                  <input type="text" name="house_date" id="house_date" className="txt" size="10" title="취득일" />
                  <span className="small_txt"> 예)20140601</span>
                </td>
                <th scope="row" className="left">
                  <label htmlFor="house_tmp4">주택수산정포함여부</label>
                </th>
                <td className="last">
                  &nbsp;<input type="checkbox" name="house_tmp4" id="house_tmp4" /> &nbsp;&nbsp;<label htmlFor="house_tmp4">포함</label><br />
                  <span id="span_house_tmp5">
                    &nbsp;<label htmlFor="house_tmp5">미포함사유</label>:<input type="text" className="txt" name="house_tmp5" id="house_tmp5" />
                  </span>
                </td>
              </tr>

            </tbody>
          </table>

          <div className="btn_center" style={{ textAlign: 'right', paddingRight: '30px' }}>
            <button type="button" id="house_Addbtn">소유주택추가+</button>
          </div>

          <div style={{ paddingTop: '5px' }}>
            <table id="house_tbl">
              <colgroup>
                <col style={{ width: '15%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '35%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '10%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    <label htmlFor="">주택유형</label>
                  </th>
                  <th>
                    <label htmlFor="">소유자명</label>
                  </th>
                  <th>
                    <label htmlFor="">소재지주소</label>
                  </th>
                  <th>
                    <label htmlFor="">취득일</label>
                  </th>
                  <th>
                    <label htmlFor="">포함여부</label>
                  </th>
                  <th className="last">
                    <label htmlFor="">삭제</label>
                  </th>
                </tr>
              </tbody>
            </table>
          </div>



          <h4>첨부파일</h4>
          <table>
           
            <tbody>
              <tr>
                <th className="left" scope="row" style={{ width: '20%' }}>
                  <label htmlFor="file1">매매계약서</label>
                </th>
                <td className="last">
                  <input type="file" name="file1" id="file1" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="file2">등기부등본</label>
                </th>
                <td className="last">
                  <input type="file" name="file2" id="file2" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="file3">주민등록등본</label>
                </th>
                <td className="last">
                  <input type="file" name="file3" id="file3" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="file4">가족관계증명서</label>
                </th>
                <td className="last">
                  <input type="file" name="file4" id="file4" />
                </td>
              </tr>
              <tr>
                <th className="left" scope="row">
                  <label htmlFor="file5">기타 증빙서류</label>
                </th>
                <td className="last">
                  <input type="file" name="file5" id="file5" />
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ width: '629px', border: '1px solid #dd1100', padding: '5px 20px', color: '#666', background: 'none' }}>
            <div style={{ textAlign: 'center', marginBottom: '5px' }}>입력사항을 허위로 입력하거나, 누락할 시 가산세를 포함한 금액이 추징될 수 있습니다.</div>
            <div className="center" style={{ textAlign: 'center' }}>
              <input type="checkbox" id="btnChkConfirm" name="btnChkConfirm" title="위 사항을 확인하였음" /> 위 사항을 확인하였음
            </div>
          </div>

          <div className="btn_center">
            <button type="button" id="btnexempt" name="btnexempt" style={{ display: 'none' }}>감면신청</button>
            <button type="button" id="btnDeclare" name="btnDeclare" onClick={handleComplete}>신고하기</button>
            <button type="button" id="btnCancel" name="btnCancel" onClick={handleBack}>취소</button>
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
                      실거래가 신고를 하여 「국토교통부 부동산거래관리시스템」에 등재되어 적정하다고 검증된 경우만 신고할 수 있습니다.<br />
                      (비적정인 경우에는 전자신고 불가)
                    </li>
                    <li>부동산내역란의 거래관계가 "개인 대 개인"으로 표시된 경우만 신고할 수 있습니다.(그 외의 경우에는 구청 방문신고)</li>
                    <li>
                      부동산내역란의 물건구분이 토지 또는 공동주택인 경우만 신고할 수 있습니다.<br />
                      ※ 구청 방문신고 대상 : 공동주택의 일부 "지분"을 취득하는 경우, 고급주택, 분양(분양권 전매 포함)
                    </li>
                    <li>2020. 2. 10.(월)부터 1세대 4주택 이상의 취득세 인터넷 신고가 가능하도록 개선되었습니다.</li>
                    <li>
                      가족관계증명서는 필수로 첨부하셔야 합니다.<br />
                      → 계약일자 '20.7.10일 이전, 1세대 4주택 미만인 경우<br />
                      → 계약일자 '20.7.11일, 취득일자 '20.8.12일 이후 이고, 1세대 3주택 미만인 경우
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
                      납부지연 가산세 : 미납 또는 과소납 세액<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      * 납부기한의 다음날부터 자진납부일(납세고지일) 까지 기간<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      납부세액 × 3/10,000 × 지연일수 (18.12.31 이전 기간)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      납부세액 × 25/100,000 × 지연일수 (19.01.01 이후 기간)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      납부세액 × 22/100,000 × 지연일수 (22.06.07 이후 기간)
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
      </div>
    </div>
  );
};

export default Step03;
