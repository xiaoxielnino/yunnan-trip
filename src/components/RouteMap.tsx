import { cities, stats } from '../data/tripData';
import './RouteMap.css';

export default function RouteMap() {
  const scrollToDay = (dayNum: number) => {
    const element = document.getElementById(`day-${dayNum}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="route-section" id="route">
      <div className="route-bg" />
      <div className="container">
        <div className="section-kicker light">
          <span>ROUTE</span>
          <span>·</span>
          <span>自驾路线</span>
        </div>
        <h2 className="section-title light">
          从洱海之畔到藏地高原 · <span className="accent-light">3 城 · 约 600km</span>
        </h2>

        <div className="transport-pills">
          <span className="transport-pill">✈️ 航线 Flight</span>
          <span className="transport-pill">🚄 高铁 Rail</span>
          <span className="transport-pill">🚐 包车 Drive</span>
          <span className="transport-pill">🚶 步行</span>
        </div>

        <div className="route-content">
          <div className="route-map">
            <div className="map-container">
              <svg viewBox="0 0 400 350" className="map-svg">
                <defs>
                  <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,107,107,0.2)" />
                    <stop offset="100%" stopColor="rgba(78,205,196,0.2)" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Background */}
                <rect x="0" y="0" width="400" height="350" fill="url(#mapGradient)" rx="20" />
                
                {/* Yunnan outline (simplified) */}
                <path
                  d="M50,180 Q100,100 180,80 Q260,60 320,120 Q380,180 350,260 Q320,320 240,340 Q160,360 80,300 Q20,240 50,180 Z"
                  fill="rgba(255,255,255,0.3)"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="2"
                />
                
                {/* Route line */}
                <path
                  d="M120,240 Q160,200 200,180 Q250,150 280,120"
                  fill="none"
                  stroke="var(--coral)"
                  strokeWidth="4"
                  strokeDasharray="10,5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
                
                {/* City markers */}
                <g className="city-marker" onClick={() => scrollToDay(1)}>
                  <circle cx="120" cy="240" r="16" fill="var(--coral)" />
                  <circle cx="120" cy="240" r="12" fill="white" />
                  <text x="120" y="244" textAnchor="middle" fontSize="10" fontWeight="bold" fill="var(--coral)">1</text>
                  <text x="120" y="270" textAnchor="middle" fontSize="12" fontWeight="600" fill="white">大理</text>
                </g>
                
                <g className="city-marker" onClick={() => scrollToDay(3)}>
                  <circle cx="200" cy="180" r="16" fill="var(--gold)" />
                  <circle cx="200" cy="180" r="12" fill="white" />
                  <text x="200" y="184" textAnchor="middle" fontSize="10" fontWeight="bold" fill="var(--gold)">2</text>
                  <text x="200" y="210" textAnchor="middle" fontSize="12" fontWeight="600" fill="white">丽江</text>
                </g>
                
                <g className="city-marker" onClick={() => scrollToDay(5)}>
                  <circle cx="280" cy="120" r="16" fill="var(--teal)" />
                  <circle cx="280" cy="120" r="12" fill="white" />
                  <text x="280" y="124" textAnchor="middle" fontSize="10" fontWeight="bold" fill="var(--teal)">3</text>
                  <text x="280" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill="white">香格里拉</text>
                </g>

                {/* Distance labels */}
                <text x="155" y="225" fontSize="10" fill="rgba(255,255,255,0.8)">🚄 ~2h</text>
                <text x="235" y="165" fontSize="10" fill="rgba(255,255,255,0.8)">🚐 ~4h</text>

                {/* Compass */}
                <g transform="translate(50, 50)">
                  <circle cx="0" cy="0" r="20" fill="rgba(255,255,255,0.2)" />
                  <text x="0" y="4" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">N</text>
                </g>
              </svg>
            </div>
          </div>

          <div className="city-list">
            {cities.map((city) => (
              <div
                className="city-card"
                key={city.number}
                onClick={() => scrollToDay(city.number === 1 ? 1 : city.number === 2 ? 3 : 5)}
              >
                <div className="city-number" style={{
                  background: city.number === 1 ? 'var(--coral)' : city.number === 2 ? 'var(--gold)' : 'var(--teal)'
                }}>
                  {city.icon}
                </div>
                <div className="city-info">
                  <div className="city-name">
                    <strong>{city.name}</strong>
                    <span className="city-name-cn">{city.nameCn}</span>
                  </div>
                  <div className="city-days">{city.days}</div>
                  <div className="city-highlight">{city.highlight}</div>
                </div>
                <span className="city-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        <div className="route-stats">
          <div className="stat">
            <span className="stat-num">{stats.days}</span>
            <span className="stat-label">天</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.cities}</span>
            <span className="stat-label">城市</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.transfers}</span>
            <span className="stat-label">段交通</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.distance}</span>
            <span className="stat-label">km</span>
          </div>
        </div>
      </div>
    </section>
  );
}
