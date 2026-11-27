import { daysData } from '../data/tripData';
import DayCard from './DayCard';
import './Timeline.css';

export default function Timeline() {
  return (
    <section className="timeline-section" id="itinerary">
      <div className="container">
        <div className="section-kicker">
          <span>ITINERARY</span>
          <span>·</span>
          <span>时间轴</span>
        </div>
        <h2 className="section-title">
          7 日行程 · <span className="accent">从洱海走向雪山</span>
        </h2>
        <div className="section-divider">
          <span className="icon">🗺️</span>
        </div>

        <div className="timeline">
          <div className="timeline-line" />

          {daysData.map((day, index) => (
            <div
              className={`timeline-item ${index % 2 === 0 ? 'right' : 'left'}`}
              key={day.day}
              id={`day-${day.day}`}
            >
              <div className="timeline-node">
                <span className="node-icon">{day.timelineIcon}</span>
              </div>
              <DayCard data={day} position={index % 2 === 0 ? 'right' : 'left'} />
            </div>
          ))}

          <div className="timeline-end">
            <span className="end-icon">🎉</span>
          </div>
        </div>
      </div>
    </section>
  );
}
