import RotulagemForm from "@/components/forms/RotulagemForm";

export const RotulagemCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando rótulo:", data);
    // Aqui você chamaria a API para criar o rótulo
  };

  return <RotulagemForm onSubmit={handleSubmit} />;
};

export const RotulagemEdit = () => {
  // Aqui você buscaria os dados do rótulo baseado no ID da URL
  const initialData = {
    produto: "Barra de Cereal Integral",
    empresa: "NutriFood Ltda",
    status: "Rascunho" as const,
    data: "2026-04-08",
    informacoes_nutricionais: "Calorias: 350kcal, Proteínas: 8g...",
    peso: "25g",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando rótulo:", data);
    // Aqui você chamaria a API para atualizar o rótulo
  };

  return <RotulagemForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default RotulagemCreate;
