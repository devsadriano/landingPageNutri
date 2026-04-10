import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { rotulagemSchema, type RotulagemFormData } from "@/lib/schemas";
import { useState } from "react";

interface RotulagemFormProps {
  isEditMode?: boolean;
  initialData?: RotulagemFormData;
  onSubmit?: (data: RotulagemFormData) => void;
}

export const RotulagemForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: RotulagemFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RotulagemFormData>({
    resolver: zodResolver(rotulagemSchema),
    defaultValues: initialData || {
      produto: "",
      empresa: "",
      status: "Rascunho",
      data: new Date().toISOString().split("T")[0],
      informacoes_nutricionais: "",
      peso: "",
    },
  });

  const onSubmit = async (data: RotulagemFormData) => {
    try {
      setIsLoading(true);
      // Simular delay de API
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      if (onSubmitProp) {
        onSubmitProp(data);
      } else {
        console.log("Dados do formulário:", data);
        // Aqui você chamaria a API para criar/atualizar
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
        title={isEditMode ? "Editar Rótulo" : "Novo Rótulo"}
        description={
          isEditMode
            ? "Atualize as informações do rótulo nutricional"
            : "Crie um novo rótulo nutricional conforme ANVISA"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Rótulo"}
      >
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle>Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="produto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Produto *</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Barra de Cereal Integral" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="empresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Empresa *</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: NutriFood Ltda" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="peso"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Peso/Volume</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: 25g, 200ml" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="data"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Rascunho">Rascunho</SelectItem>
                        <SelectItem value="Em Revisão">Em Revisão</SelectItem>
                        <SelectItem value="Finalizado">Finalizado</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle>Informações Nutricionais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="informacoes_nutricionais"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detalhes Nutricionais</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Insira as informações nutricionais (calorias, proteínas, carboidratos, etc.)"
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
        </div>
      </FormWrapper>
    </DashboardLayout>
  );
};

export default RotulagemForm;
