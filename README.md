# CampusPulse — SRMU Smart Campus Comfort Radar

CampusPulse is a responsive student campus prototype branded for **Shri Ramswaroop Memorial University (SRMU), Lucknow, Uttar Pradesh**. Students can compare sample crowding, noise, seating, Wi-Fi, and a transparent comfort score across illustrative campus areas, then submit an observation that updates the browser's local demo snapshot.

**Student developer:** Salim Arshad Siddiqui  
**Program:** B.Tech Computer Science & Engineering (Artificial Intelligence & Machine Learning)  
**Roll number:** 202410101240037 · **Group:** 52  
**Project type:** AWS Cloud Computing / Student Capstone Project

> **Prototype status:** Campus locations, comfort conditions, scores, events, and announcements are fictional sample data, not live SRMU information. Reports are saved in the current browser's LocalStorage. The AWS architecture shown in the app and below is proposed only; no AWS resources, authentication, or shared server persistence are configured.

The SRMU wordmark displayed in the interface is served locally from `public/srmu-logo.png` and was sourced from the [official SRMU website](https://srmu.ac.in/). Campus identity references SRMU's Deva Road, Barabanki address in the Lucknow region; the map itself is illustrative and not geographically accurate.

## Features

- Seven fictional SRMU campus areas with seeded conditions and recommendations.
- Personalized student dashboard and academic profile for the capstone developer.
- Sample campus events and announcements, including a Lost & Found concept notice; not an official SRMU calendar or service.
- Dashboard statistics, top recommendation, location ranking, sample reports, and an explicitly illustrative weekly trend.
- Clickable custom campus map with condition markers and score explanations.
- Location search, crowd filters, score/name sorting, and expandable score reasoning.
- Validated report form with a live score preview, success feedback, and updates to location state.
- Analytics for comfort, crowd distribution, noise distribution, insights, and report count.
- AWS architecture view with deployment status, service descriptions, and future ALB/Auto Scaling options.
- LocalStorage persistence with a graceful in-session fallback if browser storage is unavailable.
- Responsive mobile navigation and layouts; no paid API or API key required.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run

```bash
npm install
npm run dev
```

Vite prints the local URL after startup. The default is <http://localhost:5173/>.

Production build and preview:

```bash
npm run build
npm run preview
```

Lint the source:

```bash
npm run lint
```

No `.env` file is needed. There are no external service keys in this prototype.

## Demo walkthrough

1. Open **Dashboard** to see the SRMU branding, student welcome, sample location ranking, and demo notices.
2. Select **Campus radar**, then click different sample map markers to inspect illustrative conditions and the score explanation.
3. Open **Explore locations** and try a search such as `garden`, filter by crowd level, or expand **Why this score?**.
4. Open **Quick report**, change the four conditions, inspect the live score preview, and submit. The dashboard, analytics, radar, and selected location data update immediately.
5. Refresh the browser to confirm LocalStorage persistence.
6. Visit **Student profile** for the capstone developer's academic details, **About project** for the project brief, or **AWS architecture** to review the proposal. The page labels all cloud services as proposed/pending, not deployed.

To reset the demo, clear the site's LocalStorage in browser developer tools and reload. The fictional SRMU sample locations and reports will be restored. Existing saved location IDs are retained and displayed using the SRMU sample venue names.

## Comfort scoring

Each input maps to a normalized value from 0 to 100. The score is the weighted sum, rounded to the nearest integer:

```text
Comfort = seating * 0.35 + noise comfort * 0.30 + crowd comfort * 0.20 + Wi-Fi * 0.15
```

| Factor | Input values |
| --- | --- |
| Seating | Available 100, Limited 50, Unavailable 0 |
| Noise comfort | Quiet 100, Moderate 65, Noisy 25 |
| Crowd comfort | Low 100, Medium 65, High 25 |
| Wi-Fi | Excellent 100, Good 75, Fair 50, Poor 25 |

Score labels: 80–100 Excellent, 60–79 Comfortable, 40–59 Moderate, 0–39 Uncomfortable.

## Architecture

```mermaid
flowchart LR
  Student[Student browser]
  subgraph VPC[Amazon VPC - proposed network boundary]
    EC2[Amazon EC2\nWeb app / future API]
    EBS[Amazon EBS\nInstance storage]
    IAM[AWS IAM\nLeast-privilege role]
    EC2 --- EBS
    IAM -. permissions .-> EC2
  end
  S3[Amazon S3\nStatic assets / report exports]
  Student -->|HTTPS| EC2
  EC2 -->|authorized object access| S3
  ALB[Application Load Balancer\nOptional future]
  ASG[Auto Scaling\nOptional future]
  ALB -. future .-> EC2
  ASG -. future capacity .-> EC2
```

The current frontend is a static Vite build. LocalStorage is per-browser and does not synchronize reports between students or devices. Shared campus reporting requires a backend API and persistent database before a real campus rollout.

## AWS deployment guide (proposed)

This guide describes a possible capstone deployment; it does not provision infrastructure. Review AWS pricing, your course account limits, and institutional security requirements before creating resources. Remove demo resources after evaluation.

### Option A: Host the static frontend on EC2

1. Build the production site locally with `npm ci` and `npm run build`. The deployable files are in `dist/`.
2. Create an EC2 instance in a VPC and subnet appropriate for the demo. Attach an appropriately sized EBS volume.
3. Use a security group that allows inbound HTTP/HTTPS as needed. Restrict SSH to a trusted source IP or use Systems Manager Session Manager; do not expose SSH to all addresses.
4. Install Nginx on the instance and upload the contents of `dist/` to its web root. Configure the single-page-app fallback to serve `index.html` for client-side routes, for example `try_files $uri $uri/ /index.html;`.
5. Add HTTPS using a suitable certificate and configure DNS only if your demo needs a public hostname.
6. Attach an IAM instance role with only the permissions the app actually requires. Do not put AWS credentials in frontend code, `.env` files, or the instance image.
7. Optionally store static backups or anonymized exports in a private S3 bucket. Keep S3 Block Public Access enabled unless a reviewed architecture specifically requires otherwise.

The app remains a browser-only prototype after this deployment: student reports are still stored in each visitor's LocalStorage. To share data, implement an API service and database, add input validation/rate limits, define retention and privacy policies, then update the frontend to use that API.

### Option B: Serve static assets from S3

For a static-only demonstration, upload `dist/` to a private S3 bucket and serve it through a suitable HTTPS delivery layer (commonly CloudFront with Origin Access Control). Configure the SPA route fallback to return `index.html`. Do not enable public bucket access as a shortcut. This option does not require EC2 for the static frontend; an API/backend would be a separate future component.

### Future scaling

An Application Load Balancer and Auto Scaling group are optional future additions if a server/API tier needs availability or horizontal capacity. They are not configured in this repository. A production design should also evaluate TLS termination, logs/metrics, backups, data retention, and estimated costs.

## Technology

React 19, Vite 8, TypeScript, Tailwind CSS, React Router, Lucide React, Recharts, and browser LocalStorage.