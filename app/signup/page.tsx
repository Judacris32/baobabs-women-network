import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create your Baobabs Women Network member account.",
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return (
    <AuthShell title="Create your" accent="account." intro="It only takes a minute. Tell us who you are and we will set up your member space.">
      <SignupForm />
    </AuthShell>
  );
}
