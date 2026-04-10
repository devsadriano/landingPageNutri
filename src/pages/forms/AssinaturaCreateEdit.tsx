import AssinaturaForm from "@/components/forms/AssinaturaForm";

export const AssinaturaCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando assinatura:", data);
    // Aqui você chamaria a API para criar a assinatura
  };

  return <AssinaturaForm onSubmit={handleSubmit} />;
};

export const AssinaturaEdit = () => {
  // Aqui você buscaria os dados da assinatura baseado no ID da URL
  const initialData = {
    plano: "Pro",
    empresa: "NutriFood Ltda",
    valor_mensal: "299",
    data_inicio: "2026-01-01",
    data_renovacao: "2026-05-01",
    status: "Ativo" as const,
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando assinatura:", data);
    // Aqui você chamaria a API para atualizar a assinatura
  };

  return <AssinaturaForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default AssinaturaCreate;
