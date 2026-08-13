# AWS & Docker Project Viva / Oral Defense Guide
**Project Name:** CRSM (Cancer Risk Simulation Model)

---

## PHASE 1 — PROJECT INSPECTION SUMMARY
Based on a detailed inspection of the project files, the following components were identified:

- **Frontend framework:** React with Vite (JavaScript)
- **Backend framework:** FastAPI (Python 3.11)
- **Database:** Not found in the project.
- **Machine Learning model:** XGBClassifier (XGBoost)
- **Dataset:** `global_cancer_risk_ml_ready_100k.csv`, plus `train.csv` / `validation.csv`
- **Data preprocessing:** Encoded via custom Python logic inside the PredictionService.
- **API architecture:** RESTful JSON API
- **Docker configuration:** Multi-stage Dockerfile (`python:3.11-slim` base)
- **AWS services (Discovered via URLs & Config):** 
  - AWS Amplify (`staging.d2t2v5jks5who.amplifyapp.com`)
  - AWS CloudFront (`dsl5eakhr7nio.cloudfront.net`)
  - Note: Explicit infrastructure-as-code for VPC, ECS, ALB, and Security Groups is **not found in the project**, but the use of a Dockerfile, CloudFront URL, and Amplify URL strongly implies a containerized backend behind a CDN.
- **Environment variables:** `VITE_API_BASE_URL` on the frontend.
- **API endpoints:** `/api/v1/health`, `/api/v1/predict`, `/simulate`
- **Authentication:** Not found in the project.
- **CORS configuration:** Defined in `backend/app/main.py` allowing `https://staging.d2t2v5jks5who.amplifyapp.com`.
- **Security:** CORS, HTTPS (implied by CloudFront/Amplify URLs), `OPTIONS` preflight handling.

---

## PHASE 2 — PROJECT OVERVIEW

**1. Project name:** CRSM (Cancer Risk Simulation Model)
**2. Project purpose:** An educational simulation tool that calculates a simulated cancer risk score based on personal, lifestyle, and environmental factors.
**3. Problem being solved:** Providing an interactive, educational demonstration of how multiple health factors contribute to cancer risk using machine learning.
**4. Target users:** General users or students learning about the impact of lifestyle and environmental factors on health.
**5. Main functionality:** The user fills out a 15-factor form. The system processes the input and returns a risk score (0-100) and a classification label ("Low Risk" or "High Risk").
**6. Main technologies:** React (Frontend), FastAPI (Backend), XGBoost (ML), Docker (Containerization).
**7. Overall architecture:** A decoupled client-server architecture where the React frontend sends a JSON payload to the FastAPI backend, which runs inference using a pre-trained XGBoost model and returns the result.
**8. Frontend role:** Provides the interactive user interface (Risk Form, Dashboard, Risk Gauge) and handles API communication.
**9. Backend role:** Serves REST endpoints, validates incoming data, encodes categorical features, and coordinates with the ML model.
**10. ML model role:** Takes the 15 features, computes a probability (0.0 to 1.0), and classifies the risk using a predefined threshold (0.50).
**11. Database role:** Not found in the project (stateless application).
**12. Docker role:** Packages the FastAPI backend and the pre-trained ML model into a single, reproducible container image.
**13. AWS role:** Hosts the frontend (Amplify) and caches/routes backend API requests (CloudFront).

---

## PHASE 2.5 — PROJECT REQUIREMENTS & BUSINESS DRIVERS (THE SIX QUESTIONS)

* **Why. (Problem, Business Goals, Drivers):** We are trying to solve the problem of public lack of awareness regarding how combined lifestyle, environmental, and personal factors influence cancer risk. The goal is to provide an accessible, educational tool that demonstrates these relationships using machine learning, driving better health awareness.
* **Who. (Actors involved):** 
  * *External:* General public, health students, or educators who need this educational simulation.
  * *Internal:* The developers/maintainers of the application, and the cloud provider (AWS) hosting the infrastructure.
* **What. (Requirements, Constraints, Risks):**
  * *Technical Requirements:* A responsive UI, a fast backend capable of ML inference, and a highly available cloud deployment.
  * *Constraints/Legal:* As a health-related simulation, it faces strict constraints against providing medical diagnoses. It must clearly display disclaimers that it is an educational tool, not clinical advice, to mitigate legal risks.
  * *Risks:* Misinterpretation of results by users, or backend downtime leading to simulation failures.
