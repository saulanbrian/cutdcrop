#!/usr/bin/env bash

pkill redis-server
pkill -f "uvicorn main:app"
pkill -f "arq infra.worker.WorkerSettings"

echo "starting redis..."
redis-server &

echo "starting fastapi..."
uvicorn main:app --host 0.0.0.0 --port 8000 &

echo "starting worker..."
arq infra.worker.WorkerSettings
