"use client";

import { useActionState } from "react";
import { adminLogin, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(adminLogin, {});
  return (
    <form action={action} className="mt-6 max-w-sm">
      <label htmlFor="a-pass" className="text-xs font-semibold uppercase tracking-widest text-muted">
        Admin password
      </label>
      <input
        id="a-pass"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className="mt-1.5 w-full rounded-2xl border border-field bg-paper px-4 py-3 text-base outline-none focus:border-moss"
      />
      {state.error && <p role="alert" className="mt-2 text-sm text-red-700">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-full bg-moss px-6 py-3 text-sm font-semibold text-white hover:bg-moss-dark disabled:opacity-60"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
