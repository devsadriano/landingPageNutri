import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { BarChart3, FileText, Package, Building2, TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { icon: Package, label: "Produtos", value: "24", change: "+3", up: true, color: "text-primary" },
  { icon: FileText, label: "Rótulos Gerados", value: "87", change: "+12", up: true, color: "text-accent" },
  { icon: Building2, label: "Empresas", value: "8", change: "+1", up: true, color: "text-primary" },
  { icon: TrendingUp, label: "Este Mês", value: "19", change: "-2", up: false, color: "text-accent" },
];

const recentActivity = [
  { action: "Rótulo gerado", detail: "Barra de Cereal Integral — Empresa XYZ", time: "Há 2 horas" },
  { action: "Produto cadastrado", detail: "Granola Premium 500g", time: "Há 5 horas" },
  { action: "Empresa adicionada", detail: "Alimentos Naturais Ltda", time: "Há 1 dia" },
  { action: "Cardápio atualizado", detail: "Cardápio Semanal — Escola Municipal", time: "Há 2 dias" },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Visão geral da sua plataforma</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-primary/10`}>
                    <s.icon className={`w-5 h-5 ${s.color}`} />
                  </div>
                  <span className={`flex items-center text-xs font-medium ${s.up ? "text-accent" : "text-destructive"}`}>
                    {s.up ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                    {s.change}
                  </span>
                </div>
                <div className="font-heading text-3xl font-bold text-foreground">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Activity */}
          <Card className="lg:col-span-2 shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-lg">Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="p-2 rounded-lg bg-primary/10 mt-0.5">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.action}</p>
                      <p className="text-sm text-muted-foreground truncate">{item.detail}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-lg">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Novo Rótulo", path: "/dashboard/rotulagem" },
                { label: "Cadastrar Produto", path: "/dashboard/produtos" },
                { label: "Nova Empresa", path: "/dashboard/empresas" },
                { label: "Novo Ingrediente", path: "/dashboard/ingredientes" },
              ].map((a) => (
                <a
                  key={a.label}
                  href={a.path}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors group"
                >
                  <span className="text-sm font-medium text-foreground">{a.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
