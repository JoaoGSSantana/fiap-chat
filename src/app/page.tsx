"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

export default function Home() {
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const router = useRouter();

  const isDisableLogin = useMemo(() => !name && !password, [name, password]);

  const onSubmitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Algo deu errado na autenticação");
      }

      // Adiciona os cookies
      document.cookie = `username=${data.name}; expires=Thu, 18 Dec 2029 12:00:00 UTC; path=/`;
      document.cookie = `id=${data.id}; expires=Thu, 18 Dec 2029 12:00:00 UTC; path=/`;

      router.push("/persons");
      console.log("Login bem-sucedido:", data);
    } catch (error) {
      console.error(error);

      toast.error(`Erro ao autenticar usuário`, {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }
  };

  return (
    <main className="flex flex-1 flex-col h-screen w-screen items-center justify-center bg-background-900">
      <div className="flex flex-1 flex-col max-h-[45vh] w-[80vw] items-center justify-between gap-3 bg-background-800 rounded-xl p-6">
        <p className="font-sans font-bold text-3xl text-font-900">Fiap chat</p>
        <form
          noValidate
          className="flex flex-1 flex-col h-full w-full gap-3 items-center justify-center"
          onSubmit={onSubmitForm}
        >
          <div className="flex flex-1 flex-col gap-2 w-full p-3">
            <label
              className="font-sans text-lg text-font-900 bg-background-800 ml-4"
              htmlFor="username"
            >
              Digite um nome de usuário
            </label>
            <input
              id="username"
              className="font-sans text-lg text-font-900 bg-background-900 border-font-900 border-[1px] rounded-3xl p-2 pl-6 w-full"
              type="text"
              placeholder="Usuário"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="flex flex-1 flex-col gap-2 w-full p-3">
            <label
              className="font-sans text-lg text-font-900 bg-background-800 ml-4"
              htmlFor="password"
            >
              Digite uma senha
            </label>
            <input
              id="password"
              className="font-sans text-lg text-font-900 bg-background-900 border-font-900 border-[1px] rounded-3xl p-2 pl-6 w-full"
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-row max-h-12 max-w-4/6 mx-auto items-center justify-between gap-8 p-12">
            <Link
              className="text-md text-font-900 font-sans hover:text-white"
              href="/register"
            >
              Não possui uma conta ? Clique aqui e cadastre-se
            </Link>
            <button
              disabled={isDisableLogin}
              className="min-h-11 w-32 font-sans bg-font-900 rounded-xl hover:opacity-80 text-white disabled:opacity-45 disabled:bg-background-900"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </main>
  );
}
