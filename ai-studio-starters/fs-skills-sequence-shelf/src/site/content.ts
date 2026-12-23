// EDIT: the product's skills, bonuses, matcher, lists and FAQ.
// {brandName} and {refundDays} in the FAQ are filled in from src/brand.ts.
import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  Gift,
  Hand,
  HeartHandshake,
  Rocket,
  ShoppingCart,
  Sprout,
  Timer,
} from "lucide-react";

export type Skill = {
  id: string;
  name: string; // shown on the card
  short: string; // shown on chips and in the matcher
  fits: string; // "when it fits" line
  emails: string[]; // the emails the skill writes, in order
  icon: LucideIcon;
};

export const SKILLS: Skill[] = [
  {
    id: "welcome",
    name: "Welcome sequence",
    short: "Welcome",
    fits: "When someone just joined your list and doesn't know you yet.",
    emails: ["Hello", "Your story", "Best free thing", "First offer"],
    icon: Hand,
  },
  {
    id: "nurture",
    name: "Nurture sequence",
    short: "Nurture",
    fits: "When people like your work but need more trust before they buy.",
    emails: ["A lesson", "A story", "Proof", "Soft offer"],
    icon: Sprout,
  },
  {
    id: "launch",
    name: "Launch sequence",
    short: "Launch",
    fits: "When you open a new offer for a set number of days.",
    emails: ["Doors open", "Why it exists", "Questions", "Last day"],
    icon: Rocket,
  },
  {
    id: "live-class",
    name: "Live class show-up sequence",
    short: "Live class",
    fits: "When people signed up for a live class and you want them to come.",
    emails: ["You're in", "Day before", "Starting now", "Replay"],
    icon: CalendarClock,
  },
  {
    id: "checkout",
    name: "Unfinished checkout sequence",
    short: "Unfinished checkout",
    fits: "When people reach your order page and leave before they pay.",
    emails: ["Still deciding?", "Your questions", "Last note"],
    icon: ShoppingCart,
  },
  {
    id: "onboarding",
    name: "New buyer sequence",
    short: "New buyer",
    fits: "When someone just bought and needs a first win fast.",
    emails: ["Your access", "Start here", "First win", "Next step"],
    icon: Gift,
  },
  {
    id: "winback",
    name: "Win-back sequence",
    short: "Win-back",
    fits: "When subscribers went quiet and you would like them back.",
    emails: ["We miss you", "Best of", "Stay or go"],
    icon: HeartHandshake,
  },
  {
    id: "flash-sale",
    name: "Short sale sequence",
    short: "Short sale",
    fits: "When you want a quick sale for people who already know you.",
    emails: ["Sale opens", "Reminder", "Ends tonight"],
    icon: Timer,
  },
];

export const BONUSES = [
  {
    title: "The Subject Line Desk skill",
    body: "Writes subject lines for any email you paste in, then tells you which two to test first.",
  },
  {
    title: "The Weekly Note skill",
    body: "Turns one idea from your week into a short newsletter your list will want to open.",
  },
];

// The matcher in "The fix" section. Each answer points at one skill id above.
export const MATCHER = {
  question: "What's happening in your business right now?",
  options: [
    { label: "New people keep joining my list", skill: "welcome" },
    { label: "I'm opening a new offer soon", skill: "launch" },
    { label: "People reach checkout and leave", skill: "checkout" },
    { label: "I'm hosting a live class", skill: "live-class" },
    { label: "Someone just bought from me", skill: "onboarding" },
    { label: "My list has gone quiet", skill: "winback" },
  ],
};

export const STEPS = [
  {
    title: "Add the skill to Claude.",
    body: "Upload the skill file in Claude's settings. It takes a minute.",
  },
  { title: "Answer its questions.", body: "They're about your offer and the people you sell to." },
  {
    title: "Paste the emails into your email tool.",
    body: "Whichever one you already use.",
  },
];

export const FOR_YOU = [
  "You sell a course, coaching, a membership or a download, and the offer is ready.",
  "You know you should email your list but never know which emails to send.",
  "You want a full sequence written in one sitting, ready to paste in.",
  "You already have an email tool and need the words that go inside it.",
];

export const NOT_FOR_YOU = [
  "You want someone to write and send the emails for you.",
  "You want a promise of sales. The skills write the emails. Your offer does the selling.",
  "You don't have an offer yet. Every skill starts by asking what you sell.",
  "You want hours of video lessons. There are none to sit through.",
];

export const FAQ = [
  {
    q: "Is this a course?",
    a: "No. There are no lessons. Each skill works with you inside Claude and writes the sequence as you go.",
  },
  {
    q: "Do I need a paid Claude plan?",
    a: "Skills run inside Claude. Check Claude's current plans to see which ones include skills before you buy.",
  },
  {
    q: "Can I use it with other AI tools?",
    a: "Each skill is a plain text file of instructions, so you can read it and reuse it. It was written for Claude.",
  },
  {
    q: "Which email tool does it work with?",
    a: "Any of them. The skill writes the emails. You paste them into the tool that sends your email today.",
  },
  {
    q: "Do I need tech skills?",
    a: "If you can upload a file and answer questions in a chat, you can use these.",
  },
  {
    q: "How do I get it?",
    a: "Right after checkout you get an email with your download link.",
  },
  {
    q: "Who made these?",
    a: "{brandName}. We write Claude skills for people who sell their own courses, coaching and downloads.",
  },
  {
    q: "What if it isn't for me?",
    a: "Write to us within {refundDays} days and we'll send your money back. No forms.",
  },
];
