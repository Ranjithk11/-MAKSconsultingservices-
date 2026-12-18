export const serviceSlugs = [
  "digital-services",
  "financial-advisors",
  "business-strategy",
  "digital-investments",
  "websites-it",
  "marketing-support",
  "staffing",
  "layout-design",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type Offering = {
  slug: ServiceSlug;
  index: string;
  name: string;
  short: string;
  promise: string;
  lede: string;
  audience: string;
  facts: { value: string; label: string }[];
  steps: { title: string; body: string }[];
  delivers: string[];
  notes: { title: string; body: string }[];
  boundary: string;
};

export const offerings: Offering[] = [
  {
    slug: "digital-services",
    index: "01",
    name: "Digital Services (Blockchain)",
    short: "Digital services",
    promise: "A written brief for the blockchain work you actually need built.",
    lede: "Wallets, tokens, contracts, and the desk that sits behind them are different jobs. We name the system, who operates it, and what a person can do on day one.",
    audience: "Teams that want a blockchain product described before anyone writes a contract.",
    facts: [
      { value: "Written", label: "Scope before code" },
      { value: "Named", label: "Who holds the keys" },
      { value: "Public", label: "What a user can see" },
    ],
    steps: [
      {
        title: "Name the job",
        body: "We write whether this is a record, a payment path, a membership, or something else. A vague “blockchain” line is not a brief.",
      },
      {
        title: "Name the operators",
        body: "Who deploys, who can pause, who can upgrade, and who a customer calls when a transfer looks wrong.",
      },
      {
        title: "Hand over the brief",
        body: "You leave with a scope a developer can build from, and a list of what this desk will not pretend to guarantee.",
      },
    ],
    delivers: [
      "A one-page scope of the digital service",
      "A map of roles: user, operator, and desk",
      "A list of what must be visible to a customer",
      "A note of what stays outside this engagement",
    ],
    notes: [
      {
        title: "Separate from investment",
        body: "Building a digital service is not the same as advising someone to buy a token. That work lives on the digital investments page.",
      },
    ],
    boundary:
      "We do not promise a token will rise in price, and we do not ship unaudited contracts as if they were finished law.",
  },
  {
    slug: "financial-advisors",
    index: "02",
    name: "Financial Advisors",
    short: "Financial advice",
    promise: "A plain reading of the numbers you already have.",
    lede: "Advice starts from your accounts, your horizon, and the decision in front of you. We write what the figures show and what they do not.",
    audience: "Households and owners who want a second reading before they commit money.",
    facts: [
      { value: "Yours", label: "Accounts stay in your name" },
      { value: "Written", label: "The recommendation" },
      { value: "Named", label: "The decision it is for" },
    ],
    steps: [
      {
        title: "Collect the facts",
        body: "Income, obligations, cash you can leave untouched, and the decision you are actually making.",
      },
      {
        title: "Separate the questions",
        body: "A tax question, a cash question, and an investment question are not one answer. We label each.",
      },
      {
        title: "Write the note",
        body: "You receive a short note: what we looked at, what we suggest, and what a regulated specialist still has to sign.",
      },
    ],
    delivers: [
      "A fact sheet of the numbers you gave us",
      "A written suggestion for the named decision",
      "A list of documents a chartered accountant or adviser should still see",
    ],
    notes: [
      {
        title: "No invented licence",
        body: "This desk does not claim a SEBI registration it does not hold. Where the law requires a registered adviser, we say so and stop.",
      },
    ],
    boundary:
      "We do not guarantee a return, and we do not move money out of an account that is in your name.",
  },
  {
    slug: "business-strategy",
    index: "03",
    name: "Business Strategy Consulting",
    short: "Strategy",
    promise: "A strategy note a room can argue with.",
    lede: "Strategy here means a choice: what you will do this season, what you will not, and how you will know it worked.",
    audience: "Owners who have a business and need the next season written down.",
    facts: [
      { value: "One", label: "Decision at a time" },
      { value: "Season", label: "Not a five-year poster" },
      { value: "Shared", label: "A note the team can read" },
    ],
    steps: [
      {
        title: "Hear the constraint",
        body: "Cash, people, and the customer you already have. We start there, not from a generic framework.",
      },
      {
        title: "Name the choice",
        body: "Two or three real options, with what each costs in time and money.",
      },
      {
        title: "Write the season",
        body: "What happens in the next few months, who owns it, and what would make you stop.",
      },
    ],
    delivers: [
      "A short strategy note",
      "The options that were set aside, and why",
      "Owners and dates for the work that remains",
    ],
    notes: [
      {
        title: "Consulting, not staffing",
        body: "We write the plan. Hiring the people to run it is the staffing service.",
      },
    ],
    boundary: "We do not sell a strategy deck that avoids the decision.",
  },
  {
    slug: "digital-investments",
    index: "04",
    name: "Digital Investments (Blockchain)",
    short: "Digital investments",
    promise: "A clear account of a digital holding before you add to it.",
    lede: "A blockchain holding needs a name, a custodian, a way in, and a way out. We write those four before anyone talks about a return.",
    audience: "People who already hold, or are about to hold, a digital asset and want the structure written down.",
    facts: [
      { value: "Named", label: "Asset and chain" },
      { value: "Named", label: "Who holds the keys" },
      { value: "Written", label: "How you exit" },
    ],
    steps: [
      {
        title: "Identify the asset",
        body: "What it is, where it lives, and who can move it. A ticker without a custodian is not a plan.",
      },
      {
        title: "Write the risks you can see",
        body: "Key loss, a frozen transfer, a thin market, and fees. We do not invent a yield.",
      },
      {
        title: "Leave the decision with you",
        body: "The note says what we looked at. The buy or the hold stays yours.",
      },
    ],
    delivers: [
      "A holding note: asset, chain, custodian, exit",
      "A plain list of the risks we could see",
      "Questions for a registered adviser where the law requires one",
    ],
    notes: [
      {
        title: "Not a promise of profit",
        body: "Nothing on this page is a forecast. Past movement is not a schedule of future payment.",
      },
    ],
    boundary:
      "We do not quote a guaranteed return, and we do not take custody of your keys.",
  },
  {
    slug: "websites-it",
    index: "05",
    name: "Websites and IT Services",
    short: "Websites and IT",
    promise: "A site and the small systems around it, built to a brief.",
    lede: "A public website, the forms behind it, and the accounts that keep it online. We write the brief, then build what the brief names.",
    audience: "Firms that need a site, a form, or a small internal tool and want it owned in their name.",
    facts: [
      { value: "Yours", label: "Domain and hosting" },
      { value: "Brief", label: "Before the first page" },
      { value: "Handover", label: "Logins in your name" },
    ],
    steps: [
      {
        title: "Write the pages",
        body: "Which pages exist, what each one must say, and what a visitor can do.",
      },
      {
        title: "Build the named work",
        body: "The site, the form, and the mail or desk it talks to. Extra pages wait for a new brief.",
      },
      {
        title: "Hand over the keys",
        body: "Domain, hosting, and the accounts that publish the site sit in your name when we stop.",
      },
    ],
    delivers: [
      "A page list and a short brief",
      "The site or tool named in that brief",
      "A handover of logins and where the content lives",
    ],
    notes: [
      {
        title: "IT stays small on purpose",
        body: "Email, a form, and a simple internal page are in scope. A full company network is a different contract.",
      },
    ],
    boundary: "We do not leave the production login only in our inbox.",
  },
  {
    slug: "marketing-support",
    index: "06",
    name: "Marketing Strategies and Support",
    short: "Marketing",
    promise: "A marketing plan you can run, and support while you run it.",
    lede: "Who the message is for, where it appears, and what you will count. Then we stay close enough to help the next send.",
    audience: "Teams that have a service to offer and need the message and the rhythm written down.",
    facts: [
      { value: "One", label: "Audience at a time" },
      { value: "Counted", label: "What you will measure" },
      { value: "Supported", label: "Help after the plan" },
    ],
    steps: [
      {
        title: "Name the audience",
        body: "One group of people, the offer, and the place they already look.",
      },
      {
        title: "Write the plan",
        body: "Channels, a first message, and the number that tells you whether to continue.",
      },
      {
        title: "Support the next round",
        body: "We review what went out and write the change for the following send.",
      },
    ],
    delivers: [
      "A one-audience marketing note",
      "The first message and where it goes",
      "A short review after the first round",
    ],
    notes: [
      {
        title: "Support is not a media buy",
        body: "We plan and review. Paying a platform for ads is your account, in your name.",
      },
    ],
    boundary: "We do not promise a number of leads.",
  },
  {
    slug: "staffing",
    index: "07",
    name: "Staffing Services",
    short: "Staffing",
    promise: "A shortlist matched to a role you have described.",
    lede: "We write the role, look for people who fit that writing, and hand you a shortlist with why each person is on it.",
    audience: "Offices that need people for a named role and want the brief kept honest.",
    facts: [
      { value: "Written", label: "Role before the search" },
      { value: "Short", label: "A list you can read" },
      { value: "Yours", label: "The hire stays your decision" },
    ],
    steps: [
      {
        title: "Write the role",
        body: "What the person will do in the first month, where they sit, and what is out of scope.",
      },
      {
        title: "Search to that writing",
        body: "We look for people who match the role, not a pile of unrelated profiles.",
      },
      {
        title: "Hand over the shortlist",
        body: "Each name comes with a reason. You interview and you hire.",
      },
    ],
    delivers: [
      "A role note",
      "A shortlist with a reason for each name",
      "A note of who was set aside",
    ],
    notes: [
      {
        title: "You remain the employer",
        body: "Contracts, payroll, and the offer letter are yours unless a later agreement says otherwise.",
      },
    ],
    boundary: "We do not guarantee that a seat will be filled by a date.",
  },
  {
    slug: "layout-design",
    index: "08",
    name: "Commercial and Residential Layout Designs and Artworks",
    short: "Layout and artworks",
    promise: "A layout you can look at before anyone builds.",
    lede: "Commercial floors and residential rooms, drawn so a client can see the arrangement, and artworks that belong to that drawing.",
    audience: "Owners planning a commercial or residential space who want the layout and the artwork agreed first.",
    facts: [
      { value: "Drawn", label: "Before construction" },
      { value: "Both", label: "Commercial and residential" },
      { value: "Paired", label: "Layout and artwork" },
    ],
    steps: [
      {
        title: "Measure the brief",
        body: "The site, the use, and what must stay. A shop floor and a home are not the same drawing.",
      },
      {
        title: "Draw the layout",
        body: "Rooms, circulation, and the places a person actually stands. You see it before work starts on site.",
      },
      {
        title: "Place the artwork",
        body: "Pieces chosen for that layout, with sizes and where they sit.",
      },
    ],
    delivers: [
      "A layout for the named commercial or residential space",
      "An artwork list tied to that layout",
      "A note of what a licensed architect or engineer must still stamp",
    ],
    notes: [
      {
        title: "Design, then the stamp",
        body: "Where the law needs a licensed architect or structural engineer, their stamp is separate from this drawing.",
      },
    ],
    boundary:
      "We do not present a concept layout as an approved building permit.",
  },
];

export function getOffering(slug: string) {
  return offerings.find((offering) => offering.slug === slug);
}