* **Where. (Consumption, Location requirements):** The services will be consumed globally via web browsers on desktop and mobile devices. Since it is educational and non-diagnostic, it avoids strict regional healthcare data regulations (like HIPAA/GDPR) by not saving or storing any personally identifiable information (PII) or user session data in a database.
* **When. (Timeline, Budget, Dependencies):** The service is needed dynamically on-demand whenever a user visits the site. Dependencies include the availability of the pre-trained XGBoost model and the AWS infrastructure (Amplify, CloudFront, ECS). 
* **How. (Operation, Technologies):** The application operates on a decoupled client-server model. It uses React (Vite) for the frontend, Python (FastAPI) for the backend API, XGBoost for the machine learning inference, and Docker for containerization, all deployed on AWS (Amplify and CloudFront).

---

## PHASE 3 — VIVA QUESTIONS — WHAT, WHY, HOW, WHO, WHERE, WHEN

### Frontend (React/Vite)
- **WHAT:** The user interface built with React and Vite.
- **WHY:** React allows for building dynamic, component-based UIs. Vite is used for extremely fast local development and optimized production builds.
- **HOW:** Uses Axios to send HTTP POST requests to the backend. State is managed via React Hooks.
- **WHO:** The end-user (patient/student) interacting with the dashboard.
- **WHERE:** Deployed on AWS Amplify.
- **WHEN:** Accessed when the user navigates to the application URL.

### Backend (FastAPI)
- **WHAT:** A Python web framework for building APIs.
- **WHY:** It is extremely fast, provides automatic data validation via Pydantic, and generates interactive API documentation.
- **HOW:** Defines routes (`/simulate`, `/api/v1/predict`) that receive JSON, validate it, and pass it to the `PredictionService`.
- **WHO:** The frontend application is the primary consumer.
- **WHERE:** Runs inside a Docker container.
- **WHEN:** Triggered when the frontend submits the simulation form.

### ML Model (XGBoost)
- **WHAT:** An optimized distributed gradient boosting library.
- **WHY:** Highly performant on tabular data, handles non-linear relationships well.
- **HOW:** Loaded into memory by `PredictionService`. `predict_proba` is called to generate a risk probability.
- **WHO:** Invoked by the FastAPI backend.
- **WHERE:** Saved as `xgboost_model.json` in the Docker container.
- **WHEN:** Triggered during the `/simulate` or `/api/v1/predict` request.

### Docker
- **WHAT:** A platform for developing, shipping, and running applications in containers.
- **WHY:** Ensures the backend runs exactly the same in production as it does locally, avoiding "it works on my machine" issues.
- **HOW:** Defined via a multi-stage `Dockerfile` that installs dependencies and copies the application code.
- **WHO:** Developers and the AWS compute service.
- **WHERE:** The container runs on the backend compute infrastructure.
- **WHEN:** The image is built during deployment; the container runs continuously to serve API requests.

### AWS CloudFront
- **WHAT:** A Content Delivery Network (CDN) service (`dsl5eakhr7nio.cloudfront.net`).
- **WHY:** Improves global API performance, provides HTTPS termination, and protects the backend from direct internet exposure.
- **HOW:** Configured to accept requests and forward them to the backend origin.
- **WHERE:** Edge locations globally.
- **WHEN:** It is the first point of contact for API requests from the frontend.

### AWS Amplify
- **WHAT:** A set of tools and services for building and hosting full-stack applications on AWS (`staging.d2t2v5jks5who.amplifyapp.com`).
- **WHY:** Provides seamless CI/CD for frontend applications direct from a git repository.
- **HOW:** Builds the Vite project and hosts the static files (`dist` folder).
- **WHERE:** AWS global infrastructure.
- **WHEN:** Serves the frontend assets to the user's browser on initial load.

*(Note: Explicit configurations for VPC, ECS, ALB, and IAM were not found in the project files, but would typically reside between CloudFront and the Docker container in a standard AWS ECS deployment).*

---

## PHASE 4 — COMPLETE APPLICATION FLOW

