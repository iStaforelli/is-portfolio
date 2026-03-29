import { SiPython } from "react-icons/si";
import { TbChartBar, TbTable, TbFileSpreadsheet, TbBolt } from "react-icons/tb";
import AnimatedSection from "@/components/AnimatedSection";

const dataSkills = [
  { name: "Python", icon: <SiPython size={40} /> },
  { name: "SQL", icon: <TbTable size={40} /> },
  { name: "Excel", icon: <TbFileSpreadsheet size={40} /> },
  { name: "Power BI", icon: <TbChartBar size={40} /> },
];

const energySkills = [
  { name: "DigSilent PowerFactory", icon: <TbBolt size={40} /> },
  { name: "PLEXOS", icon: <TbChartBar size={40} /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-15">
      <AnimatedSection className="max-w-6xl mx-auto flex flex-col gap-16">

        {/* Título */}
        <div className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Habilidades
          </p>
          <h2 className="text-4xl font-bold text-foreground">
            Competencias
          </h2>
        </div>

        {/* Análisis de Datos */}
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold text-foreground">
            Análisis de Datos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dataSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-[#00ff99] transition-colors"
              >
                <span className="text-[#00ff99]">{skill.icon}</span>
                <p className="text-sm text-foreground font-medium">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sector Eléctrico */}
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold text-foreground">
            Modelación — Sector Eléctrico
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {energySkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-[#00ff99] transition-colors"
              >
                <span className="text-4xl">{skill.icon}</span>
                <p className="text-sm text-foreground font-medium">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

      </AnimatedSection>
    </section>
  );
}