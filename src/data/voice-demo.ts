/**
 * The AI voice agent demo: one recorded Hindi call, shown as an edited film and
 * as the full recording. Source: the founder's own test call on Vapi, December
 * 2026. The answers are sample answers. The recording is cropped to the live
 * transcript, and the business name is hidden in picture and sound.
 */

export type FilmId = "reel" | "call";

export interface Film {
  id: FilmId;
  /** Label on the switch. */
  tab: string;
  title: string;
  note: string;
  src: string;
  poster: string;
  /** Whole seconds. */
  seconds: number;
}

export const films: Record<FilmId, Film> = {
  reel: {
    id: "reel",
    tab: "Short version",
    title: "Hear AI qualify a property buyer.",
    note: "Hindi call with English subtitles. Edited for length.",
    src: "/videos/ai-voice-agent-real-estate-hindi-v1.mp4",
    poster: "/images/work/voice-agent/reel-poster.webp",
    seconds: 73,
  },
  call: {
    id: "call",
    tab: "Full recording",
    title: "The same call, start to finish.",
    note: "Screen recording of the live transcript, uncut. Only the business name is hidden.",
    src: "/videos/ai-voice-agent-full-call-hindi-v1.mp4",
    poster: "/images/work/voice-agent/call-poster.webp",
    seconds: 84,
  },
};

export const VOICE_DEMO_LABEL = "Recorded demo call with sample answers, not a client’s customer.";

/** What the agent had written down by the end of the call. */
export const callDetails: { label: string; value: string }[] = [
  { label: "Looking for", value: "Flat" },
  { label: "Area", value: "Anywhere in Jalgaon" },
  { label: "Purpose", value: "To live in" },
  { label: "Size", value: "2 BHK" },
  { label: "Budget", value: "₹80–85 lakh" },
  { label: "Timeline", value: "Within 2 months" },
  { label: "Visit", value: "15 Jan, 5 PM" },
  { label: "WhatsApp", value: "Yes, same number" },
];

/** The whole call, line by line, in the order spoken. */
export const callTranscript: { who: "agent" | "customer"; hi: string; en: string }[] = [
  { who: "agent", hi: "नमस्ते, मैं […] प्रिया, डिजिटल सहायक। आपने हमसे जानकारी माँगी थी। अभी बात कर सकते हैं?", en: "Hello, I’m Priya, a digital assistant from [business name]. You had enquired with us. Can we talk now?" },
  { who: "customer", hi: "जी, कर सकते हैं। बताइए।", en: "Yes, we can. Tell me." },
  { who: "agent", hi: "आपको घर बनवाना है, या फ्लैट या प्लॉट लेना है?", en: "Do you want to build a house, or buy a flat or plot?" },
  { who: "customer", hi: "फ्लैट चाहिए।", en: "I want a flat." },
  { who: "agent", hi: "जलगांव में किस इलाके में चाहिए?", en: "Which part of Jalgaon?" },
  { who: "customer", hi: "जलगाँव में कोई भी अच्छा एरिया, जहाँ मिल जाए अच्छा प्रॉपर्टी।", en: "Any good area in Jalgaon with a good property." },
  { who: "agent", hi: "रहने के लिए चाहिए, या निवेश के लिए?", en: "Is it to live in, or to invest?" },
  { who: "customer", hi: "रहने के लिए चाहिए।", en: "To live in." },
  { who: "agent", hi: "कितने बीएचके का फ्लैट चाहिए?", en: "How many BHK?" },
  { who: "customer", hi: "टू बीएचके चाहिए मुझे।", en: "I want a 2 BHK." },
  { who: "agent", hi: "बजट लगभग कितना है?", en: "What is your rough budget?" },
  { who: "customer", hi: "80 टू 85 लाख।", en: "80 to 85 lakh." },
  { who: "agent", hi: "कब तक लेना है?", en: "When do you want to buy?" },
  { who: "customer", hi: "दो महीने के अंदर लेना है मुझे।", en: "Within two months." },
  { who: "agent", hi: "हमारी टीम से मिलना चाहेंगे?", en: "Would you like to meet our team?" },
  { who: "customer", hi: "जी, मिलना चाहेंगे।", en: "Yes, I would." },
  { who: "agent", hi: "किस दिन और किस समय मिलना चाहेंगे?", en: "Which day and time would suit you?" },
  { who: "customer", hi: "फ़िफ्टीन्थ ऑफ़ जनवरी को मिल सकता है।", en: "15 January is possible." },
  { who: "agent", hi: "पंद्रह जनवरी को किस समय मिलना ठीक रहेगा?", en: "What time on 15 January is good?" },
  { who: "customer", hi: "शाम को 5 बजे।", en: "5 in the evening." },
  { who: "agent", hi: "जानकारी इसी नंबर पर व्हाट्सऐप कर दें?", en: "Shall we WhatsApp the details to this number?" },
  { who: "customer", hi: "हाँ, इसी नंबर पे कर देना।", en: "Yes, send it to this number." },
  { who: "agent", hi: "और कुछ पूछना है?", en: "Anything else you’d like to ask?" },
  { who: "customer", hi: "जी नहीं।", en: "No." },
  { who: "agent", hi: "धन्यवाद। हमारी टीम समय पक्का करेगी। आपका दिन शुभ हो।", en: "Thank you. Our team will confirm the time. Have a good day." },
  { who: "customer", hi: "थैंक यू।", en: "Thank you." },
  { who: "agent", hi: "आपका स्वागत है।", en: "You’re welcome." },
];

/** Day the films went live, for search engines. */
export const VOICE_DEMO_DATE = "2026-12-24";

/* ------------------- Copy for /work/real-estate-voice-agent ---------------- */

export const callSteps = [
  { title: "It says who it is", body: "Priya introduces herself as a digital assistant, reminds the buyer they enquired, and asks if it’s a good time." },
  { title: "It asks one thing at a time", body: "Flat or plot, area, to live in or invest, size, budget and timeline. Short questions, in everyday Hindi." },
  { title: "It asks for a visit", body: "The buyer names a day. The agent asks for a time too, so your team gets a slot, not a “maybe”." },
  { title: "It hands over cleanly", body: "It checks whether the details can go to WhatsApp, and says your team will confirm the time." },
];

export const realEstateUses = [
  { who: "Builders & developers", what: "Call back everyone who fills a form or taps your ad, and sort serious buyers from the rest." },
  { who: "Agents & brokers", what: "Know the budget, area and timeline before you spend an afternoon showing flats." },
  { who: "Construction firms", what: "Learn whether someone wants a house built, a plot or a ready flat before your team calls." },
];
