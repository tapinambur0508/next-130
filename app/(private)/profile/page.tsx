"use client";

import { notFound } from "next/navigation";

import { useAuthStore } from "@/stores/authStore";

function Profile() {
  const user = useAuthStore((state) => state.user);
  const isAuthResolved = useAuthStore((state) => state.isAuthResolved);

  if (!isAuthResolved) {
    return (
      <p className="mx-auto w-full max-w-5xl px-6 py-10 text-sm text-neutral-500">
        Loading...
      </p>
    );
  }

  if (user === null) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Profile</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default Profile;
