import { z } from "zod";

// Rotulagem
export const rotulagemSchema = z.object({
  produto: z.string().min(1, "Produto é obrigatório"),
  empresa: z.string().min(1, "Empresa é obrigatória"),
  status: z.enum(["Rascunho", "Em Revisão", "Finalizado"]),
  data: z.string().min(1, "Data é obrigatória"),
  informacoes_nutricionais: z.string().optional(),
  peso: z.string().optional(),
});

export type RotulagemFormData = z.infer<typeof rotulagemSchema>;

// Produtos
export const produtoSchema = z.object({
  nome: z.string().min(1, "Nome do produto é obrigatório"),
  categoria: z.string().min(1, "Categoria é obrigatória"),
  peso: z.string().min(1, "Peso é obrigatório"),
  empresa: z.string().min(1, "Empresa é obrigatória"),
  ingredientes: z.array(z.string()).optional(),
  descricao: z.string().optional(),
});

export type ProdutoFormData = z.infer<typeof produtoSchema>;

// Ingredientes
export const ingredienteSchema = z.object({
  nome: z.string().min(1, "Nome do ingrediente é obrigatório"),
  categoria: z.string().min(1, "Categoria é obrigatória"),
  valor_nutricional: z.string().optional(),
  peso_padrao: z.string().optional(),
  descricao: z.string().optional(),
});

export type IngredienteFormData = z.infer<typeof ingredienteSchema>;

// Empresas
export const empresaSchema = z.object({
  nome: z.string().min(1, "Nome da empresa é obrigatório"),
  cnpj: z.string().min(14, "CNPJ deve ter 14 dígitos"),
  email: z.string().email("Email inválido"),
  telefone: z.string().min(10, "Telefone inválido"),
  endereco: z.string().min(1, "Endereço é obrigatório"),
  cidade: z.string().min(1, "Cidade é obrigatória"),
  estado: z.string().min(2, "Estado é obrigatório"),
  responsavel: z.string().optional(),
});

export type EmpresaFormData = z.infer<typeof empresaSchema>;

// Cardápio
export const cardapioSchema = z.object({
  nome: z.string().min(1, "Nome do cardápio é obrigatório"),
  data_inicio: z.string().min(1, "Data de início é obrigatória"),
  data_fim: z.string().min(1, "Data de fim é obrigatória"),
  instituicao: z.string().optional(),
  descricao: z.string().optional(),
  itens: z.array(z.string()).optional(),
});

export type CardapioFormData = z.infer<typeof cardapioSchema>;

// Precificação
export const precificacaoSchema = z.object({
  produto: z.string().min(1, "Produto é obrigatório"),
  preco_custo: z.string().min(1, "Preço de custo é obrigatório"),
  margem_lucro: z.string().min(1, "Margem de lucro é obrigatória"),
  preco_venda: z.string().optional(),
  validade: z.string().optional(),
});

export type PrecificacaoFormData = z.infer<typeof precificacaoSchema>;

// Alunos
export const alunoSchema = z.object({
  nome: z.string().min(1, "Nome do aluno é obrigatório"),
  email: z.string().email("Email inválido"),
  matricula: z.string().min(1, "Matrícula é obrigatória"),
  turma: z.string().min(1, "Turma é obrigatória"),
  data_nascimento: z.string().min(1, "Data de nascimento é obrigatória"),
  responsavel: z.string().optional(),
  telefone: z.string().optional(),
});

export type AlunoFormData = z.infer<typeof alunoSchema>;

// Formação
export const formacaoSchema = z.object({
  titulo: z.string().min(1, "Título da formação é obrigatório"),
  descricao: z.string().min(1, "Descrição é obrigatória"),
  duracao_horas: z.string().min(1, "Duração em horas é obrigatória"),
  professor: z.string().optional(),
  data_inicio: z.string().optional(),
  data_fim: z.string().optional(),
  modulos: z.array(z.string()).optional(),
});

export type FormacaoFormData = z.infer<typeof formacaoSchema>;

// Assinatura
export const assinaturaSchema = z.object({
  plano: z.enum(["Básico", "Pro", "Enterprise"]),
  empresa: z.string().min(1, "Empresa é obrigatória"),
  valor_mensal: z.string().min(1, "Valor mensal é obrigatório"),
  data_inicio: z.string().min(1, "Data de início é obrigatória"),
  data_renovacao: z.string().optional(),
  status: z.enum(["Ativo", "Cancelado", "Suspenso"]),
});

export type AssinaturaFormData = z.infer<typeof assinaturaSchema>;

// Configurações
export const configuracaoSchema = z.object({
  nome_sistema: z.string().optional(),
  logo_url: z.string().optional(),
  email_contato: z.string().email("Email inválido").optional(),
  telefone_contato: z.string().optional(),
  endereco: z.string().optional(),
  notificacoes_email: z.boolean().default(true),
  modo_escuro: z.boolean().default(false),
});

export type ConfiguracaoFormData = z.infer<typeof configuracaoSchema>;
