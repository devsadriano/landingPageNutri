import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Básico",
    price: "97",
    desc: "Para nutricionistas autônomos",
    features: ["Até 50 produtos", "1 usuário", "Exportação PDF", "Suporte por e-mail"],
    highlighted: false,
  },
  {
    name: "Profissional",
    price: "197",
    desc: "Para consultorias e pequenas indústrias",
    features: ["Até 500 produtos", "5 usuários", "Exportação PDF e PNG", "Dashboard analítico", "Cadastro de clientes B2B", "Suporte prioritário"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "497",
    desc: "Para grandes indústrias alimentícias",
    features: ["Produtos ilimitados", "Usuários ilimitados", "API de integração", "Multi-tenant completo", "Módulo educacional", "Suporte dedicado"],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-surface-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Planos</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 text-foreground">
            Escolha o plano ideal para você
          </h2>
          <p className="text-muted-foreground mt-4">Comece grátis por 14 dias. Sem cartão de crédito.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.highlighted
                  ? "border-primary bg-card shadow-warm scale-105"
                  : "border-border bg-card hover:shadow-card"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-hero-gradient text-primary-foreground text-xs font-semibold">
                  Mais Popular
                </div>
              )}
              <h3 className="font-heading font-bold text-xl text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
              <div className="mt-6 mb-6">
                <span className="text-4xl font-heading font-extrabold text-foreground">R${plan.price}</span>
                <span className="text-muted-foreground text-sm">/mês</span>
              </div>
              <Button variant={plan.highlighted ? "hero" : "outline"} className="w-full mb-6" asChild>
                <Link to="/login">Começar Agora</Link>
              </Button>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
