/**
 * The contact form repair service: the home page, /services and their structured data all read it.
 * Keep every claim true: no invented clients, results or inbox promises. Facts carry their source.
 */

/** Microsoft's own wording and dates, last read on 27 December 2026. Check the post again before changing them. */
const microsoftSource = {
  label: "Microsoft Exchange team, 16 December 2026",
  href: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078",
} as const;

export const emailRepair = {
  name: "Contact form email repair",
  description:
    "I find where a contact form’s emails get lost, repair the sending and the domain’s mail records, and test the live form before and after. For small web agencies and the sites they look after.",

  faults: {
    heading: "Where a form’s email gets lost",
    lead: "The visitor often sees “Message sent” either way, so the site owner may not know that anything is missing.",
    items: [
      {
        title: "The saved sign-\u2060in stops working",
        problem: "The form logs in to a Microsoft 365 mailbox with a stored username and password. Microsoft is switching that method off.",
        fix: "Move the form to a sending service with its own key, or to Microsoft’s newer sign-\u2060in if the form supports it.",
      },
      {
        title: "Nothing was ever set up to send",
        problem: "Unless someone changes it, WordPress asks the web server to send mail. Some servers can’t, and others send mail that gets treated as spam.",
        fix: "Connect the site to a sending service, on an account that you or your client own.",
      },
      {
        title: "The domain doesn’t list the sender",
        problem: "Inboxes check a domain’s SPF, DKIM and DMARC records. If the sending service is missing from them, the message can be junked or refused.",
        fix: "Write down the old records, then add or correct only the ones the form needs.",
      },
      {
        title: "The form signs as the visitor",
        problem: "Some forms put the visitor’s own address in the From line. To the inbox, that looks like a forged message.",
        fix: "Send from your client’s domain and put the visitor in Reply-\u2060To, so pressing Reply still works.",
      },
    ],
  },

  microsoft: {
    heading: "Microsoft starts refusing saved passwords in late January",
    lead: "This affects forms that send through Microsoft 365 with a saved password. Microsoft calls this sign-in Basic authentication for SMTP AUTH.",
    dates: [
      {
        when: "Late January 2027",
        what: "Microsoft starts turning the old sign-in off by default. It says the rollout will be slow and gradual, so your clients won’t all be affected on the same day.",
      },
      {
        when: "31 March 2027",
        what: "Exemptions end. Until then, a company’s Microsoft 365 admin can keep up to 50 mailboxes on the old sign-in.",
      },
    ],
    check: {
      title: "How to tell if a client is affected",
      body: "Ask their Microsoft 365 admin to open the SMTP AUTH Clients Submission report in the Exchange admin center. It shows which mailboxes still send this way.",
    },
    source: microsoftSource,
  },

  offer: {
    heading: "What a repair includes",
    lead: "The price is for the whole site, including every form that shares its mail setup. If a site needs something outside this list, I tell you before I start.",
    includes: [
      "A test message through the live form, to find where it stops",
      "The form moved to a sending service or a newer sign-in, on an account you or your client own",
      "The domain’s SPF, DKIM and DMARC records checked and corrected, with the old values written down first",
      "New test messages to the inboxes you choose",
      "A one-page record of the cause, the changes and what arrived when",
    ],
    excludes:
      "Office printers and scanners, moving mailboxes and newsletters aren’t included. If the sending service charges a fee, that stays with you or your client.",
    /** Prices confirmed by Shahriar on 27 December 2026. The page, the FAQ and the structured data all read them from here. */
    prices: [
      { id: "one", name: "One site", amount: 90, note: "One website and the forms on it." },
      { id: "five", name: "Five sites", amount: 350, note: "For agencies: any five client sites, at $70 each." },
    ],
    cta: "Tell me about the form",
  },

  process: {
    heading: "How a repair works",
    steps: [
      {
        title: "You send me the page",
        body: "I need the form’s address and what’s going wrong. Leave passwords out of the message.",
      },
      {
        title: "I trace a test message",
        body: "I send one through the live form and follow it until it stops. You hear the likely cause and what I’d change, and nothing changes until you say yes.",
      },
      {
        title: "I make the repair",
        body: "You give me my own login to the site, and to the domain’s DNS if records need changing. Remove it as soon as we’re done.",
      },
      {
        title: "I test again and write it up",
        body: "New messages go through the live form to the inboxes you choose. You get a one-page record that you can pass to your client.",
      },
    ],
    honesty:
      "I can’t promise that every message will land in the main inbox, because the receiving mail service decides that. I can show you that the form sent it, whether the domain checks passed and where each test landed.",
  },

  faq: [
    {
      q: "Which websites do you work on?",
      a: "WordPress sites and custom-built ones, including Next.js and React. On closed builders such as Wix or Squarespace I can only change what the builder allows, so ask me first.",
    },
    {
      q: "Will you contact my client?",
      a: "No. I work through you, and the record is written so that you can pass it on.",
    },
    {
      q: "What access do you need?",
      a: "My own login to the website, and to the domain’s DNS if a record has to change. Please don’t send me anyone else’s password. You can remove my access when the work is done.",
    },
    {
      q: "Can changing mail records break the company’s email?",
      a: "It can, if it’s done carelessly. I write down every existing record first, change only what the form needs and leave the records that bring mail in alone.",
    },
    {
      q: "Does my client have to leave Microsoft 365?",
      a: "No. Their mailboxes stay where they are. Only the way the website sends its messages changes.",
    },
    {
      q: "Will every email reach the inbox after this?",
      a: "Nobody can promise that, because the receiving mail service decides where a message goes. I test with the inboxes you choose and tell you where each message landed, including the ones that went to spam or Promotions.",
    },
    {
      q: "Where are you based?",
      a: "I’m in Bangladesh (UTC+6). I work by email, so we don’t need to be online at the same time.",
    },
  ],
} as const;

