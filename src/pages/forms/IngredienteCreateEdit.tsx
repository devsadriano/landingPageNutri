import IngredienteForm from "@/components/forms/IngredienteForm";

export const IngredienteCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando ingrediente:", data);
    // Aqui você chamaria a API para criar o ingrediente
  };

  return <IngredienteForm onSubmit={handleSubmit} />;
};

export const IngredienteEdit = () => {
  // Aqui você buscaria os dados do ingrediente baseado no ID da URL
  const initialData = {
    nome: "Farinha de Trigo Integral",
    categoria: "Cereais",
    valor_nutricional: "350",
    peso_padrao: "100g",
    descricao: "Farinha de trigo integral orgânica",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando ingrediente:", data);
    // Aqui você chamaria a API para atualizar o ingrediente
  };

  return <IngredienteForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default IngredienteCreate;
