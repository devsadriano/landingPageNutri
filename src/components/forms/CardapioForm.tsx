import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cardapioSchema, type CardapioFormData } from "@/lib/schemas";
import { useState } from "react";

interface CardapioFormProps {
  isEditMode?: boolean;
  initialData?: CardapioFormData;
  onSubmit?: (data: CardapioFormData) => void;
}

export const CardapioForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: CardapioFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CardapioFormData>({
    resolver: zodResolver(cardapioSchema),
    defaultValues: initialData || {
      nome: "",
      data_inicio: new Date().toISOString().split("T")[0],
      data_fim: new Date().toISOString().split("T")[0],
      instituicao: "",
      descricao: "",
      itens: [],
    },
  });

  const onSubmit = async (data: CardapioFormData) => {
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
        title={isEditMode ? "Editar Cardápio" : "Novo Cardápio"}
        description={
          isEditMode
            ? "Atualize as informações do cardápio"
            : "Crie um novo cardápio"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Cardápio"}
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Informações do Cardápio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Cardápio *</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Cardápio Semanal - Semana 1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="instituicao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Instituição</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Escola Municipal XYZ" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="data_inicio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de Início *</FormLabel>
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
                    <FormLabel>Data de Fim *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="descricao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Descreva o cardápio, objetivos nutricionais, etc."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
      </FormWrapper>
    </DashboardLayout>
  );
};

export default CardapioForm;
