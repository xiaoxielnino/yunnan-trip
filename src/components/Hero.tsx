import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.pexels.com/photos/36552433/pexels-photo-36552433.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="大理洱海风光"
          className="hero-image"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-decorations">
        <span className="decoration deco-left-top">🌸</span>
        <span className="decoration deco-right-top">🏔️</span>
        <span className="decoration deco-left-bottom">☀️</span>
        <span className="decoration deco-right-bottom">🦋</span>
      </div>

      <div className="hero-content">
        <div className="hero-date-pill">
          <span>春夏 · 秋冬最佳</span>
        </div>

        <h2 className="hero-script">云之南</h2>
        <h1 className="hero-title">Yunnan</h1>
        <p className="hero-subtitle">
          一场向北走进雪山与草原的风 · 7 日滇西北自由行
        </p>

        <div className="hero-pills">
          <span className="pill">
            <span className="icon">✈️</span>
            飞抵大理
          </span>
          <span className="pill">
            <span className="icon">🏔️</span>
            大理 · 丽江 · 香格里拉
          </span>
          <span className="pill">
            <span className="icon">🚄</span>
            高铁+包车
          </span>
          <span className="pill">
            <span className="icon">📅</span>
            3 城 · 7 天
          </span>
        </div>

        <div className="hero-scroll-cue">
          <span>向下滚动开启旅途</span>
          <span className="chevron">▼</span>
        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,64 C288,120 576,20 864,64 C1152,108 1296,40 1440,64 L1440,120 L0,120 Z"
            fill="var(--cream)"
          />
        </svg>
      </div>
    </section>
  );
}
