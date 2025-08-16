import { LoginForm } from "@/components/ui/form/LoginForm";
import { authenticateUser } from "@/app/action/auth";
import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function Login({
  params,
}: {
  params: Promise<{ lang: "en" | "zh" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  console.log("translation label", dict.common.title);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <LoginForm formAction={authenticateUser} />
    </div>
  );
}
