# Guia de Implementação dos Formulários

Este documento descreve como integrar os formulários de create e edit ao seu projeto.

## Estrutura de Pastas

```
src/
├── components/
│   └── forms/
│       ├── FormWrapper.tsx          # Wrapper reutilizável para formulários
│       ├── RotulagemForm.tsx        # Formulário de Rotulagem
│       ├── ProdutoForm.tsx          # Formulário de Produtos
│       ├── IngredienteForm.tsx      # Formulário de Ingredientes
│       ├── EmpresaForm.tsx          # Formulário de Empresas
│       ├── CardapioForm.tsx         # Formulário de Cardápio
│       ├── PrecificacaoForm.tsx     # Formulário de Precificação
│       ├── AlunoForm.tsx            # Formulário de Alunos
│       ├── FormacaoForm.tsx         # Formulário de Formação
│       ├── AssinaturaForm.tsx       # Formulário de Assinatura
│       └── ConfiguracaoForm.tsx     # Formulário de Configurações
├── pages/
│   └── forms/
│       ├── RotulagemCreateEdit.tsx    # Pages de Create/Edit - Rotulagem
│       ├── ProdutoCreateEdit.tsx      # Pages de Create/Edit - Produtos
│       ├── IngredienteCreateEdit.tsx  # Pages de Create/Edit - Ingredientes
│       ├── EmpresaCreateEdit.tsx      # Pages de Create/Edit - Empresas
│       ├── CardapioCreateEdit.tsx     # Pages de Create/Edit - Cardápio
│       ├── PrecificacaoCreateEdit.tsx # Pages de Create/Edit - Precificação
│       ├── AlunoCreateEdit.tsx        # Pages de Create/Edit - Alunos
│       ├── FormacaoCreateEdit.tsx     # Pages de Create/Edit - Formação
│       ├── AssinaturaCreateEdit.tsx   # Pages de Create/Edit - Assinatura
│       └── ConfiguracaoCreateEdit.tsx # Pages de Configurações
└── lib/
    └── schemas.ts                   # Schemas Zod para validação
```

## Como Usar

### 1. Componentes de Formulário

Cada formulário está em um componente separado em `src/components/forms/`. Eles aceitam as seguintes props:

```tsx
interface FormProps {
  isEditMode?: boolean;              // Se é modo edição (padrão: false)
  initialData?: FormData;            // Dados iniciais para preencher
  onSubmit?: (data: FormData) => void; // Callback quando enviado
}
```

### 2. Usando nos Roteadores

Exemplo com React Router:

```tsx
import { RotulagemCreate, RotulagemEdit } from "@/pages/forms/RotulagemCreateEdit";
import { ProdutoCreate, ProdutoEdit } from "@/pages/forms/ProdutoCreateEdit";

const routes = [
  // Rotulagem
  { path: "/dashboard/rotulagem/novo", element: <RotulagemCreate /> },
  { path: "/dashboard/rotulagem/:id/editar", element: <RotulagemEdit /> },

  // Produtos
  { path: "/dashboard/produtos/novo", element: <ProdutoCreate /> },
  { path: "/dashboard/produtos/:id/editar", element: <ProdutoEdit /> },

  // ... mais rotas
];
```

### 3. Conectando aos Botões

No seu componente de listagem, adicione cliques nos botões:

```tsx
import { useNavigate } from "react-router-dom";

const Rotulagem = () => {
  const navigate = useNavigate();

  return (
    <>
      <Button 
        onClick={() => navigate("/dashboard/rotulagem/novo")}
        className="gap-2"
      >
        <Plus className="w-4 h-4" /> Novo Rótulo
      </Button>

      {/* Na listagem */}
      {rotulos.map(rotulo => (
        <button
          onClick={() => navigate(`/dashboard/rotulagem/${rotulo.id}/editar`)}
        >
          Editar
        </button>
      ))}
    </>
  );
};
```

## Validação com Zod

Os schemas de validação estão em `src/lib/schemas.ts`:

```tsx
import { rotulagemSchema, type RotulagemFormData } from "@/lib/schemas";
```

Todos os esquemas validam:
- ✅ Campos obrigatórios
- ✅ Formatos (email, datas, etc)
- ✅ Comprimento mínimo/máximo
- ✅ Valores específicos (enums)

## Componentes UI Utilizados

Os formulários utilizam componentes do shadcn/ui já presentes no projeto:
- `Form` - Wrapper para formulários
- `FormField` - Campo individual
- `Input` - Input de texto
- `Textarea` - Área de texto
- `Select` - Seletor dropdown
- `Checkbox` - Caixa de seleção
- `Button` - Botão
- `Card` - Cartão container
- `Badge` - Badge/tag
- `Label` - Rótulo

## Integração com API

Nos callbacks `onSubmit`, substitua o `console.log` por chamadas à sua API:

```tsx
const handleSubmit = async (data: ProdutoFormData) => {
  try {
    if (isEditMode) {
      // PUT /api/produtos/:id
      const response = await fetch(`/api/produtos/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      // POST /api/produtos
      const response = await fetch("/api/produtos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }
    
    // Navegar de volta após sucesso
    navigate(-1);
  } catch (error) {
    console.error("Erro ao salvar:", error);
    // Mostrar erro para o usuário
  }
};
```

## Buscar Dados para Edit

Para o modo edit, você precisa buscar os dados da API:

```tsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export const ProdutoEdit = () => {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<ProdutoFormData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Buscar dados da API
    fetch(`/api/produtos/${id}`)
      .then(res => res.json())
      .then(data => {
        setInitialData(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>Carregando...</div>;

  const handleSubmit = (data: ProdutoFormData) => {
    // ... sua lógica de atualização
  };

  return <ProdutoForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};
```

## Personalizações

### Adicionar Campos

1. Atualize o schema em `src/lib/schemas.ts`:
```tsx
export const produtoSchema = z.object({
  // ... campos existentes
  novocampo: z.string().optional(),
});
```

2. Adicione o campo ao formulário:
```tsx
<FormField
  control={form.control}
  name="novocampo"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Novo Campo</FormLabel>
      <FormControl>
        <Input placeholder="..." {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Validação Customizada

```tsx
export const produtoSchema = z.object({
  nome: z.string()
    .min(1, "Nome é obrigatório")
    .min(3, "Nome deve ter ao menos 3 caracteres")
    .max(100, "Nome não pode ter mais de 100 caracteres"),
  peso: z.string()
    .refine(
      (val) => /^\d+\s?(g|ml|kg|l)$/.test(val),
      "Formato inválido (ex: 25g, 200ml)"
    ),
});
```

## Dependências Utilizadas

- `react-hook-form@^7.72.1` - Gerenciamento de formulários
- `@hookform/resolvers@^3.10.0` - Integração com validadores
- `zod@^3.25.76` - Schema validation
- shadcn/ui components

## Debugging

Para ver os dados do formulário no console:
```tsx
// No arquivo de page (CreateEdit)
const handleSubmit = (data: any) => {
  console.log("Dados completos:", JSON.stringify(data, null, 2));
};
```

## Próximos Passos

1. ✅ Integrar com seu roteador
2. ✅ Conectar botões aos formulários
3. ✅ Implementar chamadas à API
4. ✅ Adicionar tratamento de erros
5. ✅ Implementar notificações de sucesso/erro
6. ✅ Buscar dados para modo edit via useParams
