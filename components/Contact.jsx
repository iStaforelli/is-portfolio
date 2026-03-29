import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TbBrandLinkedin, TbBrandGithub, TbMail } from "react-icons/tb";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-15">
      <AnimatedSection className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Texto izquierda */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm uppercase tracking-widest text-muted-foreground">
              Contacto
            </p>
            <h2 className="text-4xl font-bold text-foreground">
              Hablemos
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            ¿Tienes alguna propuesta, pregunta o simplemente quieres conectar? 
            Escríbeme y te respondo a la brevedad.
          </p>

          {/* Links sociales */}
          <div className="flex flex-col gap-4 mt-4">
            <Link
              href="mailto:tu@email.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-[#00ff99] transition-colors"
            >
              <TbMail size={20} />
              <span className="text-sm">ignaciostaforelli@gmail.com</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/ignacio-staforelli/"
              target="_blank"
              className="flex items-center gap-3 text-muted-foreground hover:text-[#00ff99] transition-colors"
            >
              <TbBrandLinkedin size={20} />
              <span className="text-sm">LinkedIn</span>
            </Link>
            <Link
              href="https://github.com/iStaforelli"
              target="_blank"
              className="flex items-center gap-3 text-muted-foreground hover:text-[#00ff99] transition-colors"
            >
              <TbBrandGithub size={20} />
              <span className="text-sm">GitHub</span>
            </Link>
          </div>
        </div>

        {/* Formulario derecha */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Nombre" />
            <Input placeholder="Email" />
          </div>
          <Input placeholder="Asunto" />
          <Textarea placeholder="Mensaje..." className="min-h-36" />
          <Button className="w-full bg-[#00ff99] hover:bg-[#00e187] text-black font-semibold">
            Enviar mensaje
          </Button>
        </div>

      </AnimatedSection>
    </section>
  );
}