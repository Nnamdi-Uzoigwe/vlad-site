import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Terms of Use — VLAD Store",
  description: "Read the terms and conditions governing your use of VLAD Store.",
};

const TERMS_SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using VLAD Store, you agree to be bound by these Terms of Use. If you do not agree to these terms, you may not access the platform or any of its services. These terms apply to all visitors, applicants, and approved members of VLAD Store.`,
  },
  {
    title: "2. Membership and Access",
    content: `Access to VLAD Store's catalogue and purchasing features is restricted to approved members only. To become a member, you must submit an application through the registration process. All applications are reviewed manually by the VLAD admin team. Approval or rejection of any application is at the sole discretion of VLAD Store. Upon approval, a unique access code will be issued to you via email. This code is personal, non-transferable, and must not be shared with any third party. VLAD Store reserves the right to revoke membership and access codes at any time without prior notice if terms are violated.`,
  },
  {
    title: "3. Account Responsibilities",
    content: `You are responsible for maintaining the confidentiality of your access code and account credentials. All activity conducted through your account is your sole responsibility. You agree to notify VLAD Store immediately if you become aware of any unauthorised use of your account or access code. VLAD Store will not be liable for any loss or damage arising from your failure to protect your credentials.`,
  },
  {
    title: "4. Subscription and Billing",
    content: `Membership to VLAD Store is subject to a recurring subscription fee based on the plan selected during the application process. Billing begins upon approval of your application. All fees are charged in USD. You authorise VLAD Store to charge your selected payment method on a recurring basis until you cancel your membership. Subscription fees are non-refundable except where required by law. VLAD Store reserves the right to modify subscription pricing with at least 30 days notice to existing members.`,
  },
  {
    title: "5. Purchases and Orders",
    content: `All purchases made through VLAD Store are subject to product availability. VLAD Store reserves the right to cancel or refuse any order at its discretion. Prices displayed are in USD and are subject to change without notice. Once an order is confirmed, it may not be cancelled unless the product has not yet been shipped. Approved members are entitled to members-only pricing as specified in their active subscription plan.`,
  },
  {
    title: "6. Prohibited Conduct",
    content: `You agree not to use VLAD Store for any unlawful purpose or in any way that could damage, disable, or impair the platform. You must not attempt to gain unauthorised access to any part of the platform, share your access code with third parties, create multiple accounts to circumvent the application process, or engage in any conduct that disrupts the experience of other members. Violation of these prohibitions may result in immediate termination of your membership without refund.`,
  },
  {
    title: "7. Intellectual Property",
    content: `All content on VLAD Store including but not limited to text, graphics, logos, product descriptions, and design elements is the property of VLAD Store and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this platform without express written consent from VLAD Store.`,
  },
  {
    title: "8. Limitation of Liability",
    content: `VLAD Store is provided on an as-is basis. To the maximum extent permitted by law, VLAD Store disclaims all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. VLAD Store shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform, even if advised of the possibility of such damages.`,
  },
  {
    title: "9. Modifications to Terms",
    content: `VLAD Store reserves the right to modify these Terms of Use at any time. Changes will be communicated to active members via email and will be posted on this page with an updated effective date. Your continued use of the platform following any changes constitutes your acceptance of the revised terms.`,
  },
  {
    title: "10. Governing Law",
    content: `These Terms of Use shall be governed by and construed in accordance with applicable laws. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the relevant courts.`,
  },
  {
    title: "11. Contact",
    content: `If you have questions about these Terms of Use, you may contact the VLAD Store team through the official channels listed on our platform. We aim to respond to all enquiries within 5 business days.`,
  },
];

export default function TermsPage() {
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
            Terms of Use
          </h1>
          <p className="text-[#4a4a4a] text-sm leading-relaxed">
            Effective date: April 1, 2025. Please read these terms carefully before
            using VLAD Store.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-12">
          {TERMS_SECTIONS.map((section) => (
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
              Last updated: April 1, 2025 · VLAD Store
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}