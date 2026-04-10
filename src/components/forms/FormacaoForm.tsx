import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formacaoSchema, type FormacaoFormData } from "@/lib/schemas";
import { useState } from "react";

interface FormacaoFormProps {
  isEditMode?: boolean;
  initialData?: FormacaoFormData;
  onSubmit?: (data: FormacaoFormData) => void;
}

export const FormacaoForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: FormacaoFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormacaoFormData>({
    resolver: zodResolver(formacaoSchema),
    defaultValues: initialData || {
      titulo: "",
      descricao: "",
      duracao_horas: "",
      professor: "",
      data_inicio: "",
      data_fim: "",
      modulos: [],
    },
  });

  const onSubmit = async (data: FormacaoFormData) => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      if (onSubmitProp) {
        onSubmitProp(data);
      } else {
        console.log("Dados do formulário:", data);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <FormWrapper
        form={form}
        onSubmit={onSubmit}
        title={isEditMode ? "Editar Formação" : "Nova Formação"}
        description={
          isEditMode
            ? "Atualize as informações da formação"
            : "Crie um novo programa de formação"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Formação"}
      >
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle>Informações da Formação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="titulo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título da Formação *</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Nutrição Básica para Profissionais" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="descricao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descreva o programa de formação"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="duracao_horas"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duração em Horas *</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Ex: 40" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="professor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Professor</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Dr. João Silva" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="data_inicio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data de Início</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="data_fim"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data de Fim</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </FormWrapper>
    </DashboardLayout>
  );
};

export default FormacaoForm;
