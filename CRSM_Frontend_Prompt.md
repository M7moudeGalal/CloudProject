Build a complete React frontend for my project, CRSM (Cancer Risk Simulation Model).

IMPORTANT:
- Build the frontend only.
- Do NOT build a backend.
- Do NOT add a database.
- The frontend must be designed so it can connect to a backend API later.
- Use React with Vite.
- Use JavaScript, not TypeScript.
- Use clean, maintainable component-based architecture.
- Do not create unnecessary complexity.

==================================================
PROJECT PURPOSE
==================================================

CRSM is a risk simulation tool. The application allows a user to enter a set of
personal, lifestyle, and environmental factors and submit them to a backend API.

The backend will return a risk classification (e.g., "Low Risk" / "High Risk")
and a probability/score.

The frontend must present this clearly and responsibly, and must NOT claim to
provide a medical diagnosis. This is an educational simulation project.

==================================================
TECHNOLOGY
==================================================

Use:
- React
- Vite
- JavaScript
- React Hooks
- CSS
- Axios for API requests

Do not use TypeScript.
Do not use unnecessary libraries.
If a UI library is needed, prefer a lightweight solution.

==================================================
FOLDER STRUCTURE
==================================================

Create:

frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── RiskForm.jsx
│   │   ├── PredictionResult.jsx
│   │   ├── RiskGauge.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── LoadingState.jsx
│   │   └── ErrorMessage.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Simulation.jsx
│   │   └── About.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── home.css
│   │   ├── simulation.css
│   │   └── components.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md

==================================================
DESIGN
==================================================

Create a modern, professional dashboard-style interface.

Do NOT make it look like a generic Bootstrap template.

Use:
- Clean layout
- Professional typography
- Good spacing
- Rounded cards
- Subtle shadows
- Clear visual hierarchy
- Responsive design (desktop-first, fully responsive on tablet/mobile)
- Clear form sections
- Strong visual distinction between Low Risk and High Risk results
- Accessible labels
- Clear error and loading states

The design should feel like a real data-driven web application, not a plain
student form.

Avoid excessive animations — use subtle transitions only.

==================================================
NAVBAR
==================================================

Create a responsive navbar.

Logo/title:
"CRSM"

Navigation:
- Home
- Simulation
- About

Add a clear CTA button:
"Run Simulation"

The navbar must work on mobile.

==================================================
HOME PAGE
==================================================

Create a professional landing page.

Hero section:

Title:
"CRSM — Cancer Risk Simulation Model"

Subtitle:
"Explore how lifestyle, personal, and environmental factors relate to simulated
cancer risk."

Primary button:
"Run Simulation"

Secondary button:
"Learn More"

Add a visual section explaining the process in 3 steps:
1. Enter Your Factors
2. The Model Processes Your Input
3. View Your Simulated Risk Result

Add a general project highlights section (placeholder stat cards — leave the
values as props/placeholders so they can be wired to real numbers later), e.g.:
- Number of factors considered
- Simulation scope (individual-level)
- "Educational Project" badge

Clearly label this section as general project information, not medical statistics.

==================================================
SIMULATION PAGE
==================================================

This is the main page.

Create a structured, multi-section form for entering risk factors. Since the
exact fields will be finalized separately, build the form to be:

- Data-driven from a config/schema file (e.g., src/config/formFields.js) listing
  field name, label, type (number/select), min/max, step, and options — so
  fields can be added, removed, or edited without rewriting form logic.