1. **User:** Enters 15 health factors in the React UI and clicks "Run Simulation".
2. **Frontend (React):** Validates the form and uses Axios to send a `POST` request to `VITE_API_BASE_URL` (`https://dsl5eakhr7nio.cloudfront.net/simulate`).
3. **DNS & HTTPS:** The browser resolves the CloudFront domain and establishes an encrypted HTTPS connection.
4. **CloudFront:** Intercepts the request. It first handles a CORS `OPTIONS` preflight request. Then it forwards the `POST` request to the backend origin.
5. **Backend (FastAPI in Docker):** 
   - The `preflight_handler` in `main.py` returns `Access-Control-Allow-Origin`.
   - The `/simulate` route receives the JSON body.
   - Pydantic validates the request body (e.g., age must be 1-120).
6. **PredictionService:**
   - Translates raw input (e.g., "Male", "Current") into the one-hot encoded format (`sex_Male=1`, `smoking_status_Current=1`) expected by the model.
   - Calls `model.predict_proba()` on the XGBoost model.
   - Applies the classification threshold (0.50).
7. **Response:** FastAPI serializes the result into JSON: `{"result": "High Risk", "score": 87.5}` and returns HTTP 200 OK.
8. **CloudFront:** Routes the response back to the user.
9. **Frontend (React):** Parses the JSON and updates the UI Risk Gauge state.

---

## PHASE 5 — FRONTEND

- **Framework:** React + Vite
- **Folder structure:** `src/components`, `src/config`, `src/hooks`, `src/pages`, `src/services`
- **Main components:** `RiskForm.tsx`, `RiskGauge.tsx`, `PredictionResult.tsx`, `Navbar.tsx`
- **Pages:** `HomePage.tsx`, `SimulationPage.tsx`, `AboutPage.tsx`
- **API service:** `src/services/api.ts`
  - *Purpose:* Creates an Axios instance. Reads `VITE_API_BASE_URL` from the environment. Contains the `runSimulation` function which sends the POST request and includes an `ApiError` class to normalize HTTP errors (e.g., network, validation, server).
- **Environment variables:** `.env` and `.env.production` define `VITE_API_BASE_URL=https://dsl5eakhr7nio.cloudfront.net`.
- **Flow:** User clicks submit -> `runSimulation` is called -> UI goes into loading state -> response updates local state -> `PredictionResult.tsx` displays the score.

---

## PHASE 6 — BACKEND

- **Framework:** FastAPI
- **Entry point:** `backend/app/main.py`
  - *Purpose:* Initializes FastAPI, configures CORS (specifically allowing `https://staging.d2t2v5jks5who.amplifyapp.com`), includes API routers, and defines a manual `OPTIONS` preflight handler.
- **Endpoints:**
  - `GET /`: Returns API metadata.
  - `GET /api/v1/health`: Checks API status and if the model is loaded in memory.
  - `POST /api/v1/predict`: Native prediction endpoint accepting `PredictionInput`.
  - `POST /simulate`: User-friendly prediction endpoint (`backend/app/api/simulation.py`).
- **Data Validation:** `SimulationInput` (in `simulation.py`) uses Pydantic `Field` for strict boundary checks (e.g., `age: ge=1, le=120`, `bmi: ge=10, le=60`).
- **Prediction Execution Flow (`backend/app/services/prediction_service.py`):**
  1. Instantiates `PredictionService`.
  2. Loads `xgboost_model.json`, `model_metadata.json`, and `feature_names.txt` in `_load_model()`.
  3. On request, `_encode_features` maps inputs into a Pandas DataFrame, performing manual one-hot encoding for `sex` and `smoking_status`.
  4. Calls `model.predict_proba()`.
  5. Checks probability against `threshold` (0.50).
  6. Returns `prediction`, `risk_label`, and `probability`.

---

## PHASE 7 — MACHINE LEARNING

- **Problem type:** Binary Classification.
- **Target variable:** `cancer_risk` (0 = Low Risk, 1 = High Risk).
- **Features:** 15 clinical/lifestyle features (Age, BMI, Smoking, Alcohol, Diet, Pollution, etc.).
- **Preprocessing:** One-hot encoding for categorical variables (Sex, Smoking Status).
- **Training process (`ml/src/train.py`):**
  - Loads data from `train.csv` and `validation.csv`.
  - Performs Hyperparameter search across 6 different XGBoost configurations (testing different depths, learning rates, estimators).
  - Uses `roc_auc_score`, `accuracy_score`, `precision`, `recall`, `f1`.
  - Dynamically searches for the best classification threshold using `find_best_threshold()`.
  - Saves the best model to `ml/models/xgboost_model.json` and its metadata to `model_metadata.json`.

