"use client";

import { Link } from "lucide-react";
import { Button } from "../components";

export default function NotFoundPage() {
  return (
    <div
      className={`primary-background flex pt-4 w-full p-8 justify-center min-h-screen flex-row md:p-10 md:mt-0`}
    >
      <div className="flex justify-center flex-col items-center gap-3 md:w-[80%] md:flex-row md:gap-0">
        <div className="flex flex-col justify-center gap-3 md:gap-3 md:flex-1 ">
          <p className="font-bold text-3xl/tight text-wrap">
            Ops! Página
            <br /> não encontrada...
          </p>
          <p className="font-regular italic text-2xl/tight ">
            Parece que esse canto da plataforma está vazio.
          </p>

          <div className="hidden md:block mt-3">
            <Link href="/">
              <Button variant="primary">Voltar ao Sistema</Button>
            </Link>
          </div>
        </div>
        <div className="flex md:flex-1 items-center justify-center">
          <img src="/logo.svg" alt="Ops! Página não encontrada..." />
        </div>

        <div className="block w-full md:hidden">
          <Link href="/">
            <Button variant="primary">Voltar ao Sistema</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
