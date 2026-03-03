"use client";

import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/src/components/ui";
import { useAuth } from "@/src/hooks";

export default function SignInPage() {
  const { loading, onSignIn } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-5 gap-16 lg:p-8">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <img src="/logo.svg" alt="Logo" />
          <CardDescription className="text-center">
            Acesse sua conta de forma rápida e segura usando Single Sign-On
            (SSO). Clique aqui para fazer login e acessar todos os recursos com
            uma única conexão.
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex-col gap-2">
          <Button
            type="button"
            data-testid="sign-in-page-btn"
            fullWidth
            onClick={onSignIn}
            loading={loading}
          >
            Entrar com SSO
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
