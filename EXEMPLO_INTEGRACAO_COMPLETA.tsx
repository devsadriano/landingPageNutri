/**
 * EXEMPLO DE INTEGRAÇÃO COMPLETA
 * 
 * Cole este código em seu App.tsx ou arquivo de rotas
 * Ajuste os imports conforme necessário
 */

import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useParams, useEffect, useState } from "react";

// Importar componentes de formulário
import * as FormPages from "@/pages/forms";

/**
 * ROTAS DO DASHBOARD
 */
export const DashboardRoutes = () => (
  <Routes>
    {/* ===================== ROTULAGEM ===================== */}
    <Route path="/rotulagem" element={<RotulagemListPage />} />
    <Route path="/rotulagem/novo" element={<FormPages.RotulagemCreate />} />
    <Route path="/rotulagem/:id/editar" element={<RotulagemEditWrapper />} />

    {/* ===================== PRODUTOS ===================== */}
    <Route path="/produtos" element={<ProdutosListPage />} />
    <Route path="/produtos/novo" element={<FormPages.ProdutoCreate />} />
    <Route path="/produtos/:id/editar" element={<ProdutoEditWrapper />} />

    {/* ===================== INGREDIENTES ===================== */}
    <Route path="/ingredientes" element={<IngredientesListPage />} />
    <Route path="/ingredientes/novo" element={<FormPages.IngredienteCreate />} />
    <Route path="/ingredientes/:id/editar" element={<IngredienteEditWrapper />} />

    {/* ===================== EMPRESAS ===================== */}
    <Route path="/empresas" element={<EmpresasListPage />} />
    <Route path="/empresas/novo" element={<FormPages.EmpresaCreate />} />
    <Route path="/empresas/:id/editar" element={<EmpresaEditWrapper />} />

    {/* ===================== CARDÁPIO ===================== */}
    <Route path="/cardapio" element={<CardapioListPage />} />
    <Route path="/cardapio/novo" element={<FormPages.CardapioCreate />} />
    <Route path="/cardapio/:id/editar" element={<CardapioEditWrapper />} />

    {/* ===================== PRECIFICAÇÃO ===================== */}
    <Route path="/precificacao" element={<PrecificacaoListPage />} />
    <Route path="/precificacao/novo" element={<FormPages.PrecificacaoCreate />} />
    <Route path="/precificacao/:id/editar" element={<PrecificacaoEditWrapper />} />

    {/* ===================== ALUNOS ===================== */}
    <Route path="/alunos" element={<AlunosListPage />} />
    <Route path="/alunos/novo" element={<FormPages.AlunoCreate />} />
    <Route path="/alunos/:id/editar" element={<AlunoEditWrapper />} />

    {/* ===================== FORMAÇÃO ===================== */}
    <Route path="/formacao" element={<FormacaoListPage />} />
    <Route path="/formacao/novo" element={<FormPages.FormacaoCreate />} />
    <Route path="/formacao/:id/editar" element={<FormacaoEditWrapper />} />

    {/* ===================== ASSINATURA ===================== */}
    <Route path="/assinatura" element={<AssinaturaListPage />} />
    <Route path="/assinatura/novo" element={<FormPages.AssinaturaCreate />} />
    <Route path="/assinatura/:id/editar" element={<AssinaturaEditWrapper />} />

    {/* ===================== CONFIGURAÇÕES ===================== */}
    <Route path="/configuracoes" element={<FormPages.Configuracoes />} />
  </Routes>
);

/**
 * WRAPPERS PARA EDIT
 * 
 * Estes componentes são necessários para buscar dados quando em modo edit
 */

