import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Building2, MapPin, Phone, Mail } from "lucide-react";

const empresas = [
  { id: 1, nome: "NutriFood Ltda", cnpj: "12.345.678/0001-90", cidade: "Campo Grande, MS", produtos: 8, status: "Ativo", email: "contato@nutrifood.com", telefone: "(67) 3321-0000" },
  { id: 2, nome: "Alimentos Naturais SA", cnpj: "98.765.432/0001-10", cidade: "São Paulo, SP", produtos: 15, status: "Ativo", email: "comercial@natsa.com", telefone: "(11) 4002-8922" },
  { id: 3, nome: "Padaria Artesanal ME", cnpj: "11.222.333/0001-44", cidade: "Campo Grande, MS", produtos: 4, status: "Ativo", email: "padaria@artesanal.com", telefone: "(67) 3025-1234" },
  { id: 4, nome: "GlutenFree SA", cnpj: "55.666.777/0001-88", cidade: "Curitiba, PR", produtos: 6, status: "Inativo", email: "sac@glutenfree.com", telefone: "(41) 3300-5678" },
];

const Empresas = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Empresas</h1>
            <p className="text-muted-foreground text-sm mt-1">Cadastro e gestão de clientes B2B</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Nova Empresa
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Buscar empresa ou CNPJ..." className="pl-9" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {empresas.map((e) => (
            <Card key={e.id} className="shadow-card hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-primary/10">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{e.nome}</h3>
                      <p className="text-xs text-muted-foreground">{e.cnpj}</p>
                    </div>
                  </div>
                  <Badge variant={e.status === "Ativo" ? "default" : "secondary"}>
                    {e.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{e.cidade}</div>
                  <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" />{e.email}</div>
                  <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" />{e.telefone}</div>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{e.produtos} produtos cadastrados</span>
                  <Button variant="outline" size="sm">Ver detalhes</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Empresas;
