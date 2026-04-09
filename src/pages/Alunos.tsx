import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Users, GraduationCap, BookOpen, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const alunos = [
  { id: 1, nome: "Maria Silva", email: "maria@email.com", turma: "Turma 2026.1", progresso: 75, modulos: "6/8", status: "Ativo" },
  { id: 2, nome: "João Santos", email: "joao@email.com", turma: "Turma 2026.1", progresso: 40, modulos: "3/8", status: "Ativo" },
  { id: 3, nome: "Ana Oliveira", email: "ana@email.com", turma: "Turma 2025.2", progresso: 100, modulos: "8/8", status: "Concluído" },
  { id: 4, nome: "Carlos Mendes", email: "carlos@email.com", turma: "Turma 2026.1", progresso: 12, modulos: "1/8", status: "Ativo" },
  { id: 5, nome: "Fernanda Costa", email: "fernanda@email.com", turma: "Turma 2025.2", progresso: 100, modulos: "8/8", status: "Concluído" },
];

const stats = [
  { icon: Users, label: "Total de Alunos", value: "5" },
  { icon: GraduationCap, label: "Ativos", value: "3" },
  { icon: Award, label: "Concluídos", value: "2" },
  { icon: BookOpen, label: "Turmas", value: "2" },
];

const Alunos = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Alunos</h1>
            <p className="text-muted-foreground text-sm mt-1">Gerencie alunos e acessos educacionais</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-4 h-4" /> Novo Aluno
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="shadow-card">
              <CardContent className="p-5 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-primary/10">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-heading text-xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Buscar aluno..." className="pl-9" />
        </div>

        <Card className="shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Aluno</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Turma</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Progresso</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Módulos</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {alunos.map((a) => (
                  <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">{a.nome}</p>
                        <p className="text-xs text-muted-foreground">{a.email}</p>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{a.turma}</td>
                    <td className="p-4 w-40">
                      <div className="flex items-center gap-2">
                        <Progress value={a.progresso} className="h-2 flex-1" />
                        <span className="text-xs font-medium text-muted-foreground w-8">{a.progresso}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{a.modulos}</td>
                    <td className="p-4">
                      <Badge variant={a.status === "Concluído" ? "default" : "secondary"}>{a.status}</Badge>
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

export default Alunos;
