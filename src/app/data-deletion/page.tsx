import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Deletion — Minotaunt",
};

export default function DataDeletion() {
  return (
    <article className="prose prose-zinc mx-auto max-w-3xl px-6 py-16 dark:prose-invert">
      <h1>Data Deletion Instructions</h1>
      <p>
        <strong>Last updated:</strong> May 26, 2026
      </p>

      <h2>How to Request Data Deletion</h2>
      <p>
        If you want us to delete your data from our systems, you can request
        deletion through any of the following methods:
      </p>

      <h3>Option 1: Email Request</h3>
      <p>
        Send an email to{" "}
        <a href="mailto:info@minotaunt.com">info@minotaunt.com</a> with the
        subject line &quot;Data Deletion Request&quot; and include:
      </p>
      <ul>
        <li>Your WhatsApp phone number</li>
        <li>The business name you interacted with (if known)</li>
        <li>A brief description of what data you want deleted</li>
      </ul>

      <h3>Option 2: WhatsApp Message</h3>
      <p>
        Send a message saying &quot;Delete my data&quot; to the business
        WhatsApp number you previously interacted with through our platform.
      </p>

      <h2>What We Delete</h2>
      <p>Upon receiving a valid deletion request, we will remove:</p>
      <ul>
        <li>Your conversation history and message content</li>
        <li>Your WhatsApp phone number and display name from our records</li>
        <li>Any AI-generated conversation context associated with your number</li>
      </ul>

      <h2>What We May Retain</h2>
      <p>
        We may retain certain data when required by law or for legitimate
        business purposes:
      </p>
      <ul>
        <li>Transaction records required by tax or commercial law</li>
        <li>Anonymized, aggregated data that cannot identify you</li>
        <li>Data necessary to resolve ongoing disputes</li>
      </ul>

      <h2>Processing Time</h2>
      <p>
        We will process your deletion request within <strong>30 days</strong>{" "}
        of receiving it. You will receive a confirmation email once the
        deletion is complete.
      </p>

      <h2>For Businesses</h2>
      <p>
        If you are a business customer and wish to delete your account and
        all associated data, contact us at{" "}
        <a href="mailto:info@minotaunt.com">info@minotaunt.com</a>. We will
        remove your business profile, conversation logs, catalog data, and
        WhatsApp integration within 30 days.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about data deletion, contact us at:{" "}
        <a href="mailto:info@minotaunt.com">info@minotaunt.com</a>
      </p>
    </article>
  );
}
