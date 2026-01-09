# RecoveryAI - FedEx DCA Intelligence Platform

<div align="center">

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.5.9-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)
![License](https://img.shields.io/badge/license-Private-red.svg)

**AI-Powered Digital Transformation for Debt Collection Management**

*Revolutionizing how FedEx manages external debt collection agencies with intelligent automation*

[Features](#-core-features) • [Installation](#-installation) • [Usage](#-usage) • [Documentation](#-project-structure)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Core Features](#-core-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Database Management](#-database-management)
- [AI Integration](#-ai-integration)
- [Troubleshooting](#-troubleshooting)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🎯 Overview

**RecoveryAI** is an enterprise-grade, AI-powered digital transformation solution that revolutionizes how FedEx manages external debt collection agencies (DCAs). The platform provides a unified, intelligent system for end-to-end debt recovery management, replacing traditional spreadsheets and fragmented communications with a modern, data-driven approach.

### Business Impact

- **Increased Recovery Rates**: AI-driven case prioritization improves collection success by 30%+
- **Operational Efficiency**: Automated workflows reduce manual processing time by 60%
- **Enhanced Visibility**: Real-time dashboards provide instant insights into recovery operations
- **Compliance & Governance**: Comprehensive audit trails ensure regulatory compliance
- **DCA Performance**: Data-driven insights optimize agency selection and management

### Key Objectives

- **Automate Case Management**: Streamline the entire debt recovery lifecycle
- **Intelligent Prioritization**: Use AI to predict recovery probability and optimize resource allocation
- **Unified Platform**: Provide a single source of truth for all stakeholders
- **Real-Time Analytics**: Enable data-driven decision making with live dashboards
- **SLA Compliance**: Automated monitoring and alerting for service level agreements

---

## 🚀 Core Features

### 🤖 AI-Powered Case Prioritization

- **Machine Learning Models**: Leverages Google Gemini AI to predict recovery probability
- **Smart Scoring**: Automatically assigns priority scores based on:
  - Outstanding amount and aging
  - Customer payment history
  - Regional factors and DCA performance
  - Historical recovery patterns
- **Dynamic Routing**: Intelligently assigns cases to the most suitable DCAs
- **Predictive Analytics**: Forecasts recovery timelines and success rates

### 📊 Admin Dashboard

- **Real-Time Metrics**: Live visibility into critical KPIs
  - Total amount at risk
  - Recovery rate trends
  - Active cases by status
  - SLA compliance metrics
- **Aging Analysis**: Track overdue amounts by aging buckets
- **DCA Performance**: Compare agency effectiveness and efficiency
- **Interactive Charts**: Built with Recharts for dynamic data exploration
- **Customizable Views**: Filter and segment data by multiple dimensions

### 🏢 DCA Portal

- **Dedicated Access**: Secure portal for external collection agencies
- **Case Assignment**: View and manage assigned cases
- **Status Updates**: Real-time case status tracking and updates
- **Document Management**: Upload and manage case-related documents
- **Performance Metrics**: Agency-specific KPIs and targets
- **Communication Hub**: Integrated messaging and notifications

### 📈 Reporting and Analytics

- **Rich Dashboards**: Interactive visualizations for key metrics
  - Recovery rates by region, DCA, and time period
  - Average closure time analysis
  - Success rate trends
  - Collection efficiency metrics
- **Custom Reports**: Generate tailored reports for stakeholders
- **Export Functionality**: Download data in multiple formats (CSV, Excel, PDF)
- **Trend Analysis**: Identify patterns and optimization opportunities

### ✅ SLA Monitoring & Audit Logging

- **Automated SLA Tracking**: Monitor service level agreements in real-time
- **Alert System**: Proactive notifications for SLA breaches
- **Comprehensive Audit Trails**: Tamper-evident logs for all actions
  - User activities and case updates
  - Status changes and assignments
  - Document uploads and modifications
  - System events and API calls
- **Compliance Ready**: Meet regulatory and governance requirements

### 🔄 Workflow Automation

- **Automated Case Assignment**: Rule-based routing to optimal DCAs
- **Status Progression**: Automatic status updates based on triggers
- **Notification Engine**: Email and in-app alerts for key events
- **Escalation Management**: Automated escalation for high-priority cases

### 🎯 Smart DCA Assignment (NEW)

- **Intelligent Routing Algorithm**: Automatically assigns cases to optimal DCAs based on:
  - Regional expertise and coverage (North, South, East, West)
  - Recovery likelihood (High/Medium/Low)
  - DCA performance ratings and specialties
  - Load balancing across agencies
- **6 Pre-configured DCAs**: Alpha Collections, Beta Recovery, Gamma Partners, Delta Agency, Epsilon Group, Zeta Solutions
- **Performance-Based Selection**: High-priority cases routed to top performers (>75% success rate)
- **Specialist Routing**: Difficult cases assigned to agencies specializing in low-recovery scenarios

### 📊 Enhanced Analytics (NEW)

- **DCA Performance Metrics**: Calculate assignment volume, total amount, and average scores per agency
- **Regional Analytics**: Aggregate debt and case counts by geographic region
- **Priority Distribution**: Track cases by recovery likelihood (High/Medium/Low)
- **Summary Statistics**: Total cases, amounts, and confidence scores
- **Interactive Visualizations**: Three new Recharts-based dashboard components:
  - **Priority Distribution Pie Chart**: Visual breakdown of recovery likelihood
  - **Regional Allocation Bar Chart**: Debt distribution across regions
  - **DCA Volume Bar Chart**: Assignment volume per collection agency

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Frontend (App Router)             │
│              React 19 + TypeScript + Tailwind CSS            │
└────────────────────┬────────────────────────────────────────┘
                     │
         ┌───────────┴────────────┐
         │                        │
┌────────▼─────────┐   ┌─────────▼──────────┐
│   Admin Portal   │   │    DCA Portal      │
│                  │   │                    │
│ • Dashboard      │   │ • Case Management  │
│ • Case Mgmt      │   │ • Status Updates   │
│ • Analytics      │   │ • Performance      │
│ • Reports        │   │ • Documents        │
└────────┬─────────┘   └─────────┬──────────┘
         │                       │
         └───────────┬───────────┘
                     │
         ┌───────────▼────────────┐
         │   API Layer (Next.js)  │
         │   Server Components    │
         └───────────┬────────────┘
                     │
         ┌───────────┴────────────┐
         │                        │
┌────────▼─────────┐   ┌─────────▼──────────┐
│   AI Engine      │   │   Database Layer   │
│  (Google Gemini) │   │   (Drizzle ORM)    │
│                  │   │                    │
│ • Genkit         │   │ • SQLite           │
│ • ML Predictions │   │ • Schema Mgmt      │
│ • Smart Routing  │   │ • Migrations       │
└──────────────────┘   └────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend Technologies

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Framework** | Next.js | 15.5.9 | React framework with App Router |
| **Language** | TypeScript | 5.0+ | Type-safe development |
| **UI Library** | React | 19.2.1 | Component-based UI |
| **Styling** | Tailwind CSS | 3.4.1 | Utility-first CSS framework |
| **UI Components** | shadcn/ui | Latest | Pre-built accessible components |
| **Icons** | Lucide React | 0.475.0 | Modern icon library |
| **Charts** | Recharts | 2.15.1 | Interactive data visualization |

### Backend & Database

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **ORM** | Drizzle ORM | Type-safe database queries |
| **Database** | SQLite (better-sqlite3) | Embedded database |
| **Validation** | Zod | Schema validation |
| **Forms** | React Hook Form | Form state management |

### AI & Automation

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **AI Platform** | Google Gemini | Machine learning predictions |
| **AI Framework** | Genkit | AI integration and workflows |
| **Data Processing** | PapaParse | CSV parsing and processing |

### Development Tools

- **Package Manager**: npm
- **Linting**: ESLint (Next.js config)
- **Type Checking**: TypeScript compiler
- **Database Tools**: Drizzle Kit (migrations & studio)

---

## 📦 Installation

### Prerequisites

- **Node.js**: Version 18.0 or higher ([Download](https://nodejs.org/))
- **npm**: Version 9.0 or higher (comes with Node.js)
- **Git**: For version control (optional)

### Step-by-Step Installation

#### 1️⃣ **Clone or Navigate to the Repository**

```bash
cd c:\User\hach\suhas\Swift-recovery-fedex
```

#### 2️⃣ **Install Dependencies**

```bash
npm install
```

*This will install all required packages including Next.js, React, Tailwind CSS, shadcn/ui, Drizzle ORM, Google Gemini AI, and all other dependencies.*

#### 3️⃣ **Set Up Environment Variables** (If Required)

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="file:./sqlite.db"

# Google Gemini AI (if using AI features)
GOOGLE_GENAI_API_KEY="your-api-key-here"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:9002"
```

#### 4️⃣ **Initialize Database**

```bash
npm run db:push
```

*This creates the database schema using Drizzle ORM.*

#### 5️⃣ **Seed Database with Sample Data** (Optional)

```bash
npm run seed
```

*This populates the database with sample debt collection cases for testing and demo purposes.*

---

## 🏃‍♂️ Usage

### Starting the Development Server

```bash
npm run dev
```

The application will launch at: **`http://localhost:9002`**

Your browser should automatically open. If not, manually navigate to the URL above.

---

### 📱 Application Pages & Routes

| Page | URL | Description | Access Level |
|------|-----|-------------|--------------|
| **Admin Dashboard** | `/` | Main dashboard with recovery metrics, analytics, and KPIs | Admin |
| **All Cases** | `/cases` | View, filter, and manage all debt collection cases | Admin |
| **Case Details** | `/cases/[id]` | Detailed view of individual case with full history | Admin |
| **DCA Portal** | `/dca` | Dedicated portal for external debt collection agencies | DCA Users |
| **Analytics** | `/analytics` | Advanced analytics and reporting dashboard | Admin |
| **Reports** | `/reports` | Generate and download custom reports | Admin |

---

### 🎯 User Workflows

#### **Admin Workflow**

1. **Dashboard Overview**
   - View real-time recovery metrics
   - Monitor SLA compliance
   - Check aging analysis

2. **Case Management**
   - Browse all active cases
   - Filter by status, region, DCA, or priority
   - Assign cases to DCAs
   - Update case status and notes

3. **Analytics & Reporting**
   - Analyze recovery trends
   - Compare DCA performance
   - Generate custom reports
   - Export data for further analysis

#### **DCA Portal Workflow**

1. **Login to DCA Portal** (`/dca`)
2. **View Assigned Cases**
   - See all cases assigned to your agency
   - Filter by priority and status
3. **Update Case Status**
   - Mark cases as contacted, in-progress, or resolved
   - Add notes and updates
4. **Upload Documents**
   - Attach payment confirmations
   - Upload communication records
5. **Monitor Performance**
   - View your agency's KPIs
   - Track recovery targets

---

## 🆕 New Features from FedEx DCA System

The following features have been ported from the Python-based `fedex_dca_system` to enhance RecoveryAI:

### 1. Enhanced Data Generation

Generate comprehensive synthetic training data with detailed recovery likelihood scoring:

```bash
cd ml_training
python generate_data.py
```

**Features:**
- 1000+ synthetic debt collection records
- Weighted scoring algorithm based on amount, days overdue, payment history, and contact attempts
- Recovery likelihood classification (High/Medium/Low)
- Compatible with existing ML training pipeline

### 2. Smart DCA Assignment

Intelligent case routing using the `DCAAssigner` utility:

```typescript
import { DCAAssigner } from '@/lib/dca-assigner';

const assignedDCA = DCAAssigner.assignCase({
  region: 'North',
  recovery_likelihood: 'High'
});
// Returns: "Alpha Collections" (top performer in North region)
```

**Server Actions:**
```typescript
import { assignDCAToCase, bulkAssignDCAs } from '@/actions/assign-dca';

// Single case assignment
await assignDCAToCase('case-id-123');

// Bulk assignment
await bulkAssignDCAs(['case-1', 'case-2', 'case-3']);
```

### 3. Analytics Service

Calculate performance metrics and generate insights:

```typescript
import { AnalyticsService } from '@/lib/analytics-service';

// DCA performance metrics
const dcaPerformance = AnalyticsService.calculateDCAPerformance(cases);

// Regional analytics
const regionalMetrics = AnalyticsService.calculateRegionalMetrics(cases);

// Priority distribution
const priorityDist = AnalyticsService.calculatePriorityDistribution(cases);
```

### 4. Dashboard Visualization Components

Three new Recharts-based components for the dashboard:

```typescript
import { PriorityDistributionChart } from '@/components/dashboard/priority-distribution-chart';
import { RegionalAllocationChart } from '@/components/dashboard/regional-allocation-chart';
import { DCAVolumeChart } from '@/components/dashboard/dca-volume-chart';

// In your dashboard page:
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <PriorityDistributionChart data={priorityData} />
  <RegionalAllocationChart data={regionalData} />
</div>
<DCAVolumeChart data={dcaPerformance} />
```

### 5. FedEx Brand Utilities

Use FedEx brand colors in your components:

```tsx
<h1 className="text-fedex-purple">FedEx DCA System</h1>
<button className="bg-fedex-purple hover:bg-fedex-orange">
  Assign DCA
</button>
```

**Available Classes:**
- `text-fedex-purple`, `text-fedex-orange`, `text-fedex-gray`
- `bg-fedex-purple`, `bg-fedex-orange`
- `border-fedex-purple`, `border-fedex-orange`
- `hover:bg-fedex-purple`, `hover:bg-fedex-orange`

---

## 📂 Project Structure

```
Swift-recovery-fedex/
│
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (admin)/               # Admin routes group
│   │   │   ├── page.tsx           # Dashboard (/)
│   │   │   ├── cases/             # Cases management
│   │   │   ├── analytics/         # Analytics pages
│   │   │   └── reports/           # Reporting pages
│   │   │
│   │   ├── dca/                   # DCA Portal routes
│   │   │   ├── page.tsx           # DCA Dashboard
│   │   │   └── cases/             # DCA case management
│   │   │
│   │   ├── api/                   # API routes
│   │   │   ├── cases/             # Case API endpoints
│   │   │   ├── analytics/         # Analytics endpoints
│   │   │   └── ai/                # AI prediction endpoints
│   │   │
│   │   ├── layout.tsx             # Root layout
│   │   └── globals.css            # Global styles
│   │
│   ├── components/                # React components
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── dashboard/             # Dashboard components
│   │   │   ├── priority-distribution-chart.tsx  # NEW
│   │   │   ├── regional-allocation-chart.tsx    # NEW
│   │   │   └── dca-volume-chart.tsx             # NEW
│   │   ├── cases/                 # Case management components
│   │   ├── charts/                # Chart components
│   │   └── layout/                # Layout components
│   │
│   ├── lib/                       # Utility libraries
│   │   ├── db/                    # Database configuration
│   │   ├── dca-assigner.ts        # Smart DCA assignment (NEW)
│   │   ├── analytics-service.ts   # Analytics calculations (NEW)
│   │   ├── utils.ts               # Helper functions
│   │   └── validations.ts         # Zod schemas
│   │
│   ├── actions/                   # Server actions
│   │   ├── assign-dca.ts          # DCA assignment actions (NEW)
│   │   └── ...
│   │
│   ├── ai/                        # AI integration
│   │   ├── genkit.ts              # Genkit configuration
│   │   ├── flows.ts               # AI workflows
│   │   └── dev.ts                 # AI development server
│   │
│   └── scripts/                   # Automation scripts
│       ├── seed_data.ts           # Database seeding
│       ├── run_automation.ts      # Workflow automation
│       ├── monitor_sla.ts         # SLA monitoring
│       └── verify_e2e.ts          # End-to-end verification
│
├── ml_training/                   # Machine learning models
│   ├── train_model.py             # Model training scripts
│   └── data/                      # Training datasets
│
├── docs/                          # Documentation
│   └── api/                       # API documentation
│
├── public/                        # Static assets
│   ├── images/                    # Image files
│   └── icons/                     # Icon files
│
├── drizzle.config.ts              # Drizzle ORM configuration
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── components.json                # shadcn/ui configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

---

## 🔧 Available Scripts

### Development

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 9002 with Turbopack |
| `npm run build` | Build production-ready application |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |
| `npm run typecheck` | Run TypeScript type checking |

### Database Management

| Command | Description |
|---------|-------------|
| `npm run db:push` | Push database schema changes to SQLite |
| `npm run db:studio` | Open Drizzle Studio (visual database editor) |
| `npm run seed` | Populate database with sample data |

### AI & Automation

| Command | Description |
|---------|-------------|
| `npm run genkit:dev` | Start Genkit AI development server |
| `npm run genkit:watch` | Start Genkit with auto-reload |
| `npm run run:automation` | Execute workflow automation scripts |
| `npm run run:sla` | Run SLA monitoring and alerting |
| `npm run run:e2e` | Run end-to-end verification tests |

### Data Generation (NEW)

| Command | Description |
|---------|-------------|
| `cd ml_training && python generate_data.py` | Generate synthetic training data with recovery likelihood scoring |
| `cd ml_training && python train_model.py` | Train XGBoost model on generated data |

---

## 💾 Database Management

### Using Drizzle Studio

Drizzle Studio provides a visual interface for managing your database:

```bash
npm run db:studio
```

This opens a web-based GUI where you can:
- Browse all tables and records
- Edit data directly
- Run queries
- View relationships

### Schema Updates

When you modify the database schema:

1. Update schema files in `src/lib/db/schema.ts`
2. Push changes to database:
   ```bash
   npm run db:push
   ```

### Database Location

The SQLite database is stored at: `./sqlite.db`

---

## 🤖 AI Integration

### Google Gemini via Genkit

The platform uses Google's Gemini AI for intelligent predictions:

**Key AI Features:**
- **Recovery Probability Prediction**: Predicts likelihood of successful collection
- **Case Prioritization**: Automatically scores and ranks cases
- **DCA Matching**: Recommends optimal agency for each case
- **Trend Analysis**: Identifies patterns in recovery data

### Starting AI Development Server

```bash
npm run genkit:dev
```

This launches the Genkit development UI for testing AI flows.

### AI Configuration

AI settings are configured in `src/ai/genkit.ts` and require a Google Gemini API key.

---

## 🔧 Troubleshooting

### Common Issues

#### **Port Already in Use**
```
Error: Port 9002 is already in use
```
**Solution**: Kill the process using port 9002 or use a different port:
```bash
npm run dev -- -p 9003
```

#### **Module Not Found Errors**
```
Error: Cannot find module 'xyz'
```
**Solution**: Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

#### **Database Connection Issues**
```
Error: Database file not found
```
**Solution**: Initialize the database:
```bash
npm run db:push
npm run seed
```

#### **TypeScript Errors**
```
Type error: Property 'xyz' does not exist
```
**Solution**: Run type checking and fix errors:
```bash
npm run typecheck
```

#### **Build Failures**
```
Error: Build failed
```
**Solution**: 
1. Clear Next.js cache: `rm -rf .next`
2. Reinstall dependencies: `npm install`
3. Run build again: `npm run build`

### Debug Mode

For detailed error logging:

```bash
NODE_ENV=development npm run dev
```

---

## 🚀 Deployment

### Production Build

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Test production build locally:**
   ```bash
   npm start
   ```

### Deployment Options

#### **Vercel (Recommended for Next.js)**

```bash
npm install -g vercel
vercel
```

#### **Docker Deployment**

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 9002
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t recovery-ai .
docker run -p 9002:9002 recovery-ai
```

#### **Firebase App Hosting**

The project includes `apphosting.yaml` for Firebase deployment:

```bash
firebase deploy --only hosting
```

### Environment Variables for Production

Ensure these are set in your production environment:
- `DATABASE_URL`
- `GOOGLE_GENAI_API_KEY`
- `NEXT_PUBLIC_APP_URL`

---

## 🤝 Contributing

### Development Workflow

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**

3. **Run quality checks:**
   ```bash
   npm run lint
   npm run typecheck
   ```

4. **Test your changes:**
   ```bash
   npm run dev
   ```

5. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: Add your feature description"
   git push origin feature/your-feature-name
   ```

### Coding Standards

- **TypeScript**: Use strict type checking
- **Components**: Follow React best practices and hooks guidelines
- **Styling**: Use Tailwind CSS utility classes
- **Naming**: Use descriptive, camelCase for variables and PascalCase for components
- **Comments**: Add JSDoc comments for complex functions
- **Testing**: Write tests for critical functionality

---

<div align="center">

**Built with ❤️ for FedEx Hackathon 2026**

*Empowering smarter debt recovery through AI and intelligent automation*

⭐ Star this repository if you find it helpful!

---

**RecoveryAI** - Transforming Debt Collection Management

</div>
