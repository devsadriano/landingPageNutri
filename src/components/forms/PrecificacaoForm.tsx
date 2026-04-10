import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { precificacaoSchema, type PrecificacaoFormData } from "@/lib/schemas";
import { useState } from "react";

interface PrecificacaoFormProps {
  isEditMode?: boolean;
  initialData?: PrecificacaoFormData;
  onSubmit?: (data: PrecificacaoFormData) => void;
}

export const PrecificacaoForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: PrecificacaoFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [precoVenda, setPrecoVenda] = useState("");

  const form = useForm<PrecificacaoFormData>({
    resolver: zodResolver(precificacaoSchema),
    defaultValues: initialData || {
      produto: "",
      preco_custo: "",
      margem_lucro: "",
      preco_venda: "",
      validade: "",
    },
  });

  const onSubmit = async (data: PrecificacaoFormData) => {
    try {
      setIsLoading(true);
      // Calcular preço de venda se não foi preenchido
      if (!data.preco_venda && data.preco_custo && data.margem_lucro) {
        const custo = parseFloat(data.preco_custo);
        const margem = parseFloat(data.margem_lucro);
        const venda = (custo * (1 + margem / 100)).toFixed(2);
        data.preco_venda = venda;
      }
      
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
        title={isEditMode ? "Editar Precificação" : "Nova Precificação"}
        description={
          isEditMode
            ? "Atualize as informações de precificação"
            : "Configure a precificação de um produto"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Precificação"}
      >
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Informações de Precificação</CardTitle>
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

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="preco_custo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preço de Custo (R$) *</FormLabel>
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
                name="margem_lucro"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Margem de Lucro (%) *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="30"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="preco_venda"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preço de Venda (R$)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Calculado automaticamente"
                        {...field}
                      />
                    </FormControl>
                    <p className="text-xs text-muted-foreground mt-1">
                      Deixe em branco para cálculo automático
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="validade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Validade</FormLabel>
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

export default PrecificacaoForm;
