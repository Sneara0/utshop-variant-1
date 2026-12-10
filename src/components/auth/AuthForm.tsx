"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const isLogin = mode === "login";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(
      "Account access is not connected yet. Your details have not been sent or saved.",
    );
  };

  return (
    <section className="relative w-full max-w-[520px] overflow-hidden rounded-[28px] border border-[#e8ebf0] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] sm:p-8">
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 size-44 rounded-full bg-[#ff5a1f]/[0.08]"
      />
      <div className="relative">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff7a45]">
        {isLogin ? "Welcome back" : "Create your account"}
      </p>
      <h1 className="mt-3">
        <Image
          src="/auth/utshop-heading.png"
          alt="UTShop"
          width={256}
          height={83}
          priority
          className="h-auto w-[150px] sm:w-[180px]"
        />
      </h1>
      <p className="mt-3 text-sm leading-6 text-[#64748b]">
        {isLogin
          ? "Sign in to manage your account, wishlist, and orders."
          : "Create an account for a faster and more personal shopping experience."}
      </p>

      <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
        {!isLogin && (
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-[#475569]">
              Full name
            </span>
            <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dde2ea] bg-[#f8fafc] px-4 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-all focus-within:border-[#ff5a1f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff5a1f]/10">
              <UserRound
                aria-hidden="true"
                className="size-[18px] shrink-0 text-[#94a3b8]"
              />
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#17253d] outline-none placeholder:text-[#94a3b8]"
              />
            </span>
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-[#475569]">
            Email address
          </span>
          <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dde2ea] bg-[#f8fafc] px-4 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-all focus-within:border-[#ff5a1f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff5a1f]/10">
            <Mail
              aria-hidden="true"
              className="size-[18px] shrink-0 text-[#94a3b8]"
            />
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#17253d] outline-none placeholder:text-[#94a3b8]"
            />
          </span>
        </label>

        {!isLogin && (
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-[#475569]">
              Phone number
            </span>
            <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dde2ea] bg-[#f8fafc] px-4 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-all focus-within:border-[#ff5a1f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff5a1f]/10">
              <Phone
                aria-hidden="true"
                className="size-[18px] shrink-0 text-[#94a3b8]"
              />
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+880 1XXX XXXXXX"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#17253d] outline-none placeholder:text-[#94a3b8]"
              />
            </span>
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-[#475569]">
            Password
          </span>
          <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dde2ea] bg-[#f8fafc] px-4 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-all focus-within:border-[#ff5a1f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff5a1f]/10">
            <LockKeyhole
              aria-hidden="true"
              className="size-[18px] shrink-0 text-[#94a3b8]"
            />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="Minimum 8 characters"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#17253d] outline-none placeholder:text-[#94a3b8]"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-[#94a3b8] transition-colors hover:bg-[#eef2f6] hover:text-[#17253d]"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="size-[18px]" />
              ) : (
                <Eye aria-hidden="true" className="size-[18px]" />
              )}
            </button>
          </span>
        </label>

        {isLogin ? (
          <div className="flex items-center justify-between gap-4 text-xs">
            <label className="flex items-center gap-2 text-[#64748b]">
              <input
                name="remember"
                type="checkbox"
                className="size-4 accent-[#ff5a1f]"
              />
              Remember me
            </label>
            <button
              type="button"
              className="font-semibold text-[#ff7a45] hover:text-[#ff9b76]"
            >
              Forgot password?
            </button>
          </div>
        ) : (
          <label className="flex items-start gap-2 text-xs leading-5 text-[#64748b]">
            <input
              name="terms"
              type="checkbox"
              required
              className="mt-0.5 size-4 shrink-0 accent-[#ff5a1f]"
            />
            <span>
              I agree to the Terms &amp; Conditions and Privacy Policy.
            </span>
          </label>
        )}

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#ff5a1f] to-[#f24b16] text-sm font-bold text-white shadow-[0_14px_32px_rgba(255,90,31,0.30)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(255,90,31,0.34)]"
        >
          {isLogin ? "Login" : "Create account"}
        </button>
      </form>

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-[#ff7a45]/25 bg-[#fff1eb] px-4 py-3 text-xs leading-5 text-[#9a3412]"
        >
          {notice}
        </p>
      )}

      <p className="mt-6 text-center text-sm text-[#64748b]">
        {isLogin ? "New to UTShop?" : "Already have an account?"}{" "}
        <Link
          href={isLogin ? "/register" : "/login"}
          className="font-semibold text-[#ff7a45] hover:text-[#ff9b76]"
        >
          {isLogin ? "Create account" : "Login"}
        </Link>
      </p>
      </div>
    </section>
  );
}
