import supabase, { rows } from "./supabase";

const redirectTo = () => `${window.location.origin}/reset-password`;

export const signIn = (email, password) =>
  rows(supabase.auth.signInWithPassword({ email, password }));

export const signOut = () => supabase.auth.signOut();

export const sendPasswordReset = (email) =>
  rows(supabase.auth.resetPasswordForEmail(email, { redirectTo: redirectTo() }));

export const updateAccount = (changes) => rows(supabase.auth.updateUser(changes));
