import { LegalSection, LegalShell } from "@/components/layout/LegalShell";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Dev2Scale collects, uses and protects the information you share through this website.",
  path: "/privacy",
});

/**
 * Plain-language privacy policy reflecting what this website actually does.
 * Have it reviewed by a qualified professional before relying on it legally.
 */
export default function PrivacyPage() {
  const { contact, name } = siteConfig;
  return (
    <LegalShell
      title="Privacy Policy"
      updated="December 2026"
      path="/privacy"
      intro={
        <p>
          This policy explains what information {name} (“we”, “us”) collects through this website, why, and what you can
          ask us to do with it. We aim to collect as little as possible.
        </p>
      }
    >
      <LegalSection heading="What we collect">
        <p>
          <strong>Information you send us.</strong> When you use the enquiry form, we receive the details you enter: your
          name, email address and/or phone number, business name, the service you’re interested in, how clear your
          budget and scope are, and your message. If you email, call, message us on WhatsApp or book a call, we receive the details you share
          through that channel.
        </p>
        <p>
          <strong>Technical information.</strong> Our hosting provider may record standard server logs (such as IP address,
          browser type and pages requested) for security and reliability. We use your IP address briefly to limit repeated
          form submissions.
        </p>
        <p>
          The interactive demonstrations on this site run entirely in your browser. Nothing you type into a demo is sent to
          us.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <ul>
          <li>To reply to your enquiry and discuss your project.</li>
          <li>To prepare proposals and, if you become a client, to deliver our services.</li>
          <li>To keep the website secure and prevent spam.</li>
        </ul>
        <p>We do not sell your personal information, and we do not add you to marketing lists without your permission.</p>
      </LegalSection>

      <LegalSection heading="Services that process data for us">
        <p>
          The enquiry form sends your details to our server, which delivers them to our inbox through an email-delivery
          provider and/or an automation tool that records the enquiry. When direct delivery isn’t available, the form hands
          you a pre-typed WhatsApp message or email instead; that is sent only when you tap Send, and WhatsApp conversations
          are subject to WhatsApp’s own terms and privacy policy.
          Booking a call uses Calendly. These providers process data on our behalf to provide their service.
        </p>
        <p>
          If you click to play a recorded walkthrough, the video loads from Loom, which applies its own privacy policy.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          We keep enquiries for as long as needed to respond and follow up on a potential project, and client records for as
          long as needed to deliver services and meet legal obligations. You can ask us to delete your enquiry at any time.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you.
          Email{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> and we’ll respond within a reasonable time.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          This website does not use advertising or analytics cookies. If that changes, we will update this policy and ask for
          consent where required.
        </p>
      </LegalSection>

      <LegalSection heading="Changes and contact">
        <p>
          We may update this policy as the website changes; the date above shows the latest version. Questions? Email{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
