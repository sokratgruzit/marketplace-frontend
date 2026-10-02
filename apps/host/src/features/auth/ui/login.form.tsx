import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useLogin } from "@marketplace-frontend/api";
import { setSession } from "../../../app/store/auth.slice";
import { loginSchema, LoginSchemaInput } from "../model/auth.validator";
import { motion } from "framer-motion";

// Clean Text Layer Dictionary Pattern - Russian layout with clear English technical keys
const DICTIONARY = {
  labels: {
    email: "Электронная почта",
    password: "Пароль",
    forgotPassword: "Забыли пароль?",
    submitDefault: "Войти в систему",
    submitPending: "Авторизация...",
    noAccountPrompt: "Ещё нет аккаунта?",
    createAccount: "Создать профиль",
  },
  placeholders: {
    email: "name@example.com",
    password: "••••••••",
  },
  messages: {
    errorFallback:
      "Ошибка авторизации. Пожалуйста, проверьте корректность учетных данных.",
  },
};

interface LoginFormProps {
  onSwitchMode: (mode: "register" | "forgot") => void;
}

export const LoginForm = ({ onSwitchMode }: LoginFormProps) => {
  const dispatch = useDispatch();

  // React Hook Form initialization bound to our strict Zod blueprint
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate: login, isPending, error: apiError } = useLogin();

  const onSubmit = (values: LoginSchemaInput) => {
    login(values, {
      onSuccess: (response) => {
        if (response.token && response.user) {
          dispatch(
            setSession({
              token: response.token,
              role: response.user.role,
            }),
          );
        }
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Email Input Field */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="text-xs font-medium text-brand-900 tracking-wide uppercase"
        >
          {DICTIONARY.labels.email}
        </label>
        <input
          id="email"
          type="email"
          disabled={isPending}
          placeholder={DICTIONARY.placeholders.email}
          {...register("email")}
          /* text-base globally prevents standard auto-zoom behaviors on target devices */
          className="w-full px-4 py-3 rounded-input border border-brand-200 bg-brand-100/30 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors disabled:opacity-60"
        />
        {errors.email && (
          <p className="text-xs text-red-600 font-medium pl-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password Input Field */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label
            htmlFor="password"
            className="text-xs font-medium text-brand-900 tracking-wide uppercase"
          >
            {DICTIONARY.labels.password}
          </label>
          <button
            type="button"
            onClick={() => onSwitchMode("forgot")}
            className="text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors focus:outline-none"
          >
            {DICTIONARY.labels.forgotPassword}
          </button>
        </div>
        <input
          id="password"
          type="password"
          disabled={isPending}
          placeholder={DICTIONARY.placeholders.password}
          {...register("password")}
          className="w-full px-4 py-3 rounded-input border border-brand-200 bg-brand-100/30 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors disabled:opacity-60"
        />
        {errors.password && (
          <p className="text-xs text-red-600 font-medium pl-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Backend / Network Async Error Presentation Node */}
      {apiError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3.5 rounded-input bg-red-50 border border-red-100 text-xs text-red-600 font-medium"
        >
          {apiError.message || DICTIONARY.messages.errorFallback}
        </motion.div>
      )}

      {/* Touch-optimized GPU Animated Submission Target */}
      <motion.button
        type="submit"
        disabled={isPending}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3.5 px-4 bg-stone-950 text-white font-medium rounded-input hover:bg-stone-900 transition-colors focus:outline-none shadow-sm text-sm tracking-wide disabled:opacity-60"
      >
        {isPending
          ? DICTIONARY.labels.submitPending
          : DICTIONARY.labels.submitDefault}
      </motion.button>

      {/* Global Mode Alternation Trigger */}
      <div className="text-center pt-2">
        <p className="text-xs text-stone-500">
          {DICTIONARY.labels.noAccountPrompt}{" "}
          <button
            type="button"
            onClick={() => onSwitchMode("register")}
            className="font-medium text-brand-500 hover:text-brand-600 transition-colors focus:outline-none"
          >
            {DICTIONARY.labels.createAccount}
          </button>
        </p>
      </div>
    </form>
  );
};
