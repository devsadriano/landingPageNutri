import FormacaoForm from "@/components/forms/FormacaoForm";

export const FormacaoCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando formação:", data);
    // Aqui você chamaria a API para criar a formação
  };

  return <FormacaoForm onSubmit={handleSubmit} />;
};

export const FormacaoEdit = () => {
  // Aqui você buscaria os dados da formação baseado no ID da URL
  const initialData = {
    titulo: "Nutrição Básica para Profissionais",
    descricao: "Curso de nutrição básica com foco em educação nutricional",
    duracao_horas: "40",
    professor: "Dr. João Silva",
    data_inicio: "2026-05-01",
    data_fim: "2026-06-30",
    modulos: ["Módulo 1: Fundamentos", "Módulo 2: Alimentos", "Módulo 3: Dietas"],
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando formação:", data);
    // Aqui você chamaria a API para atualizar a formação
  };

  return <FormacaoForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default FormacaoCreate;
