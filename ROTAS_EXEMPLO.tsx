/**
 * Exemplo de como integrar os formulários ao React Router
 * 
 * Este arquivo mostra como adicionar as rotas dos formulários Create/Edit
 * ao seu aplicativo React com React Router v6
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Páginas existentes
import Rotulagem from "@/pages/Rotulagem";
import Produtos from "@/pages/Produtos";
import Ingredientes from "@/pages/Ingredientes";
import Empresas from "@/pages/Empresas";
import Cardapio from "@/pages/Cardapio";
import Precificacao from "@/pages/Precificacao";
import Alunos from "@/pages/Alunos";
import Formacao from "@/pages/Formacao";
import Assinatura from "@/pages/Assinatura";
import Configuracoes from "@/pages/Configuracoes";

// Páginas de Create/Edit
import { RotulagemCreate, RotulagemEdit } from "@/pages/forms/RotulagemCreateEdit";
import { ProdutoCreate, ProdutoEdit } from "@/pages/forms/ProdutoCreateEdit";
import { IngredienteCreate, IngredienteEdit } from "@/pages/forms/IngredienteCreateEdit";
import { EmpresaCreate, EmpresaEdit } from "@/pages/forms/EmpresaCreateEdit";
import { CardapioCreate, CardapioEdit } from "@/pages/forms/CardapioCreateEdit";
import { PrecificacaoCreate, PrecificacaoEdit } from "@/pages/forms/PrecificacaoCreateEdit";
import { AlunoCreate, AlunoEdit } from "@/pages/forms/AlunoCreateEdit";
import { FormacaoCreate, FormacaoEdit } from "@/pages/forms/FormacaoCreateEdit";
import { AssinaturaCreate, AssinaturaEdit } from "@/pages/forms/AssinaturaCreateEdit";
import { Configuracoes as ConfiguracoesPage } from "@/pages/forms/ConfiguracaoCreateEdit";

export const AppRoutes = () => (
  <Routes>
    {/* Páginas de Listagem */}
    <Route path="/dashboard/rotulagem" element={<Rotulagem />} />
    <Route path="/dashboard/produtos" element={<Produtos />} />
    <Route path="/dashboard/ingredientes" element={<Ingredientes />} />
    <Route path="/dashboard/empresas" element={<Empresas />} />
    <Route path="/dashboard/cardapio" element={<Cardapio />} />
    <Route path="/dashboard/precificacao" element={<Precificacao />} />
    <Route path="/dashboard/alunos" element={<Alunos />} />
    <Route path="/dashboard/formacao" element={<Formacao />} />
    <Route path="/dashboard/assinatura" element={<Assinatura />} />
    <Route path="/dashboard/configuracoes" element={<ConfiguracoesPage />} />

    {/* ROTULAGEM - Create/Edit */}
    <Route path="/dashboard/rotulagem/novo" element={<RotulagemCreate />} />
    <Route path="/dashboard/rotulagem/:id/editar" element={<RotulagemEdit />} />

    {/* PRODUTOS - Create/Edit */}
    <Route path="/dashboard/produtos/novo" element={<ProdutoCreate />} />
    <Route path="/dashboard/produtos/:id/editar" element={<ProdutoEdit />} />

    {/* INGREDIENTES - Create/Edit */}
    <Route path="/dashboard/ingredientes/novo" element={<IngredienteCreate />} />
    <Route path="/dashboard/ingredientes/:id/editar" element={<IngredienteEdit />} />

    {/* EMPRESAS - Create/Edit */}
    <Route path="/dashboard/empresas/novo" element={<EmpresaCreate />} />
    <Route path="/dashboard/empresas/:id/editar" element={<EmpresaEdit />} />

    {/* CARDÁPIO - Create/Edit */}
    <Route path="/dashboard/cardapio/novo" element={<CardapioCreate />} />
    <Route path="/dashboard/cardapio/:id/editar" element={<CardapioEdit />} />

    {/* PRECIFICAÇÃO - Create/Edit */}
    <Route path="/dashboard/precificacao/novo" element={<PrecificacaoCreate />} />
    <Route path="/dashboard/precificacao/:id/editar" element={<PrecificacaoEdit />} />

    {/* ALUNOS - Create/Edit */}
    <Route path="/dashboard/alunos/novo" element={<AlunoCreate />} />
    <Route path="/dashboard/alunos/:id/editar" element={<AlunoEdit />} />

    {/* FORMAÇÃO - Create/Edit */}
    <Route path="/dashboard/formacao/novo" element={<FormacaoCreate />} />
    <Route path="/dashboard/formacao/:id/editar" element={<FormacaoEdit />} />

    {/* ASSINATURA - Create/Edit */}
    <Route path="/dashboard/assinatura/novo" element={<AssinaturaCreate />} />
    <Route path="/dashboard/assinatura/:id/editar" element={<AssinaturaEdit />} />

    {/* CONFIGURAÇÕES */}
    <Route path="/dashboard/configuracoes" element={<ConfiguracoesPage />} />
  </Routes>
);

/**
 * USO EM SEUS COMPONENTES
 * 
 * Para usar navegação nos seus botões:
 * 
 * import { useNavigate } from "react-router-dom";
 * 
 * const MeuComponente = () => {
 *   const navigate = useNavigate();
 * 
 *   return (
 *     <>
 *       <Button onClick={() => navigate("/dashboard/produtos/novo")}>
 *         Novo Produto
 *       </Button>
 * 
 *       {produtos.map(p => (
 *         <button key={p.id} onClick={() => navigate(`/dashboard/produtos/${p.id}/editar`)}>
 *           Editar {p.nome}
 *         </button>
 *       ))}
 *     </>
 *   );
 * };
 */
