import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:w-1/2 bg-dark-surface items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 rounded-xl bg-hero-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-xl">JN</span>
            </div>
          </div>
          <h2 className="font-heading text-3xl font-bold text-sidebar-foreground mb-4">
            Justi<span className="text-primary">Nutri</span>
          </h2>
          <p className="text-sidebar-foreground/70 leading-relaxed">
            Plataforma SaaS de rotulagem nutricional em conformidade com a ANVISA. Para nutricionistas, indústrias e alunos.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-sm">JN</span>
              </div>
              <span className="font-heading font-bold text-lg text-foreground">Justi<span className="text-primary">Nutri</span></span>
            </Link>
            <h1 className="font-heading text-2xl font-bold text-foreground">
              {isLogin ? "Entrar na plataforma" : "Criar conta"}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {isLogin ? "Acesse sua conta para continuar" : "Comece seu trial gratuito de 14 dias"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo</Label>
                <Input id="name" placeholder="Seu nome" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="seu@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <Button variant="hero" className="w-full" type="submit">
              {isLogin ? "Entrar" : "Criar Conta"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? "Não tem conta?" : "Já tem conta?"}{" "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-medium hover:underline">
              {isLogin ? "Cadastre-se grátis" : "Faça login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
