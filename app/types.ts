/**
 * TypeScript types for Smart Garbage Driver App
 */

export type ScreenName = "Login" | "Dashboard" | "Alerts";

export interface Activity {
  time: string;
  type: "start" | "stop" | "sync";
  text: string;
}

export interface Alert {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "critical";
}

export interface LoginProps {
  onLogin?: () => void;
}
