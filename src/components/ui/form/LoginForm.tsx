"use client";

import { useActionState } from "react";

export interface LoginState {
  errors?: {
    email?: string[];
    password?: string[];
    general?: string[];
  };
  success?: boolean;
  message?: string;
}

export const LoginForm = ({
  formAction,
}: {
  formAction: (
    state: LoginState | undefined,
    formData: FormData
  ) => Promise<LoginState>;
}) => {
  const [state, action, pending] = useActionState(formAction, undefined);

  return (
    <div className="w-full max-w-md">
      <form
        className="bg-white shadow-2xl rounded-lg px-8 pt-6 pb-8 mb-4"
        action={action}
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
          <p className="text-gray-600">
            Welcome back! Please sign in to your account.
          </p>
        </div>

        {/* Success Message */}
        {state?.success && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {state.message || "Login successful!"}
          </div>
        )}

        {/* General Error */}
        {state?.errors?.general && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {state.errors.general.map((error, index) => (
              <p key={index}>{error}</p>
            ))}
          </div>
        )}

        {/* Email Field */}
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            className={`shadow appearance-none border rounded w-full py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
              state?.errors?.email ? "border-red-500" : "border-gray-300"
            }`}
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />
          {state?.errors?.email && (
            <div className="mt-1">
              {state.errors.email.map((error, index) => (
                <p key={index} className="text-red-500 text-xs italic">
                  {error}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Password Field */}
        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className={`shadow appearance-none border rounded w-full py-3 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline ${
              state?.errors?.password ? "border-red-500" : "border-gray-300"
            }`}
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />
          {state?.errors?.password && (
            <div className="mb-3">
              {state.errors.password.map((error, index) => (
                <p key={index} className="text-red-500 text-xs italic">
                  {error}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-between">
          <button
            disabled={pending}
            className={`w-full font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200 ${
              pending
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            type="submit"
          >
            {pending ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Signing In...
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded">
          <p className="text-blue-800 text-sm font-semibold mb-1">
            Demo Credentials:
          </p>
          <p className="text-blue-700 text-xs">Email: demo@email.com</p>
          <p className="text-blue-700 text-xs">Password: password123</p>
        </div>
      </form>
    </div>
  );
};
