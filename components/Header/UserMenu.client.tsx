"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { logout } from "@/services/auth";

import { useAuthStore } from "@/stores/authStore";

function UserMenu() {
  const router = useRouter();

  const isAuthResolved = useAuthStore((state) => state.isAuthResolved);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const handleLogout = async () => {
    try {
      await logout();

      clearIsAuthenticated();

      router.push("/sign-in");
    } catch (error) {
      console.error(error);
    }
  };

  if (!isAuthResolved) {
    return <li style={{ width: 120 }} />;
  }

  if (isAuthenticated !== true) {
    return (
      <>
        <li>
          <Link
            href="/sign-in"
            className="transition-colors hover:text-foreground"
          >
            Sign in
          </Link>
        </li>
        <li>
          <Link
            href="/sign-up"
            className="transition-colors hover:text-foreground"
          >
            Sign up
          </Link>
        </li>
      </>
    );
  }

  return (
    <>
      <li>
        <Link
          href="/profile"
          className="transition-colors hover:text-foreground"
        >
          Profile
        </Link>
      </li>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}

export default UserMenu;
