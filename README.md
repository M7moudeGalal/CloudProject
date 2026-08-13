# CRSM — Cancer Risk Simulation Model

An educational frontend for a Cancer Risk Simulation Model (CRSM). Users enter personal, lifestyle,
and environmental factors into a guided form, the data is sent to a backend simulation service, and
the result is displayed with an animated risk gauge and classification.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS (custom theme + animation keyframes)
- Axios for API requests
- lucide-react for icons

## Getting started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

## Configuration

Create a `.env` file (or edit the existing one) with the backend API base URL:

```
VITE_API_URL=https://your-api-base-url.example.com
```

The frontend sends a `POST` request to `${VITE_API_URL}/simulate` with the form factors as JSON.

### Expected request payload

```json
{
  "age": 45,
  "sex": "female",
  "bmi": 24,
  "height": 170,
  "smoking": "never",
  "cigarettes_per_day": 0,
  "alcohol": "light",
  "physical_activity": "moderate",
  "family_history": "none",
  "pollution_exposure": 3,
  "uv_exposure": 4,
  "diet_quality": 6
}
```

### Expected response

```json
{
  "result": "Low Risk",
  "score": 37.2
}
```

- `result` — a string label (e.g. "Low Risk", "Moderate Risk", "High Risk")
- `score` — a numeric value (0–100)

Field names can be remapped in `src/config/response.ts` if the backend uses different keys.

## Project structure

```
src/
  components/     Reusable UI components
  config/         Form field definitions, routes, response mapping
  hooks/          useScrollReveal, useCountUp, useRouter
  pages/          HomePage, SimulationPage, AboutPage
  services/       API client (axios)
```

## Disclaimer

CRSM is an educational simulation only. Results are not medical diagnoses or a substitute for
professional medical advice.
