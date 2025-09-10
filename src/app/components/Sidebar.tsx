import React from 'react';
import Image from 'next/image';
import { REM } from "next/font/google";
import Link from 'next/link';

const rem = REM({
  subsets: ["latin"],
  weight: ["600"],
});

const Sidebar = () => {
  return (
    <div className='bg-[#1F005A] w-72 min-h-screen rounded-tr-xl rounded-br-xl flex flex-col justify-between p-4'>
      
      <div>
        <div className='flex items-center gap-2 mb-10'>
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={50} 
            height={50}
          />
          <h1 className={`${rem.className} text-white font-bold text-2xl`}>DotFlow</h1>
        </div>

        <div className='flex items-center gap-4 px-4 py-3 hover:bg-[#30008C] cursor-pointer rounded-xl transition-colors duration-200 '>
          <Image
            src="/images/lousa.png"
            alt='quadro'
            width={25}
            height={25}
          />
          <p className='reddit-sans text-white text-base'>Quadro</p>
        </div>
      </div>

      <div className='flex flex-col gap-2 mb-10'>

        <div className='flex items-center gap-4 px-4 py-3 hover:bg-[#30008C] cursor-pointer rounded-xl transition-colors duration-200 '>
          <Image
            src="/images/do-utilizador.png"
            alt="usuario"
            width={25}
            height={25}
          />
          <p className='reddit-sans text-white text-base'>Usuário</p>
        </div>

        <div className='flex items-center gap-4 px-4 py-3 hover:bg-[#30008C] cursor-pointer rounded-xl transition-colors duration-200'>
          <Image
            src="/images/sair-do-usuario.png"
            alt="sair"
            width={25}
            height={25}
            style={{ transform: "rotate(180deg)" }}
          />
          <p className='reddit-sans text-white text-base'>Sair</p>
        </div>
      </div>
      
    </div>
  );
};

export default Sidebar;