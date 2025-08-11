import { SignUpForm } from "@/components/ui/form/SignUpForm";
import { signup } from "@/app/action/auth";

export default function Login() {
  return <SignUpForm formAction={signup} />;
}
