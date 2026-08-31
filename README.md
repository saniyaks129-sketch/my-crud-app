# SetLogger

## What It Is
A lightweight web app to log, track, edit, and manage daily gym workout sets and rep counts.

## The Problem It Solves
I kept forgetting the exact weight and reps I lifted during my previous gym session and was constantly forced to guess. SetLogger eliminates guesswork by storing every set persistently so I always know where to resume.

## What I Intentionally Excluded
- **User Authentication:** Adding user logins requires JWT/session handling, which adds scope overhead for an MVP built exclusively for single-user personal tracking.

## Tech Stack
- **Backend:** Node.js, Express, `better-sqlite3`
- **Frontend:** HTML5, JavaScript (Fetch API), CSS3
- **Deployment:** Render (Backend), Netlify (Frontend)

## Live Deployment
- **Frontend URL:** https://shimmering-pavlova-b648dd.netlify.app/
- **Backend URL:** https://my-crud-app-lgd0.onrender.com