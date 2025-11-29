/**
 * App constants and translations for Smart Driver App
 */

export const TRANSLATIONS = {
  en: {
    // Auth
    appName: "Smart Garbage Driver App",
    registerTitle: "Driver Registration",
    phoneLabel: "Phone Number",
    phonePlaceholder: "98765 43210",
    otpLabel: "Enter Verification Code",
    otpPlaceholder: "0000",
    getOtpButton: "Get OTP",
    loginButton: "Login",
    changePhoneButton: "Change phone number",

    // Dashboard
    home: "Home",
    status: "Status",
    tracking: "TRACKING",
    stopped: "STOPPED",
    startTrip: "START TRIP",
    stopTrip: "STOP TRIP",
    syncing: "Syncing...",
    network: "Network",
    good: "Good",
    battery: "Battery",
    locations: "Locations",
    offlineQueue: "Offline Queue",
    recentActivity: "Recent Activity",
    tripStarted: "Trip Started",
    tripStopped: "Trip Stopped",
    tapToStart: "Tap above to start tracking",

    // Alerts
    alerts: "Alerts",
    dailyStartTime: "Daily Start Time",
    startBy8AM: "Please start your route by 08:00 AM",
    syncComplete: "Sync Complete",
    syncMessage: "All offline locations have been synced.",
    today: "Today",
    yesterday: "Yesterday",
    minsAgo: (mins: number) => `${mins} mins ago`,

    // Footer
    poweredBy: "Powered by Karnataka Municipal Corporation",
    appVersion: "Smart Garbage Management System v1.0",
  },

  kn: {
    // Kannada
    appName: "ಸ್ಮಾರ್ಟ್ ಚಾಲಕ ಅಪ್ಲಿಕೇಷನ್",
    registerTitle: "ಚಾಲಕರ ನೋಂದಣಿ",
    phoneLabel: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    phonePlaceholder: "98765 43210",
    otpLabel: "OTP ನಮೂದಿಸಿ",
    otpPlaceholder: "0000",
    getOtpButton: "OTP ಪಡೆಯಿರಿ",
    loginButton: "ಲಾಗಿನ್",
    changePhoneButton: "ದೂರವಾಣಿ ಬದಲಾಯಿಸಿ",

    home: "ಮುಖಪುಟ",
    status: "ಸ್ಥಿತಿ",
    tracking: "ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ",
    stopped: "ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    startTrip: "ಪ್ರವಾಸ ಪ್ರಾರಂಭಿಸಿ",
    stopTrip: "ಪ್ರವಾಸ ನಿಲ್ಲಿಸಿ",
    syncing: "ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...",
    network: "ನೆಟ್‌ವರ್ಕ್",
    good: "ಉತ್ತಮ",
    battery: "ಬ್ಯಾಟರಿ",
    locations: "ಸ್ಥಳಗಳು",
    offlineQueue: "ಆಫ್‌ಲೈನ್ ಸರದಿ",
    recentActivity: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ",
    tripStarted: "ಪ್ರವಾಸ ಪ್ರಾರಂಭವಾಯಿತು",
    tripStopped: "ಪ್ರವಾಸ ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    tapToStart: "ಪ್ರವಾಸ ಪ್ರಾರಂಭಿಸಲು ಮೇಲೆ ತಟ್ಟಿ",

    alerts: "ಎಚ್ಚರಿಕೆಗಳು",
    poweredBy: "ಕರ್ನಾಟಕ ಪುರಸಭೆ ನಿಗಮ",
    appVersion: "ಸ್ಮಾರ್ಟ್ ಕಸ ನಿರ್ವಹಣೆ ವ್ಯವಸ್ಥೆ v1.0",
  },
} as const;

export type Language = keyof typeof TRANSLATIONS;

/* Theme Colors */
export const COLORS = {
  primary: "#2ECC71",
  background: "#F5F5F5",
  card: "#FFFFFF",
  border: "#E5E5E5",
  text: {
    primary: "#111",
    secondary: "#333",
    muted: "#666",
    light: "#999",
  },
  status: {
    success: "#16A34A",
    error: "#EF4444",
    warning: "#F59E0B",
    info: "#3B82F6",
  },
  icon: {
    blue: "#2563EB",
    green: "#16A34A",
    purple: "#9333EA",
  },
} as const;

/* Sizes */
export const SIZES = {
  borderRadius: 12,
  paddingSmall: 8,
  padding: 16,
  paddingLarge: 20,
  iconSmall: 20,
  iconMedium: 24,
  mainButtonSize: 240,
} as const;
