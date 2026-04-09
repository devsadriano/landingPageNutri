import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Rotulagem from "./pages/Rotulagem";
import Produtos from "./pages/Produtos";
import Ingredientes from "./pages/Ingredientes";
import Empresas from "./pages/Empresas";
import Cardapio from "./pages/Cardapio";
import Precificacao from "./pages/Precificacao";
import Alunos from "./pages/Alunos";
import Formacao from "./pages/Formacao";
import Assinatura from "./pages/Assinatura";
import Configuracoes from "./pages/Configuracoes";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/rotulagem" element={<Rotulagem />} />
          <Route path="/dashboard/produtos" element={<Produtos />} />
          <Route path="/dashboard/ingredientes" element={<Ingredientes />} />
          <Route path="/dashboard/empresas" element={<Empresas />} />
          <Route path="/dashboard/cardapio" element={<Cardapio />} />
          <Route path="/dashboard/precificacao" element={<Precificacao />} />
          <Route path="/dashboard/alunos" element={<Alunos />} />
          <Route path="/dashboard/formacao" element={<Formacao />} />
          <Route path="/dashboard/assinatura" element={<Assinatura />} />
          <Route path="/dashboard/configuracoes" element={<Configuracoes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
