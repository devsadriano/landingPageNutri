import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { assinaturaSchema, type AssinaturaFormData } from "@/lib/schemas";
import { useState } from "react";

interface AssinaturaFormProps {
  isEditMode?: boolean;
  initialData?: AssinaturaFormData;
  onSubmit?: (data: AssinaturaFormData) => void;
}

export const AssinaturaForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: AssinaturaFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AssinaturaFormData>({
    resolver: zodResolver(assinaturaSchema),
    defaultValues: initialData || {
      plano: "Básico",
      empresa: "",
      valor_mensal: "",
      data_inicio: new Date().toISOString().split("T")[0],
      data_renovacao: "",
      status: "Ativo",
    },
  });

  const onSubmit = async (data: AssinaturaFormData) => {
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
        title={isEditMode ? "Editar Assinatura" : "Nova Assinatura"}
        description={
          isEditMode
            ? "Atualize as informações da assinatura"
            : "Crie uma nova assinatura de plano"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Assinatura"}
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Informações da Assinatura</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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
              name="plano"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Plano *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um plano" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Básico">Básico - R$ 99/mês</SelectItem>
                      <SelectItem value="Pro">Pro - R$ 299/mês</SelectItem>
                      <SelectItem value="Enterprise">Enterprise - Personalizado</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="valor_mensal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valor Mensal (R$) *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        {...field}
                      />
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
                        <SelectItem value="Ativo">Ativo</SelectItem>
                        <SelectItem value="Suspenso">Suspenso</SelectItem>
                        <SelectItem value="Cancelado">Cancelado</SelectItem>
                      </SelectContent>
                    </Select>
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
                name="data_renovacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de Renovação</FormLabel>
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
      </FormWrapper>
    </DashboardLayout>
  );
};

export default AssinaturaForm;
