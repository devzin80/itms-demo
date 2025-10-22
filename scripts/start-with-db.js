#!/usr/bin/env node
// Wait for MongoDB to be available, then seed (once), then start the Next.js app
const mongoose = require('mongoose');
const { spawn } = require('child_process');

const mongoUri = process.env.MONGODB_URI || 'mongodb://mongo:27017/itam_demo';
const maxRetries = 30;
let attempt = 0;

async function waitForMongo() {
  while(attempt < maxRetries) {
    try {
      attempt++;
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
      console.log('Connected to MongoDB');
      await mongoose.disconnect();
      return true;
    } catch (err) {
      console.log(`MongoDB not ready yet (attempt ${attempt}/${maxRetries}) - retrying in 2s...`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  throw new Error('Failed to connect to MongoDB');
}

async function runSeed() {
  console.log('Running seed script...');
  return new Promise((resolve, reject) => {
    const p = spawn('node', ['scripts/seed.js'], { stdio: 'inherit' });
    p.on('close', (code) => {
      if(code === 0) resolve(); else reject(new Error('Seed script failed: ' + code));
    });
  });
}

async function startApp() {
  console.log('Starting Next.js app...');
  const p = spawn('npm', ['run', 'start'], { stdio: 'inherit' });
  p.on('close', (code) => {
    console.log('Next.js process exited with code', code);
    process.exit(code);
  });
}

(async ()=> {
  try {
    await waitForMongo();
    await runSeed().catch(err=>{ console.warn('Seed may have already run or failed:', err.message); });
    await startApp();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
