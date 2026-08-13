import axios from 'axios';
import { parseResult, type SimulationResult } from '@/config/response';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_URL ?? '';

const client = axios.create({
  baseURL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Send form factors to the backend simulation endpoint.
 * Numeric fields are sent as numbers (the form converts ranges/numbers
 * before calling). Throws on network/HTTP/shape errors — callers handle UI.
 */
export async function runSimulation(formData: Record<string, unknown>): Promise<SimulationResult> {
  let response;
  try {
    response = await client.post('/api/v1/predict', formData);
  } catch (err: unknown) {
    throw normalizeRequestError(err);
  }
  return parseResult(response.data);
}

export function isApiConfigured(): boolean {
  return Boolean(baseURL) && baseURL.length > 0;
}

export function getApiBaseUrl(): string {
  return baseURL || '(not configured)';
}

/* ---------- error normalization ---------- */

export class ApiError extends Error {
  kind: 'network' | 'validation' | 'server' | 'shape' | 'unknown';
  constructor(
    kind: ApiError['kind'],
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
  }
}

function normalizeRequestError(err: unknown): ApiError {
  if (!axios.isAxiosError(err)) {
    return new ApiError('unknown', 'Something went wrong while running the simulation.');
  }
  if (err.code === 'ECONNABORTED') {
    return new ApiError('network', 'The simulation request timed out. Please try again.');
  }
  if (err.response) {
    const status = err.response.status;
    if (status === 400 || status === 422) {
      return new ApiError('validation', 'Please check the entered values and try again.');
    }
    if (status >= 500) {
      return new ApiError('server', 'The simulation server encountered an error. Please try again shortly.');
    }
    return new ApiError('server', 'Something went wrong while running the simulation.');
  }
  return new ApiError('network', 'Unable to connect to the simulation server.');
}
