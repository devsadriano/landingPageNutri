import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ingredienteSchema, type IngredienteFormData } from "@/lib/schemas";
import { useState } from "react";

interface IngredienteFormProps {
  isEditMode?: boolean;
  initialData?: IngredienteFormData;
  onSubmit?: (data: IngredienteFormData) => void;
}

export const IngredienteForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: IngredienteFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<IngredienteFormData>({
    resolver: zodResolver(ingredienteSchema),
    defaultValues: initialData || {
      nome: "",
      categoria: "",
      valor_nutricional: "",
      peso_padrao: "",
      descricao: "",
    },
  });

  const onSubmit = async (data: IngredienteFormData) => {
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
        title={isEditMode ? "Editar Ingrediente" : "Novo Ingrediente"}
        description={
          isEditMode
            ? "Atualize as informações do ingrediente"
            : "Cadastre um novo ingrediente"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Ingrediente"}
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Informações do Ingrediente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Ingrediente *</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Farinha de Trigo Integral" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="categoria"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categoria *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma categoria" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Cereais">Cereais</SelectItem>
                      <SelectItem value="Frutas">Frutas</SelectItem>
                      <SelectItem value="Vegetais">Vegetais</SelectItem>
                      <SelectItem value="Proteínas">Proteínas</SelectItem>
                      <SelectItem value="Laticínios">Laticínios</SelectItem>
                      <SelectItem value="Óleos e Gorduras">Óleos e Gorduras</SelectItem>
                      <SelectItem value="Condimentos">Condimentos</SelectItem>
                      <SelectItem value="Outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="peso_padrao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Peso Padrão</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: 100g" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="valor_nutricional"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valor Nutricional (kcal)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Ex: 350" {...field} />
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
                      placeholder="Descrição do ingrediente"
                      className="min-h-[100px]"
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

export default IngredienteForm;
