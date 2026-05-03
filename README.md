# Automated Microservice CI/CD Pipeline

## Project Overview
This project demonstrates a full-stack microservice architecture designed for cloud scalability.

## Tech Stack
- **Backend:** .NET 8 Minimal API
- **Frontend:** React (Vite)
- **Containerization:** Docker & Docker Compose
- **DevOps:** GitHub Actions (CI/CD)

## Architecture
- **Multi-Stage Docker Builds:** Optimized images for both Frontend and Backend.
- **Orchestration:** Docker Compose manages service connectivity and port mapping.
- **Automated Pipeline:** GitHub Actions handles the build and validation process on every push.

## How to Run
1. Ensure Docker Desktop is running.
2. Run `docker-compose up --build`.
3. Access Frontend at `http://localhost:3000` and API at `http://localhost:5000/tasks`.