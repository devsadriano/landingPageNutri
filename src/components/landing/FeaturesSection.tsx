import { FileText, Users, GraduationCap, ShieldCheck, BarChart3, CreditCard, Package, Building2 } from "lucide-react";

const features = [
  { icon: FileText, title: "Rotulagem Nutricional", desc: "Geração automática de tabelas nutricionais conforme RDC 429/2020 e IN 75/2020." },
  { icon: Package, title: "Gestão de Produtos", desc: "Cadastre e gerencie produtos alimentícios com ingredientes e informações completas." },
  { icon: Building2, title: "Cadastro de Empresas", desc: "Gerencie clientes B2B com histórico de produtos e rótulos." },
  { icon: Users, title: "Multi-tenant SaaS", desc: "Isolamento completo de dados. Cada organização acessa apenas seus dados." },
  { icon: GraduationCap, title: "Área do Aluno", desc: "Ambiente educacional para praticar rotulagem com exercícios e certificação." },
  { icon: ShieldCheck, title: "Conformidade ANVISA", desc: "Motor atualizado com as normas regulatórias vigentes da ANVISA." },
  { icon: BarChart3, title: "Relatórios e Dashboard", desc: "Gráficos interativos de produtos, rótulos gerados e comparativos." },
  { icon: CreditCard, title: "Planos e Pagamentos", desc: "Assinaturas recorrentes com Stripe, PIX e boleto integrados." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Funcionalidades</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 text-foreground">
            Tudo que você precisa em uma plataforma
          </h2>
          <p className="text-muted-foreground mt-4">
            Do cadastro de ingredientes à geração de rótulos em PDF — tudo automatizado e em conformidade.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group p-6 rounded-xl border border-border bg-card hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-hero-gradient transition-colors">
                <f.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
