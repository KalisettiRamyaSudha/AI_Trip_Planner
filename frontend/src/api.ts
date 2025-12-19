const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function requestPlan(question: string): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || 'Unable to reach the planner API');
  }

  const data = await response.json();
  return data.answer ?? 'No response received.';
}
