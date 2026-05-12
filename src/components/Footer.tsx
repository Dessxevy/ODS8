import { Scale, Github, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="
        mt-10
        container
        mx-auto
        px-4 md:px-6
        py-8
        flex flex-col md:flex-row
        justify-between
        items-center
        gap-4
        border-t
        border-[#E7D9DE]
        text-xs
        font-medium
        text-slate-600
      "
    >

      {/* Contatos */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-center md:text-left">
        <span className="flex items-center gap-2">
          <Scale size={14} className="text-[#A21942]" />
          Disque 158
        </span>

        <span className="flex items-center gap-2">
          <Mail size={14} className="text-[#A21942]" />
          ouvidoria@trt2.jus.br
        </span>
      </div>

      {/* Centro / Créditos */}
      <div className="flex items-center gap-2 text-center">
        <span className="w-2 h-2 rounded-full bg-[#A21942] animate-pulse"></span>

        <span className="uppercase tracking-widest text-[10px] md:text-xs text-[#7A1332]">
          Andressa Evellyn de Andrade — Conscientização ODS 8 © {new Date().getFullYear()}
        </span>
      </div>

      {/* Links sociais*/}
      <div className="flex gap-3 text-[#A21942]">
        <a
          href="https://github.com/Dessxevy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github
            size={16}
            className="cursor-pointer hover:opacity-70 transition"
          />
        </a>

        <a
          href=""
          target="_blank"
          rel="noopener noreferrer"
        >
          <Globe
            size={16}
            className="cursor-pointer hover:opacity-70 transition"
          />
        </a>
      </div>

    </footer>
  );
}