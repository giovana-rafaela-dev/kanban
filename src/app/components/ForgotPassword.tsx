import React from "react";
import Image from "next/image";
import { REM } from "next/font/google";
import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import Link from "next/link";

const rem = REM({
  subsets: ["latin"],
  weight: ["600"],
});

const ForgotPassword = () => {
  return (
    <div className="w-full h-[100vh] bg-[#DDE2EF] flex justify-center items-center">
      <div className="bg-white h-[75vh] w-[70vh] rounded-4xl flex flex-col items-center shadow-2xl relative ">
        <Link href={'/login'}>
          <Image
            src={"/images/de-volta.png"}
            alt="Voltar"
            width={35}
            height={30}
            className="absolute top-6 left-6 cursor-pointer"
          />
        </Link>
        <Image
          src="/images/chave (1).png"
          alt="Logo"
          width={45}
          height={50}
          className="mt-15 mb-4"
        />
        <h2 className="reddit-sans text-xl mb-6 mt-2 font-semibold">
          Esqueceu sua senha?
        </h2>
        <p className="reddit-sans text-gray-500 text-center mb-4.5">
          Não se preocupe, será enviado um e-mail com as instruções de alteração
        </p>
        <div className="grid w-full max-w-sm items-center gap-3">
          <label className="reddit-sans" htmlFor="email">Email: </label> 
          <div className="relative mb-5">
            <input
              id="email"
              type="email"
              placeholder="Digite seu email aqui.."
              className="pl-5 py-2.5 reddit-sans w-[53vh] rounded-xl text-sm border-2 focus:border-[#9860BE] focus:ring-0 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <RippleButton
            variant="default"
            className="my-2 font-bold text-white reddit-sans"
          >
            RESETAR SENHA
          </RippleButton>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
