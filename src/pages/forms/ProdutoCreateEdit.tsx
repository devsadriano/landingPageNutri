import ProdutoForm from "@/components/forms/ProdutoForm";

export const ProdutoCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando produto:", data);
    // Aqui você chamaria a API para criar o produto
  };

  return <ProdutoForm onSubmit={handleSubmit} />;
};

export const ProdutoEdit = () => {
  // Aqui você buscaria os dados do produto baseado no ID da URL
  const initialData = {
    nome: "Barra de Cereal Integral",
    categoria: "Cereais",
    peso: "25g",
    empresa: "NutriFood Ltda",
    ingredientes: ["Aveia", "Mel", "Amendoim"],
    descricao: "Barra de cereal integral com aveia e mel",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando produto:", data);
    // Aqui você chamaria a API para atualizar o produto
  };

  return <ProdutoForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default ProdutoCreate;
