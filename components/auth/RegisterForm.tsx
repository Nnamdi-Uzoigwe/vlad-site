"use client";

import { useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiEyeLine, RiEyeOffLine, RiInformationLine } from "react-icons/ri";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  referralCode: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.phone.trim()) next.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone))
      next.phone = "Enter a valid phone number";
    if (!form.password) next.password = "Password is required";
    else if (form.password.length < 8)
      next.password = "Minimum 8 characters";
    if (!form.confirmPassword) next.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword)
      next.confirmPassword = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // TODO: connect to NestJS registration endpoint
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return <SuccessState email={form.email} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

      {/* Notice banner */}
      <div className="flex items-start gap-3 bg-[#1a0b1f] border border-[#ff4500]/30 px-4 py-3">
        <RiInformationLine size={15} className="text-[#ff4500] shrink-0 mt-0.5" />
        <p className="text-[11px] text-[#4a4a4a] leading-relaxed tracking-wide">
          Your details will be reviewed by our admin team. If approved, your
          access code will be sent to your email.
        </p>
      </div>

      <Input
        label="Full Name"
        type="text"
        placeholder="John Doe"
        autoComplete="name"
        value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        error={errors.fullName}
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email}
      />

      <Input
        label="Phone Number"
        type="tel"
        placeholder="+1 234 567 8900"
        autoComplete="tel"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        error={errors.phone}
      />

      {/* Password */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Min. 8 characters"
            autoComplete="new-password"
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
          >
            {showPassword ? <RiEyeOffLine size={16} /> : <RiEyeLine size={16} />}
          </button>
        </div>
        {errors.password && (
          <span className="text-[10px] text-red-500 uppercase tracking-[0.2em]">{errors.password}</span>
        )}
      </div>

      {/* Confirm Password */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">
          Confirm Password
        </label>
        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat your password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            className={`
              w-full bg-[#111111] border px-4 py-3 pr-12 text-sm text-[#f5f5f5]
              placeholder:text-[#4a4a4a] tracking-wide outline-none
              transition-colors duration-200 focus:border-[#ff4500]
              ${errors.confirmPassword ? "border-red-600" : "border-[#2a2a2a]"}
            `}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors"
          >
            {showConfirm ? <RiEyeOffLine size={16} /> : <RiEyeLine size={16} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <span className="text-[10px] text-red-500 uppercase tracking-[0.2em]">{errors.confirmPassword}</span>
        )}
      </div>

      {/* Referral Code — optional */}
      <Input
        label="Referral Code"
        type="text"
        placeholder="VLAD-XXXXXX"
        value={form.referralCode}
        onChange={(e) => setForm({ ...form, referralCode: e.target.value })}
        optional
      />

      <Button type="submit" fullWidth loading={loading} className="mt-2">
        Submit Application <RiArrowRightLine size={15} />
      </Button>

      <p className="text-center text-[11px] text-[#4a4a4a] tracking-wide">
        Already have access?{" "}
        <Link
          href="/login"
          className="text-[#ff4500] uppercase tracking-[0.2em] font-bold hover:text-[#f5f5f5] transition-colors"
        >
          Login
        </Link>
      </p>
    </form>
  );
}

function SuccessState({ email }: { email: string }) {
  return (
    <div className="flex flex-col items-center gap-6 py-8 text-center">
      <div className="w-14 h-14 border border-[#ff4500] flex items-center justify-center">
        <span className="text-[#ff4500] text-2xl font-black">✓</span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-[#f5f5f5] text-xl font-black uppercase tracking-widest">
          Application Submitted
        </h3>
        <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-xs">
          Your details have been sent for review. If approved, your access code
          will be delivered to{" "}
          <span className="text-[#f5f5f5] font-bold">{email}</span>.
        </p>
      </div>
      <Link
        href="/"
        className="text-[10px] uppercase tracking-[0.3em] text-[#4a4a4a] hover:text-[#ff4500] transition-colors mt-2"
      >
        Back to Home
      </Link>
    </div>
  );
}