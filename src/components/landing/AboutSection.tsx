import rosaImage from "@/assets/rosa-justi-2.png";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          <div className="relative">
            <img
              src={rosaImage}
              alt="Rosa Maria Justi - Consultora de Rotulagem Nutricional"
              className="rounded-2xl shadow-card w-full max-w-md mx-auto"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-hero-gradient opacity-20 blur-xl" />
          </div>

          <div className="space-y-6">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre Nós</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Especialistas em rotulagem nutricional
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Com anos de experiência em consultoria de rotulagem nutricional, desenvolvemos esta plataforma para democratizar o acesso 
              a ferramentas profissionais de rotulagem. Nossa missão é garantir que produtos alimentícios brasileiros estejam em total 
              conformidade com as normas da ANVISA.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Além da plataforma, oferecemos cursos de capacitação para profissionais que desejam se especializar em rotulagem 
              nutricional, manipulação de alimentos e precificação de produtos alimentícios.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { num: "500+", label: "Produtos Rotulados" },
                { num: "100+", label: "Empresas Atendidas" },
                { num: "1.000+", label: "Alunos Formados" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-heading text-2xl font-extrabold text-gradient">{s.num}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
