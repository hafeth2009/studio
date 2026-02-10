# Al-Injaz ERP System (نظام الإنجاز)

This is a comprehensive Enterprise Resource Planning (ERP) system designed for contracting companies, with a focus on managing projects for clients like the Saudi Electricity Company (SEC). It provides a unified platform to manage employees, projects, inventory, safety, quality, and more.

## ✨ Features

- **Dashboard:** An overview of key statistics, alerts for expiring documents, and recent activities.
- **Employee Affairs:** Manage employee profiles, attendance, evaluations, departments, teams, and job titles.
- **Measurements & Contracts:** Track project measurements, material distribution, and unified contracts.
- **Financials:** Handle financial extracts, purchases, and sales.
- **Emergency Failures:** Manage and track emergency failure reports and programs.
- **Inventory Management:** Oversee warehouse stock, material movements, returns, transfers, and stocktaking.
- **HSE & Quality:** Log and manage Health, Safety & Environment (HSE) incidents, near misses, work permits, and quality reports.
- **Settings:** Configure company information, user permissions, and application-level settings like themes and languages.
- **Bilingual Support:** Full support for both English and Arabic, with a right-to-left (RTL) layout for Arabic.
- **Authentication:** Secure user authentication and role-based access control (Admin/User).

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Backend & Database:** [Firebase](https://firebase.google.com/) (Firestore, Authentication, Storage)
- **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Form Management:** [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v20 or later recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/hafeth2009/erp-1.git
    cd erp-1
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Firebase Configuration:**
    The project is pre-configured to connect to a Firebase project. The configuration details are located in `src/firebase/config.ts`. For local development, no additional setup is required to run the application.

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Lints the codebase using Next.js's built-in ESLint configuration.
