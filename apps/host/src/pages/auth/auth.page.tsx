import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoginForm } from "../../features/auth/ui/login.form";
import { RegisterForm } from "../../features/auth/ui/register.form";
import { ForgotForm } from "../../features/auth/ui/forgot.form";

type AuthMode = "login" | "register" | "forgot";

/**
 * Enterprise-grade, mobile-first Authentication Page component.
 * Serves as the central state-machine orchestration layer for guest flows.
 */
export const AuthPage = () => {
  const [mode, setMode] = useState<AuthMode>("login");

  // Dynamic text dictionary mapping layout content configuration parameters based on mode
  const contentMap = {
    login: {
      title: "Welcome Back",
      subtitle: "Sign in to access your unique handmade marketplace workspace.",
    },
    register: {
      title: "Create Account",
      subtitle:
        "Join our global community of custom creators and design lovers.",
    },
    forgot: {
      title: "Reset Password",
      subtitle:
        "Enter your email address and we will dispatch recovery instructions.",
    },
  };

  return (
    /* Placed inside a full-screen dynamic viewport container wrapper with iOS safe-area guards */
    <div className="min-h-dvh w-full bg-brand-50 mobile-safe-area flex flex-col justify-center items-center p-4">
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="w-full max-w-md bg-white rounded-card border border-brand-200 shadow-touch p-8 relative overflow-hidden"
      >
        {/* Universal craft accent bar using our core brand color tokens */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-brand-600 via-brand-500 to-brand-900" />

        {/* Header Metadata block morphing natively across mode adjustments */}
        <motion.div layout className="text-center space-y-2 mb-8">
          <motion.h1
            key={`${mode}-title`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-semibold tracking-tight text-stone-900"
          >
            {contentMap[mode].title}
          </motion.h1>
          <motion.p
            key={`${mode}-subtitle`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-stone-500 max-w-xs mx-auto text-balance"
          >
            {contentMap[mode].subtitle}
          </motion.p>
        </motion.div>

        {/* Step-by-step form mounting slots managed via layout and crossfade streams */}
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {mode === "login" && (
              <motion.div
                key="login-slot"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.18 }}
              >
                <LoginForm onSwitchMode={(target) => setMode(target)} />
              </motion.div>
            )}

            {mode === "register" && (
              <motion.div
                key="register-slot"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.18 }}
              >
                <RegisterForm onSwitchMode={() => setMode("login")} />
              </motion.div>
            )}

            {mode === "forgot" && (
              <motion.div
                key="forgot-slot"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.18 }}
              >
                <ForgotForm onSwitchMode={() => setMode("login")} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
