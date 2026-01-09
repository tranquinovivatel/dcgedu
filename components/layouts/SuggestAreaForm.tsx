"use client";
import { useState } from "react";
import clsx from "clsx";

type StatusType = "success" | "error" | "";

export default function SuggestAreaForm() {
  const [status, setStatus] = useState<{ message: string; type: StatusType } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as typeof e.target & {
      name: { value: string };
      description: { value: string };
    };

    const data = {
      name: form.name.value.trim(),
      description: form.description.value.trim(),
    };

    if (!data.name || !data.description) return;

    setLoading(true);
    setStatus(null);

    try {
      // Simulação de delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // ----- Conexão API real -----
      // const response = await fetch("/api/suggest-area", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // });
      // if (!response.ok) throw new Error("Erro ao enviar sugestão");

      console.log("Sugestão enviada:", data);

      setStatus({ message: "Sugestão enviada com sucesso!", type: "success" });

      // Limpar campos
      form.name.value = "";
      form.description.value = "";

      // Limpar status depois de 4s
      setTimeout(() => setStatus(null), 4000);
    } catch (err) {
      console.error(err);
      setStatus({ message: "Erro ao enviar sugestão. Tente novamente.", type: "error" });

      // Limpar status depois de 4s
      setTimeout(() => setStatus(null), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative max-w-xl mx-auto">
      {/* Form */}
      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Nome da nova área"
          required
          disabled={loading}
          className={clsx(
            "p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-7smile-orange transition duration-300",
            loading && "opacity-50 cursor-not-allowed"
          )}
        />
        <textarea
          name="description"
          placeholder="Descrição da nova área"
          required
          disabled={loading}
          className={clsx(
            "p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-7smile-orange resize-none h-32 transition duration-300",
            loading && "opacity-50 cursor-not-allowed"
          )}
        />
        <button
          type="submit"
          disabled={loading}
          className={clsx(
            "bg-7smile-orange text-white font-bold py-3 px-6 rounded-lg transition transform flex items-center justify-center",
            loading ? "opacity-60 cursor-not-allowed animate-pulse" : "hover:scale-105"
          )}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          ) : (
            "Enviar Sugestão"
          )}
        </button>
      </form>

      {/* Toast animado */}
      {status && (
        <div
          className={clsx(
            "absolute top-0 right-0 mt-2 mr-2 px-4 py-3 rounded shadow-lg text-white font-semibold transform transition-all duration-500",
            status.type === "success" ? "bg-green-500 animate-slideIn" : "bg-red-500 animate-shake"
          )}
        >
          {status.message}
        </div>
      )}
    </div>
  );
}
