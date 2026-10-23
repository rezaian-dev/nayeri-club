// ⚡ Capacitor configuration for the Android app.
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "ir.nayeri.clubapp",
  appName: "نیر‌ی کلاب",
  webDir: "dist",
  android: {
    // 🔒 Cleartext HTTP is refused. The API must be served over HTTPS in production.
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      // 🎯 The web layer hides the native splash once React is ready, for a seamless hand-over.
      launchAutoHide: false,
      backgroundColor: "#06070b",
      androidSplashResourceName: "splash",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
  },
};

export default config;
