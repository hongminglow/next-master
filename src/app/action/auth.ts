"use server";

import { SignupFormSchema, FormState } from "@/app/lib/definition";
import { LoginState } from "@/components/ui/form/LoginForm";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function signup(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Call the provider or db to create a user...
}

export async function authenticateUser(
  state: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Validation
  const errors: LoginState["errors"] = {};

  if (!email) {
    errors.email = ["Email is required"];
  } else if (!email.includes("@")) {
    errors.email = ["Please enter a valid email address"];
  }

  if (!password) {
    errors.password = ["Password is required"];
  } else if (password.length < 6) {
    errors.password = ["Password must be at least 6 characters"];
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  // Hardcoded demo credentials
  const validCredentials = [
    { email: "demo@email.com", password: "password123" },
    { email: "admin@email.com", password: "admin123" },
    { email: "user@email.com", password: "user123" },
  ];

  const validUser = validCredentials.find(
    (cred) => cred.email === email && cred.password === password
  );

  if (!validUser) {
    return {
      errors: {
        general: [
          "Invalid email or password. Please check your credentials and try again.",
        ],
      },
    };
  }

  // Simulate setting a session token
  const cookieStore = await cookies();
  cookieStore.set("token", "fake-jwt-token-" + Date.now(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // Success - redirect to dashboard
  redirect("/en/dashboard");
}

// Server-only form action (direct form submission)
export async function loginUser(formData: FormData) {
  "use server";

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Hardcoded demo credentials
  const validCredentials = [
    { email: "demo@email.com", password: "password123" },
    { email: "admin@email.com", password: "admin123" },
    { email: "user@email.com", password: "user123" },
  ];

  const validUser = validCredentials.find(
    (cred) => cred.email === email && cred.password === password
  );

  if (!validUser) {
    // In server-only form, you can throw an error or redirect to error page
    throw new Error(
      "Invalid email or password. Please check your credentials."
    );
  }

  // Set authentication cookie
  const cookieStore = await cookies();
  cookieStore.set("token", "fake-jwt-token-" + Date.now(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // Success - redirect to dashboard
  redirect("/en/dashboard");
}