- Grouped into logical sections with section headers (e.g., "Personal
  Information", "Lifestyle Factors", "Additional Factors") driven by the same
  config.
- Include a small set of representative placeholder fields (e.g., Age, Sex,
  a couple of lifestyle sliders/selects) purely to demonstrate the pattern.

Include:
- Inline validation with clear error messages
- Prevent submission if required fields are invalid
- "Reset Form" button
- "Run Simulation" (submit) button

==================================================
API INTEGRATION
==================================================

Create:
src/services/api.js

Use Axios.

The backend URL must come from an environment variable:
VITE_API_URL

Example:
VITE_API_URL=http://localhost:8000

Do NOT hardcode the URL inside components.

Create a single exported function, e.g.:
runSimulation(formData)

which sends a POST request to:
${VITE_API_URL}/simulate

Send the form data as a plain JSON object with numeric fields sent as numbers,
not strings.

Design the frontend to handle a generic response shape such as:

{
  "result": "High Risk",
  "score": 0.87
}

or

{
  "result": "Low Risk",
  "score": 0.18
}

Treat the exact field names as configurable (e.g., read from a small mapping
so the response shape can be adjusted later without touching components).

Do not assume extra fields exist. Do not calculate a result in the frontend —
only display what the API returns.

==================================================
RESULT DISPLAY
==================================================

After a successful simulation, show a dedicated result card.

Display:
- Result label (e.g., "High Risk" / "Low Risk"), styled with clear color
  distinction
- A score/percentage, converted from a 0–1 value to a percentage for display
- A simple visual gauge/meter component (RiskGauge) representing the score

Do not imply clinical certainty anywhere in the UI copy.

==================================================
LOADING STATE
==================================================

While a simulation request is running:
- Disable the submit button
- Show "Running Simulation..."
- Show a subtle loading indicator
- Prevent duplicate submissions

==================================================
ERROR HANDLING
==================================================

Handle gracefully:
- Backend unavailable
- Network error
- HTTP 400 / 422 / 500
- Unexpected response shape

Show user-friendly messages, e.g.:
- "Unable to connect to the simulation server."
- "Please check the entered values."
- "Something went wrong while running the simulation."

Never expose raw stack traces or technical error details to the user.

==================================================
ABOUT PAGE
==================================================

Explain, in general terms:
- What CRSM is (an educational simulation project)
- That it estimates simulated risk based on user-provided factors
- That results come from a backend service (kept generic/unspecified here)

Include a clear disclaimer:

"CRSM is an educational simulation project. Results are not medical
diagnoses and should not be used for clinical decision-making."

Do not include specific model names, algorithms, datasets, or performance
metrics — keep this page general and framework-agnostic so it can be updated
later.

==================================================
STATE MANAGEMENT
==================================================

Do not introduce Redux.

Use React useState and useEffect where needed. Keep state simple.

The Simulation page should maintain:
- formData
- errors
- loading
- result
- apiError

==================================================
CODE QUALITY
==================================================

Requirements:
- Reusable components
- No duplicated form logic (drive the form from the config/schema file)
- No hardcoded API URL
- No hardcoded or fake results
- No backend or database logic in the frontend
- No secrets committed to the frontend
- Proper error handling and loading states
- Responsive CSS
- Clear naming
- Comments only where they explain non-obvious logic

==================================================
ENVIRONMENT
==================================================

Create:
.env
with:
VITE_API_URL=http://localhost:8000

Also create:
.env.example
with:
VITE_API_URL=http://localhost:8000

Make sure .env is included in .gitignore.

==================================================
README
==================================================

Create a README explaining:
1. Project overview
2. Technologies used
3. Folder structure
4. Installation
5. Running the frontend
6. Environment variables
7. Expected backend API (generic description)
8. Request format
9. Response format
10. How to build for production

Commands should include:
npm install
npm run dev
npm run build

==================================================
IMPORTANT IMPLEMENTATION RULES
==================================================

1. Inspect the existing project structure before writing code.
2. Do not delete any existing files outside the frontend folder.
3. Create the frontend as an independent application.
4. Keep all API integration isolated in src/services/api.js.
5. Make the application work even if the backend is temporarily unavailable.
6. Do not create fake results or mock data in production code paths.
7. Do not run or simulate any model logic inside React.
8. Do not create a database.
9. Do not use Docker yet.
10. Do not configure any cloud deployment yet.

==================================================
FINAL REQUIREMENT
==================================================

After implementing the frontend:
1. Run npm install.
2. Run npm run build.
3. Fix all build errors.
4. Run npm run dev.
5. Verify all pages work.
6. Verify form validation.
7. Verify reset functionality.
8. Verify loading state.
9. Verify API integration structure.
10. Verify responsive layout.
11. Give a concise summary of files created and modified.
12. Give the exact command to run the frontend locally.

Do not stop after creating only the UI. Build the complete working React
frontend according to all requirements above.
