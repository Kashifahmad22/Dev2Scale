import { LegalSection, LegalShell } from "@/components/layout/LegalShell";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms that apply to using the Dev2Scale website and to engaging Dev2Scale for services.",
  path: "/terms",
});

/**
 * Website and engagement terms reflecting the published commercial model.
 * Have them reviewed by a qualified professional before relying on them.
 */
export default function TermsPage() {
  const { contact, name } = siteConfig;
  return (
    <LegalShell
      title="Terms of Service"
      updated="December 2026"
      path="/terms"
      intro={
        <p>
          These terms cover your use of this website and the general basis on which {name} provides services. A signed
          proposal or agreement for a specific project takes precedence over these terms where they differ.
        </p>
      }
    >
      <LegalSection heading="Our services">
        <p>
          {name} provides website and eCommerce development, business process and AI automation, and performance marketing
          services. The scope, deliverables, timeline and price of each engagement are set out in a written proposal.
        </p>
      </LegalSection>

      <LegalSection heading="Prices and payment">
        <ul>
          <li>Prices on this website are in Indian rupees and are indicative ranges; the proposal states the final price.</li>
          <li>Website and eCommerce projects: 50% before work begins, 30% after primary design approval, 20% before launch.</li>
          <li>Performance marketing: a monthly management fee, paid in advance.</li>
          <li>Automation and AI systems: a project fee quoted after scoping.</li>
          <li>
            Advertising spend is never included in our fees and is paid by you directly to the advertising platform.
          </li>
          <li>
            Third-party costs — such as domains, hosting, platform subscriptions, apps, payment-gateway and shipping charges,
            and AI, messaging or telephony usage — are billed to you directly unless the proposal says otherwise.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Revisions and changes">
        <p>
          Each proposal states the revisions included. Major features or changes requested after approval are quoted
          separately before work begins.
        </p>
      </LegalSection>

      <LegalSection heading="Support">
        <p>
          Website projects include 30 days of post-launch support for bug fixes, technical issues, minor corrections and
          deployment-related support. Ongoing support beyond that is agreed separately.
        </p>
      </LegalSection>

      <LegalSection heading="Results">
        <p>
          We work to improve your website, operations and marketing performance, but outcomes such as sales, leads or
          advertising results depend on many factors outside our control. We do not guarantee specific results unless a
          proposal explicitly says so.
        </p>
      </LegalSection>

      <LegalSection heading="Ownership and accounts">
        <p>
          On full payment, the deliverables created for you belong to you. We set up domains, ad accounts and automation
          tools in your name wherever possible. We may reuse general know-how and non-confidential building blocks, and may
          mention the engagement in our portfolio only with your permission.
        </p>
      </LegalSection>

      <LegalSection heading="Using this website">
        <p>
          Content on this website is provided for general information. The interactive demonstrations use fictional
          businesses and illustrative data. Please don’t misuse the site or its forms, attempt to disrupt it, or submit
          content that isn’t yours to share.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms? Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
