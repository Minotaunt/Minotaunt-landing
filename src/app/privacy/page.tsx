import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Minotaunt",
};

export default function PrivacyPolicy() {
  return (
    <article className="prose prose-zinc mx-auto max-w-3xl px-6 py-16 dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>
        <strong>Last updated:</strong> May 26, 2026
      </p>

      <h2>1. Introduction</h2>
      <p>
        Minotaunt (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates a
        WhatsApp Business automation platform that enables businesses to provide
        AI-powered responses to their customers. This Privacy Policy explains
        how we collect, use, and protect information when you interact with our
        service through WhatsApp or our website at minotaunt.com.
      </p>

      <h2>2. Information We Collect</h2>
      <h3>2.1 Information from WhatsApp Users</h3>
      <p>When you send a message to a business using our platform, we process:</p>
      <ul>
        <li>Your WhatsApp phone number</li>
        <li>Your WhatsApp display name</li>
        <li>Message content (text, images, audio) sent to the business</li>
        <li>Timestamps of messages</li>
      </ul>

      <h3>2.2 Information from Business Customers</h3>
      <p>When a business uses our platform, we collect:</p>
      <ul>
        <li>Business contact information (name, email, phone number)</li>
        <li>WhatsApp Business account details</li>
        <li>Business catalog and product information</li>
      </ul>

      <h2>3. How We Use Information</h2>
      <p>We use the collected information to:</p>
      <ul>
        <li>Deliver and process WhatsApp messages between businesses and their customers</li>
        <li>Generate AI-powered responses on behalf of the business</li>
        <li>Improve our service quality and AI accuracy</li>
        <li>Provide customer support</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>
        We do not sell your personal information. We share data only with:
      </p>
      <ul>
        <li>The business you are communicating with through WhatsApp</li>
        <li>Meta Platforms, Inc. (as required by the WhatsApp Business API)</li>
        <li>AI service providers for message processing (content is not stored by these providers beyond processing)</li>
        <li>Law enforcement when required by applicable law</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>
        We retain message data for up to 90 days to provide service continuity
        and conversation context. Business account data is retained for the
        duration of the business relationship. You may request deletion at any
        time (see our{" "}
        <a href="/data-deletion">Data Deletion</a> page).
      </p>

      <h2>6. Data Security</h2>
      <p>
        We implement industry-standard security measures including encryption
        in transit (TLS) and at rest, access controls, and regular security
        audits to protect your information.
      </p>

      <h2>7. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Object to processing of your data</li>
        <li>Request data portability</li>
      </ul>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        Our service is not directed to individuals under 13 years of age. We do
        not knowingly collect personal information from children.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify
        affected users of material changes through our website or direct
        communication.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        For privacy-related questions or to exercise your rights, contact us
        at:{" "}
        <a href="mailto:info@minotaunt.com">info@minotaunt.com</a>
      </p>
    </article>
  );
}
