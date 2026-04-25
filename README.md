# Real Estate Price Prediction System

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED.svg?logo=docker)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB.svg?logo=react)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?logo=fastapi)

An enterprise-grade, full-stack Machine Learning application designed to provide real-time, highly accurate property valuations. This system leverages advanced predictive modeling, wrapped in a high-performance scalable architecture, and presented through a premium, interactive user interface.

---

## 🌟 Key Features

*   **Real-Time ML Predictions**: Instantaneous property valuation using a pre-trained scikit-learn pipeline, featuring dynamic confidence intervals.
*   **Premium UI/UX**: A modern, responsive "dark mode" frontend built with React, Vite, and Tailwind CSS, featuring glassmorphism design principles and micro-animations.
*   **Scalable Microservices**: Fully containerized architecture using Docker and Docker Compose for seamless deployment and environment consistency.
*   **Persistent Data Logging**: All prediction requests and results are securely logged to a highly available PostgreSQL database for future analysis and model retraining.
*   **High-Speed Caching**: Redis integration ready for rate-limiting and predictive caching.
*   **System Observability**: Built-in Prometheus metrics (`/metrics`) to track API latency, prediction volume, and system health.
*   **Interactive API Docs**: Auto-generated OpenAPI (Swagger) documentation for seamless frontend-backend contract visibility.

---

## 🏗️ Architecture Stack

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS | High-performance SPA with modern aesthetic styling |
| **Backend** | Python 3.10, FastAPI, Uvicorn | Asynchronous, high-throughput API gateway |
| **Machine Learning** | Pandas, Scikit-Learn, Joblib | Data preprocessing and predictive modeling |
| **Database** | PostgreSQL 15 | Persistent storage of prediction history |
| **Cache/Queue** | Redis 7 | In-memory data structure store |
| **Infrastructure** | Docker, Docker Compose | Containerization and orchestration |

---

## 🚀 Quick Start Guide

### Prerequisites
*   [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running.
*   Ensure Docker is configured to allocate at least 4GB of RAM for optimal ML pipeline execution.

### Installation & Deployment

1.  **Clone the repository** (if applicable) or navigate to the project directory:
    ```bash
    cd "Real Estate Price Prediction System"
    ```

2.  **Build and launch the containers**:
    ```bash
    docker-compose up --build -d
    ```
    *This command will pull necessary images, build the frontend/backend services, and start the entire stack in detached mode.*

3.  **Verify the deployment**:
    Check the status of your containers to ensure all 4 services are healthy:
    ```bash
    docker ps
    ```

### 🌐 Services & Endpoints

Once the containers are running, you can access the system at the following addresses:

*   **Frontend Testing (Web UI)**: [http://localhost:5173](http://localhost:5173) - Access the main interactive application.
*   **Backend Testing & Interactive API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs) - Test API logic and view the OpenAPI schema.
*   **System Health Check**: [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health) - Verify backend operational status.
*   **Metrics Monitoring (API Heartbeat)**: [http://localhost:8000/metrics](http://localhost:8000/metrics) - Track API latency, volume, and performance via Prometheus.

---

## 📁 Project Structure

```text
Real Estate Price Prediction System/
├── backend/                  # FastAPI Application
│   ├── api/                  # API Routers and Endpoints
│   ├── database/             # PostgreSQL models and connection setup
│   ├── models/               # Pydantic schemas and ML model loading
│   └── services/             # Core business logic and prediction execution
├── frontend/                 # React UI
│   ├── src/                  # Source code (Components, API services)
│   ├── index.html            # Entry point
│   ├── vite.config.ts        # Vite bundler configuration (includes API proxy)
│   └── tailwind.config.js    # Design system tokens and custom animations
├── ml-pipeline/              # Machine Learning Training Environment
│   └── (Jupyter notebooks, training scripts, datasets)
├── models/                   # Serialized ML artifacts (.pkl files)
└── docker-compose.yml        # Multi-container orchestration config
```

---

## 🧪 Testing the API Manually

You can bypass the UI and test the model directly via `curl` or PowerShell:

```powershell
Invoke-RestMethod -Uri http://localhost:8000/api/v1/predict -Method Post -Body '{"area":2000,"bedrooms":3,"bathrooms":2,"age":5,"location":"City Center","property_type":"Villa"}' -ContentType 'application/json'
```

---

## 🗄️ Verifying Database Persistence

Every prediction made through the frontend or API is securely logged in the PostgreSQL database. You can confirm whether prediction data is being saved correctly by querying the database container directly:

```bash
docker exec -it real_estate_db psql -U user -d real_estate -c "SELECT * FROM prediction_requests ORDER BY timestamp DESC LIMIT 5;"
```

If the latest prediction values (such as area, price, and location) appear in the results, then the data is being stored properly!

---

## 🔒 Security & Best Practices Note
*Currently configured for local development. Before deploying to production, ensure that default database credentials in `docker-compose.yml` are replaced with secure environment variables and `.env` files are excluded from version control.*
