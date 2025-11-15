# FlowMate - AI-Powered Workflow Automation SaaS

A micro SaaS application for AI-powered task automation and workflow orchestration targeted at small businesses.

## Features

- 🎨 **Drag-and-Drop Workflow Builder** - Visual interface using React Flow
- 🔐 **Authentication** - NextAuth.js with Google OAuth and email/password
- 💳 **Subscription Management** - Stripe integration with tiered plans
- 📊 **Analytics Dashboard** - Real-time workflow performance tracking
- 🔔 **Multi-Channel Notifications** - Email (Resend), SMS (Twilio), WhatsApp
- 🔌 **Integrations** - WhatsApp Business API, Razorpay, Google Workspace
- 👥 **Team Management** - Role-based access control (RBAC)
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components:** Shadcn/ui, Radix UI
- **Workflow Builder:** React Flow
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **Email:** Resend
- **SMS:** Twilio
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- API keys for integrations (see `.env.example`)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd saaswebsite
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys and database URL.

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── (dashboard)/        # Dashboard pages
│   │   ├── dashboard/
│   │   ├── workflows/
│   │   └── layout.tsx
│   ├── api/                # API routes
│   │   ├── auth/
│   │   ├── workflows/
│   │   └── stripe/
│   ├── auth/               # Auth pages
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── dashboard/          # Dashboard components
│   └── workflow/           # Workflow builder components
├── lib/
│   ├── integrations/       # Integration modules
│   ├── workflow-engine.ts  # Workflow execution engine
│   └── prisma.ts
├── prisma/
│   └── schema.prisma       # Database schema
└── types/
```

## Subscription Tiers

### Free Tier
- 3 workflows
- 100 executions/month
- 5 steps per workflow
- 2 integrations
- 500 emails/month

### Professional ($99/month)
- 50 workflows
- 10,000 executions/month
- 50 steps per workflow
- 15 integrations
- 50,000 emails/month
- 1,000 SMS/month
- 1,000 WhatsApp messages/month

### Enterprise ($299/month)
- Unlimited workflows
- Unlimited executions
- Unlimited steps
- All integrations
- Unlimited notifications

## Integrations

### Email (Resend)
- Automated email notifications
- Customizable templates

### SMS (Twilio)
- SMS notifications
- Scheduled reminders

### WhatsApp (Business API)
- WhatsApp message automation
- Rich media support

### Razorpay
- Payment processing
- Subscription management

### Google Workspace
- Calendar integration
- Gmail automation
- Drive access

## Development

### Database Migrations

```bash
npx prisma migrate dev --name migration_name
```

### Type Generation

```bash
npx prisma generate
```

### Build for Production

```bash
npm run build
npm start
```

## Environment Variables

See `.env.example` for all required environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - NextAuth secret key
- `GOOGLE_CLIENT_ID/SECRET` - Google OAuth credentials
- `STRIPE_SECRET_KEY` - Stripe API key
- `RESEND_API_KEY` - Email service key
- `TWILIO_*` - SMS service credentials
- `WHATSAPP_*` - WhatsApp Business API credentials

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database Setup

Use a managed PostgreSQL service:
- Supabase (recommended for free tier)
- Railway
- Neon
- AWS RDS

## License

MIT

## Support

For support, email support@flowmate.app or join our Slack community.