---

## PHASE 8 — DOCKER

- **Implementation:** A multi-stage `Dockerfile`.
- **Base image:** `python:3.11-slim`
- **Stage 1 (Builder):** 
  - Installs dependencies from `requirements.txt`.
  - Uses pre-downloaded `.whl` files (e.g., XGBoost) from the `wheels/` directory for faster, offline-capable building.
- **Stage 2 (Runtime):** 
  - Copies only the installed packages from the builder stage.
  - Copies the `backend/` source code.
  - Copies the ML model artifacts (`ml/models/` and `ml/data/feature_names.txt`).
- **Execution:**
  - `EXPOSE 8000`
  - `CMD ["uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "8000"]`
- **Why Multi-stage?** It keeps the final production image small and secure by excluding build tools and temporary installation files.

---

## PHASE 9 — AWS ARCHITECTURE

1. **AWS Amplify:**
   - *What:* Hosts the React frontend.
   - *Why:* Easy deployment of static assets directly from a GitHub repository.
   - *Configuration:* Serves `staging.d2t2v5jks5who.amplifyapp.com`.
2. **AWS CloudFront:**
   - *What:* Global CDN routing API traffic.
   - *Why:* Provides HTTPS, caches potential static assets, and masks the backend IP.
   - *Configuration:* `dsl5eakhr7nio.cloudfront.net`.
3. **Backend Compute (Implied - Details Not Found in Source):**
   - Because a Dockerfile exists, the backend is likely deployed to a container service like **Amazon ECS (Elastic Container Service)** or **AWS AppRunner**, fronted by an Application Load Balancer (ALB). 
   - *If asked by the professor about ECS/VPC:* State clearly that while the exact Terraform/CloudFormation code is not in the repository, standard practice dictates placing the Docker container in an ECS Fargate cluster, inside a private subnet of a VPC, with an ALB in the public subnet routing traffic from CloudFront.

---

## PHASE 10 — AWS IMPLEMENTATION — STEP BY STEP

*(Based on project traces and standard AWS container deployments)*

1. **Frontend Deployment:** The React code was pushed to a repository, connected to AWS Amplify, which built the project (`npm run build`) and hosted it at `staging.d2t2v5jks5who.amplifyapp.com`.
2. **Backend Image:** `docker build -t crsm-backend .` was run to build the API container.
3. **Container Registry (Implied):** The image is pushed to Amazon ECR.
4. **Backend Compute (Implied):** An ECS Fargate task is spun up using the image from ECR.
5. **API Routing:** CloudFront (`dsl5eakhr7nio.cloudfront.net`) is configured to route `/simulate` and `/api/v1/*` to the ECS service (likely via an ALB).
6. **CORS:** The backend `main.py` explicitly whitelists the Amplify URL to allow cross-origin requests.

---

## PHASE 11 — AWS NETWORKING

**How does the request reach the backend?**
1. User clicks submit on the Amplify-hosted frontend.
2. The browser performs a DNS lookup for `dsl5eakhr7nio.cloudfront.net`.
3. The request hits the nearest AWS CloudFront Edge Location.
4. CloudFront forwards the request to the origin (Implied: Application Load Balancer in a public subnet).
5. The ALB listens on port 443 (HTTPS) or 80 (HTTP) and forwards the traffic to a Target Group.
6. The Target Group routes the traffic to the ECS Fargate task running the Docker container on port 8000.
7. FastAPI receives the request, processes it, and sends the response back through the same chain.

---

## PHASE 12 — SECURITY

- **CORS (Cross-Origin Resource Sharing):** Explicitly configured in `main.py` to only allow traffic from the Amplify frontend (`https://staging.d2t2v5jks5who.amplifyapp.com`). This prevents malicious sites from making API calls on the user's behalf.
- **HTTPS:** Enforced by AWS Amplify and AWS CloudFront to encrypt data in transit.
- **Data Validation:** Pydantic strictly validates all JSON inputs in FastAPI to prevent injection attacks and malformed data errors.
- **Missing/Not Found:** No authentication/authorization (JWT, IAM for users) is implemented since this is a public educational tool. No VPC/Security Group configurations are present in the codebase.

---

## PHASE 13 — DEPLOYMENT

