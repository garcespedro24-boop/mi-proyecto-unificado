#!/bin/bash

echo "🚀 Iniciando aplicación Full Stack..."

# Backend
echo "📦 Instalando dependencias backend..."
cd backend
npm install

echo "▶️ Levantando backend..."
npm start &
BACK_PID=$!

# Frontend
cd ../frontend
echo "📦 Instalando dependencias frontend..."
npm install

echo "▶️ Levantando frontend..."
npm start

# Esperar backend
wait $BACK_PID
