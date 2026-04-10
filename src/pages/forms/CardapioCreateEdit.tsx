import CardapioForm from "@/components/forms/CardapioForm";

export const CardapioCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando cardápio:", data);
    // Aqui você chamaria a API para criar o cardápio
  };

  return <CardapioForm onSubmit={handleSubmit} />;
};

export const CardapioEdit = () => {
  // Aqui você buscaria os dados do cardápio baseado no ID da URL
  const initialData = {
    nome: "Cardápio Semanal - Semana 1",
    data_inicio: "2026-04-07",
    data_fim: "2026-04-11",
    instituicao: "Escola Municipal XYZ",
    descricao: "Cardápio equilibrado com proteínas e vegetais",
    itens: ["Segunda: Arroz com Feijão", "Terça: Macarrão com Carne"],
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando cardápio:", data);
    // Aqui você chamaria a API para atualizar o cardápio
  };

  return <CardapioForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default CardapioCreate;
