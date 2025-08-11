import { notFound } from "next/navigation";

const allowedLangs = ["en", "zh"];

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!allowedLangs.includes(lang)) {
    notFound(); // Shows 404 page
  }
  return <>{children}</>;
}
