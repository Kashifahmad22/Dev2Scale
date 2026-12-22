/** Client ownership and hand-over checklist (/process#ownership). */
export interface OwnershipItem {
  asset: string;
  held: string;
  handover: string;
}

export const ownershipChecklist: OwnershipItem[] = [
  { asset: "Domains & hosting", held: "Registered and billed in your name", handover: "Admin login and renewal details" },
  { asset: "Code repository", held: "Yours, including the full history", handover: "Repository access and a short setup guide" },
  { asset: "Ad accounts & pixels", held: "Your business account; we work as a partner", handover: "Admin access stays with you throughout" },
  { asset: "Workflow files", held: "Your n8n or automation account", handover: "Exported workflow JSON for every flow" },
  { asset: "API keys", held: "Created in your accounts", handover: "A list of each key, what it does and how to rotate it" },
  { asset: "Monitoring & alerts", held: "Sent to people you choose", handover: "Who is alerted, for what, and what to do first" },
];
