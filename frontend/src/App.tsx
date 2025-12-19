import { useMemo, useState } from 'react';
import { BadgeCheck, Sparkles } from 'lucide-react';
import PlannerForm, { PlannerFormValues } from './components/PlannerForm';
import { ItineraryPanel, DayPlan } from './components/ItineraryPanel';
import InsightsPanel from './components/InsightsPanel';
import { requestPlan } from './api';

const starterPlan: DayPlan[] = [
  {
    title: 'Historic alleys & tea houses',
    summary: 'Early visit to Fushimi Inari, afternoon stroll through Higashiyama, sunset at Kiyomizu-dera.',
    highlights: ['Fushimi Inari sunrise hike', 'Ninenzaka + Sannenzaka', 'Tea ceremony sample'],
  },
  {
    title: 'Arashiyama riverside',
    summary: 'Bamboo grove before crowds, monkey park overlook, tempura lunch and river cruise golden hour.',
    highlights: ['Arashiyama bamboo forest', 'Iwatayama viewpoint', 'Katsura river boat'],
  },
  {
    title: 'Design & coffee crawl',
    summary: 'Nishiki market tasting, Kiyamachi canal walk, modern art stop, kissaten coffee crawl at night.',
    highlights: ['Nishiki market bites', 'Canal walk', 'Contemporary art gallery'],
  },
];

function buildPrompt(values: PlannerFormValues) {
  return `Plan a ${values.budget.toLowerCase()} ${values.travelers}-person trip from ${values.origin} to ${values.destination} between ${values.startDate} and ${values.endDate}. Focus on ${values.interests}. Notes: ${values.notes || 'no extra constraints provided.'}`;
}

function App() {
  const [promptPreview, setPromptPreview] = useState(buildPrompt({
    origin: 'San Francisco, CA',
    destination: 'Kyoto, Japan',
    startDate: '2024-11-04',
    endDate: '2024-11-08',
    travelers: 2,
    budget: 'Mid-range',
    interests: 'culture, food, nature',
    notes: '',
  }));
  const [days, setDays] = useState<DayPlan[]>(starterPlan);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedAt, setGeneratedAt] = useState<Date | undefined>(undefined);

  const heroCopy = useMemo(
    () => ({
      heading: 'AI-powered itineraries for humans, not tourists.',
      body: 'Collect preferences, ask the agentic planner to reason about routes and pacing, and present a shareable itinerary.',
      badges: ['Agentic reasoning', 'FastAPI backend', 'React UI'],
    }),
    [],
  );

  const handleSubmit = async (values: PlannerFormValues) => {
    const prompt = buildPrompt(values);
    setPromptPreview(prompt);
    setLoading(true);
    setError(null);

    try {
      const answer = await requestPlan(prompt);
      const sections = answer.split(/\n\n+/).filter(Boolean);
      const parsed: DayPlan[] = sections.map((text, index) => ({
        title: text.split('\n')[0] || `Day ${index + 1}`,
        summary: text,
        highlights: text
          .split('\n')
          .filter((line) => line.trim().length > 0)
          .slice(1, 4)
          .map((line) => line.replace(/[-*]/g, '').trim()),
      }));

      setDays(parsed.length ? parsed : starterPlan);
      setGeneratedAt(new Date());
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <header className="hero">
        <div>
          <div className="badge-row">
            {heroCopy.badges.map((label) => (
              <span className="pill" key={label}>
                <BadgeCheck size={14} /> {label}
              </span>
            ))}
          </div>
          <h1>{heroCopy.heading}</h1>
          <p className="lead">{heroCopy.body}</p>
          <div className="hero-footnote">
            <Sparkles size={16} />
            <span>Drop in your constraints, get a tailored route with context-aware notes.</span>
          </div>
        </div>
        <div className="hero-card">
          <p className="eyebrow">Portfolio ready</p>
          <h3>Designed for client demos</h3>
          <p className="muted">
            Clean cards, readable prompt preview, and a side column that explains the agentic system design.
          </p>
        </div>
      </header>

      <section className="layout">
        <div className="main-column">
          <PlannerForm loading={loading} onSubmit={handleSubmit} />
          {error && <p className="error">{error}</p>}
          <ItineraryPanel days={days} generatedAt={generatedAt} />
        </div>
        <div className="side-column">
          <InsightsPanel
            promptPreview={promptPreview}
            notes="Front-end calls FastAPI at /query. Update VITE_API_BASE_URL to point at your deployment."
          />
        </div>
      </section>
    </main>
  );
}

export default App;
