/**
 * Content for the /expense-manager page (the app's ride expense feature).
 * Images are cropped from the Expense Manager design comp (upscaled 2x); swap in originals with the same names.
 */

const img = (name: string) => `/images/expense-manager/${name}.jpg`;

export const expenseImages = {
  hero: img("hero"),
  receipt: img("receipt"),
  fuelBand: img("fuel-band"),
};

export type ExpenseCategory = "fuel" | "food" | "toll" | "lodging" | "repairs" | "other";

export const expenseCategories: { id: ExpenseCategory; label: string }[] = [
  { id: "fuel", label: "Fuel" },
  { id: "food", label: "Food" },
  { id: "toll", label: "Toll" },
  { id: "lodging", label: "Lodging" },
  { id: "repairs", label: "Repairs" },
  { id: "other", label: "Other" },
];

export const logSteps = [
  "Enter the amount and subject.",
  "Choose a category and attach a receipt.",
  "Submit the claim for approval.",
];

export const sharedPoints = [
  { id: "pool", title: "Total expense pool", text: "See the total shared expenses for the ride." },
  { id: "paid", title: "What you paid", text: "Check how much you’ve paid for the ride." },
  { id: "owed", title: "What you’re owed", text: "See how much is owed to you for the ride." },
] as const;
