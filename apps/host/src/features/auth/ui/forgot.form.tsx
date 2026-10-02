import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForgotPassword } from "@marketplace-frontend/api";
import { forgotSchema, ForgotSchemaInput } from "../model/auth.validator";
import { motion } from "framer-motion";

// Clean Text Layer Dictionary Pattern - Russian layout with clear English technical keys
const DICTIONARY = {
  labels: {
    email: "Электронная почта",
    submitDefault: "Отправить инструкции",
    submitPending: "Отправка ссылки...",
    backToLogin: "Вернуться ко входу",
  },
  placeholders: {
    email: "name@example.com",
  },
  messages: {
    successFallback:
      "Если данный адрес зарегистрирован в системе, на него отправлен токен восстановления.",
    errorFallback:
      "Не удалось обработать запрос на восстановление. Пожалуйста, попробуйте снова.",
  },
};

interface ForgotFormProps {
  onSwitchMode: (mode: "login") => void;
}

export const ForgotForm = ({ onSwitchMode }: ForgotFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotSchemaInput>({
    resolver: zodResolver(forgotSchema),
    defaultValues: {
      email: "",
    },
  });

  const {
    mutate: requestLink,
    isPending,
    error: apiError,
    isSuccess,
    data,
  } = useForgotPassword();

  const onSubmit = (values: ForgotSchemaInput) => {
    requestLink(values);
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
          disabled={isPending || isSuccess}
          placeholder={DICTIONARY.placeholders.email}
          {...register("email")}
          className="w-full px-4 py-3 rounded-input border border-brand-200 bg-brand-100/30 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors disabled:opacity-60"
        />
        {errors.email && (
          <p className="text-xs text-red-600 font-medium pl-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Success Notification Block */}
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3.5 rounded-input bg-emerald-50 border border-emerald-100 text-xs text-emerald-700 font-medium text-balance"
        >
          {data?.message || DICTIONARY.messages.successFallback}
        </motion.div>
      )}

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
      {!isSuccess && (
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
      )}

      {/* Global Mode Alternation Trigger */}
      <div className="text-center pt-2">
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors focus:outline-none"
        >
          {DICTIONARY.labels.backToLogin}
        </button>
      </div>
    </form>
  );
};
