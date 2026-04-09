import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, FileText, Download, Eye } from "lucide-react";

const rotulos = [
  { id: 1, produto: "Barra de Cereal Integral", empresa: "NutriFood Ltda", status: "Finalizado", data: "05/04/2026" },
  { id: 2, produto: "Granola Premium 500g", empresa: "Alimentos Naturais", status: "Rascunho", data: "03/04/2026" },
  { id: 3, produto: "Pão Integral Orgânico", empresa: "Padaria Artesanal", status: "Finalizado", data: "01/04/2026" },
  { id: 4, produto: "Biscoito Sem Glúten", empresa: "GlutenFree SA", status: "Em Revisão", data: "28/03/2026" },
  { id: 5, produto: "Iogurte Natural 200ml", empresa: "Laticínios Boa Vista", status: "Finalizado", data: "25/03/2026" },
];

const statusColor: Record<string, string> = {
  Finalizado: "bg-accent/10 text-accent border-accent/20",
  Rascunho: "bg-muted text-muted-foreground border-border",
  "Em Revisão": "bg-primary/10 text-primary border-primary/20",
};

const Rotulagem = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Rotulagem Nutricional</h1>
            <p className="text-muted-foreground text-sm mt-1">Gere tabelas nutricionais conforme ANVISA</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Novo Rótulo
          </Button>
        </div>

        {/* Filters */}
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Buscar rótulos por produto ou empresa..." className="pl-9" />
              </div>
              <div className="flex gap-2">
                {["Todos", "Finalizado", "Rascunho", "Em Revisão"].map((f) => (
                  <Button key={f} variant={f === "Todos" ? "default" : "outline"} size="sm">
                    {f}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card className="shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Produto</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Empresa</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Data</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody>
                {rotulos.map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{r.produto}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{r.empresa}</td>
                    <td className="p-4">
                      <Badge variant="outline" className={statusColor[r.status]}>{r.status}</Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{r.data}</td>
                    <td className="p-4">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="w-4 h-4" /></Button>
                      </div>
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

export default Rotulagem;
