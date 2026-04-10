import AlunoForm from "@/components/forms/AlunoForm";

export const AlunoCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando aluno:", data);
    // Aqui você chamaria a API para criar o aluno
  };

  return <AlunoForm onSubmit={handleSubmit} />;
};

export const AlunoEdit = () => {
  // Aqui você buscaria os dados do aluno baseado no ID da URL
  const initialData = {
    nome: "João da Silva",
    email: "joao@email.com",
    matricula: "2024001",
    turma: "6º Ano A",
    data_nascimento: "2012-05-15",
    responsavel: "Maria da Silva",
    telefone: "(11) 98765-4321",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando aluno:", data);
    // Aqui você chamaria a API para atualizar o aluno
  };

  return <AlunoForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default AlunoCreate;
