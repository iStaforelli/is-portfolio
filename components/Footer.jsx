export default function Footer() {
  return (
    <footer className="py-8 px-15 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © 2025 Ignacio Staforelli. Todos los derechos reservados.
        </p>
        <p className="text-muted-foreground text-sm">
          Desarrollado con{" "}
          <span className="text-[##00ff99]">Next.js</span> &{" "}
          <span className="text-[#00ff99]">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}