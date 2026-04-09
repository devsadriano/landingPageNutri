import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, DollarSign, Calculator, TrendingUp, Package } from "lucide-react";

const produtos = [
  { id: 1, nome: "Barra de Cereal Integral", custoMP: 2.80, custoMO: 0.50, embalagem: 0.35, custoTotal: 3.65, precoVenda: 5.99, margem: 39 },
  { id: 2, nome: "Granola Premium 500g", custoMP: 8.50, custoMO: 1.20, embalagem: 0.90, custoTotal: 10.60, precoVenda: 18.90, margem: 44 },
  { id: 3, nome: "Pão Integral Orgânico", custoMP: 4.20, custoMO: 2.00, embalagem: 0.60, custoTotal: 6.80, precoVenda: 12.50, margem: 46 },
  { id: 4, nome: "Biscoito Sem Glúten", custoMP: 5.10, custoMO: 0.80, embalagem: 0.45, custoTotal: 6.35, precoVenda: 9.90, margem: 36 },
];

const resumo = [
  { icon: DollarSign, label: "Custo Médio", value: "R$ 6,85", color: "text-primary" },
  { icon: TrendingUp, label: "Margem Média", value: "41%", color: "text-accent" },
  { icon: Package, label: "Produtos Precificados", value: "4", color: "text-primary" },
  { icon: Calculator, label: "Lucro Estimado/mês", value: "R$ 3.420", color: "text-accent" },
];

const Precificacao = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Precificação</h1>
            <p className="text-muted-foreground text-sm mt-1">Calcule preços e custos dos seus produtos</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Nova Precificação
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {resumo.map((s) => (
            <Card key={s.label} className="shadow-card">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <s.icon className={`w-4 h-4 ${s.color}`} />
                  </div>
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                </div>
                <div className="font-heading text-2xl font-bold text-foreground">{s.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="shadow-card overflow-hidden">
          <CardHeader>
            <CardTitle className="font-heading text-lg">Produtos Precificados</CardTitle>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Produto</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Matéria-Prima</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mão de Obra</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Embalagem</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Custo Total</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Preço Venda</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Margem</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-4 text-sm font-medium text-foreground">{p.nome}</td>
                    <td className="p-4 text-sm text-muted-foreground text-right font-mono">R$ {p.custoMP.toFixed(2)}</td>
                    <td className="p-4 text-sm text-muted-foreground text-right font-mono">R$ {p.custoMO.toFixed(2)}</td>
                    <td className="p-4 text-sm text-muted-foreground text-right font-mono">R$ {p.embalagem.toFixed(2)}</td>
                    <td className="p-4 text-sm font-medium text-foreground text-right font-mono">R$ {p.custoTotal.toFixed(2)}</td>
                    <td className="p-4 text-sm font-semibold text-primary text-right font-mono">R$ {p.precoVenda.toFixed(2)}</td>
                    <td className="p-4 text-right">
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">{p.margem}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Precificacao;
