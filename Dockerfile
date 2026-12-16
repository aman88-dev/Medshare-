# Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /frontend

COPY medshare-frontend-v2/package*.json ./
RUN npm ci

COPY medshare-frontend-v2/ ./
RUN npm run build


# Run Python backend and serve React
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY backend/requirements.txt ./requirements.txt

RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ ./backend/

COPY --from=frontend-build /frontend/dist ./backend/frontend/dist

WORKDIR /app/backend

EXPOSE 10000

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-10000}"]
