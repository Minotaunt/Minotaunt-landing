import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Minotaunt",
};

export default function TermsOfService() {
  return (
    <article className="prose prose-zinc mx-auto max-w-3xl px-6 py-16 dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>
        <strong>Last updated:</strong> May 26, 2026
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By using Minotaunt&apos;s services (&quot;Service&quot;), you agree to
        be bound by these Terms of Service. If you do not agree, do not use the
        Service.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        Minotaunt provides an AI-powered WhatsApp Business automation platform.
        Businesses connect their WhatsApp Business account to our platform to
        enable automated, intelligent responses to their customers.
      </p>

      <h2>3. Eligibility</h2>
      <p>
        You must be at least 18 years old and have the legal authority to enter
        into these terms on behalf of yourself or your business. You must
        comply with WhatsApp&apos;s Business Policy and Commerce Policy.
      </p>

      <h2>4. Account Responsibilities</h2>
      <ul>
        <li>You are responsible for maintaining the security of your account credentials.</li>
        <li>You must provide accurate business information during registration.</li>
        <li>You are responsible for all activity that occurs under your account.</li>
        <li>You must promptly notify us of any unauthorized use of your account.</li>
      </ul>

      <h2>5. Acceptable Use</h2>
      <p>You agree not to use the Service to:</p>
      <ul>
        <li>Send spam, unsolicited messages, or bulk messaging without user consent</li>
        <li>Distribute illegal, harmful, or offensive content</li>
        <li>Violate any applicable laws or regulations</li>
        <li>Infringe on intellectual property rights of others</li>
        <li>Attempt to reverse-engineer or interfere with the Service</li>
      </ul>

      <h2>6. AI-Generated Content</h2>
      <p>
        Our Service uses artificial intelligence to generate responses.
        While we strive for accuracy, AI-generated content may occasionally
        be incorrect or incomplete. Businesses are responsible for reviewing
        and customizing AI behavior for their use case.
      </p>

      <h2>7. Service Availability</h2>
      <p>
        We strive to maintain high availability but do not guarantee
        uninterrupted service. We may perform maintenance or updates that
        temporarily affect availability. We are not liable for downtime caused
        by third-party services including Meta/WhatsApp.
      </p>

      <h2>8. Intellectual Property</h2>
      <p>
        The Service, including its software, design, and documentation, is
        owned by Minotaunt. Your business content and data remain yours.
        You grant us a limited license to process your content solely to
        provide the Service.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, Minotaunt shall not be liable
        for any indirect, incidental, special, consequential, or punitive
        damages arising from your use of the Service.
      </p>

      <h2>10. Termination</h2>
      <p>
        Either party may terminate the service relationship at any time.
        Upon termination, we will delete your data in accordance with our{" "}
        <a href="/privacy">Privacy Policy</a> and{" "}
        <a href="/data-deletion">Data Deletion</a> procedures.
      </p>

      <h2>11. Governing Law</h2>
      <p>
        These terms are governed by the laws of the Republic of Colombia.
        Any disputes shall be resolved in the courts of Colombia.
      </p>

      <h2>12. Changes to Terms</h2>
      <p>
        We reserve the right to modify these terms at any time. We will
        provide notice of material changes. Continued use of the Service
        after changes constitutes acceptance of the updated terms.
      </p>

      <h2>13. Contact</h2>
      <p>
        For questions about these terms, contact us at:{" "}
        <a href="mailto:info@minotaunt.com">info@minotaunt.com</a>
      </p>
    </article>
  );
}
