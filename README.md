# Iron Verse Gym - Full Stack Next.js Platform

A modern, production-ready gym management and lead capture website built with **Next.js 14**, **Tailwind CSS**, and **MongoDB**. Specially tailored for Indian local gyms with manual UPI/Google Pay integration.

## 🚀 Features

### 1. Modern Frontend
- Dark mode by default, premium neon UI.
- Fully responsive design.
- Framer motion micro-animations for an engaging UX.

### 2. Custom UPI Integration
- Built specifically for local business scenarios where Stripe/Razorpay is overkill.
- Collects user details (Name, WhatsApp, Goal) and **12-digit UTR Transaction ID** after a QR code scan.
- Auto-emails the gym owner (via Resend) for manual verification.

### 3. Admin Dashboard (`/admin`)
- Secure backend login.
- **Applicant Pipeline:** View all new leads and their UTR numbers.
- **Dynamic CMS:** Edit packages, prices, and features directly from the dashboard (updates the frontend instantly).
- **Class Scheduling:** Create upcoming classes (e.g. Zumba, CrossFit) and set capacity limits.

### 4. Member Portal (`/dashboard`)
- **One-Click Approval:** Admins can click "Approve" on an applicant to auto-generate a secure password.
- **Member Login:** Users log in using their phone number and generated password.
- **Self-Service:** Members can view their remaining membership days and book seats for upcoming gym classes.

---

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Framer Motion
- **Database:** MongoDB + Mongoose
- **Authentication:** Custom JWT (jose + bcryptjs)
- **Email:** Resend API

---

## 💻 Getting Started

### 1. Prerequisites
- Node.js >= 18
- MongoDB Database (Atlas or Local)

### 2. Installation
```bash
git clone https://github.com/your-username/gym-website.git
cd gym-website
npm install
```

### 3. Environment Variables
Copy the example environment file and fill in your details:
```bash
cp .env.example .env
```
_Make sure to set your MongoDB URI and a secure `ADMIN_SECRET`!_

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 📱 QR Code Setup
To set up your Google Pay / PhonePe QR code:
1. Upload your actual QR code image to the `public/` directory.
2. Update the image reference inside `components/ui/UPICheckoutModal.tsx`.

## 🔒 Security Notes
- The default setup uses HTTP-only cookies for both Admin and Member sessions.
- Passwords for members are hashed using `bcryptjs`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
