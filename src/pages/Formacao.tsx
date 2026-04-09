import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, GraduationCap, Clock, Users, BookOpen, Play } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const cursos = [
  { id: 1, nome: "Rotulagem Nutricional — Básico", modulos: 8, duracao: "12h", alunos: 24, status: "Publicado", progresso: 100 },
  { id: 2, nome: "RDC 429/2020 — Atualização", modulos: 4, duracao: "6h", alunos: 12, status: "Publicado", progresso: 100 },
  { id: 3, nome: "Precificação de Produtos Alimentícios", modulos: 6, duracao: "8h", alunos: 8, status: "Rascunho", progresso: 60 },
  { id: 4, nome: "Boas Práticas de Fabricação", modulos: 10, duracao: "15h", alunos: 0, status: "Rascunho", progresso: 25 },
];

const Formacao = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Formação</h1>
            <p className="text-muted-foreground text-sm mt-1">Cursos e trilhas de capacitação profissional</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Novo Curso
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {cursos.map((c) => (
            <Card key={c.id} className="shadow-card hover:shadow-md transition-shadow group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-accent/10">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <Badge variant={c.status === "Publicado" ? "default" : "secondary"}>{c.status}</Badge>
                </div>
                <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{c.nome}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{c.modulos} módulos</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{c.duracao}</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{c.alunos} alunos</span>
                </div>
                {c.status === "Rascunho" && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Progresso do conteúdo</span>
                      <span>{c.progresso}%</span>
                    </div>
                    <Progress value={c.progresso} className="h-2" />
                  </div>
                )}
                <Button variant="outline" className="w-full gap-2">
                  <Play className="w-4 h-4" /> {c.status === "Publicado" ? "Gerenciar" : "Continuar Edição"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Formacao;
