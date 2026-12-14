"use client";

import { useState } from "react";
import {
  Smartphone,
  BatteryCharging,
  Cpu,
  Wrench,
  ShieldCheck,
  Clock,
  MessageCircle,
  CheckCircle2,
  Zap,
  RefreshCw,
} from "lucide-react";

const WHATSAPP_TECNICO = "5493491415777";

const SERVICIOS = [
  {
    titulo: "Cambio de Módulo / Pantalla",
    desc: "Reemplazo de displays OLED y LCD con calibración de color y táctil. Repuestos de máxima calidad.",
    icono: Smartphone,
    consulta: "Cambio de pantalla / módulo",
  },
  {
    titulo: "Reemplazo de Batería",
    desc: "Recuperá la autonomía original de tu equipo con celdas nuevas certificadas y sellado profesional.",
    icono: BatteryCharging,
    consulta: "Cambio de batería",
  },
  {
    titulo: "Pin de Carga y Conectores",
    desc: "Solución a fallas de carga lenta, falso contacto, micrófonos o parlantes obstruidos.",
    icono: Zap,
    consulta: "Reparación de pin de carga / audio",
  },
  {
    titulo: "Microsoldadura y Placa",
    desc: "Diagnóstico avanzado en placa madre, equipos mojados, cortocircuitos y fallas de encendido.",
    icono: Cpu,
    consulta: "Diagnóstico de placa / microsoldadura",
  },
  {
    titulo: "Software y Actualizaciones",
    desc: "Recuperación de sistema operativo, desbloqueos legítimos, respaldos y optimización general.",
    icono: RefreshCw,
    consulta: "Soporte de software / sistema",
  },
  {
    titulo: "Mantenimiento Preventivo",
    desc: "Limpieza interna profunda, cambio de pasta térmica en notebooks/consolas y control general.",
    icono: Wrench,
    consulta: "Mantenimiento preventivo",
  },
];

export default function ServicioTecnicoPage() {
  const [modelo, setModelo] = useState("");
  const [problema, setProblema] = useState("Cambio de pantalla / módulo");
  const [detalle, setDetalle] = useState("");

  const abrirWhatsApp = (mensaje: string) => {
    const url = `https://wa.me/${WHATSAPP_TECNICO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  const enviarPresupuesto = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = `¡Hola Servicio Técnico DADDY! Necesito consultar un presupuesto:\n\n• Equipo/Modelo: ${
      modelo.trim() || "No especificado"
    }\n• Tipo de falla: ${problema}${
      detalle.trim() ? `\n• Detalle adicional: ${detalle.trim()}` : ""
    }`;
    abrirWhatsApp(texto);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans pb-24">
      {/* HERO CON IMAGEN DE FONDO */}
<section className="relative bg-[#0A0A0A] text-white py-20 md:py-28 px-6 border-b border-gray-800 overflow-hidden">
  {/* Imagen de fondo */}
  <img
    src="/tecnico.jpg"
    alt="Laboratorio de Servicio Técnico DADDY"
    className="absolute inset-0 w-full h-full object-cover object-center z-0"
  />

  {/* Capa oscura + degradado para máxima legibilidad */}
  <div className="absolute inset-0 bg-black/65 z-0" />
  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent z-0" />

  {/* Contenido */}
  <div className="relative z-10 max-w-5xl mx-auto text-center">
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-200 bg-black/50 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full mb-6">
      <Wrench className="w-3.5 h-3.5" />
      Laboratorio Especializado DADDY
    </span>

    <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-5 drop-shadow-md">
      Servicio Técnico <br className="hidden sm:block" />
      de Alta Precisión.
    </h1>

    <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto font-light mb-10 drop-shadow">
      Reparamos smartphones, tablets y dispositivos de alta gama con repuestos seleccionados, diagnóstico claro y garantía escrita.
    </p>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={() =>
          abrirWhatsApp(
            "¡Hola Servicio Técnico DADDY! Quiero hacer una consulta por una reparación."
          )
        }
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        Hablar con el Servicio Técnico
      </button>

      <a
        href="#presupuesto"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black/50 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl border border-white/25 transition-colors"
      >
        Pedir presupuesto rápido
      </a>
    </div>
  </div>
</section>

      {/* PILARES DE CONFIANZA */}
      <section className="border-b border-gray-200 bg-[#d4d4d6]">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-black">Garantía Escrita</h3>
              <p className="text-xs text-gray-500">Respaldo real en cada reparación realizada.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-black">Tiempos Express</h3>
              <p className="text-xs text-gray-500">Muchas reparaciones se entregan en el día.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-black">Repuestos Seleccionados</h3>
              <p className="text-xs text-gray-500">Calidad original y OEM testeada antes de entregar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GRILLA DE SERVICIOS */}
      <main className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Qué reparamos
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-black mt-1">
            Soluciones para tu equipo
          </h2>
        </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
  {SERVICIOS.map((serv) => {
    const Icono = serv.icono;
    return (
      <div
        key={serv.titulo}
        className="group bg-[#d4d4d6] border border-gray-200/80 rounded-2xl p-6 flex flex-col justify-between hover:border-black hover:shadow-lg transition-all duration-300"
      >
        <div>
          <div className="w-12 h-12 rounded-xl bg-white text-black shadow-xs flex items-center justify-center mb-5 group-hover:bg-black group-hover:text-white transition-colors">
            <Icono className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-black mb-2">
            {serv.titulo}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            {serv.desc}
          </p>
        </div>

        <button
          onClick={() =>
            abrirWhatsApp(
              `¡Hola Servicio Técnico DADDY! Quiero consultar por: ${serv.consulta}.`
            )
          }
          className="w-full py-2.5 px-4 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-black hover:bg-black hover:text-white hover:border-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          Consultar este servicio
        </button>
      </div>
    );
  })}
</div>

        {/* COTIZADOR RÁPIDO POR WHATSAPP */}
        <section
          id="presupuesto"
          className="bg-[#d4d4d6] border border-gray-200 rounded-3xl p-6 md:p-12"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-black mb-2">
                Pedí tu presupuesto por WhatsApp
              </h2>
              <p className="text-sm md:text-base text-gray-500">
                Completá estos datos rápidos y te derivamos directo con un técnico al{" "}
                <span className="font-semibold text-black">3491-415777</span>.
              </p>
            </div>

            <form onSubmit={enviarPresupuesto} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Marca y Modelo
                  </label>
                  <input
                    type="text"
                    required
                    value={modelo}
                    onChange={(e) => setModelo(e.target.value)}
                    placeholder="Ej: iPhone 14 Pro / Samsung S24 / Xiaomi"
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Tipo de Falla
                  </label>
                  <select
                    value={problema}
                    onChange={(e) => setProblema(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  >
                    {SERVICIOS.map((s) => (
                      <option key={s.consulta} value={s.consulta}>
                        {s.consulta}
                      </option>
                    ))}
                    <option value="Otra consulta técnica">Otra consulta técnica</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Contanos qué le pasó (Opcional)
                </label>
                <textarea
                  rows={3}
                  value={detalle}
                  onChange={(e) => setDetalle(e.target.value)}
                  placeholder="Ej: Se cayó y no da imagen, o la batería dura muy poco..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-xl flex items-center justify-center gap-3 text-base cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Enviar consulta al Servicio Técnico (3491-415777)
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}