import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const benefits = [
    "Conforme ANVISA RDC 429/2020",
    "Exportação em PDF de alta resolução",
    "Multi-tenant para consultores",
  ];

  return (
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-surface-warm opacity-50" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-up">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Plataforma SaaS de Rotulagem
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Rotulagem nutricional{" "}
              <span className="text-gradient">inteligente</span>{" "}
              e em conformidade
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Gere rótulos nutricionais conforme a legislação brasileira. Para nutricionistas, indústrias alimentícias e alunos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="lg" className="text-base" asChild>
                <Link to="/login">
                  Começar Grátis <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" className="text-base" asChild>
                <a href="#features">Ver Funcionalidades</a>
              </Button>
            </div>

            <div className="flex flex-col gap-2 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-warm">
              <img src={heroImage} alt="Plataforma de rotulagem nutricional" width={1024} height={768} className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl bg-hero-gradient opacity-20 blur-xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-accent/20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
