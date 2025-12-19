import { useState } from 'react';
import { Calendar, MapPin, Plane, Users } from 'lucide-react';

export type PlannerFormValues = {
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: string;
  interests: string;
  notes: string;
};

type PlannerFormProps = {
  loading: boolean;
  onSubmit: (values: PlannerFormValues) => void;
};

const initialState: PlannerFormValues = {
  origin: 'San Francisco, CA',
  destination: 'Kyoto, Japan',
  startDate: '',
  endDate: '',
  travelers: 2,
  budget: 'Mid-range',
  interests: 'culture, food, nature',
  notes: '',
};

export function PlannerForm({ loading, onSubmit }: PlannerFormProps) {
  const [values, setValues] = useState<PlannerFormValues>(initialState);

  const handleChange = (
    key: keyof PlannerFormValues,
    value: string | number,
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header">
        <div className="icon-circle">
          <Plane size={18} />
        </div>
        <div>
          <p className="eyebrow">AI concierge</p>
          <h2>Tell us how you want to travel</h2>
          <p className="muted">
            Define your constraints and interests. The agent will design an itinerary and share quick insights.
          </p>
        </div>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Departing from</span>
          <div className="field-input">
            <MapPin size={16} />
            <input
              type="text"
              value={values.origin}
              onChange={(e) => handleChange('origin', e.target.value)}
              placeholder="City, Country"
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Destination</span>
          <div className="field-input">
            <MapPin size={16} />
            <input
              type="text"
              value={values.destination}
              onChange={(e) => handleChange('destination', e.target.value)}
              placeholder="City, Country"
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Start date</span>
          <div className="field-input">
            <Calendar size={16} />
            <input
              type="date"
              value={values.startDate}
              onChange={(e) => handleChange('startDate', e.target.value)}
              required
            />
          </div>
        </label>
        <label className="field">
          <span>End date</span>
          <div className="field-input">
            <Calendar size={16} />
            <input
              type="date"
              value={values.endDate}
              onChange={(e) => handleChange('endDate', e.target.value)}
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Travelers</span>
          <div className="field-input">
            <Users size={16} />
            <input
              type="number"
              min={1}
              max={12}
              value={values.travelers}
              onChange={(e) => handleChange('travelers', Number(e.target.value))}
            />
          </div>
        </label>
        <label className="field">
          <span>Budget</span>
          <select
            value={values.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
          >
            <option>Lean</option>
            <option>Mid-range</option>
            <option>Luxury</option>
          </select>
        </label>
        <label className="field full">
          <span>What do you want to experience?</span>
          <input
            type="text"
            value={values.interests}
            onChange={(e) => handleChange('interests', e.target.value)}
            placeholder="Museums, hiking, coffee shops, food tours"
            required
          />
        </label>
        <label className="field full">
          <span>Constraints or notes</span>
          <textarea
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Accessibility needs, preferred neighborhoods, must-try restaurants, hotel preferences"
            rows={3}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Generating your plan...' : 'Generate my plan'}
        </button>
        <p className="muted">Plans include a structured itinerary, highlights, and notes you can share.</p>
      </div>
    </form>
  );
}

export default PlannerForm;
