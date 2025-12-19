import { Compass, HeartHandshake, Lightbulb } from 'lucide-react';

type InsightsPanelProps = {
  promptPreview: string;
  notes?: string;
};

export function InsightsPanel({ promptPreview, notes }: InsightsPanelProps) {
  const insights = [
    {
      icon: <Compass size={18} />,
      title: 'Route intelligence',
      body: 'Optimized city flow, transfer times, and proximity-aware suggestions to reduce friction.',
    },
    {
      icon: <HeartHandshake size={18} />,
      title: 'Human-friendly pacing',
      body: 'Balanced mix of discovery, meals, and downtime to make every day feel intentional.',
    },
    {
      icon: <Lightbulb size={18} />,
      title: 'Context-aware notes',
      body: 'Key reservations, weather callouts, and etiquette tips included alongside the itinerary.',
    },
  ];

  return (
    <aside className="card side">
      <div className="card-header">
        <div className="icon-circle">
          <Lightbulb size={18} />
        </div>
        <div>
          <p className="eyebrow">System design</p>
          <h2>How the agent crafts your plan</h2>
          <p className="muted">
            We translate your preferences into a structured prompt, then ask the planning agent to build the most reasonable flow.
          </p>
        </div>
      </div>

      <div className="stack">
        {insights.map((item) => (
          <div className="insight" key={item.title}>
            <div className="icon-circle subtle">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p className="muted">{item.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="prompt-preview">
        <p className="eyebrow">Prompt sent to backend</p>
        <p className="mono">{promptPreview}</p>
      </div>

      {notes && <p className="muted">{notes}</p>}
    </aside>
  );
}

export default InsightsPanel;
