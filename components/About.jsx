import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";

export default function About() {
  return (
    <section id="about" className="py-24 px-15">
      <AnimatedSection className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Texto */}
        <div className="flex flex-col gap-6">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Sobre mí
          </p>
          <h2 className="text-4xl font-bold text-foreground">
            Ingeniero Civil en Electricidad | Analista de Mercados Eléctricos
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ingeniero Civil en Electricidad de la Universidad de Santiago de Chile y 
            estudiante de Magíster en Ciencias de la Ingeniería mención Ingeniería Eléctrica. 
            Me desempeño como Analista de Facturación y Mercado en Acciona Energía, 
            dentro del área de Gestión de Energía.
        </p>
        <p className="text-muted-foreground leading-relaxed">
            Mi trabajo se centra en el análisis del Sistema Eléctrico Nacional, elaborando 
            reportes semanales y mensuales sobre su operación, revisión de balances 
            del Coordinador Eléctrico Nacional, además de encargarme de gestionar la cartera 
            de clientes libres en conjunto a tareas propias de facturación como control de pagos 
            y disconformidades. Adicionalmente, realizo análisis del Sistema Eléctrico Interconectado 
            Nacional de Perú, con el fin de monitorear los indicadores de forma semanal y mensual, 
            además de apoyar en la revisión de las liquidaciones para los activos de Acciona Energía.
        </p>
        </div>

        {/* Foto - placeholder por ahora */}
        <div className="w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden relative">
          <Image
            src="/IMG.png"
            alt="Ignacio Staforelli"
            fill
            className="object-cover"
          />
        </div>

      </AnimatedSection>
    </section>
  );
}