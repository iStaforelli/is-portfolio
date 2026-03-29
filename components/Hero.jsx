import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-15">
      <AnimatedSection className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
        
        {/* Saludo */}
        <p className="text-[#00ff99] text-sm uppercase tracking-widest">
          Hey there! I&apos;m
        </p>

        {/* Nombre */}
        <h1 className="text-5xl md:text-7xl font-bold text-foreground">
          Ignacio Staforelli
        </h1>

        {/* Título */}
        <h2 className="text-2xl md:text-3xl font-medium text-[#00ff99]">
          Data Analyst |{" "}
          <span className="text-foreground">Power Systems & Energy Markets</span>
        </h2>

        {/* Descripción */}
        <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
          Del sistema eléctrico a los datos: análisis, reportes y decisiones.
        </p>

        {/* Botones */}
        <div className="flex items-center gap-4 mt-4">
          <Button asChild className="bg-[#00ff99] hover:bg-[#00e187] text-black font-semibold">
            <Link href="#projects">Ver proyectos</Link>
          </Button>
          <Button variant="outline" asChild className="border-[#00ff99] text-[#00ff99] hover:bg-[#00ff99] hover:text-black font-semibold">
            <Link href="#contact">Contacto</Link>
          </Button>
        </div>

        {/* Links sociales */}
        <div className="flex items-center gap-6 mt-2">
          <Link
            href="https://www.linkedin.com/in/ignacio-staforelli/"
            target="_blank"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            LinkedIn
          </Link>
          <Link
            href="https://github.com/iStaforelli"
            target="_blank"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            GitHub
          </Link>
        </div>

      </AnimatedSection>
    </section>
  );
}