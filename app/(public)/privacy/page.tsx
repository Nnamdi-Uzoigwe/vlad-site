import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy — VLAD Store",
  description: "Learn how VLAD Store collects, uses, and protects your personal information.",
};

const PRIVACY_SECTIONS = [
  {
    title: "1. Overview",
    content: `VLAD Store is committed to protecting your personal information. This Privacy Policy explains what data we collect, how we use it, and the choices you have regarding your information. By using VLAD Store, you agree to the collection and use of information as described in this policy.`,
  },
  {
    title: "2. Information We Collect",
    content: `When you apply for membership or use VLAD Store, we collect the following categories of information: Identity information including your full name and phone number. Contact information including your email address. Financial information related to your subscription billing and wallet transactions. Usage data including pages visited, products viewed, and orders placed. Technical data including your IP address, browser type, and device information. If you provide a referral code during registration, we also record this for tracking purposes.`,
  },
  {
    title: "3. How We Use Your Information",
    content: `We use the information we collect for the following purposes: To process and evaluate your membership application. To issue and manage your unique access code upon approval. To process subscription billing and wallet transactions. To fulfil and manage your product orders. To communicate with you about your account, orders, and membership status. To improve the platform and personalise your experience. To comply with legal obligations and enforce our Terms of Use.`,
  },
  {
    title: "4. Access Codes and Account Security",
    content: `Upon approval, a unique access code is generated and sent to your registered email address. This code is stored securely in our systems in encrypted form. We do not store access codes in plain text. You are responsible for keeping your access code confidential. VLAD Store will never ask you to share your access code via email, phone, or any messaging platform.`,
  },
  {
    title: "5. Data Sharing",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating the platform, processing payments, or delivering orders, provided these parties agree to keep your information confidential. We may also disclose your information if required to do so by law or if we believe disclosure is necessary to protect our rights or comply with a legal process.`,
  },
  {
    title: "6. Cookies and Tracking",
    content: `VLAD Store uses cookies and similar tracking technologies to maintain your session, remember your preferences, and analyse usage patterns. Essential cookies are required for the platform to function and cannot be disabled. You may disable non-essential cookies through your browser settings, though this may affect your experience on the platform.`,
  },
  {
    title: "7. Data Retention",
    content: `We retain your personal information for as long as your account is active or as needed to provide services. If your application is rejected, your data is retained for 90 days before being permanently deleted. If you cancel your membership, your account data is retained for 12 months before deletion, unless you request earlier removal. Transaction and order records may be retained for longer periods as required by applicable financial regulations.`,
  },
  {
    title: "8. Your Rights",
    content: `Depending on your location, you may have the right to access the personal information we hold about you, request correction of inaccurate data, request deletion of your personal data, object to or restrict certain processing of your data, and request a copy of your data in a portable format. To exercise any of these rights, please contact us through the official VLAD Store channels. We will respond to all legitimate requests within 30 days.`,
  },
  {
    title: "9. Children's Privacy",
    content: `VLAD Store is not intended for individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has submitted an application or created an account, we will take steps to delete the relevant information promptly.`,
  },
  {
    title: "10. Security",
    content: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is completely secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee absolute security.`,
  },
  {
    title: "11. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. When we do, we will revise the effective date at the top of this page and notify active members via email. Your continued use of VLAD Store after any changes constitutes your acceptance of the updated policy.`,
  },
  {
    title: "12. Contact",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your personal data, please reach out to us through the official VLAD Store contact channels. We take all privacy enquiries seriously and will respond within 5 business days.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-16 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              Legal
            </span>
          </div>
          <h1
            className="text-[#f5f5f5] font-black uppercase leading-[0.92] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Privacy Policy
          </h1>
          <p className="text-[#4a4a4a] text-sm leading-relaxed">
            Effective date: April 1, 2025. This policy explains how VLAD Store
            handles your personal information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-12">
          {PRIVACY_SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h2 className="text-[#f5f5f5] text-base font-black uppercase tracking-[0.15em]">
                {section.title}
              </h2>
              <p className="text-[#4a4a4a] text-sm leading-[1.9]">
                {section.content}
              </p>
            </div>
          ))}

          {/* Bottom divider */}
          <div className="border-t border-[#1c1c1c] pt-10">
            <p className="text-[#4a4a4a] text-xs uppercase tracking-[0.25em]">
              Last updated: April 1, 2026 · VLAD Store
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}