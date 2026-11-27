import { tips } from '../data/tripData';
import './Tips.css';

export default function Tips() {
  return (
    <section className="tips-section" id="tips">
      <div className="container">
        <div className="section-kicker">
          <span>TIPS</span>
          <span>·</span>
          <span>注意事项</span>
        </div>
        <h2 className="section-title">
          滇西北自由行的 <span className="accent">8 条小锦囊</span>
        </h2>
        <div className="section-divider">
          <span className="icon">💡</span>
        </div>

        <div className="tips-grid">
          {tips.map((tip, index) => (
            <div className="tip-card" key={index}>
              <div className="tip-icon" style={{ background: tip.iconBg }}>
                {tip.icon}
              </div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-content">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