export const formatPrice = (usd: number) => `$${usd}`;

export type TraceStop = {
  name: string;
  detail: string;
  /** "ok" passed, "stop" is where the message was lost, "missed" was never reached. */
  state: "ok" | "stop" | "missed";
  /** Machine-readable time and its label, for real tests only. */
  at?: { iso: string; label: string };
};

/** A common fault, drawn as an example. The error text is the one Microsoft published for this change. */
export const lostTrace: readonly TraceStop[] = [
  { name: "The form", detail: "The visitor sees “Message sent”.", state: "ok" },
  {
    name: "Mail service",
    detail: "Microsoft 365 refuses the saved password: “550\u00a05.7.30 Basic authentication is not supported for Client Submission.”",
    state: "stop",
  },
  { name: "Domain check", detail: "Never reached.", state: "missed" },
  { name: "Inbox", detail: "Nothing arrives.", state: "missed" },
];

/** The real test of this site's own form, read from Resend's log and the delivered message's headers. */
export const ownTrace: readonly TraceStop[] = [
  {
    name: "The form",
    detail: "A test message leaves ridom.dev/contact.",
    state: "ok",
    at: { iso: "2026-12-15T05:17:04Z", label: "05:17:04" },
  },
  {
    name: "Mail service",
    detail: "Resend accepts it from contact@ridom.dev.",
    state: "ok",
    at: { iso: "2026-12-15T05:17:04Z", label: "05:17:04" },
  },
  {
    name: "Domain check",
    detail: "SPF, DKIM and DMARC all pass.",
    state: "ok",
    at: { iso: "2026-12-15T05:17:05Z", label: "05:17:05" },
  },
  {
    name: "Inbox",
    detail: "Gmail delivers it, under Promotions.",
    state: "ok",
    at: { iso: "2026-12-15T05:17:13Z", label: "05:17:13" },
  },
];

/** The write-up of this site's own form. It's a page in the code, not a database case study, so it says "my own site". */
export const formStudy = {
  path: "/work/ridom-dev-contact-form",
  title: "How this site’s contact form got its email working",
  summary:
    "My own site, not a client’s. The form had no way to send email, so I connected a sending service, added three DNS records and followed a test message to the inbox.",
  /** The card already carries the badge below, so it skips "My own site, not a client’s." */
  cardSummary:
    "The form had no way to send email, so I connected a sending service, added three DNS records and followed a test message to the inbox.",
  badge: "My own site, not a client’s",
  publishedAt: "2026-12-27",
  testedOn: "15 December 2026",
  record: [
    { term: "Form", body: "ridom.dev/contact" },
    { term: "Cause", body: "No sending service was connected, so the form couldn’t send." },
    { term: "Changed", body: "Connected Resend, added one DKIM record and two sending records, and set the sender to contact@ridom.dev." },
    { term: "Left alone", body: "The records that bring mail in to info@ridom.dev." },
    { term: "Test", body: "Sent 15 December 2026 at 05:17:04 UTC. SPF, DKIM and DMARC passed." },
    { term: "Arrived", body: "Gmail, 05:17:13 UTC, in the Promotions tab." },
  ],
} as const;
