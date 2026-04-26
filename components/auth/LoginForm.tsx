"use client";

import { useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiEyeLine, RiEyeOffLine } from "react-icons/ri";
import Input from "../ui/Input";
import Button from "../ui/Button";

interface FormState {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

export default function LoginForm() {
  const [form, setForm] = useState<FormState>({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.password) next.password = "Password is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // TODO: connect to NestJS auth endpoint
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>

      <Input
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-[10px] uppercase tracking-[0.2em] text-[#4a4a4a] hover:text-[#ff4500] transition-colors"
          >
            Forgot?
          </Link>
        </div>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className={`
              w-full bg-[#111111] border px-4 py-3 pr-12 text-sm text-[#f5f5f5]
              placeholder:text-[#4a4a4a] tracking-wide outline-none
              transition-colors duration-200 focus:border-[#ff4500]
              ${errors.password ? "border-red-600" : "border-[#2a2a2a]"}
            `}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <RiEyeOffLine size={16} /> : <RiEyeLine size={16} />}
          </button>
        </div>
        {errors.password && (
          <span className="text-[10px] text-red-500 uppercase tracking-[0.2em]">
            {errors.password}
          </span>
        )}
      </div>

      <Button type="submit" fullWidth loading={loading} className="mt-2">
        Login <RiArrowRightLine size={15} />
      </Button>

      <p className="text-center text-[11px] text-[#4a4a4a] tracking-wide">
        Don&apos;t have access?{" "}
        <Link
          href="/register"
          className="text-[#ff4500] uppercase tracking-[0.2em] font-bold hover:text-[#f5f5f5] transition-colors"
        >
          Apply Now
        </Link>
      </p>
    </form>
  );
}