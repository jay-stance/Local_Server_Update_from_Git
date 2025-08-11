#!/bin/bash
echo "Updating from GitHub..."
git pull origin main
npm install
pm2 restart lcu-emr
echo "Update complete. Server restarted."