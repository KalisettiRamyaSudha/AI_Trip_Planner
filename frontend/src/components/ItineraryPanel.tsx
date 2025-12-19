import { Map, NotebookPen } from 'lucide-react';

export type DayPlan = {
  title: string;
  summary: string;
  highlights: string[];
};

type ItineraryPanelProps = {
  days: DayPlan[];
  generatedAt?: Date;
};

export function ItineraryPanel({ days, generatedAt }: ItineraryPanelProps) {
  return (
    <section className="card stack">
      <div className="card-header">
        <div className="icon-circle">
          <Map size={18} />
        </div>
        <div>
          <p className="eyebrow">Itinerary</p>
          <h2>Day by day plan</h2>
          <p className="muted">
            Scroll to see the rhythm for each day including must-see stops and experiences.
          </p>
        </div>
      </div>

      <div className="timeline">
        {days.map((day, index) => (
          <article className="timeline-card" key={index}>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-header">
                <p className="eyebrow">Day {index + 1}</p>
                <h3>{day.title}</h3>
              </div>
              <p>{day.summary}</p>
              <ul className="pill-list">
                {day.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {generatedAt && (
        <div className="card-footer">
          <NotebookPen size={16} />
          <span>Generated {generatedAt.toLocaleString()}</span>
        </div>
      )}
    </section>
  );
}

export default ItineraryPanel;
