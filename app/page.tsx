const coffees = [
  {
    number: "01",
    name: "서태지 시그니처",
    english: "SEO TAIJI SIGNATURE",
    description: "다크초콜릿의 깊이, 구운 아몬드의 고소함, 긴 캐러멜 여운이 조화로운 시그니처 블렌드",
    note: "DARK CHOCOLATE · ALMOND · CARAMEL",
  },
  {
    number: "02",
    name: "골든 크레마",
    english: "GOLDEN CREMA",
    description: "부드러운 크레마와 브라운 슈거의 단맛을 섬세하게 살린 우아한 에스프레소",
    note: "BROWN SUGAR · CACAO · SILKY",
  },
  {
    number: "03",
    name: "문라이트 디카페인",
    english: "MOONLIGHT DECAF",
    description: "시간에 구애받지 않고 편안하게 즐기는, 은은한 코코아와 견과의 균형 잡힌 한 잔",
    note: "COCOA · WALNUT · MELLOW",
  },
];

const values = [
  {
    number: "01",
    title: "정직한 원두",
    body: "산지의 개성이 선명한 원두를 고르고, 가장 아름다운 향의 순간을 찾아 로스팅합니다.",
  },
  {
    number: "02",
    title: "섬세한 한 잔",
    body: "온도와 시간, 추출의 작은 차이까지 세심하게 다듬어 매일 한결같은 맛을 전합니다.",
  },
  {
    number: "03",
    title: "우아한 쉼",
    body: "좋은 커피와 편안한 대화가 자연스럽게 머무는, 모두를 위한 공간을 만듭니다.",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-image hero-image-one" role="img" aria-label="높은 천장과 따뜻한 조명의 서태지커피 공간" />
        <div className="hero-image hero-image-two" role="img" aria-label="우드 카운터가 돋보이는 서태지커피 바" />
        <div className="hero-shade" />
        <div className="hero-flash" aria-hidden="true" />

        <header className="site-header">
          <a className="brand header-brand" href="#home" aria-label="서태지커피 홈">
            <img className="brand-logo" src="/music-god-logo.png" alt="" />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-portrait">
              <img src="/seotaiji-portrait.jpg" alt="" />
            </span>
            <span className="brand-wordmark">
              <span>서태지커피</span>
              <small>SEO TAIJI COFFEE</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="주요 메뉴">
            <a href="#menu">메뉴</a>
            <a href="#story">브랜드</a>
            <a href="#experience">공간</a>
            <a className="nav-visit" href="#visit">방문 안내</a>
          </nav>

          <details className="mobile-menu">
            <summary aria-label="메뉴 열기">
              <span />
              <span />
            </summary>
            <nav aria-label="모바일 메뉴">
              <a href="#menu">메뉴</a>
              <a href="#story">브랜드</a>
              <a href="#experience">공간</a>
              <a href="#visit">방문 안내</a>
            </nav>
          </details>
        </header>

        <div className="hero-content" id="main-content">
          <p className="eyebrow light">A MOMENT, PERFECTLY BREWED</p>
          <h1 id="hero-title">
            깊이 있는 커피,
            <br />
            <em>우아한 순간</em>
          </h1>
          <p className="hero-copy">
            바쁜 하루 사이, 온전히 나에게 집중하는 시간.
            <br />
            서태지커피가 한 잔의 깊은 여운을 전합니다.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#menu">
              시그니처 메뉴 보기
            </a>
            <a className="text-link light-link" href="#story">
              우리의 이야기 <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="hero-bottom" aria-hidden="true">
          <span>SEOUL · KOREA</span>
          <span className="scroll-line" />
          <span>SCROLL TO DISCOVER</span>
        </div>
      </section>

      <section className="intro section-pad" aria-labelledby="intro-title">
        <div className="section-kicker">
          <span>01</span>
          <span>SIGNATURE PHILOSOPHY</span>
        </div>
        <div className="intro-grid">
          <h2 id="intro-title">
            좋은 커피는
            <br />
            <em>오래 기억됩니다.</em>
          </h2>
          <div className="intro-copy">
            <p>
              누구나 편안하게 즐길 수 있지만, 한 모금마다 새로운 깊이를 발견할 수 있는 커피.
              서태지커피는 익숙함 안에 섬세한 차이를 담습니다.
            </p>
            <p>
              원두가 가진 고유한 향부터 손끝의 온도까지. 작은 디테일을 놓치지 않는 태도가
              평범한 하루를 특별한 순간으로 바꾼다고 믿습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="section-pad">
          <div className="menu-heading">
            <div>
              <p className="eyebrow">OUR SIGNATURE</p>
              <h2 id="menu-title">취향을 완성하는 커피</h2>
            </div>
            <p>
              깊고 묵직한 풍미부터 부드러운 여운까지,
              <br />
              오늘의 기분에 맞는 한 잔을 만나보세요.
            </p>
          </div>

          <div className="coffee-list">
            {coffees.map((coffee) => (
              <article className="coffee-card" key={coffee.number}>
                <span className="coffee-number">{coffee.number}</span>
                <div className="coffee-emblem" aria-hidden="true">
                  <span>{coffee.number}</span>
                </div>
                <div className="coffee-title">
                  <p>{coffee.english}</p>
                  <h3>{coffee.name}</h3>
                </div>
                <p className="coffee-description">{coffee.description}</p>
                <p className="coffee-note">{coffee.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section section-pad" id="story" aria-labelledby="story-title">
        <div className="story-visual" aria-hidden="true">
          <div className="story-arch">
            <img className="story-coffee-photo" src="/signature-coffee-photo.png" alt="" />
          </div>
          <div className="visual-caption">
            <span>EST.</span>
            <span>SEOUL</span>
          </div>
        </div>

        <div className="story-copy">
          <p className="eyebrow">THE STORY OF SEO TAIJI COFFEE</p>
          <h2 id="story-title">
            한 잔에 담긴
            <br />
            <em>진심과 품격</em>
          </h2>
          <p>
            서태지커피는 세대와 취향을 넘어 누구에게나 오래 기억되는 커피를 꿈꿉니다.
            과하지 않은 우아함, 편안함 속의 품격, 그리고 매일 찾고 싶은 깊은 맛을 한 잔에
            담았습니다.
          </p>
          <p>
            처음 커피를 마시는 분에게는 부드러운 설렘을, 오래 커피를 사랑해 온 분에게는
            섬세한 발견을 전하겠습니다.
          </p>
          <a className="text-link dark-link" href="#experience">
            서태지커피의 공간 <span aria-hidden="true">↘</span>
          </a>
        </div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="section-pad">
          <div className="section-kicker dark-kicker">
            <span>02</span>
            <span>THE SEO TAIJI EXPERIENCE</span>
          </div>
          <div className="experience-heading">
            <h2 id="experience-title">
              커피를 마시는 시간이
              <br />
              <em>더 아름다워지도록</em>
            </h2>
            <p>
              맛, 향, 공간의 온도가 하나의 경험이 되는 곳.
              <br />
              잠시 머무는 순간까지 세심하게 디자인합니다.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value) => (
              <article key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="visit-section" id="visit" aria-labelledby="visit-title">
        <div className="visit-panel">
          <p className="eyebrow">VISIT SEO TAIJI COFFEE</p>
          <h2 id="visit-title">
            당신의 하루에
            <br />
            <em>우아한 쉼표를</em>
          </h2>
          <p className="visit-copy">
            서태지커피의 첫 공간을 준비하고 있습니다.
            <br />
            매장 소식은 공식 채널을 통해 가장 먼저 안내해 드립니다.
          </p>
          <a className="button button-dark" href="#home">
            처음으로 돌아가기
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="서태지커피 홈">
          <img className="brand-logo" src="/music-god-logo.png" alt="" />
          <span className="brand-name">서태지커피</span>
        </a>
        <p>한 잔의 깊이, 오래 남는 품격.</p>
        <p className="copyright">© 2026 SEO TAIJI COFFEE. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}
