"use client";

import React from "react";
import Image from "next/image";
import { REM } from "next/font/google";
import { SearchIcon, MailIcon, LockIcon } from "lucide-react";
import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import Link from "next/link";

const rem = REM({
  subsets: ["latin"],
  weight: ["600"],
});

const Login = () => {
  return (
    <div className="w-full h-[100vh] bg-[#DDE2EF] flex justify-center items-center">
      <div className="bg-white h-[75vh] w-[70vh] rounded-4xl flex flex-col items-center shadow-2xl">
        <div className="flex flex-row mt-17 mb-5 items-center">
          <Image
            src="/images/logo2.png"
            alt="Logo"
            width={40}
            height={50}
            className="mr-3"
          />
          <h1 className={`${rem.className} font-bold text-2xl`}>DotFlow</h1>
        </div>
        <h2 className="reddit-sans text-xl mb-5">Bem-vindo de volta!</h2>
        <div className="grid w-full max-w-sm items-center gap-3">
          <label className="reddit-sans" htmlFor="email">
            Email:{" "}
          </label>
          <div className="relative mb-1">
            <input
              id="email"
              type="email"
              placeholder="Digite seu email aqui.."
              className="pl-5 py-2.5 reddit-sans w-[53vh] rounded-xl text-sm border-2 focus:border-[#9860BE] focus:ring-0 focus:outline-none"
            />
          </div>
          <div className="grid w-full max-w-sm items-center gap-3">
            <label htmlFor="password">Senha:</label>
            <div className="relative">
              <input
                id="password"
                type="password"
                placeholder="Digite sua senha.."
                className="pl-5 py-2.5 reddit-sans w-[53vh] rounded-xl text-sm border-2 focus:border-[#9860BE] focus:ring-0 focus:outline-none"
              />
            </div>
          </div>
        </div>
        <Link href="/forgot-password">
          {" "}
          <span className="text-xs mt-3 reddit-sans text-gray-500 cursor-pointer">
            {" "}
            Esqueceu sua senha?{" "}
          </span>{" "}
        </Link>
        <div className="flex flex-wrap gap-4 items-center">
          <Link href={"/dashboard"}>
            <RippleButton
              variant="default"
              className="my-2 font-bold text-white reddit-sans"
            >
              ENTRAR
            </RippleButton>
          </Link>
        </div>
        <p className="text-xs reddit-sans text-gray-500">
          Não tem uma conta?{" "}
          <span className=" cursor-pointer text-purple-950 font-semibold">
            Cadastre-se
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
