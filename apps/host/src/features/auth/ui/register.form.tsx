import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister } from "@marketplace-frontend/api";
import { registerSchema, RegisterSchemaInput } from "../model/auth.validator";
import { motion } from "framer-motion";

interface RegisterFormProps {
  onSwitchMode: (mode: "login") => void;
}

export const RegisterForm = ({ onSwitchMode }: RegisterFormProps) => {
  // React Hook Form initialization bound to our strict register Zod blueprint
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterSchemaInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "customer",
    },
  });

  const currentRole = watch("role");
  const {
    mutate: registerAccount,
    isPending,
    error: apiError,
    isSuccess,
  } = useRegister();

  const onSubmit = (values: RegisterSchemaInput) => {
    registerAccount(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Role Selection Tabs */}
      <div className="space-y-1.5">
        <span className="text-xs font-medium text-brand-900 tracking-wide uppercase">
          I want to join as a
        </span>
        <div className="grid grid-cols-2 gap-2 p-1 bg-brand-100/50 rounded-input border border-brand-200/50">
          <button
            type="button"
            disabled={isPending}
            onClick={() => setValue("role", "customer")}
            className={`py-2 px-3 rounded-input text-xs font-medium transition-all ${
              currentRole === "customer"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            Handmade Buyer
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => setValue("role", "vendor")}
            className={`py-2 px-3 rounded-input text-xs font-medium transition-all ${
              currentRole === "vendor"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            Craft Artisan
          </button>
        </div>
      </div>

      {/* Full Name Input Field */}
      <div className="space-y-1.5">
        <label
          htmlFor="name"
          className="text-xs font-medium text-brand-900 tracking-wide uppercase"
        >
          Full Name
        </label>
        <input
          id="name"
          type="text"
          disabled={isPending}
          placeholder="John Doe"
          {...register("name")}
          className="w-full px-4 py-3 rounded-input border border-brand-200 bg-brand-100/30 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors disabled:opacity-60"
        />
        {errors.name && (
          <p className="text-xs text-red-600 font-medium pl-1">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email Input Field */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="text-xs font-medium text-brand-900 tracking-wide uppercase"
        >
          Email Address
        </label>
        <input
          id="email"
          type="email"
          disabled={isPending}
          placeholder="name@example.com"
          {...register("email")}
          /* text-base globally blocks native automatic viewport zoom hijacking on iOS devices */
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
        <label
          htmlFor="password"
          className="text-xs font-medium text-brand-900 tracking-wide uppercase"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          disabled={isPending}
          placeholder="••••••••"
          {...register("password")}
          className="w-full px-4 py-3 rounded-input border border-brand-200 bg-brand-100/30 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors disabled:opacity-60"
        />
        {errors.password && (
          <p className="text-xs text-red-600 font-medium pl-1">
            {errors.password.message}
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
          Account created successfully! You can now proceed to log in using your
          fresh credentials.
        </motion.div>
      )}

      {/* Backend / Network Async Error Presentation Node */}
      {apiError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3.5 rounded-input bg-red-50 border border-red-100 text-xs text-red-600 font-medium"
        >
          {apiError.message ||
            "Registration failed. This email might already be in use."}
        </motion.div>
      )}

      {/* Touch-optimized GPU Animated Submission Target */}
      <motion.button
        type="submit"
        disabled={isPending}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3.5 px-4 bg-stone-950 text-white font-medium rounded-input hover:bg-stone-900 transition-colors focus:outline-none shadow-sm text-sm tracking-wide disabled:opacity-60"
      >
        {isPending ? "Registering Workspace..." : "Create Account"}
      </motion.button>

      {/* Global Mode Alternation Trigger */}
      <div className="text-center pt-2">
        <p className="text-xs text-stone-500">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => onSwitchMode("login")}
            className="font-medium text-brand-500 hover:text-brand-600 transition-colors focus:outline-none"
          >
            Sign In Instead
          </button>
        </p>
      </div>
    </form>
  );
};
