import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, FileText, Package, Building2, Users, GraduationCap,
  CreditCard, Settings, Menu, X, ChevronDown, LogOut, UtensilsCrossed, DollarSign, BookOpen,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: FileText, label: "Rotulagem", path: "/dashboard/rotulagem" },
  { icon: Package, label: "Produtos", path: "/dashboard/produtos" },
  { icon: UtensilsCrossed, label: "Ingredientes", path: "/dashboard/ingredientes" },
  { icon: Building2, label: "Empresas", path: "/dashboard/empresas" },
  { icon: BookOpen, label: "Cardápio", path: "/dashboard/cardapio" },
  { icon: DollarSign, label: "Precificação", path: "/dashboard/precificacao" },
  { icon: Users, label: "Alunos", path: "/dashboard/alunos" },
  { icon: GraduationCap, label: "Formação", path: "/dashboard/formacao" },
  { icon: CreditCard, label: "Assinatura", path: "/dashboard/assinatura" },
  { icon: Settings, label: "Configurações", path: "/dashboard/configuracoes" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-2 h-16 px-6 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
            <span className="text-primary-foreground font-heading font-bold text-sm">JN</span>
          </div>
          <span className="font-heading font-bold text-sidebar-foreground">Justi<span className="text-sidebar-primary">Nutri</span></span>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {menuItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary font-medium"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent transition-colors">
            <LogOut className="w-5 h-5" />
            Sair
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-foreground/20 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-lg flex items-center px-4 lg:px-8 sticky top-0 z-30">
          <button className="lg:hidden mr-4" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary text-sm font-semibold">U</span>
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
