/**
 * Map of response field names the frontend reads from the API payload.
 * Adjust these keys here if the backend response shape changes — components
 * read through this mapping and never touch field names directly.
 */
export const responseMapping = {
  result: 'risk_label',
  score: 'probability',
} as const;

export type RiskLevel = 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Unknown';

export interface SimulationResult {
  result: string;
  score: number;
}

export function parseResult(raw: unknown): SimulationResult {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Unexpected response shape from the simulation server.');
  }
  const data = raw as Record<string, unknown>;
  const resultRaw = data[responseMapping.result];
  const scoreRaw = data[responseMapping.score];

  if (typeof resultRaw !== 'string' || resultRaw.trim() === '') {
    throw new Error('The simulation response is missing a valid result label.');
  }
  if (typeof scoreRaw !== 'number' || Number.isNaN(scoreRaw)) {
    throw new Error('The simulation response is missing a valid numeric score.');
  }
  return { result: resultRaw.trim(), score: scoreRaw * 100 };
}

export function classifyLevel(result: string): RiskLevel {
  const r = result.toLowerCase();
  if (r.includes('high')) return 'High Risk';
  if (r.includes('mod') || r.includes('medium')) return 'Moderate Risk';
  if (r.includes('low')) return 'Low Risk';
  return 'Unknown';
}