### LOCAL DEVELOPMENT
**Frontend:**
```bash
npm install
npm run dev
```
**Backend (Docker):**
```bash
docker build -t crsm-backend .
docker run -p 8000:8000 crsm-backend
```

### AWS PRODUCTION (Logical Flow)
1. Commit code to GitHub.
2. AWS Amplify automatically triggers a frontend build.
3. Push Docker image to Amazon ECR.
4. Update ECS Task Definition with the new image tag and deploy.
5. Invalidate CloudFront cache if necessary.

---

## PHASE 14 — TROUBLESHOOTING

- **Problem:** Browser blocks the API request with a CORS error.
  **Cause:** The backend did not recognize the frontend's domain, or failed to handle the `OPTIONS` preflight request.
  **Fix:** Updated `backend/app/main.py` to add `staging.d2t2v5jks5who.amplifyapp.com` to `allow_origins`, and implemented a custom `preflight_handler` for `OPTIONS` requests.
  
- **Problem:** Build times for the Docker container were too long or failed on XGBoost compilation.
  **Cause:** Compiling C++ ML libraries from source takes heavy resources.
  **Fix:** Utilized pre-compiled wheels (`.whl` files) stored in the `wheels/` directory in the Dockerfile, and implemented a multi-stage build.

*(Note: These are deduced from explicit codebase implementations designed to prevent these exact common issues).*

---

## PHASE 15 — PROFESSOR QUESTIONS

**A. General & Architecture**
- **Q:** What is the overall architecture of this project?
  - *Short Answer:* A decoupled React frontend hosted on Amplify, communicating with a containerized FastAPI backend via CloudFront.
  - *Detailed Answer:* The frontend sends REST API calls to a CloudFront CDN. CloudFront routes to our backend (FastAPI in Docker), which handles validation, preprocesses data, runs the XGBoost model, and returns the JSON result.

**B. Frontend**
- **Q:** Why did you use Vite instead of Create React App?
  - *Short Answer:* Vite provides significantly faster hot-module reloading and optimized builds compared to Webpack-based CRA.

**C. Backend & API**
- **Q:** Why use FastAPI over Flask or Django?
  - *Short Answer:* FastAPI provides automatic data validation via Pydantic, built-in Swagger documentation, and high performance due to asynchronous support.
- **Q:** How do you ensure the backend doesn't crash on bad data?
  - *Short Answer:* We use Pydantic schemas (`SimulationInput`) which strictly validate data types and boundaries (e.g., Age 1-120) before it ever reaches the application logic.

**D. Machine Learning**
- **Q:** Why XGBoost?
  - *Short Answer:* It is highly efficient and provides state-of-the-art accuracy for structured, tabular data compared to standard decision trees or neural networks.
- **Q:** How is categorical data handled?
  - *Short Answer:* The `PredictionService` manually applies one-hot encoding to features like Sex and Smoking Status to match the format the model was trained on.

**E. Docker**
- **Q:** Why is your Dockerfile multi-stage?
  - *Short Answer:* To reduce the final image size and improve security. Stage 1 installs dependencies and compiles packages, Stage 2 only copies the necessary runtime files, leaving behind build tools.

**F. AWS & Networking**
- **Q:** What is the purpose of CloudFront in your architecture?
  - *Short Answer:* It acts as a CDN, terminating HTTPS, caching edge requests, and securely routing traffic to the backend API origin.
- **Q:** How is the frontend secured from unauthorized API usage?
  - *Short Answer:* We implemented strict CORS policies in FastAPI, allowing only requests originating from the specific AWS Amplify domain.

---

## PHASE 16 — "WHY DID YOU USE THIS?"

- **Why AWS?** It provides a highly scalable, industry-standard ecosystem. Amplify allows zero-config frontend hosting, while container services allow robust backend scaling.
- **Why Docker?** It guarantees environment consistency. The ML model requires specific versions of XGBoost and Pandas; Docker ensures these run identically locally and in production.
- **Why CloudFront?** To provide a reliable, global HTTPS endpoint for the API, protecting the underlying compute resources.
- **Why a separate Frontend and Backend?** Decoupling allows us to update the UI without touching the ML model, and allows the ML API to be consumed by other potential clients (like a mobile app) in the future.

---

## PHASE 17 — LIVE DEMONSTRATION SCRIPT

