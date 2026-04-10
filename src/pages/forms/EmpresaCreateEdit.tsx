import EmpresaForm from "@/components/forms/EmpresaForm";

export const EmpresaCreate = () => {
  const handleSubmit = (data: any) => {
    console.log("Criando empresa:", data);
    // Aqui você chamaria a API para criar a empresa
  };

  return <EmpresaForm onSubmit={handleSubmit} />;
};

export const EmpresaEdit = () => {
  // Aqui você buscaria os dados da empresa baseado no ID da URL
  const initialData = {
    nome: "NutriFood Ltda",
    cnpj: "12.345.678/0001-90",
    email: "contato@nutrifood.com",
    telefone: "(11) 98765-4321",
    endereco: "Rua das Flores, 123",
    cidade: "São Paulo",
    estado: "SP",
    responsavel: "João Silva",
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando empresa:", data);
    // Aqui você chamaria a API para atualizar a empresa
  };

  return <EmpresaForm isEditMode initialData={initialData} onSubmit={handleSubmit} />;
};

export default EmpresaCreate;
