"use client";

import Link from "next/link";
import { AlertCircle, ShieldAlert, Lock } from "lucide-react";

type Props = {
  error: Error & { status?: number };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  // Detecta o status do erro, default 500
  const status = error.status ?? 500;

  switch (status) {
    case 401:
      return <Unauthorized />;
    case 403:
      return <Forbidden />;
    default:
      return <InternalError reset={reset} />;
  }
}

// -------------------- Componentes Específicos -------------------- //

function Unauthorized() {
  return (
    <Base
      icon={<Lock className="h-20 w-20 text-7smile-orange" />}
      title="Acesso restrito"
      message="Você precisa estar logado para acessar esta página."
      action={
        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-full bg-7smile-orange px-8 py-4 font-bold text-white transition hover:bg-7smile-blue-dark"
        >
          Ir para login
        </Link>
      }
    />
  );
}

function Forbidden() {
  return (
    <Base
      icon={<ShieldAlert className="h-20 w-20 text-7smile-orange" />}
      title="Sem permissão"
      message="Você não tem autorização para acessar este conteúdo."
      action={
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-7smile-orange px-8 py-4 font-bold text-white transition hover:bg-7smile-blue-dark"
        >
          Voltar ao início
        </Link>
      }
    />
  );
}

function InternalError({ reset }: { reset: () => void }) {
  return (
    <Base
      icon={<AlertCircle className="h-20 w-20 text-7smile-orange" />}
      title="Erro interno do servidor"
      message="Ocorreu um problema inesperado. Tente novamente."
      action={
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-7smile-orange px-8 py-4 font-bold text-white transition hover:bg-7smile-blue-dark"
        >
          Tentar novamente
        </button>
      }
    />
  );
}

// -------------------- Componente Base -------------------- //

function Base({
  icon,
  title,
  message,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  message: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <div className="mb-6">{icon}</div>
      <h1 className="mb-2 text-4xl font-extrabold text-7smile-blue-dark">{title}</h1>
      <p className="mb-8 max-w-md text-slate-500">{message}</p>
      {action}
    </div>
  );
}
