const milkMenu = [
  {
    number: "01",
    name: "클래식 밀크",
    english: "CLASSIC MILK",
    description: "우유 본연의 담백하고 부드러운 맛을 천천히 즐기는 한 잔",
    tone: "classic",
  },
  {
    number: "02",
    name: "딸기 구름 밀크",
    english: "STRAWBERRY CLOUD",
    description: "산뜻한 딸기와 포근한 우유가 만나 기분까지 말랑해지는 맛",
    tone: "berry",
  },
  {
    number: "03",
    name: "흑임자 크림 밀크",
    english: "BLACK SESAME CREAM",
    description: "고소한 흑임자와 우유 크림을 차분하게 겹쳐 만든 깊은 풍미",
    tone: "sesame",
  },
  {
    number: "04",
    name: "따뜻한 밀크티",
    english: "WARM MILK TEA",
    description: "은은한 차 향과 따뜻한 우유가 하루의 속도를 낮춰주는 한 잔",
    tone: "tea",
  },
];

const familyMoments = [
  {
    age: "FOR KIDS",
    title: "아이에게는\n말랑한 오후",
    body: "좋아하는 우유를 고르고, 가족과 마주 앉아 마음껏 웃는 시간.",
  },
  {
    age: "FOR US",
    title: "우리에게는\n느긋한 쉼표",
    body: "바쁜 하루 사이 잠시 멈춰, 부드러운 한 잔으로 숨을 고르는 시간.",
  },
  {
    age: "FOR PARENTS",
    title: "부모님에게는\n다정한 안부",
    body: "오랜 이야기에도 잘 어울리는 편안함으로 마음을 나누는 시간.",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <header className="site-header">
          <a className="brand" href="#home" aria-label="서태지우유 홈">
            <span className="brand-mark" aria-hidden="true">
              <span>ㅅㅌㅈ</span>
            </span>
            <span className="brand-wordmark">
              <strong>서태지우유</strong>
              <small>SEOTAEJI MILK CAFE</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="주요 메뉴">
            <a href="#story">우리 이야기</a>
            <a href="#menu">우유 메뉴</a>
            <a href="#space">공간</a>
            <a className="nav-button" href="#welcome">함께 쉬어가기</a>
          </nav>

          <details className="mobile-menu">
            <summary aria-label="메뉴 열기">
              <span />
              <span />
            </summary>
            <nav aria-label="모바일 메뉴">
              <a href="#story">우리 이야기</a>
              <a href="#menu">우유 메뉴</a>
              <a href="#space">공간</a>
              <a href="#welcome">함께 쉬어가기</a>
            </nav>
          </details>
        </header>

        <div className="hero-inner" id="main-content">
          <div className="hero-copy-wrap">
            <p className="eyebrow"><span /> MILK FOR EVERYONE</p>
            <h1 id="hero-title">
              한 잔의 우유,
              <br />
              <em>온 가족의 쉼표.</em>
            </h1>
            <p className="hero-copy">
              열 살의 설렘부터 일흔의 여유까지.
              <br />
              우유를 좋아하는 모두가 편안해지는 카페입니다.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#menu">우유 메뉴 만나기</a>
              <a className="round-link" href="#story" aria-label="브랜드 이야기 보기">
                <span>이야기 보기</span>
                <b aria-hidden="true">↓</b>
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="우유와 케이크가 놓인 푸른 테이블">
            <div className="hero-photo-frame">
              <img src="/milk-cake.jpg" alt="푸른 테이블 위의 우유 한 잔과 케이크" />
            </div>
            <div className="hero-sticker" aria-hidden="true">
              <span>10 — 70</span>
              <strong>ALL AGES</strong>
              <small>WELCOME</small>
            </div>
            <div className="hero-sun" aria-hidden="true" />
            <p className="photo-credit">MILK, CAKE &amp; A SLOW AFTERNOON</p>
          </div>
        </div>

        <div className="hero-marquee" aria-hidden="true">
          <span>SOFT &amp; WARM</span><b>●</b>
          <span>FOR EVERY GENERATION</span><b>●</b>
          <span>MILK MAKES A MOMENT</span><b>●</b>
          <span>SOFT &amp; WARM</span>
        </div>
      </section>

      <section className="story section" id="story" aria-labelledby="story-title">
        <div className="story-heading">
          <p className="section-number">01 / OUR STORY</p>
          <h2 id="story-title">
            우유를 좋아하는 마음만 있으면,
            <br />
            <em>모두 같은 단골입니다.</em>
          </h2>
        </div>
        <div className="story-content">
          <div className="story-note" aria-hidden="true">
            <span className="note-drop" />
            <p>TAKE A BREATH.<br />STAY A LITTLE LONGER.</p>
          </div>
          <div className="story-text">
            <p>
              서태지우유는 잘 만든 우유 한 잔과 함께 누구나 편안하게 머무는
              시간을 생각합니다. 아이의 웃음도, 부모님의 긴 이야기도,
              혼자만의 조용한 오후도 자연스럽게 어울리는 곳.
            </p>
            <p>
              무엇을 서두르지 않아도 괜찮아요. 좋아하는 한 잔을 곁에 두고
              오늘의 마음이 부드러워질 때까지 천천히 쉬어가세요.
            </p>
            <div className="age-tags" aria-label="모든 세대를 위한 카페">
              <span>아이와 함께</span>
              <span>친구와 함께</span>
              <span>부모님과 함께</span>
            </div>
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="section menu-inner">
          <div className="menu-top">
            <div>
              <p className="section-number light-number">02 / MILK MENU</p>
              <h2 id="menu-title">오늘 마음에 맞는<br /><em>부드러운 한 잔</em></h2>
            </div>
            <p>
              담백하게, 달콤하게, 고소하게.<br />
              익숙한 우유를 네 가지 기분으로 만나보세요.
            </p>
          </div>

          <div className="menu-grid">
            {milkMenu.map((milk) => (
              <article className={`milk-card ${milk.tone}`} key={milk.number}>
                <div className="milk-card-top">
                  <span>{milk.number}</span>
                  <small>{milk.english}</small>
                </div>
                <div className="drink-art" aria-hidden="true">
                  <span className="glass"><i /></span>
                  <span className="bubble bubble-one" />
                  <span className="bubble bubble-two" />
                </div>
                <h3>{milk.name}</h3>
                <p>{milk.description}</p>
              </article>
            ))}
          </div>
          <p className="menu-caption">※ 메뉴 구성은 카페의 실제 운영 메뉴에 맞게 자유롭게 바꿀 수 있습니다.</p>
        </div>
      </section>

      <section className="space-section" id="space" aria-labelledby="space-title">
        <div className="section space-grid">
          <div className="space-photo-wrap">
            <div className="space-photo">
              <img src="/milk-cafe-interior.jpg" alt="나무 가구와 식물이 어우러진 편안한 카페 공간" />
            </div>
            <div className="space-seal" aria-hidden="true">
              <span>WELCOME</span>
              <b>♡</b>
              <small>TAKE YOUR TIME</small>
            </div>
          </div>
          <div className="space-copy">
            <p className="section-number">03 / OUR SPACE</p>
            <h2 id="space-title">
              나란히 앉아
              <br />
              <em>천천히 쉬어가는 곳</em>
            </h2>
            <p>
              세대가 달라도 편안함을 느끼는 방식은 닮아 있습니다.
              따뜻한 빛, 부드러운 색, 자연스럽게 이어지는 대화.
              서태지우유가 바라는 공간의 모습입니다.
            </p>
            <div className="space-points">
              <span><b>01</b> 함께 머무는 넉넉한 마음</span>
              <span><b>02</b> 오래 있어도 편안한 분위기</span>
              <span><b>03</b> 누구에게나 다정한 환대</span>
            </div>
          </div>
        </div>
      </section>

      <section className="family-section" aria-labelledby="family-title">
        <div className="section">
          <div className="family-heading">
            <p className="section-number">04 / FAMILY MOMENTS</p>
            <h2 id="family-title">세대마다 다른 하루,<br /><em>함께라서 같은 온도</em></h2>
          </div>
          <div className="family-grid">
            {familyMoments.map((moment, index) => (
              <article key={moment.age}>
                <span className="family-index">0{index + 1}</span>
                <small>{moment.age}</small>
                <h3>{moment.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{moment.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="welcome" id="welcome" aria-labelledby="welcome-title">
        <div className="welcome-orbit orbit-one" aria-hidden="true" />
        <div className="welcome-orbit orbit-two" aria-hidden="true" />
        <p className="section-number">COME AS YOU ARE</p>
        <h2 id="welcome-title">
          오늘은 누구와
          <br />
          <em>우유 한 잔 할까요?</em>
        </h2>
        <p>가족과, 친구와, 또는 나 자신과. 편안한 마음만 가지고 오세요.</p>
        <a className="button button-dark" href="#home">서태지우유 만나기 <span aria-hidden="true">↑</span></a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="서태지우유 홈으로">
          <span className="brand-mark" aria-hidden="true"><span>ㅅㅌㅈ</span></span>
          <span className="brand-wordmark">
            <strong>서태지우유</strong>
            <small>SEOTAEJI MILK CAFE</small>
          </span>
        </a>
        <p>우유를 좋아하는 모든 마음을 위한 편안한 카페</p>
        <small>© SEOTAEJI MILK CAFE</small>
      </footer>
    </main>
  );
}
