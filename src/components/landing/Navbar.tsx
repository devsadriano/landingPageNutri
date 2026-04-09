import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
            <span className="text-primary-foreground font-heading font-bold text-sm">JN</span>
          </div>
          <span className="font-heading font-bold text-lg text-foreground">Justi<span className="text-primary">Nutri</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Funcionalidades</a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Planos</a>
          <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contato</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild><Link to="/login">Entrar</Link></Button>
          <Button variant="hero" asChild><Link to="/login">Começar Grátis</Link></Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 animate-fade-up">
          <div className="flex flex-col gap-3">
            <a href="#features" className="text-sm py-2 text-muted-foreground" onClick={() => setOpen(false)}>Funcionalidades</a>
            <a href="#pricing" className="text-sm py-2 text-muted-foreground" onClick={() => setOpen(false)}>Planos</a>
            <a href="#about" className="text-sm py-2 text-muted-foreground" onClick={() => setOpen(false)}>Sobre</a>
            <Button variant="hero" className="w-full" asChild><Link to="/login">Começar Grátis</Link></Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
