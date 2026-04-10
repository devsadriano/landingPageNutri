import PrecificacaoForm from "@/components/forms/PrecificacaoForm";

export const PrecificacaoCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando precificação:", data);
    // Aqui você chamaria a API para criar a precificação
  };

  return <PrecificacaoForm onSubmit={handleSubmit} />;
};

export const PrecificacaoEdit = () => {
  // Aqui você buscaria os dados da precificação baseado no ID da URL
  const initialData = {
    produto: "Barra de Cereal Integral",
    preco_custo: "1.50",
    margem_lucro: "30",
    preco_venda: "1.95",
    validade: "2026-12-31",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando precificação:", data);
    // Aqui você chamaria a API para atualizar a precificação
  };

  return <PrecificacaoForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default PrecificacaoCreate;
