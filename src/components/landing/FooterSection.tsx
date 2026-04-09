import { Link } from "react-router-dom";

const FooterSection = () => {
  return (
    <footer id="contact" className="bg-dark-surface py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-sm">JN</span>
              </div>
              <span className="font-heading font-bold text-lg text-sidebar-foreground">Justi<span className="text-primary">Nutri</span></span>
            </div>
            <p className="text-sidebar-foreground/70 text-sm max-w-xs leading-relaxed">
              Plataforma SaaS de rotulagem nutricional em conformidade com a ANVISA. Campo Grande, MS.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sidebar-foreground mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li><a href="#features" className="hover:text-primary transition-colors">Funcionalidades</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Planos</a></li>
              <li><Link to="/login" className="hover:text-primary transition-colors">Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sidebar-foreground mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li>contato@justinutri.com.br</li>
              <li>Campo Grande, MS</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border pt-8 text-center text-sm text-sidebar-foreground/50">
          © {new Date().getFullYear()} JustiNutri. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
