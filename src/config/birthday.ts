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
  name: "Amara",
  nickname: "my love",
  /** YYYY-MM-DD */
  date: "2027-01-01",
  /** How you sign your letters */
  from: "Yours, always",

  /** The day you became "us" (YYYY-MM-DD). Set to "" to hide the counter. */
  since: "2023-02-14",

  /* ── Heart of stars: small things you noticed ────────── */
  stars: [
    "The way you hum when you think nobody is listening.",
    "How you save the last bite for someone else.",
    "Your sleepy voice in the morning.",
    "How you remember everyone's little details.",
    "The face you make when food is really good.",
    "How you reach for my hand without looking.",
    "Your excitement over tiny, silly things.",
    "How gentle you are with people who are hurting.",
    "The way you say my name.",
    "That you stayed, even on my difficult days.",
  ],
  starsComplete: "Every one of these is a reason my heart looks like you.",

  /* ── Quick replies she can send back at the very end ─── */
  replies: ["Come hug me right now", "I'm crying happy tears", "You owe me a kiss", "I love you too"],

  /* ── Love coupons: only promise what you'll really do ─── */
  coupons: [
    { title: "One very long hug", note: "No time limit. No letting go first." },
    { title: "Movie night, your pick", note: "I will not complain. Not even once." },
    { title: "Breakfast in bed", note: "Made by me, with love and possibly toast crumbs." },
    { title: "A day with no phones", note: "Just us, the whole day." },
    { title: "You win the argument", note: "Use wisely. Valid once." },
    { title: "A surprise date", note: "You only have to show up looking like you." },
  ],

  /* ── Opening screen ──────────────────────────────────── */
  intro: {
    eyebrow: "A little universe made just for you",
    headline: "To the most beautiful part of my universe.",
    supporting: "Today, I created something special. Just for you.",
    button: "Enter Your Little Universe",
  },

  /* ── Birthday welcome ────────────────────────────────── */
  welcome: {
    greeting: "Happy Birthday,",
    message:
      "If I could give you one thing in life, I would give you the ability to see yourself through my eyes.",
  },

  /* ── Our story ───────────────────────────────────────── */
  timeline: [
    {
      date: "The beginning",
      title: "The day we met",
      description:
        "I didn't know it yet, but that was the day everything quietly rearranged itself around you.",
      image: "/images/timeline/day-we-met.jpg",
      imageAlt: "The day we met",
    },
    {
      date: "Not long after",
      title: "Our first conversation",
      description:
        "We talked about nothing in particular, and I remember not wanting it to end.",
      image: "/images/timeline/first-conversation.jpg",
      imageAlt: "Around the time of our first conversation",
    },
    {
      date: "One evening",
      title: "Our first special memory",
      description:
        "There was a moment when you looked over at me, and I thought: I want to keep this one.",
      image: "/images/timeline/first-memory.jpg",
      imageAlt: "Our first special memory",
    },
    {
      date: "You know the one",
      title: "Our funniest moment",
      description:
        "We laughed until neither of us could breathe. I still can't tell that story with a straight face.",
      image: "/images/timeline/funniest.jpg",
      imageAlt: "Our funniest moment",
    },
    {
      date: "My favourite",
      title: "Our favourite day together",
      description:
        "No grand plans. Just you, the whole day, and the feeling that I was exactly where I belonged.",
      image: "/images/timeline/favourite-day.jpg",
      imageAlt: "Our favourite day together",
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
    salutation: "My dearest Amara,",
    paragraphs: [
      "I've tried to write this a few times, because nothing sounds as big as what I actually feel.",
      "Before you, I didn't know that someone could make the world feel softer. You did that without even trying: in how you listen, how you laugh, how you stay.",
      "Thank you for every patient moment, every silly one, and every time you made me want to be a little better than I was the day before.",
      "I don't know everything the future holds. I only know that I want you in every part of it.",
      "Happy birthday. I love you more than this page can carry.",
    ],
    signature: "With all my heart",
  },

  /* ── The final surprise ──────────────────────────────── */
  finale: {
    giftPrompt: "There's one more thing.",
    message:
      "No matter how many birthdays come and go, I hope I get to celebrate countless more with you. Happy Birthday, my favorite person.",
    farewell: "And that's only the beginning.",
    /** Number of candles on the cake (1–9 looks best) */
    candles: 5,
  },

  /* ── Sound ───────────────────────────────────────────── */
  audio: {
    music: "/music/our-song.mp3",
    musicTitle: "Our song",
    /** Set to "" if you don't want a voice note */
    voiceNote: "/audio/voice-note.mp3",
  },
};
