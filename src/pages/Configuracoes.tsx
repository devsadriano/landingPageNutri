import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Bell, Shield, Palette } from "lucide-react";

const Configuracoes = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground text-sm mt-1">Configurações gerais da plataforma</p>
        </div>

        <Tabs defaultValue="perfil">
          <TabsList>
            <TabsTrigger value="perfil" className="gap-2"><User className="w-4 h-4" />Perfil</TabsTrigger>
            <TabsTrigger value="notificacoes" className="gap-2"><Bell className="w-4 h-4" />Notificações</TabsTrigger>
            <TabsTrigger value="seguranca" className="gap-2"><Shield className="w-4 h-4" />Segurança</TabsTrigger>
            <TabsTrigger value="aparencia" className="gap-2"><Palette className="w-4 h-4" />Aparência</TabsTrigger>
          </TabsList>

          <TabsContent value="perfil" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="font-heading">Informações do Perfil</CardTitle>
                <CardDescription>Atualize suas informações pessoais</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-2xl font-bold">U</span>
                  </div>
                  <Button variant="outline" size="sm">Alterar Foto</Button>
                </div>
                <Separator />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nome Completo</Label>
                    <Input placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <Label>E-mail</Label>
                    <Input type="email" placeholder="email@exemplo.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Telefone</Label>
                    <Input placeholder="(67) 99999-0000" />
                  </div>
                  <div className="space-y-2">
                    <Label>CRN</Label>
                    <Input placeholder="CRN-3 00000" />
                  </div>
                </div>
                <Button variant="hero">Salvar Alterações</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notificacoes" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="font-heading">Preferências de Notificação</CardTitle>
                <CardDescription>Escolha quais notificações deseja receber</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: "Notificações por e-mail", desc: "Receba atualizações sobre seus rótulos e produtos" },
                  { label: "Alertas de vencimento", desc: "Seja avisado quando um rótulo precisar de atualização" },
                  { label: "Novidades da plataforma", desc: "Fique por dentro das novas funcionalidades" },
                  { label: "Relatórios semanais", desc: "Resumo semanal das atividades na plataforma" },
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.label}</p>
                      <p className="text-xs text-muted-foreground">{n.desc}</p>
                    </div>
                    <Switch defaultChecked={i < 2} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguranca" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="font-heading">Segurança da Conta</CardTitle>
                <CardDescription>Gerencie sua senha e segurança</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Senha Atual</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <div />
                  <div className="space-y-2">
                    <Label>Nova Senha</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-2">
                    <Label>Confirmar Nova Senha</Label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                </div>
                <Button variant="hero">Alterar Senha</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="aparencia" className="mt-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="font-heading">Aparência</CardTitle>
                <CardDescription>Personalize a aparência da plataforma</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Modo Escuro</p>
                    <p className="text-xs text-muted-foreground">Ativar tema escuro na plataforma</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Menu Compacto</p>
                    <p className="text-xs text-muted-foreground">Reduzir o tamanho da barra lateral</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Configuracoes;
