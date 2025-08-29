#!/bin/bash

# Stop script on any error
set -e

# Set variables
APP_NAME="inticede"

echo "🔄 Pulling latest code from Git..."
git pull origin main

echo "📦 Installing dependencies..."
npm install

echo "🛠️ Building the application..."
npm run build

echo "🗑️ Deleting existing PM2 app..."
pm2 delete $APP_NAME || true  # Ignore if app doesn't exist

echo "🚀 Starting PM2 app..."
pm2 start npm --name $APP_NAME -- start

echo "💾 Saving PM2 state..."
pm2 save

echo "✅ Redeployment completed successfully!"