1. **"First, I'll open the application hosted on AWS Amplify."** (Open `https://staging.d2t2v5jks5who.amplifyapp.com`)
2. **"This is the dashboard built with React. I'll navigate to the Simulation page."**
3. **"Before I fill out the form, I'll open the browser DevTools and go to the Network tab to show you the API communication."**
4. **"I am entering sample data: Age 55, Male, Former Smoker, etc."**
5. **"When I click 'Run Simulation', a JSON payload is sent."** (Click button, point to Network tab).
6. **"Here you can see the `OPTIONS` preflight request succeeding, followed by the `POST` request to the CloudFront URL."**
7. **"The FastAPI backend validated the input, ran it through the XGBoost model, and returned this response."** (Show JSON response: `{"result": "High Risk", "score": ...}`).
8. **"The React UI immediately updates the Risk Gauge based on this response."**

---

## PHASE 18 — 2 MINUTE EXPLANATION
"My project is the Cancer Risk Simulation Model (CRSM). We built it to demonstrate how lifestyle and environmental factors impact health using machine learning. 
The architecture is fully decoupled. The frontend is built in React and Vite, hosted on AWS Amplify. When a user submits their data, it sends a REST API request. 
This request goes through AWS CloudFront to our backend, which is built with Python and FastAPI, containerized using Docker. 
The backend validates the data, formats it, and feeds it into a pre-trained XGBoost model. The model computes a risk probability, and the backend returns a 'Low' or 'High' risk label back to the frontend to display on an interactive gauge. By using Docker and AWS, we ensure the application is scalable, secure, and reproducible."

---

## PHASE 19 — 5 MINUTE EXPLANATION
"Good morning Professor. My project is the Cancer Risk Simulation Model, an educational tool designed to predict cancer risk based on 15 distinct clinical and lifestyle factors. 
Let me walk you through the architecture, starting from the user interface. We built a responsive Single Page Application using React. We chose Vite for the build tool because of its speed. This frontend is deployed on AWS Amplify, which gives us automatic CI/CD from our Git repository.

When a user fills out the form, the frontend uses Axios to send a JSON payload. This request doesn't hit our server directly; it hits AWS CloudFront, a CDN which provides secure HTTPS and routes the traffic to our backend. 

Our backend is written in Python using FastAPI. We chose FastAPI because Pydantic allows us to strictly validate the incoming 15 variables—for instance, ensuring Age is strictly between 1 and 120—before executing any logic. Because we are dealing with cross-origin requests from Amplify to CloudFront, we explicitly configured CORS and an OPTIONS preflight handler in FastAPI to ensure secure communication.

Once validated, the data goes to the PredictionService. The service translates categorical data into one-hot encoding, matching the exact format the Machine Learning model expects. We used XGBoost for the ML model because tree-based gradient boosting models heavily outperform standard models on tabular health data. The model calculates a probability, applies a strict 0.50 threshold, and returns the result.

Finally, the entire backend—FastAPI and the XGBoost model—is packaged into a Docker container using a multi-stage Dockerfile. This was critical because ML dependencies can be complex; Docker guarantees that the exact environment we trained the model in is the exact environment running in AWS production."

---

## PHASE 20 — TECHNICAL CHEAT SHEET

- **Project:** CRSM (Cancer Risk Simulation Model)
- **Frontend:** React, Vite, TailwindCSS, Axios
- **Backend:** Python 3.11, FastAPI, Pydantic, Uvicorn
- **ML Model:** XGBoost (`XGBClassifier`)
- **API URLs:** 
  - Frontend: `staging.d2t2v5jks5who.amplifyapp.com`
  - Backend: `dsl5eakhr7nio.cloudfront.net`
- **Main Endpoints:** 
  - `/simulate` (Main form submission)
  - `/api/v1/health` (Health check)
- **Ports:** 8000 (Docker Backend)
- **Important Commands:** 
  - `npm run dev` (Local frontend)
  - `docker build -t crsm-backend .` (Build image)
- **Model threshold:** 0.50

---

## PHASE 21 — FILE REFERENCES

- **Backend entry point & CORS:** `backend/app/main.py`
- **Prediction logic & Model loading:** `backend/app/services/prediction_service.py`
- **API routes & Data validation:** `backend/app/api/simulation.py`
- **Model training script:** `ml/src/train.py`
- **Docker configuration:** `Dockerfile`
- **Frontend API client:** `src/services/api.ts`
- **Frontend Environment Variables:** `.env` and `.env.production`
