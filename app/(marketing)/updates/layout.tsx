import type { Metadata } from "next";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  alternates: { canonical: "/updates" },
};

export default function UpdatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
