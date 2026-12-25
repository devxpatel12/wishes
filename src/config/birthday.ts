/**
 * ✦ A Little Universe: everything she reads and sees is edited here.
 *
 * Replace the placeholder words with your own. You never need to touch a component.
 *
 * Photos go in   public/images/...   and are referenced as "/images/..."
 * Music goes in  public/music/       Voice note goes in public/audio/
 * A missing file is fine: you'll see an elegant placeholder (or the control is
 * hidden in production). Run `npm run build` again after adding files.
 */

export type Milestone = {
  date: string; // free text: "14 February 2023", "That rainy Tuesday"
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export type Reason = { title: string; detail: string };

export type Memory = {
  image: string;
  alt: string;
  caption?: string;
  date?: string;
  shape: "portrait" | "square" | "landscape";
};

export type OpenWhenLetter = { label: string; message: string[] };

export type Dream = { title: string; note: string; image?: string };

export const birthday = {
  /* ── Her ─────────────────────────────────────────────── */
  name: "Pooja",
  nickname: "someone special",
  /** YYYY-MM-DD */
  date: "2026-12-26",
  /** How you sign your letters */
  from: "Thinking of you",

  /** The day you became "us" (YYYY-MM-DD). Set to "" to hide the counter. */
  since: "", // e.g. the day you first chatted, "2026-11-05"

  /* ── Heart of stars: small things you noticed ────────── */
  stars: [
    "Our first hello, even if we didn't say much after it.",
    "How talking slowly started to feel easy.",
    "Seeing you appear on my screen.",
    "Late-night video calls.",
    "Daytime chats whenever we're both free.",
    "Eating lunch with you, one screen away.",
    "Your virtual hugs.",
    "Those little virtual kisses.",
    "The connection I've been feeling lately.",
    "The thought of meeting you for the first time.",
  ],
  starsComplete: "Small moments, and every one of them has felt special to me.",

  /* ── The unlock game, played before she gets in ──────── */
  quiz: {
    eyebrow: "Unlock your universe",
    questions: [
      { ask: "Did you smile when you saw this was made for you?", yes: "Yes, I did", no: "Not really" },
      { ask: "I love you, Pooja. Do you love me too?", yes: "I love you too", no: "Not yet" },
    ],
    /** The "no" button changes to these as it escapes */
    noLabels: ["Are you sure?", "Think again", "Pretty please?", "Wrong one!", "Can't catch me"],
    teases: ["Oops, it ran away.", "Nice try!", "That button is shy.", "Not that one…", "The other one looks lovely.", "Still trying? Cute."],
    success: "Unlocked! You just made my day.",
    enter: "Step into my world",
  },

  /* ── Love coupons: only promise what you'll really do ─── */
  coupons: [
    { title: "A late-night video call", note: "Stories, silly things, or just company." },
    { title: "A lunch date on screen", note: "You bring your plate, I'll bring mine." },
    { title: "One big virtual hug", note: "Delivered as soon as you ask." },
    { title: "Movie night on call", note: "You pick. We press play together." },
    { title: "A song, chosen for you", note: "With the reason it made me think of you." },
    { title: "Coffee when we first meet", note: "Whenever you feel ready. My treat." },
  ],

  /**
   * YOUR WhatsApp number, with country code.
   * Her replies, wish and coupons open in a chat with you. If left "", she picks the chat herself.
   */
  whatsapp: "917457929358",

  /* ── Opening screen ──────────────────────────────────── */
  intro: {
    eyebrow: "A little universe made just for you",
    headline: "To someone who has made my days a little brighter.",
    supporting: "Today, I created something special. Just for you.",
    button: "Enter Your Little Universe",
  },

  /* ── Birthday welcome ────────────────────────────────── */
  welcome: {
    greeting: "Happy Birthday,",
    message:
      "I haven't known you for long, but I'm so glad I get to wish you today.",
  },

  /* ── Our story ───────────────────────────────────────── */
  timeline: [
    {
      date: "Early November",
      title: "A hello, online",
      description: "We found each other online. I didn't know then how much I'd come to look forward to you.",
      image: "/images/timeline/day-we-met.jpg",
      imageAlt: "When we met online",
    },
    {
      date: "At first",
      title: "A quiet beginning",
      description: "We didn't talk much in those first days. Some good things take a little time.",
      image: "/images/timeline/first-conversation.jpg",
      imageAlt: "Our early chats",
    },
    {
      date: "Lately",
      title: "Late-night calls",
      description: "Video calls while the night gets late, and talks in the day whenever we're both free.",
      image: "/images/timeline/first-memory.jpg",
      imageAlt: "A late-night video call",
    },
    {
      date: "Lunch time",
      title: "Lunch, together-ish",
      description: "Two plates, two screens, one video call. An ordinary meal that feels special with you there.",
      image: "/images/timeline/funniest.jpg",
      imageAlt: "Lunch on video",
    },
    {
      date: "Little moments",
      title: "Virtual hugs and kisses",
      description: "They travel through a screen, but to me they feel sincere.",
      image: "/images/timeline/favourite-day.jpg",
      imageAlt: "A virtual hug",
    },
  ] satisfies Milestone[] as Milestone[],

  /* ── Reasons I love you ──────────────────────────────── */
  reasons: [
    { title: "Your smile", detail: "It arrives slowly, then all at once, and I forget whatever I was worried about." },
    { title: "Your laugh", detail: "Especially the one you try to hold in. It is my favourite sound in any room." },
    { title: "The way you care", detail: "You notice the small things people don't say out loud, and you answer them anyway." },
    { title: "Ordinary moments", detail: "Grocery runs, long queues, quiet mornings. With you they somehow become the good part." },
    { title: "You feel like home", detail: "Wherever we are, the moment you're beside me, something in me settles." },
    { title: "Your courage", detail: "You do the hard things even when you're scared. I watch, and I'm so proud." },
    { title: "Your curious mind", detail: "The questions you ask make me see the world as if it were new." },
    { title: "Simply you", detail: "No list could hold it. I love you for being exactly, entirely yourself." },
  ] as Reason[],

  /* ── Memory gallery ──────────────────────────────────── */
  memories: [
    { image: "/images/memories/01.jpg", alt: "Memory 1", caption: "The golden hour", date: "Spring", shape: "portrait" },
    { image: "/images/memories/02.jpg", alt: "Memory 2", caption: "You, mid-laugh", date: "Summer", shape: "square" },
    { image: "/images/memories/03.jpg", alt: "Memory 3", caption: "Our little adventure", date: "Summer", shape: "landscape" },
    { image: "/images/memories/04.jpg", alt: "Memory 4", caption: "Coffee & you", date: "Autumn", shape: "square" },
    { image: "/images/memories/05.jpg", alt: "Memory 5", caption: "That view", date: "Autumn", shape: "portrait" },
    { image: "/images/memories/06.jpg", alt: "Memory 6", caption: "Just because", date: "Winter", shape: "portrait" },
    { image: "/images/memories/07.jpg", alt: "Memory 7", caption: "Late night drive", date: "Winter", shape: "landscape" },
  ] as Memory[],

  /* ── Open when… ──────────────────────────────────────── */
  openWhen: [
    {
      label: "you miss me",
      message: [
        "Close your eyes for a second. Think of the last time we hugged and nobody wanted to let go first.",
        "I'm missing you too, probably right now. Call me. I'll always be glad it's you.",
      ],
    },
    {
      label: "you're sad",
      message: [
        "You don't have to be okay right away. You're allowed to feel all of it.",
        "Just know you are not carrying it alone. I'm on your side, today and every day after.",
      ],
    },
    {
      label: "you need a smile",
      message: [
        "Remember when we laughed so hard that everyone stared? Worth it.",
        "Also: you are ridiculously cute when you pretend you're not smiling. Like now.",
      ],
    },
    {
      label: "you can't sleep",
      message: [
        "Breathe in slowly. Breathe out even slower.",
        "Imagine my arm around you, the room quiet, nothing left to solve until morning. Goodnight, love.",
      ],
    },
    {
      label: "you want to remember us",
      message: [
        "Scroll back to our story, then look at the photos a little longer than usual.",
        "All of that really happened. And the best part is, we're not finished.",
      ],
    },
  ] as OpenWhenLetter[],

  /* ── Our future ──────────────────────────────────────── */
  future: {
    intro: "Some things haven't happened yet. I already love them.",
    places: [
      { title: "Kyoto in blossom season", note: "Slow walks and too many photos of you under pink trees.", image: "/images/future/kyoto.jpg" },
      { title: "The Amalfi coast", note: "Lemon gelato, sea air, and getting happily lost.", image: "/images/future/amalfi.jpg" },
      { title: "Under the northern lights", note: "Wrapped in one blanket, pretending we aren't freezing.", image: "/images/future/aurora.jpg" },
    ] as Dream[],
    experiences: ["Cooking something far too ambitious", "A road trip with no fixed destination", "Dancing in the kitchen at midnight"],
    dreams: ["A home with a sunny corner just for you", "Sunday mornings that never hurry", "Growing old and still flirting"],
    promises: ["I will listen, even when I don't have the answer.", "I will keep choosing you, on easy days and hard ones.", "I will celebrate you, not only today."],
    adventures: ["The next chapter", "And the one after that", "Every one, together"],
  },

  /* ── The letter ──────────────────────────────────────── */
  letter: {
    salutation: "Dear Pooja,",
    paragraphs: [
      "Happy birthday. We met online only last month, and at first we didn't say very much. I'm really glad we kept talking.",
      "Lately I've felt a genuine connection with you. The late-night video calls, the chats when we're both free, the lunches with you on my screen: these small moments feel sincere and special to me.",
      "If I'm honest, I'm starting to fall for you. We're still getting to know each other, so there's no rush.",
      "I'm looking forward to the day we meet in person for the first time, whenever it feels right for both of us.",
      "Today I just hope you feel celebrated, because you're worth celebrating.",
    ],
    signature: "With warmth",
  },

  /* ── The final surprise ──────────────────────────────── */
  finale: {
    giftPrompt: "There's one more thing.",
    message:
      "I hope this year is kind to you and gives you many reasons to smile. I'm happy to know you, and I'm looking forward to the day I can wish you in person. Happy Birthday, Pooja.",
    farewell: "Until we meet.",
    /** Number of candles on the cake (1–9 looks best) */
    candles: 5,
  },

  /* ── Sound ───────────────────────────────────────────── */
  audio: {
    music: "/audio/happybirthday.mp3",
    musicTitle: "Birthday song",
    /** Set to "" if you don't want a voice note */
    voiceNote: "/audio/voice-note.mp3",
  },
};
