Deal Management Dashboard

A simple CRM-style dashboard built with React + Vite + Material UI.
It allows filtering, searching, and grouping deals by status.

# Features

Responsive layout with Material UI

Header with navigation and user avatar

Welcome banner section

Filters: by owner, client, active deals, date range, and search

Deal sections grouped by status (Pipeline, Negotiating, Kickedback)

Dynamic deal table with budget, assignee, and copy button

Works on both desktop and mobile (hamburger menu + drawer)

 # Project Structure
src/
 ├── assets/         # Images
 ├── components/     # Reusable UI components (Header, Filters, etc.)
 ├── data/           # Dummy deals data
 ├── App.jsx         # Main app component
 └── main.jsx        # Vite entry point

# Getting Started

1. Install dependencies
npm install

2. Run locally
npm run dev

Then open: http://localhost:5173

3. Build for production
npm run build

# How Filters Work

1. My Deals / All Deals → Toggle between deals assigned to the current user and all deals.

2. Client Filter → Select a specific client to see only their deals.

3. Active Deals → Switch ON to hide inactive deals.

4. Date Range (From / To) → Show only deals created within the selected range.

5. Search Bar → Search by client name or deal name (case-insensitive).

# Tech Stack

React

Vite

Material UI