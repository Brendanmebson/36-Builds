# Project Build Plan for the 12 Additional-Role CVs

Each CV lists three projects you have **not built yet**. Do not send a CV until its projects are built, deployed and linked. A project is done when it has: a live link and GitHub repo, a README with screenshot and setup steps, the features below working end to end, and basic tests for backend logic.

After you build one, send me the real numbers and links and I will update the CV. Delete any bullet you did not actually build.

Tip: simple Postgres-only web apps can share one Supabase project, one schema per app. Use Upstash for Redis.

---

## 1. Node.js Developer

**QUEUEKIT, Background Job Processor** (Node.js , BullMQ , Redis , PostgreSQL)
- [ ] Job queue with priorities, retries with backoff, delayed and cron-scheduled jobs, and graceful shutdown of workers.
- [ ] Dashboard showing job status, failures and processing history.

**FILEDROP, Secure File Sharing Service** (Node.js , Express , AWS S3 , PostgreSQL)
- [ ] Direct-to-S3 uploads through presigned URLs, expiring and password-protected download links, and size and type limits.
- [ ] Download tracking per link and automatic cleanup of expired files.

**PRESSAPI, Headless Blog CMS** (Node.js , Express , PostgreSQL , Swagger)
- [ ] Content API with drafts, roles (admin, editor, reader), Markdown support and PostgreSQL full-text search.
- [ ] Cursor-based pagination, API keys for consumers and full OpenAPI documentation.

## 2. React Developer

**TASKBOARD, Kanban Project Board** (React , TypeScript , dnd-kit , Supabase)
- [ ] Drag-and-drop boards with columns, labels, due dates and live sync between users.
- [ ] Optimistic updates, keyboard accessibility and a responsive layout.

**FORMFORGE, Drag-and-Drop Form Builder** (React , TypeScript , Zustand , Node.js)
- [ ] Builds forms from field types with validation rules, shareable links and response collection.
- [ ] Response table with CSV export and a live preview while editing.

**RECIPEBOX, Recipe Search and Meal Planner** (React , React Query , TheMealDB API)
- [ ] Recipe search with filters, favourites and a weekly meal planner, with cached API responses.
- [ ] Skeleton loading states, dark mode and Lighthouse performance and accessibility checks.

## 3. JavaScript Developer

**SPEEDTYPE, Typing Speed Trainer** (JavaScript , HTML5 , CSS3 , Web Storage)
- [ ] Typing test in plain JavaScript with live accuracy and words-per-minute, difficulty levels and a local history chart.
- [ ] No framework, with modular code and a responsive layout.

**MARKDOWNLIVE, Offline Markdown Editor** (JavaScript , Service Worker , IndexedDB , PWA)
- [ ] Live Markdown preview as an installable progressive web app that works offline.
- [ ] Documents stored in IndexedDB, with export to Markdown and HTML.

**NEWSLENS, News Reader** (TypeScript , Fetch API , Intersection Observer)
- [ ] News reader with category filters, infinite scroll and saved articles.
- [ ] Debounced search, request caching and error and retry states.

## 4. Python Developer

**PRICEWATCH, Product Price Tracker** (Python , Playwright , PostgreSQL , SendGrid)
- [ ] Scrapes public product pages on a schedule, stores price history and emails an alert when a price drops below a target.
- [ ] Respects robots.txt and rate limits, with retry handling for failed pages.

**CSVCLEAN, Data Cleaning API** (FastAPI , Pandas , PostgreSQL)
- [ ] Upload a CSV, get a data-quality report (missing values, duplicates, type issues) and apply cleaning rules.
- [ ] Download the cleaned file with a log of every change.

**EXAMPREP, Timed Quiz API** (FastAPI , SQLModel , PostgreSQL , JWT)
- [ ] Question banks, timed quizzes, scoring and a leaderboard behind JWT authentication.
- [ ] Pytest suite covering scoring logic and authorisation rules.

## 5. Web Developer

**RESTAURANTLY, Restaurant Site with Online Ordering** (React , Node.js , PostgreSQL , Cloudinary)
- [ ] Menu pages, cart and order form, with an admin panel to edit dishes and view incoming orders.
- [ ] Optimised images, SEO metadata and a mobile-first layout.

**EVENTLY, Event Listings and RSVP Site** (Next.js , Supabase , Tailwind CSS)
- [ ] Browse and filter events, RSVP with confirmation email, and organiser pages to create and manage events.
- [ ] Server-rendered pages for search-engine visibility.

**BLOGSPHERE, Multi-Author Blog** (React , Node.js , MongoDB)
- [ ] Authors write in Markdown, readers comment, with tags, search and RSS feed.
- [ ] Role-based access for admin, author and reader.

## 6. Microservices Engineer

**ORDERFLOW, Event-Driven Order System** (Node.js , RabbitMQ , PostgreSQL , Docker Compose)
- [ ] Separate order, inventory and payment services that communicate through events, with a saga that rolls back an order when payment fails.
- [ ] Idempotent consumers, dead-letter queue and one-command local setup.

**APIGATE, API Gateway** (Node.js , Express , Redis , JWT)
- [ ] Routes requests to backend services, validates JWTs, applies per-client rate limits and caches safe responses.
- [ ] Circuit breaker that stops calls to a failing service, plus request logging.

