#!/bin/bash

# Install dependencies
npm install

# Build client
cd client
npm install
npm run build
cd ..

# Create dist directory for Vercel
mkdir -p dist
cp -r client/dist/* dist/

echo "Build completed successfully!"