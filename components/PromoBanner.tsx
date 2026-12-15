"use client";

import Link from "next/link";
import { Gift, Sparkles, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function PromoBanner() {
  const [timeLeft, setTimeLeft] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    // Fecha límite: 24 de diciembre de 2026 a las 23:59:59
    const targetDate = new Date("2026-12-24T23:59:59").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
          horas: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutos: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          segundos: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      id="promo-navidena"
      className="w-full bg-[#E60000] text-white overflow-hidden relative border-y-4 border-black scroll-mt-20"
    >
      {/* 1. FONDO DE RAYOS CONCÉNTRICOS */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, transparent 0deg 15deg, #000 15deg 30deg)",
          backgroundPosition: "center center",
        }}
      />

      {/* 2. ELEMENTOS FLOTANTES NAVIDEÑOS */}
      <div className="absolute top-6 left-6 z-10 opacity-80 animate-bounce delay-700 hidden md:block">
        <Sparkles className="text-yellow-400 w-12 h-12 drop-shadow-lg" />
      </div>
      <div className="absolute bottom-6 right-8 z-10 opacity-80 animate-pulse hidden md:block">
        <Gift className="text-white w-16 h-16 drop-shadow-lg" />
      </div>
      <div className="absolute top-1/2 left-8 -translate-y-1/2 z-10 rotate-[-15deg] bg-black text-white font-black px-4 py-2 border-2 border-white shadow-[4px_4px_0px_#fff] hidden lg:block">
        STOCK LIMITADO
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14 flex flex-col md:flex-row items-center justify-center relative z-20 gap-8">
        <div className="flex flex-col items-center justify-center w-full relative">
          {/* Tag de fecha lateral */}
          <div className="absolute -left-4 md:left-[8%] top-0 md:top-10 -rotate-90 bg-black text-white text-[10px] md:text-xs font-bold px-3 py-1 tracking-widest uppercase border border-white/20 whitespace-nowrap hidden sm:block">
            HASTA EL 24 DE DIC. DE 2026
          </div>

          <div className="relative group text-center">
            <h2 className="font-oswald text-6xl md:text-8xl lg:text-[110px] font-black uppercase tracking-tighter leading-[0.85] text-white drop-shadow-[4px_4px_0px_#000] md:drop-shadow-[8px_8px_0px_#000] italic mb-1 transform -skew-x-6 relative z-20">
              PROMO
            </h2>
            <h2 className="font-oswald text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-black uppercase tracking-tighter leading-[0.85] text-white drop-shadow-[4px_4px_0px_#000] md:drop-shadow-[8px_8px_0px_#000] italic mb-4 transform -skew-x-6 relative z-20">
              NAVIDEÑA
              <span className="text-yellow-400 text-4xl md:text-6xl absolute -top-2 -right-6 md:-right-12 drop-shadow-[3px_3px_0px_#000]">
                *
              </span>
            </h2>

            {/* Sticker de descuento */}
            <div className="absolute -bottom-6 md:-bottom-8 -right-2 md:-right-10 z-30 transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
              <div className="bg-[#00E5FF] text-black font-black text-2xl md:text-4xl px-4 py-2 border-4 border-black shadow-[4px_4px_0px_#000] italic">
                30% OFF
              </div>
            </div>
          </div>

          {/* Subtítulo */}
          <div className="bg-[#00E5FF] text-black border-4 border-black px-6 py-2 shadow-[6px_6px_0px_#000] mt-10 md:mt-12 mb-6 transform -skew-x-3">
            <h3 className="font-oswald text-xl md:text-3xl font-black tracking-tight uppercase text-center">
              ¡REGALÁ TECNOLOGÍA ESTA NAVIDAD!
            </h3>
          </div>

          <p className="font-poppins text-sm md:text-base text-white font-bold mb-8 text-center max-w-lg drop-shadow-md">
            Ahorrá a lo grande en smartphones, audio, gaming y seguridad. Comprá de forma inteligente en DADDY antes de Nochebuena.
          </p>

          {/* Botón CTA */}
          <Link
            href="/catalogo"
            className="bg-yellow-400 text-black font-oswald font-black text-xl md:text-2xl uppercase tracking-wider py-4 px-12 md:px-16 rounded-full border-4 border-black hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_0px_#000] transition-all duration-300 flex items-center gap-3 shadow-[0_6px_0px_#000] relative group overflow-hidden"
          >
            <div className="absolute inset-0 w-8 h-full bg-white/50 -skew-x-12 -translate-x-32 group-hover:animate-[shine_1s_ease-in-out]" />
            Ver ofertas &rarr;
          </Link>

          {/* CUENTA REGRESIVA EN BLANCO Y NEGRO */}
          <div className="mt-10 flex items-center gap-4 bg-white px-6 py-3 border-4 border-black shadow-[4px_4px_0px_#000] transform -skew-x-3">
            <Clock className="text-black w-6 h-6 animate-pulse" />
            <div className="flex items-center gap-3 font-oswald font-black text-black">
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl leading-none">
                  {timeLeft.dias.toString().padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-widest">DÍAS</span>
              </div>
              <span className="text-2xl -mt-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl leading-none">
                  {timeLeft.horas.toString().padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-widest">HRS</span>
              </div>
              <span className="text-2xl -mt-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl leading-none">
                  {timeLeft.minutos.toString().padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-widest">MIN</span>
              </div>
              <span className="text-2xl -mt-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl leading-none text-[#E60000]">
                  {timeLeft.segundos.toString().padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-widest text-[#E60000]">
                  SEG
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}