**CONFIGHUB, Feature Flag Service** (Node.js , PostgreSQL , Redis)
- [ ] Create flags, target by user or percentage rollout, and read them through a cached API and small client SDK.
- [ ] Audit log of flag changes.

## 7. Database Developer

**LIBRARYDB, Library Management System** (PostgreSQL , Node.js , Express)
- [ ] Normalised schema with constraints, views, triggers and stored functions for loans, fines and reservations.
- [ ] Reports for overdue books and popular titles, with an ER diagram and tests for the SQL logic.

**QUERYLAB, SQL Practice Platform** (React , Node.js , PostgreSQL)
- [ ] Practice questions run against sandboxed sample databases, with results checked against expected output.
- [ ] Read-only roles and query time limits for safety, with query-plan view for each attempt.

**MIGRATEKIT, Migration and Seeding Tool** (Node.js , PostgreSQL , MySQL)
- [ ] Versioned up and down migrations, seed data and a dry-run mode, for both PostgreSQL and MySQL.
- [ ] Migration history table and a checksum check to catch edited migrations.

## 8. Software Development Engineer in Test

**APITESTER, API Test Automation Suite** (Jest , Supertest , Newman , GitHub Actions)
- [ ] Automated suite against a public demo API covering authentication, validation, pagination and error responses.
- [ ] Runs on every push in GitHub Actions and publishes an HTML report.

**SHOPCHECK, End-to-End Test Suite** (Playwright , TypeScript , GitHub Actions)
- [ ] Browser tests for a demo shop covering search, cart, checkout and login, using the page-object pattern.
- [ ] Runs across Chromium, Firefox and WebKit with screenshots and traces on failure.

**FLAKYWATCH, Test Results Dashboard** (Node.js , React , PostgreSQL)
- [ ] Ingests JUnit XML results from CI, tracks pass rate and duration per test over time.
- [ ] Flags flaky tests that pass and fail on the same code.

## 9. Automation Engineer

**MAILSORT, Email to Task Automation** (Node.js , Gmail API , PostgreSQL)
- [ ] Reads labelled emails, extracts the key details and creates tasks in a simple tracker with a link back to the email.
- [ ] Rule editor for senders and keywords, with processing log and retry handling.

**FEEDBOT, Telegram Digest Bot** (Node.js , Telegram Bot API , cron)
- [ ] Daily digest of chosen RSS feeds and websites, with per-user topics and commands to subscribe or pause.
- [ ] Deduplicates stories and stores user settings in PostgreSQL.

**SHEETSYNC, Sheets to Database Sync** (Python , Google Sheets API , PostgreSQL)
- [ ] Keeps a Google Sheet and a PostgreSQL table in sync both ways on a schedule, with conflict handling.
- [ ] Change log and failure alerts by email.

## 10. Solutions Engineer

**PAYDEMO, Payment Integration Sandbox** (React , Node.js , Paystack , Stripe)
- [ ] Working checkout examples for Paystack and Stripe in test mode, with webhook handling and a log of every event.
- [ ] Step-by-step integration guide written for a client developer.

**APIPORTAL, Interactive API Documentation** (Next.js , OpenAPI , Swagger UI)
- [ ] Developer portal with quick-start guides, code samples in several languages and a try-it console.
- [ ] API key sign-up and a changelog page.

**HOOKCATCHER, Webhook Inspector** (Node.js , Socket.io , Redis)
- [ ] Generates a unique URL and shows incoming webhook requests live, with headers and body.
- [ ] Replay a request to another endpoint and keep a short history.

## 11. Cloud Application Developer

**PHOTOVAULT, Image Upload and Processing** (AWS S3 , AWS Lambda , Node.js , DynamoDB)
- [ ] Uploads go to S3 and trigger a Lambda function that creates thumbnails and stores metadata in DynamoDB.
- [ ] Presigned URLs, size limits and cleanup rules.

**CRONHUB, Serverless Scheduled Tasks** (AWS Lambda , EventBridge , Node.js)
- [ ] Define scheduled jobs (reminders, reports, cleanups) that run as Lambda functions, with run history and failure alerts.
- [ ] Infrastructure documented step by step in the README.

**STATICSHIP, Static Site Hosting Pipeline** (AWS S3 , CloudFront , GitHub Actions)
- [ ] Builds a site on every push and deploys it to S3 behind CloudFront with HTTPS and cache invalidation.
- [ ] Preview deployments for pull requests.

## 12. React Native Developer

**GYMLOG, Offline-First Workout Tracker** (React Native , Expo , SQLite , Supabase)
- [ ] Log workouts and exercises with local SQLite storage that syncs to Supabase when the phone is back online.
- [ ] Progress charts and rest timers that keep running in the background.

**PLANTCARE, Plant Reminder App** (React Native , Expo Notifications , TypeScript)
- [ ] Add plants with photos and watering schedules, and get local push notifications when care is due.
- [ ] Calendar view and swipe actions to mark tasks as done.

**SCANMENU, QR Menu Scanner** (React Native , Expo Camera , Node.js)
- [ ] Scans a restaurant QR code, loads the menu from an API and builds an order list to show to staff.
- [ ] Saved restaurants and a cached menu for poor connections.
