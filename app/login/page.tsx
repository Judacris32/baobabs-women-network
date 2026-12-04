import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Baobabs Women Network member account.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthShell title="Welcome" accent="back." intro="Log in to see your cohort, your mentors and everything you have saved.">
      <LoginForm />
    </AuthShell>
  );
}
