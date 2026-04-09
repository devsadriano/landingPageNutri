import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Calendar, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const planoAtual = {
  nome: "Profissional",
  preco: "R$ 149,90/mês",
  renovacao: "07/05/2026",
  status: "Ativo",
};

const uso = [
  { label: "Produtos", usado: 24, limite: 100 },
  { label: "Rótulos/mês", usado: 19, limite: 50 },
  { label: "Empresas", usado: 8, limite: 20 },
  { label: "Alunos", usado: 5, limite: 30 },
];

const faturas = [
  { data: "07/04/2026", valor: "R$ 149,90", status: "Pago" },
  { data: "07/03/2026", valor: "R$ 149,90", status: "Pago" },
  { data: "07/02/2026", valor: "R$ 149,90", status: "Pago" },
];

const Assinatura = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Assinatura</h1>
          <p className="text-muted-foreground text-sm mt-1">Gerencie seu plano e pagamentos</p>
        </div>

        {/* Current Plan */}
        <Card className="shadow-card border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-hero-gradient">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-xl font-bold text-foreground">Plano {planoAtual.nome}</h2>
                    <Badge>{planoAtual.status}</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mt-0.5">{planoAtual.preco}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Alterar Plano</Button>
                <Button variant="outline" className="gap-2"><CreditCard className="w-4 h-4" />Método de Pagamento</Button>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              Próxima renovação: {planoAtual.renovacao}
            </div>
          </CardContent>
        </Card>

        {/* Usage */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {uso.map((u) => (
            <Card key={u.label} className="shadow-card">
              <CardContent className="p-5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{u.label}</span>
                  <span className="font-medium text-foreground">{u.usado}/{u.limite}</span>
                </div>
                <Progress value={(u.usado / u.limite) * 100} className="h-2" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Invoices */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-heading text-lg">Histórico de Faturas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {faturas.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{f.data}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">{f.valor}</span>
                    <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                      <Check className="w-3 h-3 mr-1" />{f.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Assinatura;
