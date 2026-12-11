"use client";

import { useActionState } from "react";
import { LoaderCircle, Save } from "lucide-react";
import { updateProfile } from "@/actions/auth";

export default function ProfileForm({ initialName }) {
  const [state, formAction, isPending] = useActionState(updateProfile, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="label">
          Nome completo
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={initialName}
          className="input"
        />
      </div>

      {state?.error && <p className="alert-error">{state.error}</p>}
      {state?.success && <p className="alert-success">{state.success}</p>}

      <button type="submit" disabled={isPending} className="btn-primary">
        {isPending ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <Save className="h-4 w-4" />
        )}
        {isPending ? "Salvando..." : "Salvar alterações"}
      </button>
    </form>
  );
}
