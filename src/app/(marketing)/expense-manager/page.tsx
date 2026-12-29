import type { Metadata } from "next";
import {
  ExpenseCategories,
  ExpenseFuelBand,
  ExpenseHero,
  ExpenseLog,
  ExpenseShared,
} from "@/features/expenses/components/ExpenseManagerSections";
import { DigitalGarageRideBand } from "@/features/garage/components/DigitalGarageSections";

export const metadata: Metadata = {
  title: "Expense Manager",
  description:
    "Ride together, keep expenses clear. Log trip costs, submit receipts and track what you paid and what you're owed in The Good Biker app.",
};

/** Expense Manager (app feature) page. App CTAs open the app download popup on the homepage only. */
export default function ExpenseManagerPage() {
  return (
    <>
      <ExpenseHero />
      <ExpenseCategories />
      <ExpenseLog />
      <ExpenseShared />
      <ExpenseFuelBand />
      <DigitalGarageRideBand />
    </>
  );
}
