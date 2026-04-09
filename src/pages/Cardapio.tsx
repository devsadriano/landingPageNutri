import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, BookOpen, Calendar, Users } from "lucide-react";

const cardapios = [
  { id: 1, nome: "Cardápio Semanal — Escola Municipal", tipo: "Institucional", refeicoes: 25, periodo: "07/04 – 11/04/2026", status: "Ativo" },
  { id: 2, nome: "Cardápio Low Carb — Clínica Vida", tipo: "Clínico", refeicoes: 14, periodo: "07/04 – 13/04/2026", status: "Ativo" },
  { id: 3, nome: "Menu Restaurante Sabor & Saúde", tipo: "Comercial", refeicoes: 32, periodo: "Abril/2026", status: "Rascunho" },
];

const diasSemana = ["Seg", "Ter", "Qua", "Qui", "Sex"];
const refeicoes = ["Café da Manhã", "Lanche", "Almoço", "Lanche da Tarde", "Jantar"];

const Cardapio = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Cardápio</h1>
            <p className="text-muted-foreground text-sm mt-1">Monte e gerencie cardápios completos</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Novo Cardápio
          </Button>
        </div>

        {/* List */}
        <div className="grid gap-4">
          {cardapios.map((c) => (
            <Card key={c.id} className="shadow-card hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent/10">
                      <BookOpen className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{c.nome}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{c.periodo}</span>
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{c.refeicoes} refeições</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{c.tipo}</Badge>
                    <Badge variant={c.status === "Ativo" ? "default" : "outline"}>{c.status}</Badge>
                    <Button variant="outline" size="sm">Abrir</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Weekly Grid Preview */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-heading text-lg">Pré-visualização Semanal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider w-32">Refeição</th>
                    {diasSemana.map((d) => (
                      <th key={d} className="p-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {refeicoes.map((ref) => (
                    <tr key={ref} className="border-b border-border last:border-0">
                      <td className="p-3 text-sm font-medium text-foreground">{ref}</td>
                      {diasSemana.map((d) => (
                        <td key={d} className="p-3 text-center">
                          <div className="h-12 rounded-lg border border-dashed border-border bg-muted/30 flex items-center justify-center">
                            <Plus className="w-4 h-4 text-muted-foreground" />
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Cardapio;
