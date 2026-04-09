import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Upload, Apple } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ingredientes = [
  { id: 1, nome: "Farinha de Trigo", grupo: "Cereais", kcal: 360, carb: 75.1, prot: 9.8, gord: 1.4 },
  { id: 2, nome: "Açúcar Refinado", grupo: "Açúcares", kcal: 387, carb: 99.5, prot: 0, gord: 0 },
  { id: 3, nome: "Leite Integral", grupo: "Laticínios", kcal: 61, carb: 4.5, prot: 3.2, gord: 3.5 },
  { id: 4, nome: "Ovo de Galinha", grupo: "Ovos", kcal: 146, carb: 1.6, prot: 13.0, gord: 9.5 },
  { id: 5, nome: "Manteiga com Sal", grupo: "Gorduras", kcal: 726, carb: 0, prot: 0.6, gord: 82.0 },
  { id: 6, nome: "Aveia em Flocos", grupo: "Cereais", kcal: 394, carb: 66.6, prot: 13.9, gord: 8.5 },
  { id: 7, nome: "Mel de Abelha", grupo: "Açúcares", kcal: 309, carb: 84.0, prot: 0.3, gord: 0 },
  { id: 8, nome: "Óleo de Soja", grupo: "Gorduras", kcal: 884, carb: 0, prot: 0, gord: 100 },
];

const Ingredientes = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Ingredientes</h1>
            <p className="text-muted-foreground text-sm mt-1">Banco de dados de ingredientes com informações nutricionais</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Upload className="w-4 h-4" /> Importar
            </Button>
            <Button variant="hero" className="gap-2">
              <Plus className="w-4 h-4" /> Novo Ingrediente
            </Button>
          </div>
        </div>

        <Tabs defaultValue="todos">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <TabsList>
              <TabsTrigger value="todos">Todos</TabsTrigger>
              <TabsTrigger value="cereais">Cereais</TabsTrigger>
              <TabsTrigger value="laticinios">Laticínios</TabsTrigger>
              <TabsTrigger value="gorduras">Gorduras</TabsTrigger>
              <TabsTrigger value="acucares">Açúcares</TabsTrigger>
            </TabsList>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Buscar ingrediente..." className="pl-9" />
            </div>
          </div>

          <TabsContent value="todos" className="mt-4">
            <Card className="shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ingrediente</th>
                      <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grupo</th>
                      <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Kcal</th>
                      <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Carb (g)</th>
                      <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Prot (g)</th>
                      <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Gord (g)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ingredientes.map((ing) => (
                      <tr key={ing.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-lg bg-accent/10">
                              <Apple className="w-4 h-4 text-accent" />
                            </div>
                            <span className="text-sm font-medium text-foreground">{ing.nome}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">{ing.grupo}</td>
                        <td className="p-4 text-sm text-foreground text-right font-mono">{ing.kcal}</td>
                        <td className="p-4 text-sm text-foreground text-right font-mono">{ing.carb}</td>
                        <td className="p-4 text-sm text-foreground text-right font-mono">{ing.prot}</td>
                        <td className="p-4 text-sm text-foreground text-right font-mono">{ing.gord}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Ingredientes;
