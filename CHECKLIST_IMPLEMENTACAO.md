# ✅ CHECKLIST DE IMPLEMENTAÇÃO - FORMULÁRIOS

## 🎯 Próximas Ações

Copie e cole este checklist em um arquivo de notas para acompanhar o progresso.

---

## 📋 FASE 1: Preparação (5 min)

- [ ] Leia `RESUMO_IMPLEMENTACAO.md`
- [ ] Leia `FORMULARIOS_GUIA.md`
- [ ] Revise `ROTAS_EXEMPLO.tsx`
- [ ] Revise `EXEMPLO_INTEGRACAO_COMPLETA.tsx`

---

## 🔧 FASE 2: Integração com Roteador (10 min)

### No seu arquivo de rotas principal:

```tsx
// ✅ Passo 1: Import
import * as FormPages from "@/pages/forms";

// ✅ Passo 2: Adicione as rotas para CADA módulo
// Copie do arquivo ROTAS_EXEMPLO.tsx e cole aqui
```

- [ ] Importar `FormPages` corretamente
- [ ] Adicionar rota: `/dashboard/rotulagem/novo` → `RotulagemCreate`
- [ ] Adicionar rota: `/dashboard/rotulagem/:id/editar` → `RotulagemEdit`
- [ ] Adicionar rota: `/dashboard/produtos/novo` → `ProdutoCreate`
- [ ] Adicionar rota: `/dashboard/produtos/:id/editar` → `ProdutoEdit`
- [ ] Adicionar rota: `/dashboard/ingredientes/novo` → `IngredienteCreate`
- [ ] Adicionar rota: `/dashboard/ingredientes/:id/editar` → `IngredienteEdit`
- [ ] Adicionar rota: `/dashboard/empresas/novo` → `EmpresaCreate`
- [ ] Adicionar rota: `/dashboard/empresas/:id/editar` → `EmpresaEdit`
- [ ] Adicionar rota: `/dashboard/cardapio/novo` → `CardapioCreate`
- [ ] Adicionar rota: `/dashboard/cardapio/:id/editar` → `CardapioEdit`
- [ ] Adicionar rota: `/dashboard/precificacao/novo` → `PrecificacaoCreate`
- [ ] Adicionar rota: `/dashboard/precificacao/:id/editar` → `PrecificacaoEdit`
- [ ] Adicionar rota: `/dashboard/alunos/novo` → `AlunoCreate`
- [ ] Adicionar rota: `/dashboard/alunos/:id/editar` → `AlunoEdit`
- [ ] Adicionar rota: `/dashboard/formacao/novo` → `FormacaoCreate`
- [ ] Adicionar rota: `/dashboard/formacao/:id/editar` → `FormacaoEdit`
- [ ] Adicionar rota: `/dashboard/assinatura/novo` → `AssinaturaCreate`
- [ ] Adicionar rota: `/dashboard/assinatura/:id/editar` → `AssinaturaEdit`
- [ ] Adicionar rota: `/dashboard/configuracoes` → `Configuracoes`

---

## 🔗 FASE 3: Conectar Botões (15 min)

### Em cada página de LISTAGEM, adicione:

```tsx
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

// Botão Novo
<Button onClick={() => navigate("/dashboard/[modulo]/novo")}>
  + Novo [Item]
</Button>

// Botão Editar (em cada linha)
<Button onClick={() => navigate(`/dashboard/[modulo]/${item.id}/editar`)}>
  Editar
</Button>
```

- [ ] **Rotulagem.tsx**: Adicionar onClick ao "Novo Rótulo"
- [ ] **Rotulagem.tsx**: Adicionar onClick aos botões "Editar"
- [ ] **Produtos.tsx**: Adicionar onClick ao "Novo Produto"
- [ ] **Produtos.tsx**: Adicionar onClick aos botões "Editar"
- [ ] **Ingredientes.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Empresas.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Cardapio.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Precificacao.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Alunos.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Formacao.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Assinatura.tsx**: Adicionar onClick (se arquivo existir)
- [ ] **Configuracoes.tsx**: Adicionar onClick (se arquivo existir)

---

## 💾 FASE 4: Conectar com API (20 min)

### Para cada arquivo de Create/Edit, implemente:

**Passo 1**: Edite `src/pages/forms/[Modulo]CreateEdit.tsx`

```tsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const [Modulo]Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Buscar dados
  useEffect(() => {
    fetch(`/api/[modulo]/${id}`)
      .then(res => res.json())
      .then(data => {
        setInitialData(data);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (data) => {
    await fetch(`/api/[modulo]/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(-1); // Voltar
  };

  return loading ? null : (
    <[Modulo]Form 
      isEditMode 
      initialData={initialData} 
      onSubmit={handleSubmit} 
    />
  );
};
```

- [ ] **RotulagemCreateEdit.tsx**: Implementar GET e PUT
- [ ] **ProdutoCreateEdit.tsx**: Implementar GET e PUT
- [ ] **IngredienteCreateEdit.tsx**: Implementar GET e PUT
- [ ] **EmpresaCreateEdit.tsx**: Implementar GET e PUT
- [ ] **CardapioCreateEdit.tsx**: Implementar GET e PUT
- [ ] **PrecificacaoCreateEdit.tsx**: Implementar GET e PUT
- [ ] **AlunoCreateEdit.tsx**: Implementar GET e PUT
- [ ] **FormacaoCreateEdit.tsx**: Implementar GET e PUT
- [ ] **AssinaturaCreateEdit.tsx**: Implementar GET e PUT
- [ ] **ConfiguracaoCreateEdit.tsx**: Implementar PUT

---

## 🧪 FASE 5: Testes (15 min)

### Para cada módulo, teste:

```
ROTULAGEM:
- [ ] Clicar "Novo Rótulo" → Abre formulário
- [ ] Preencher campos → Validação funciona
- [ ] Clicar "Salvar" → API é chamada
- [ ] Voltar da página → Volta para listagem
- [ ] Clicar "Editar" → Abre com dados preenchidos
```

Repita para:
- [ ] PRODUTOS
- [ ] INGREDIENTES
- [ ] EMPRESAS
- [ ] CARDÁPIO
- [ ] PRECIFICAÇÃO
- [ ] ALUNOS
- [ ] FORMAÇÃO
- [ ] ASSINATURA
- [ ] CONFIGURAÇÕES

---

## 🎨 FASE 6: Melhorias Opcionais (30+ min)

### Toast/Notificações
- [ ] Instalar `sonner` ou `react-toastify`
- [ ] Adicionar sucesso ao salvar
- [ ] Adicionar erro ao falhar

### Loading States
- [ ] Mostrar loader enquanto busca dados
- [ ] Desabilitar botão enquanto salva
- [ ] Mostrar mensagem "Carregando..."

### Validação Customizada
- [ ] Adicionar validação de CNPJ (Empresas)
- [ ] Adicionar validação de Email
- [ ] Adicionar validação de Telefone

### Campos Condicionais
- [ ] Se Plano = "Enterprise" → mostrar campo customizado
- [ ] Se Produto selecionado → buscar informações

### Filtros e Busca
- [ ] Adicionar input de busca nas listagens
- [ ] Implementar filtros por status
- [ ] Implementar ordenação

---

## 📊 FASE 7: Documentação (10 min)

- [ ] Documentar endpoints da API necessários
- [ ] Documentar estrutura de dados esperada
- [ ] Criar guia para adicionar novo módulo
- [ ] Adicionar exemplos de uso

---

## 🚀 FASE 8: Deploy (5 min)

- [ ] Testar em produção
- [ ] Verificar erros no console
- [ ] Verificar performance
- [ ] Coletar feedback de usuários

---

## 📁 Arquivos Principais

```
✅ CRIADOS:

src/lib/schemas.ts
├── rotulagemSchema
├── produtoSchema
├── ingredienteSchema
├── empresaSchema
├── cardapioSchema
├── precificacaoSchema
├── alunoSchema
├── formacaoSchema
├── assinaturaSchema
└── configuracaoSchema

src/components/forms/
├── FormWrapper.tsx
├── RotulagemForm.tsx
├── ProdutoForm.tsx
├── IngredienteForm.tsx
├── EmpresaForm.tsx
├── CardapioForm.tsx
├── PrecificacaoForm.tsx
├── AlunoForm.tsx
├── FormacaoForm.tsx
├── AssinaturaForm.tsx
├── ConfiguracaoForm.tsx
└── index.ts

src/pages/forms/
├── RotulagemCreateEdit.tsx
├── ProdutoCreateEdit.tsx
├── IngredienteCreateEdit.tsx
├── EmpresaCreateEdit.tsx
├── CardapioCreateEdit.tsx
├── PrecificacaoCreateEdit.tsx
├── AlunoCreateEdit.tsx
├── FormacaoCreateEdit.tsx
├── AssinaturaCreateEdit.tsx
├── ConfiguracaoCreateEdit.tsx
└── index.ts

📚 DOCUMENTAÇÃO:
├── RESUMO_IMPLEMENTACAO.md
├── FORMULARIOS_GUIA.md
├── ROTAS_EXEMPLO.tsx
├── EXEMPLO_INTEGRACAO_COMPLETA.tsx
└── CHECKLIST_IMPLEMENTACAO.md (este arquivo)
```

---

## 🔗 Endpoints API Necessários

Certifique-se de que sua API tem estes endpoints:

```
GET    /api/rotulagem              # Listar
GET    /api/rotulagem/:id          # Obter um
POST   /api/rotulagem              # Criar
PUT    /api/rotulagem/:id          # Atualizar
DELETE /api/rotulagem/:id          # Deletar

GET    /api/produtos
GET    /api/produtos/:id
POST   /api/produtos
PUT    /api/produtos/:id
DELETE /api/produtos/:id

GET    /api/ingredientes
...

GET    /api/empresas
...

GET    /api/cardapio
...

GET    /api/precificacao
...

GET    /api/alunos
...

GET    /api/formacao
...

GET    /api/assinatura
...

GET    /api/configuracoes
PUT    /api/configuracoes
```

---

## 💡 Dicas Importantes

1. **Use `useNavigate(-1)`** para voltar para a página anterior
2. **Implemente tratamento de erros** em cada API call
3. **Use `useParams()`** para pegar o ID da URL
4. **Crie wrappers** para buscar dados no Edit
5. **Validação é essencial** - use os schemas Zod
6. **Teste em diferentes resoluções** - design é responsivo
7. **Documente suas changes** no git

---

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| "Module not found" | Verifique caminho e alias `@` |
| Validação não funciona | Confirme schema em `schemas.ts` |
| Botão não navega | Use `useNavigate()` corretamente |
| Dados não carregam | Implemente `useEffect` para buscar |
| Form não envia | Implemente callback `onSubmit` |

---

## 📞 Suporte

Se tiver dúvidas:
1. Revise a documentação correspondente
2. Verifique o console do navegador
3. Verifique a rede (Network tab)
4. Teste as APIs manualmente

---

## ✨ Bônus: Comandos Úteis

```bash
# Executar dev server
npm run dev

# Build
npm run build

# Lint
npm lint

# Testar
npm test

# Formatar código
npm run format
```

---

**🎉 Você está pronto! Comece pela FASE 1 e progida até a FASE 8!**

Tempo total estimado: **1.5 - 2 horas**
