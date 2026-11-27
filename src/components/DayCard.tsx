import { useState } from 'react';
import type { DayData } from '../data/tripData';
import './DayCard.css';

interface DayCardProps {
  data: DayData;
  position: 'left' | 'right';
}

export default function DayCard({ data, position }: DayCardProps) {
  const [activeTab, setActiveTab] = useState<'attractions' | 'foods'>('attractions');

  return (
    <div className={`day-card ${position}`}>
      <div className="day-card-header">
        <img src={data.image} alt={data.title} className="day-card-image" />
        <div className="day-pill">DAY {String(data.day).padStart(2, '0')}</div>
        <div className="day-date-overlay">
          <span className="date-num">{data.date}</span>
          <span className="date-weekday">{data.weekday}</span>
        </div>
      </div>

      <div className="day-card-body">
        <h3 className="day-title">
          <span className="pin">📍</span>
          {data.title}
        </h3>

        <div className="day-chips">
          {data.chips.map((chip, i) => (
            <span className="chip" key={i}>{chip}</span>
          ))}
        </div>

        <div className="day-subtitle">{data.subtitle}</div>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'attractions' ? 'active' : ''}`}
            onClick={() => setActiveTab('attractions')}
          >
            🗺️ 景点路线
          </button>
          <button
            className={`tab-btn ${activeTab === 'foods' ? 'active' : ''}`}
            onClick={() => setActiveTab('foods')}
          >
            🍜 美食推荐
          </button>
        </div>

        <div className="day-list">
          {activeTab === 'attractions' ? (
            data.attractions.map((item, i) => (
              <div className="list-item" key={i}>
                <span className="item-icon">{item.icon}</span>
                <div className="item-content">
                  <span className="item-name">{item.name}</span>
                  <span className="item-note">{item.note}</span>
                </div>
              </div>
            ))
          ) : (
            data.foods.map((item, i) => (
              <div className="list-item" key={i}>
                <span className="item-icon">{item.icon}</span>
                <div className="item-content">
                  <span className="item-name">{item.name}</span>
                  <span className="item-note">{item.note}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="day-lodging">
          <span className="lodging-icon">{data.lodging.icon}</span>
          <span className="lodging-text">{data.lodging.text}</span>
        </div>

        {data.tips.length > 0 && (
          <div className="day-tips">
            {data.tips.map((tip, i) => (
              <span className="tip-chip" key={i}>
                {tip.icon} {tip.text}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
