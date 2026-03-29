import Link from "next/link";
import { TbBrandGithub, TbExternalLink } from "react-icons/tb";
import AnimatedSection from "@/components/AnimatedSection";

const projects = [
  {
    title: "Monitor de Costos Marginales — SEN",
    description:
      "Conexión a la API del Coordinador Eléctrico Nacional para la descarga automatizada de costos marginales quinceminutales por barra del Sistema Eléctrico Nacional. Permite monitorear en tiempo real (con un desfase aproximado de 1 hora) la evolución de los costos marginales y analizar su impacto en la operación del sistema.",
    tags: ["Python", "API REST", "CEN", "SEN", "Costos Marginales"],
    github: "https://github.com/iStaforelli",
    demo: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-15">
      <AnimatedSection className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Título */}
        <div className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Proyectos
          </p>
          <h2 className="text-4xl font-bold text-foreground">
            Lo que he construido
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-[#00ff99] transition-colors"
            >
              {/* Título proyecto */}
              <h3 className="text-foreground font-semibold text-lg">
                {project.title}
              </h3>

              {/* Descripción */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-muted text-[#00ff99] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 pt-2">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-muted-foreground hover:text-[#00ff99] transition-colors"
                  >
                    <TbBrandGithub size={20} />
                  </Link>
                )}
                {project.demo && (
                  <Link
                    href={project.demo}
                    target="_blank"
                    className="text-muted-foreground hover:text-[#00ff99] transition-colors"
                  >
                    <TbExternalLink size={20} />
                  </Link>
                )}
              </div>

            </div>
          ))}
        </div>

      </AnimatedSection>
    </section>
  );
}