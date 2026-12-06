import type { Metadata } from "next";

/* Utility page — excluded from indexing; confirmation is reached only
 * after a completed Razorpay checkout redirect. */
export const metadata: Metadata = {
  title: "Payment Confirmation",
  description: "Payment confirmation for Optimax Studio purchases.",
  robots: { index: false, follow: false },
};

export default function PaymentSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
