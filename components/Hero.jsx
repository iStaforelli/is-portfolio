"use client";

import Link from "next/link";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  { number: "+1", label: "Año de experiencia profesional" },
  { number: "6", label: "Tecnologías dominadas" },
  { number: "Top 5%", label: "Mejor de la generación" },
  { number: "3x", label: "Campeón/Subcampeón Powerlifting 🏋️" },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-15 gap-16">
      
      {/* Layout horizontal */}
      <AnimatedSection className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Texto izquierda */}
        <div className="flex flex-col gap-6">
          <p className="text-[#00ff99] text-sm uppercase tracking-widest">
            Hey there! I&apos;m
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground">
            Ignacio Staforelli
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-[#00ff99]">
            Data Analyst |{" "}
            <span className="text-foreground">Power Systems & Energy Markets</span>
          </h2>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
            Del sistema eléctrico a los datos: análisis, reportes y decisiones.
          </p>

        {/* Botón CV + Redes */}
        {/* Botón CV + Redes */}
          <div className="flex items-center gap-4 mt-4">
            <a href="/CV-Ignacio-Staforelli.pdf" download className="bg-[#00ff99] hover:bg-[#00e187] text-black font-semibold px-6 py-2 rounded-full transition-colors text-sm">
              Descargar CV
            </a>
            <Link
              href="https://www.linkedin.com/in/ignacio-staforelli/"
              target="_blank"
              className="border border-[#00ff99] text-[#00ff99] hover:bg-[#00ff99] hover:text-black p-2 rounded-full transition-colors"
            >
              <FaLinkedin size={20} />
            </Link>
            <Link
              href="https://github.com/iStaforelli"
              target="_blank"
              className="border border-[#00ff99] text-[#00ff99] hover:bg-[#00ff99] hover:text-black p-2 rounded-full transition-colors"
            >
              <FaGithub size={20} />
            </Link>
          </div>
        </div>

        {/* Foto derecha con círculo animado */}
        <div className="relative flex items-center justify-center">
          {/* Círculo animado */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-dashed border-[#00ff99] opacity-50"
          />
          {/* Foto */}
          <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden relative z-10">
            <Image
              src="/IMG.png"
              alt="Ignacio Staforelli"
              fill
              className="object-cover object-top"
            />
            {/* Degradado */}
            <div className="absolute inset-0 rounded-full bg-linear-to-t from-[#1c1c22] via-transparent to-transparent" />
          </div>
        </div>
      </AnimatedSection>

      {/* Estadísticas abajo */}
      <div className="max-w-7xl w-full mx-auto border-t border-border pt-12 mt-24">
        <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold text-[#00ff99]">{stat.number}</span>
              <span className="text-sm text-muted-foreground leading-relaxed">{stat.label}</span>
            </div>
          ))}
        </AnimatedSection>
      </div>

    </section>
  );
}