"use server";

import type { Route } from "next";
import { redirect } from "next/navigation";

import { readFormString } from "@/lib/form-data";
import { signInAdmin, signOutAdmin } from "@/lib/admin-auth";
import { safeAdminPath } from "@/lib/admin-paths";

/**
 * Gate sign-in. The password is read from the POSTed form body (not the URL),
 * validated, and stored in an HttpOnly cookie on success. We then redirect back
 * to the same admin path so the page re-renders and reads the cookie. The password is
 * never echoed into the URL on success or failure.
 *
 * Bind the target path as the first argument:
 *   adminSignInAction.bind(null, "/admin/slots")
 */
export async function adminSignInAction(
  redirectTo: string,
  formData: FormData
): Promise<void> {
  const isSignedIn = await signInAdmin(readFormString(formData, "email"), readFormString(formData, "password"));
  redirect((isSignedIn ? safeAdminPath(redirectTo) : "/admin?error=credentials") as Route);
}

/**
 * Sign out and return to the dashboard gate.
 */
export async function adminSignOutAction(): Promise<void> {
  await signOutAdmin();
  redirect("/admin" as Route);
}
