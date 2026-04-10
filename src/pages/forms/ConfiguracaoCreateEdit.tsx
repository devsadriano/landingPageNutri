import ConfiguracaoForm from "@/components/forms/ConfiguracaoForm";

export const Configuracoes = () => {
  // Aqui você buscaria os dados de configuração do sistema
  const initialData = {
    nome_sistema: "Nutri Label Hub",
    logo_url: "https://example.com/logo.png",
    email_contato: "contato@nutrilabel.com",
    telefone_contato: "(11) 98765-4321",
    endereco: "Rua das Flores, 123, São Paulo, SP",
    notificacoes_email: true,
    modo_escuro: false,
  };

  const handleSubmit = (data: any) => {
    console.log("Atualizando configurações:", data);
    // Aqui você chamaria a API para atualizar as configurações
  };

  return <ConfiguracaoForm initialData={initialData} onSubmit={handleSubmit} />;
};

export default Configuracoes;
