# UTS Programme Recommendation System (UTSCRS) - System Architecture & Upgrade Specification

## 1. System Overview & Prime Directive
The UTS Programme Recommendation System (UTSCRS) is a responsive, full-stack web application optimized for both mobile and desktop viewports. It assists school leavers (SPM, STPM, Foundation, etc.) in identifying suitable degree programmes at the University of Technology Sarawak (UTS) by mapping their psychological profiles against established academic thresholds.

### ⚠️ CRITICAL CONSTRAINT: Preserving Version 1.0 Frontend Assets
The existing workspace folder contains Version 1.0 of the system. Version 1.0 is a highly refined frontend proof-of-concept. 
* **DO NOT** regenerate or overwrite the existing React UI layouts, the multi-language toggle (ENG/BM/CN) in the navigation state, or the custom styling.
* **DO NOT** break the existing 50-item questionnaire pagination logic (rendering exactly 5 questions per view with a dynamic progress bar and auto-scrolling to the top on 'Next'/'Back').
* **DO NOT** alter the visual Pentagon Radar Chart component used to display the final Big Five profile.
* **Objective:** Your task is strictly to inject backend connectivity, secure authentication routing, NoSQL database persistence, an administrative portal, and wire up the modular recommendation engine directly to the existing frontend hooks.

---

## 2. Technology Stack
* **Core Language:** JavaScript (ES6+)
* **Frontend Layer:** React.js with React Router v6
* **Application Logic:** Node.js / pure JS utility modules
* **Backend & Auth:** Firebase Authentication (Google OAuth + Email/Password)
* **Database Backend:** Firebase Firestore (NoSQL Document Database)
* **Hosting:** Firebase Hosting

---

## 3. Database Schema (Firestore NoSQL)
The agent must configure Firestore interactions around three explicit collections. Relational integrity is maintained via the user's `uid`.

### A. `users` Collection
* **Description:** Persists permanent authenticated accounts.
* **Document Structure:**
  ```json
  {
    "uid": "String (Primary Key, Firebase Auth UID)",
    "email": "String",
    "displayName": "String",
    "role": "String ('student' or 'admin')",
    "createdAt": "Timestamp"
  }