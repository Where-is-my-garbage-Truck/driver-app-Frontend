🚛 Smart Garbage Driver App
A real-time driver tracking & route-monitoring mobile app built with Expo + React Native + Expo Router

The Smart Garbage Driver App is designed for municipal corporations to monitor garbage truck movement, driver duty status, and daily collection activity.
Drivers can start/stop trips, sync location data, receive alerts, and maintain accurate route coverage records.

📱 Features
✅ Driver Authentication

Phone number login

OTP simulation

Fast & simple UI

Remembers authenticated session

🚛 Trip Tracking

Start/Stop trip tracking

Live location collection

Offline queue (if network is down)

Auto-sync when back online

Location count statistics

📊 Dashboard Overview

Network & battery status

Total locations captured

Offline queue count

Recent activity timeline

Syncing indicator

🔔 Driver Alerts

Daily start time reminder

Sync completion notification

Custom alerts (future plans)

🌐 Expo Router Navigation

Login screen

Secure routed dashboard

Bottom tab navigation (Dashboard + Alerts)

📂 Project Structure
driver-app/
 ┣ app/
 │ ┣ _layout.tsx
 │ ┣ index.tsx              # Login screen
 │ ┣ (tabs)/
 │ │ ┣ _layout.tsx         # Bottom tabs
 │ │ ┣ dashboard.tsx       # Driver dashboard
 │ │ ┗ alerts.tsx          # Alerts screen
 ┣ constants.ts
 ┣ types.ts
 ┣ package.json
 ┣ .gitignore
 ┗ README.md

🛠️ Tech Stack

React Native (Expo)

Expo Router

TypeScript

Lucide Icons / Material Icons

React Native Safe Area Context

📦 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/smart-garbage-driver-app.git
cd smart-garbage-driver-app

2️⃣ Install dependencies
npm install

3️⃣ Run the Expo app
npx expo start


Scan the QR code with your mobile using the Expo Go app.

🔑 Environment Variables

This project currently does not require backend API credentials, but in the future you can create:

.env
 ├─ API_BASE_URL=
 ├─ OTP_SERVICE_KEY=


Note: The .env file is automatically ignored via .gitignore.

📘 Screenshots (Add later)

You may add:

Login Screen

Dashboard

Alerts

Trip Start/Stop Button

🧩 Future Enhancements

Real OTP via backend

Real-time GPS WebSocket streaming

Driver attendance & shift logs

Zone auto-detection

Push notifications

Background location tracking (Expo EAS Build)

Offline-first caching

Kannada / Hindi multilingual support

Driver performance analytics

🧠 Developer Notes

This project is configured with:

✔ Expo Router v3
✔ TypeScript for all screens
✔ Clean folder structure
✔ Modular constants & theme
✔ Prebuilt .gitignore
✔ Ready for backend integration

🤝 Contributing

Pull requests are welcome.
Follow the project's ESLint + Prettier formatting.