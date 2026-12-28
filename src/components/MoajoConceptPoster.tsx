export function MoajoConceptPoster() {
  return (
    <div
      className="moajo-poster"
      role="img"
      aria-label="모아조 기획 방향 및 제품 흐름 다이어그램 — 흩어진 6형식 자료 수집 문제를 무로그인 로컬 시작과 5플랫폼 동기화·선택 공유로 해결"
    >
      <div className="moajo-poster-left">
        <div>
          <span className="moajo-poster-kicker">PRODUCT CONCEPT &amp; ARCHITECTURE · MOAJO.APP</span>
          <h4 className="moajo-poster-title">링크·사진·메모, 한곳에 모아조.</h4>
          <p className="moajo-poster-sub">
            밖에서 담은 조각이 흩어지지 않고, PC 작업실과 웹까지 그대로 이어지는 로컬 우선 작업 수집함
          </p>
        </div>
        <div className="moajo-poster-note">
          PRE-RELEASE NOTICE — 미출시 제품 보호를 위해 앱 화면 캡처 대신 기획 방향과 제품 해결 구조로 기록
        </div>
      </div>

      <div className="moajo-flow-panel">
        <div className="moajo-flow-row">
          <div className="moajo-flow-step">
            <span className="moajo-spec-platform">01 / PROBLEM</span>
            <span className="moajo-flow-heading">흩어지는 자료와 맥락</span>
            <span className="moajo-spec-desc">
              메신저·브라우저 탭·갤러리·메모 앱에 나뉜 링크와 원본, 정작 작업할 때 다시 찾기 어려움
            </span>
          </div>
          <div className="moajo-flow-step">
            <span className="moajo-spec-platform">02 / DIRECTION</span>
            <span className="moajo-flow-heading">즉시 수집 · 로컬 시작</span>
            <span className="moajo-spec-desc">
              로그인 없이 6형식(링크·텍스트·사진·영상·음성·파일)을 바로 담고, 메모·AI 할 일은 필요할 때만 선택
            </span>
          </div>
          <div className="moajo-flow-step">
            <span className="moajo-spec-platform">03 / SOLUTION</span>
            <span className="moajo-flow-heading">5플랫폼 연결 · 선택 공유</span>
            <span className="moajo-spec-desc">
              iOS · Android · Web · macOS · Windows 작업실로 이어 쓰고, 필요한 항목만 moajo.link로 비로그인 공유
            </span>
          </div>
        </div>

        <div className="moajo-flow-bar">
          <span className="moajo-flow-chain">
            6 FORMATS CAPTURE → LOCAL INBOX → PC WORKSPACE &amp; MOAJO.LINK
          </span>
          <span>WEB · MACOS · WINDOWS · IOS · ANDROID</span>
        </div>
      </div>
    </div>
  );
}
