import {
  Bell,
  BriefcaseBusiness,
  CalendarClock,
  CarFront,
  CreditCard,
  PackageCheck,
  ReceiptText,
} from "lucide-react";

export const categories = [
  { name: "Placement & Jobs", icon: BriefcaseBusiness },
  { name: "Banking & Payments", icon: CreditCard },
  { name: "Deliveries & Orders", icon: PackageCheck },
  { name: "Bills & Due Dates", icon: ReceiptText },
  { name: "Travel & Transport", icon: CarFront },
  { name: "Appointments & Reminders", icon: CalendarClock },
];

export const captureSteps = [
  {
    title: "Android notification",
    detail: "An app posts a notification event",
    icon: Bell,
  },
  {
    title: "Listener service",
    detail: "Kotlin NotificationListenerService receives it",
    icon: Bell,
  },
  {
    title: "On-device processing",
    detail: "Text extraction, TF-IDF classification and transaction parsing",
    icon: CreditCard,
    branches: [
      "Pilot category label",
      "Amount, merchant and DEBIT/CREDIT when available",
    ],
  },
  {
    title: "Deduplicate & write",
    detail: "Accepted records go to the app-private database",
    icon: PackageCheck,
  },
  {
    title: "SQLite",
    detail: "prism_engine.db · notifications table",
    icon: ReceiptText,
  },
];

export const readSteps = [
  {
    title: "Shared database",
    detail: "The same app-private SQLite file",
    icon: ReceiptText,
  },
  {
    title: "sqflite queries",
    detail: "Flutter reads notification records",
    icon: CreditCard,
  },
  {
    title: "Riverpod providers",
    detail: "State and data supplied to app screens",
    icon: PackageCheck,
  },
  {
    title: "Flutter interface",
    detail: "Dashboard, category history and analytics",
    icon: Bell,
  },
];

export const plannedSteps = [
  {
    title: "User question",
    detail: "A question about saved notifications",
    icon: Bell,
  },
  {
    title: "Intent planner",
    detail: "Identify the request and a safe time range",
    icon: BriefcaseBusiness,
  },
  {
    title: "Approved data tools",
    detail: "Structured local queries and bounded retrieval",
    icon: ReceiptText,
    branches: [
      "Exact debit / credit totals",
      "Relevant notification records",
    ],
  },
  {
    title: "Evidence boundary",
    detail: "Keep answers limited to retrieved records",
    icon: PackageCheck,
  },
  {
    title: "LLM response",
    detail: "A future assistant explains its evidence",
    icon: CreditCard,
  },
];

export const technologies = [
  { name: "Flutter", detail: "Mobile UI" },
  { name: "Dart", detail: "Application language" },
  { name: "Material 3", detail: "Interface system" },
  { name: "Riverpod", detail: "State management" },
  { name: "Kotlin", detail: "Android listener" },
  { name: "SQLite", detail: "Local notification store" },
  { name: "sqflite", detail: "Flutter database access" },
  { name: "TF-IDF", detail: "Classifier prototype" },
  { name: "fl_chart", detail: "Analytics charts" },
];
