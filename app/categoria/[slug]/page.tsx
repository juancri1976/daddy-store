"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";

// Mapeo entre la URL y el nombre exacto de la categoría en Supabase
const CONFIG_CATEGORIAS: Record<
  string,
  { dbCategoria: string; titulo: string; subtitulo: string }
> = {
  celulares: {
    dbCategoria: "Smartphones",
    titulo: "Celulares",
    subtitulo: "Smartphones de alta gama, sellados y con garantía oficial DADDY.",
  },
  audio: {
    dbCategoria: "Audio",
    titulo: "Audio",
    subtitulo: "Auriculares, parlantes y sonido de precisión para cada momento.",
  },
  seguridad: {
    dbCategoria: "Seguridad",
    titulo: "Seguridad",
    subtitulo: "Cámaras de vigilancia en alta definición y monitoreo 24hs.",
  },
  gaming: {
    dbCategoria: "Gaming",
    titulo: "Gaming",
    subtitulo: "Periféricos, consolas y equipamiento de alto rendimiento.",
  },
  accesorios: {
    dbCategoria: "Accesorios",
    titulo: "Accesorios",
    subtitulo: "Cargadores rápidos, fundas, cables y complementos originales.",
  },
};

export default function PaginaCategoria() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug.toLowerCase() : "";
  const config = CONFIG_CATEGORIAS[slug];

  const [productos, setProductos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    async function cargarProductos() {
      if (!config) {
        setCargando(false);
        return;
      }

      setCargando(true);
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .eq("categoria", config.dbCategoria)
        .order("creado_en", { ascending: false });

      if (!error && data) {
        setProductos(data);
      }
      setCargando(false);
    }

    cargarProductos();
  }, [slug, config]);

  if (!config) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-black text-black mb-2">Categoría no encontrada</h1>
        <p className="text-gray-500 mb-6">La sección que buscás no existe o fue movida.</p>
        <Link
          href="/catalogo"
          className="bg-black text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors"
        >
          Ver catálogo completo
        </Link>
      </div>
    );
  }

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 font-sans">
      {/* HEADER DE LA CATEGORÍA */}
      <header className="bg-white border-b border-gray-200 py-12 md:py-16 px-4 md:px-6 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Catálogo completo
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-black tracking-tighter mb-2">
                {config.titulo}
              </h1>
              <p className="text-gray-500 max-w-xl font-light text-sm md:text-base">
                {config.subtitulo}
              </p>
            </div>

            {/* Buscador dentro de la categoría */}
            <div className="relative w-full md:w-80 shrink-0">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder={`Buscar en ${config.titulo.toLowerCase()}...`}
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl bg-[#F8FAFC] placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-black focus:border-black text-sm transition-all"
              />
            </div>
          </div>
        </div>
      </header>

      {/* GRILLA DE PRODUCTOS */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-12">
        {cargando ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
            <span className="text-gray-400 font-medium text-xs tracking-widest uppercase">
              Cargando {config.titulo}...
            </span>
          </div>
        ) : productosFiltrados.length > 0 ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
              {productosFiltrados.length}{" "}
              {productosFiltrados.length === 1 ? "producto disponible" : "productos disponibles"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {productosFiltrados.map((prod) => (
                <ProductCard
                  key={prod.id}
                  id={prod.id}
                  name={prod.nombre}
                  category={prod.categoria}
                  price={prod.precio}
                  specs={prod.especificaciones || "Ver detalles"}
                  imageUrl={
                    prod.imagen_url ||
                    "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800&auto=format&fit=crop"
                  }
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-200 shadow-sm px-4">
            <SlidersHorizontal className="mx-auto h-10 w-10 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {busqueda
                ? `Sin resultados para "${busqueda}"`
                : `Todavía no hay productos en ${config.titulo}`}
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              {busqueda
                ? "Probá con otro modelo o limpiá la búsqueda."
                : "Estamos actualizando el stock de esta categoría."}
            </p>
            {busqueda ? (
              <button
                onClick={() => setBusqueda("")}
                className="bg-black text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            ) : (
              <Link
                href="/catalogo"
                className="inline-block bg-black text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors"
              >
                Ver todo el catálogo
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  );
}