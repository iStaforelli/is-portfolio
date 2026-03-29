"use client";

import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const experienciaProfesional = [
  {
    cargo: "Analista de Facturación y Mercado",
    empresa: "Acciona Energía — Gestión de Energía",
    periodo: "05/2025 — Actualidad",
    lugar: "Las Condes, Chile",
  },
  {
    cargo: "Práctica Profesional",
    empresa: "Acciona Energía — Gestión de Energía",
    periodo: "03/2025 — 05/2025",
    lugar: "Las Condes, Chile",
  },
  {
    cargo: "Práctica Profesional",
    empresa: "Electrical Energy Technologies Research Center (E2 Tech)",
    periodo: "10/2024 — 12/2024",
    lugar: "Santiago, Chile",
  },
];

const experienciaAcademica = [
  {
    cargo: "Ayudante — Micro-redes y Generación Distribuida",
    empresa: "Departamento de Ingeniería Eléctrica",
    periodo: "10/2024 — 10/2025",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Ayudante — Dinámica de Máquinas Eléctricas y Electromovilidad",
    empresa: "Departamento de Ingeniería Eléctrica",
    periodo: "03/2024 — 09/2025",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Investigador — Fuente Modular Multipuertos para Hidrógeno Verde",
    empresa: "Electrical Energy Technologies Research Center",
    periodo: "05/2024 — 08/2024",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Ayudante — Álgebra I para Ingeniería",
    empresa: "Departamento de Matemáticas y Ciencias de la Computación",
    periodo: "03/2021 — 12/2023",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Ayudante — Cálculo II y III para Ingeniería",
    empresa: "Departamento de Matemáticas y Ciencias de la Computación",
    periodo: "07/2021 — 12/2023",
    lugar: "Santiago, Chile",
  },
];

const educacion = [
  {
    cargo: "Magíster en Ciencias de la Ingeniería, Mención Ingeniería Eléctrica",
    empresa: "Universidad de Santiago de Chile",
    periodo: "03/2024 — Presente",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Ingeniería Civil en Electricidad",
    empresa: "Universidad de Santiago de Chile",
    periodo: "03/2019 — 06/2025",
    lugar: "Santiago, Chile",
  },
  {
    cargo: "Programa Educacional para Niños con Talentos Académicos (Penta UC)",
    empresa: "Pontificia Universidad Católica de Chile",
    periodo: "03/2012 — 12/2018",
    lugar: "San Joaquín, Chile",
  },
];

function ItemCard({ cargo, empresa, periodo, lugar }) {
  return (
    <div className="border border-border rounded-xl p-4 flex flex-col gap-1 hover:border-[#00ff99] transition-colors">
      <span className="text-xs text-[#00ff99]">{periodo}</span>
      <h4 className="text-foreground font-semibold text-sm">{cargo}</h4>
      <span className="text-muted-foreground text-xs">{empresa} — {lugar}</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-0 px-15">
      <AnimatedSection className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* Texto + Tabs */}
        <div className="flex flex-col gap-6">
          <p className="text-sm uppercase tracking-widest text-[#00ff99]">
            Sobre mí
          </p>
          <h2 className="text-4xl font-bold text-foreground">
            Ingeniero Civil en Electricidad | Analista de Mercados Eléctricos
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Transformo datos complejos del sector energético en insights claros 
            que apoyan la toma de decisiones estratégicas.
          </p>

          <Tabs defaultValue="profesional">
            <TabsList className="mb-4">
              <TabsTrigger value="profesional">Profesional</TabsTrigger>
              <TabsTrigger value="academica">Académica</TabsTrigger>
              <TabsTrigger value="educacion">Educación</TabsTrigger>
            </TabsList>
            <TabsContent value="profesional" className="flex flex-col gap-3">
              {experienciaProfesional.map((item, i) => (
                <ItemCard key={i} {...item} />
              ))}
            </TabsContent>
            <TabsContent value="academica" className="flex flex-col gap-3">
              {experienciaAcademica.map((item, i) => (
                <ItemCard key={i} {...item} />
              ))}
            </TabsContent>
            <TabsContent value="educacion" className="flex flex-col gap-3">
              {educacion.map((item, i) => (
                <ItemCard key={i} {...item} />
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Foto */}
        <div className="w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden relative">
          <Image
            src="/EO.png"
            alt="EO"
            fill
            className="object-cover object-top"
          />
        </div>

      </AnimatedSection>
    </section>
  );
}