// Exemplo para Rotulagem
const RotulagemEditWrapper = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Buscar dados da API
    fetch(`/api/rotulagem/${id}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao buscar rótulo:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>Carregando...</div>;
  if (!data) return <div>Rótulo não encontrado</div>;

  return <FormPages.RotulagemEdit />;
};

// Faça similar para outros módulos...

/**
 * PÁGINAS DE LISTAGEM COM BOTÕES INTEGRADOS
 * 
 * Exemplo de como adicionar os botões de Create/Edit
 */

const RotulagemListPage = () => {
  const navigate = useNavigate();
  const [rotulos, setRotulos] = useState([]);

  useEffect(() => {
    // Buscar rótulos da API
    fetch("/api/rotulagem")
      .then(res => res.json())
      .then(data => setRotulos(data));
  }, []);

  return (
    <>
      {/* Botão Novo */}
      <button
        onClick={() => navigate("/dashboard/rotulagem/novo")}
        className="btn btn-primary"
      >
        + Novo Rótulo
      </button>

      {/* Tabela/Lista */}
      {rotulos.map(rotulo => (
        <div key={rotulo.id} className="item">
          <h3>{rotulo.produto}</h3>
          <p>{rotulo.empresa}</p>

          {/* Botão Editar */}
          <button
            onClick={() => navigate(`/dashboard/rotulagem/${rotulo.id}/editar`)}
            className="btn btn-secondary"
          >
            Editar
          </button>

          {/* Botão Deletar */}
          <button
            onClick={() => {
              if (window.confirm("Deseja deletar este rótulo?")) {
                fetch(`/api/rotulagem/${rotulo.id}`, { method: "DELETE" })
                  .then(() => setRotulos(rotulos.filter(r => r.id !== rotulo.id)));
              }
            }}
            className="btn btn-danger"
          >
            Deletar
          </button>
        </div>
      ))}
    </>
  );
};

// Repita para ProdutosListPage, IngredientesListPage, etc...

const ProdutosListPage = () => {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch("/api/produtos")
      .then(res => res.json())
      .then(data => setProdutos(data));
  }, []);

  return (
    <>
      <button onClick={() => navigate("/dashboard/produtos/novo")}>
        + Novo Produto
      </button>
      {produtos.map(p => (
        <div key={p.id}>
          <h3>{p.nome}</h3>
          <button onClick={() => navigate(`/dashboard/produtos/${p.id}/editar`)}>
            Editar
          </button>
        </div>
      ))}
    </>
  );
};

// ... continue para outros módulos

const IngredientesListPage = () => (
  <div>Página de Ingredientes</div>
);

const EmpresasListPage = () => (
  <div>Página de Empresas</div>
);

const CardapioListPage = () => (
  <div>Página de Cardápio</div>
);

const PrecificacaoListPage = () => (
  <div>Página de Precificação</div>
);

const AlunosListPage = () => (
  <div>Página de Alunos</div>
);

const FormacaoListPage = () => (
  <div>Página de Formação</div>
);

const AssinaturaListPage = () => (
  <div>Página de Assinatura</div>
);

const ProdutoEditWrapper = () => (
  <FormPages.ProdutoEdit />
);

const IngredienteEditWrapper = () => (
  <FormPages.IngredienteEdit />
);

const EmpresaEditWrapper = () => (
  <FormPages.EmpresaEdit />
);

const CardapioEditWrapper = () => (
  <FormPages.CardapioEdit />
);

const PrecificacaoEditWrapper = () => (
  <FormPages.PrecificacaoEdit />
);

const AlunoEditWrapper = () => (
  <FormPages.AlunoEdit />
);

const FormacaoEditWrapper = () => (
  <FormPages.FormacaoEdit />
);

const AssinaturaEditWrapper = () => (
  <FormPages.AssinaturaEdit />
);

/**
 * HOOKS CUSTOMIZADOS ÚTEIS
 */

// Hook para lidar com submit de formulário
export const useFormSubmit = () => {
  const navigate = useNavigate();
  
  const onSubmit = async (endpoint: string, data: any, isEdit: boolean = false) => {
    try {
      const method = isEdit ? "PUT" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        // Mostrar sucesso (use toast library)
        console.log("Salvo com sucesso!");
        navigate(-1);
      } else {
        console.error("Erro ao salvar");
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  return { onSubmit };
};
