import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Login | UTShop",
  description: "Login to your UTShop account.",
};

export default function LoginPage() {
  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <div className="mx-auto flex min-h-[calc(100vh-138px)] max-w-[1320px] items-center justify-center px-6 py-12 lg:px-8">
        <AuthForm mode="login" />
      </div>
    </main>
  );
}
