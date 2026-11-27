import { budgetItems } from '../data/tripData';
import './Budget.css';

export default function Budget() {
  return (
    <section className="budget" id="budget">
      <div className="container">
        <h2 className="budget-title">
          <span className="icon">💰</span>
          人均预算清单
        </h2>
        <p className="budget-note">以下为参考价格，实际费用因出发地、季节、住宿档次而异</p>

        <div className="budget-grid">
          {budgetItems.map((item, index) => (
            <div className="budget-card" key={index}>
              <div className="icon">{item.icon}</div>
              <span className="label">{item.label}</span>
              <span className="price">{item.price}</span>
              {item.note && <span className="note">{item.note}</span>}
            </div>
          ))}
        </div>

        <div className="budget-total">
          <span className="total-label">总计约</span>
          <span className="total-price">¥4500 - 8500</span>
          <span className="total-note">/ 人 · 7天</span>
        </div>
      </div>
    </section>
  );
}
