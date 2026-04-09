import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Package, MoreVertical } from "lucide-react";

const produtos = [
  { id: 1, nome: "Barra de Cereal Integral", categoria: "Cereais", peso: "25g", ingredientes: 8, empresa: "NutriFood Ltda" },
  { id: 2, nome: "Granola Premium", categoria: "Cereais", peso: "500g", ingredientes: 12, empresa: "Alimentos Naturais" },
  { id: 3, nome: "Pão Integral Orgânico", categoria: "Panificação", peso: "400g", ingredientes: 6, empresa: "Padaria Artesanal" },
  { id: 4, nome: "Biscoito Sem Glúten", categoria: "Biscoitos", peso: "150g", ingredientes: 9, empresa: "GlutenFree SA" },
  { id: 5, nome: "Iogurte Natural", categoria: "Laticínios", peso: "200ml", ingredientes: 4, empresa: "Laticínios Boa Vista" },
  { id: 6, nome: "Suco de Laranja Integral", categoria: "Bebidas", peso: "1L", ingredientes: 2, empresa: "NutriFood Ltda" },
];

const Produtos = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Produtos</h1>
            <p className="text-muted-foreground text-sm mt-1">Cadastre e gerencie seus produtos alimentícios</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Novo Produto
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Buscar produto..." className="pl-9" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {produtos.map((p) => (
            <Card key={p.id} className="shadow-card hover:shadow-md transition-shadow group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-primary/10">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{p.nome}</h3>
                <p className="text-sm text-muted-foreground mb-3">{p.empresa}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{p.categoria}</Badge>
                  <Badge variant="outline">{p.peso}</Badge>
                  <Badge variant="outline">{p.ingredientes} ingredientes</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Produtos;
