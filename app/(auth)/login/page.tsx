import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login — VLAD Store",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex">

      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-[#0f0f0f] border-r border-[#1c1c1c] p-16">
        <Link href="/" className="flex items-baseline gap-2 no-underline">
          <span className="text-[#ff4500] font-black text-2xl tracking-[0.25em] uppercase">
            VLAD
          </span>
          <span className="text-[#4a4a4a] text-[10px] tracking-[0.3em] uppercase">
            Store
          </span>
        </Link>

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] tracking-[0.4em] uppercase font-semibold">
              Members Only
            </span>
          </div>
          <h2 className="text-[clamp(2.5rem,4vw,4rem)] font-black uppercase text-[#f5f5f5] leading-[0.92] tracking-tight">
            Welcome <br /> Back.
          </h2>
          <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-xs">
            Access to VLAD is earned, not given. Log in to browse the members-only catalogue.
          </p>
        </div>

        <div className="border-t border-[#1c1c1c] pt-8">
          <p className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">
            &copy; {new Date().getFullYear()} VLAD Store
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">

        {/* Mobile logo */}
        <div className="flex lg:hidden mb-12">
          <Link href="/" className="flex items-baseline gap-2 no-underline">
            <span className="text-[#ff4500] font-black text-xl tracking-[0.25em] uppercase">VLAD</span>
            <span className="text-[#4a4a4a] text-[10px] tracking-[0.3em] uppercase">Store</span>
          </Link>
        </div>

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="flex flex-col gap-2 mb-10">
            <h1 className="text-3xl font-black uppercase tracking-widest text-[#f5f5f5]">
              Sign In
            </h1>
            <p className="text-[#4a4a4a] text-sm tracking-wide">
              Enter your credentials to access your account.
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </main>
  );
}