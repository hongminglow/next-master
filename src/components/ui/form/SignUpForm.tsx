"use client";

import { useActionState } from "react";
import { FormState } from "@/app/lib/definition";

export const SignUpForm = ({
  formAction,
}: {
  formAction: (
    state: FormState,
    formData: FormData
  ) => Promise<
    | {
        errors: {
          name?: string[] | undefined;
          email?: string[] | undefined;
          password?: string[] | undefined;
        };
      }
    | undefined
  >;
}) => {
  const [state, action, pending] = useActionState(formAction, undefined);

  return (
    <div className="min-h-screen flex items-center">
      <form
        className="mx-auto max-w-1/2 rounded-2xl *:w-full bg-white text-black text-lg p-4 border border-gray-200 flex flex-col space-y-2.5 *:grid *:grid-cols-[1fr_auto] *:gap-2 items-center justify-center"
        action={action}
      >
        <div>
          <label htmlFor="name">Name</label>
          <input
            className="input input-primary max-w-1/2"
            id="name"
            name="name"
            placeholder="Name"
          />
        </div>
        {state?.errors?.name && <p>{state.errors.name}</p>}

        <div>
          <label htmlFor="email">Email</label>
          <input
            className="input input-primary"
            id="email"
            name="email"
            type="email"
            placeholder="Email"
          />
        </div>
        {state?.errors?.email && <p>{state.errors.email}</p>}

        <div>
          <label htmlFor="password">Password</label>
          <input
            className="input input-primary"
            id="password"
            name="password"
            type="password"
            placeholder="Password"
          />
        </div>
        {state?.errors?.password && (
          <div>
            <p>Password must:</p>
            <ul>
              {state.errors.password.map((error) => (
                <li key={error}>- {error}</li>
              ))}
            </ul>
          </div>
        )}
        <button
          disabled={pending}
          className="btn btn-outline-primary"
          type="submit"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};
