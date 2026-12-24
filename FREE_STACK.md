# Free Stack Substitutions

These are personal portfolio projects, so every service must be **free with no credit card and no paid domain**. Where the plan names a paid service, use the free equivalent below and keep the same architecture. Each README gets a short "Production mapping" note naming the original service (for example "S3 in production; Supabase Storage here, which is S3-compatible").

Keep connections simple: one env var per service, a single small adapter module per integration, and a local or in-memory fallback so the app runs and the tests pass with no keys at all.

| Plan says | Use instead (free) | Env var | Local fallback for dev and tests |
|---|---|---|---|
| PostgreSQL | Supabase Postgres (shared project, own schema) | `DATABASE_URL` | pg-mem (Node) / SQLite in-memory or skip-marked tests (Python) |
| Redis | Upstash Redis free tier | `REDIS_URL` | ioredis-mock / in-memory map |
| BullMQ | BullMQ on Upstash (`maxRetriesPerRequest: null`) | `REDIS_URL` | ioredis-mock in tests |
| AWS S3 | Supabase Storage (signed upload and download URLs) | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | local-disk storage adapter |
| AWS Lambda | Supabase Edge Functions (Deno) or a plain Node handler, with the handler logic in a pure tested module | same | call the handler directly |
| EventBridge schedules | Supabase `pg_cron` + `pg_net` calling the function, or GitHub Actions `schedule:` | same | node-cron in-process |
| DynamoDB | Postgres table in the app's schema | `DATABASE_URL` | pg-mem |
| CloudFront + S3 hosting | Cloudflare Pages (free `*.pages.dev`, HTTPS, PR preview URLs) or GitHub Pages | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (GitHub secrets) | `npx serve dist` |
| SendGrid / transactional email | Gmail SMTP via nodemailer (Python: `smtplib`) with an App Password | `GMAIL_USER`, `GMAIL_APP_PASSWORD` | log the email to the console and a local outbox file |
| Gmail API | Gmail API with a free Google Cloud OAuth client (test-user mode) | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | fixture mailbox JSON |
| Google Sheets API | Sheets API with a free service account | `GOOGLE_SERVICE_ACCOUNT_JSON`, `SHEET_ID` | in-memory sheet adapter |
| Telegram Bot API | Telegram bot from @BotFather (free) | `TELEGRAM_BOT_TOKEN` | console transport |
| RabbitMQ | CloudAMQP free plan, plus docker-compose for local use | `AMQP_URL` | in-memory event bus with the same interface |
| MongoDB | MongoDB Atlas free M0 | `MONGODB_URI` | mongodb-memory-server |
| MySQL (MigrateKit) | Any free MySQL if the user adds one later; Postgres is the primary demo | `MYSQL_URL` | dialect unit tests, integration test skipped |
| Cloudinary | Cloudinary free plan | `CLOUDINARY_URL` | serve local optimised images |
| Stripe / Paystack | Test mode (free, no card) | `STRIPE_SECRET_KEY`, `PAYSTACK_SECRET_KEY` | mock provider that emits signed fake webhooks |
| News API | Hacker News Algolia API (no key) | none | recorded fixtures |
| Hosting | Vercel / Netlify / Cloudflare Pages for front ends, Render free web services for Node/Python APIs, Expo Go / EAS free for mobile | none | localhost |
