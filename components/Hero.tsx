"use client";

import Link from "next/link";
import { Gift, Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[82vh] md:min-h-[88vh] bg-[#0A0A0A] text-white flex items-center overflow-hidden border-b border-white/10">
      
      {/* 1. IMAGEN DE FONDO (tecnohero.png) */}
      <img
        src="/tecnohero.png"
        alt="DADDY - Tecnología, Conectividad y Seguridad"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 scale-[1.01]"
      />

      {/* Degradados oscuros para que el texto se lea impecable */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30 z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/50 z-0" />

      {/* 2. DETALLES NAVIDEÑOS SUPERIORES (Guirnalda fina de luces cálidas) */}
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none overflow-hidden">
        {/* Cable sutil */}
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="w-full h-8 md:h-10 opacity-75"
        >
          <path
            d="M0,4 Q150,32 300,6 T600,6 T900,6 T1200,6"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Lucecitas titilando */}
        <div className="absolute top-2 inset-x-0 flex justify-around px-6">
          {[
            "bg-amber-300 shadow-[0_0_12px_#fcd34d]",
            "bg-red-500 shadow-[0_0_12px_#ef4444]",
            "bg-white shadow-[0_0_12px_#ffffff]",
            "bg-amber-300 shadow-[0_0_12px_#fcd34d]",
            "bg-red-500 shadow-[0_0_12px_#ef4444]",
            "bg-white shadow-[0_0_12px_#ffffff]",
            "bg-amber-300 shadow-[0_0_12px_#fcd34d]",
            "bg-red-500 shadow-[0_0_12px_#ef4444]",
          ].map((estilo, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full animate-pulse ${estilo}`}
              style={{
                animationDelay: `${i * 250}ms`,
                marginTop: i % 2 === 0 ? "4px" : "14px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Destellos suaves flotantes (efecto nieve minimalista) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <span className="absolute top-[18%] left-[12%] w-1.5 h-1.5 bg-white/50 rounded-full animate-ping" style={{ animationDuration: "4s" }} />
        <span className="absolute top-[28%] right-[22%] w-1 h-1 bg-amber-200/70 rounded-full animate-pulse" />
        <span className="absolute top-[14%] right-[38%] w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse" />
        <span className="absolute bottom-[25%] right-[15%] w-1.5 h-1.5 bg-amber-300/50 rounded-full animate-ping" style={{ animationDuration: "5s" }} />
      </div>

      {/* 3. CONTENIDO PRINCIPAL */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="max-w-2xl">
          
          {/* Badge Navideño sutil */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-red-200 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Edición Especial Navidad
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.06] text-white mb-5 drop-shadow-lg">
            Tecnología, Conectividad y Seguridad.
          </h1>

          {/* Bajada */}
          <p className="text-lg md:text-2xl text-gray-300 font-light tracking-tight mb-10">
            Todo en un solo lugar.
          </p>

          {/* Botones de Acción */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/catalogo"
              className="group inline-flex items-center justify-center gap-3 bg-[#E60000] hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(230,0,0,0.45)] hover:shadow-[0_0_35px_rgba(230,0,0,0.65)] hover:-translate-y-0.5 text-base"
            >
              <Gift className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
              Promo navideña
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors text-base"
            >
              Ver catálogo
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}