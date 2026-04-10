import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { produtoSchema, type ProdutoFormData } from "@/lib/schemas";
import { useState } from "react";
import { X } from "lucide-react";

interface ProdutoFormProps {
  isEditMode?: boolean;
  initialData?: ProdutoFormData;
  onSubmit?: (data: ProdutoFormData) => void;
}

export const ProdutoForm = ({
  isEditMode = false,
  initialData,
  onSubmit: onSubmitProp,
}: ProdutoFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [ingredientes, setIngredientes] = useState<string[]>(initialData?.ingredientes || []);
  const [novoIngrediente, setNovoIngrediente] = useState("");

  const form = useForm<ProdutoFormData>({
    resolver: zodResolver(produtoSchema),
    defaultValues: initialData || {
      nome: "",
      categoria: "",
      peso: "",
      empresa: "",
      ingredientes: [],
      descricao: "",
    },
  });

  const onSubmit = async (data: ProdutoFormData) => {
    try {
      setIsLoading(true);
      const dataComIngredientes = { ...data, ingredientes };
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      if (onSubmitProp) {
        onSubmitProp(dataComIngredientes);
      } else {
        console.log("Dados do formulário:", dataComIngredientes);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const adicionarIngrediente = () => {
    if (novoIngrediente.trim()) {
      setIngredientes([...ingredientes, novoIngrediente]);
      setNovoIngrediente("");
    }
  };

  const removerIngrediente = (index: number) => {
    setIngredientes(ingredientes.filter((_, i) => i !== index));
  };

  return (
    <DashboardLayout>
      <FormWrapper
        form={form}
        onSubmit={onSubmit}
        title={isEditMode ? "Editar Produto" : "Novo Produto"}
        description={
          isEditMode
            ? "Atualize as informações do produto"
            : "Cadastre um novo produto alimentício"
        }
        isLoading={isLoading}
        submitText={isEditMode ? "Atualizar" : "Criar Produto"}
      >
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle>Informações do Produto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Produto *</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Barra de Cereal Integral" {...field} />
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
                        <SelectItem value="Panificação">Panificação</SelectItem>
                        <SelectItem value="Biscoitos">Biscoitos</SelectItem>
                        <SelectItem value="Laticínios">Laticínios</SelectItem>
                        <SelectItem value="Bebidas">Bebidas</SelectItem>
                        <SelectItem value="Snacks">Snacks</SelectItem>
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
                  name="peso"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Peso/Volume *</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: 25g, 200ml" {...field} />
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
              </div>

              <FormField
                control={form.control}
                name="descricao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descrição do produto"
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

          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle>Ingredientes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Adicione um ingrediente"
                  value={novoIngrediente}
                  onChange={(e) => setNovoIngrediente(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      adicionarIngrediente();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={adicionarIngrediente}
                >
                  Adicionar
                </Button>
              </div>

              {ingredientes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Ingredientes adicionados:</h4>
                  <div className="flex flex-wrap gap-2">
                    {ingredientes.map((ing, idx) => (
                      <div
                        key={idx}
                        className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm flex items-center gap-2"
                      >
                        {ing}
                        <button
                          type="button"
                          onClick={() => removerIngrediente(idx)}
                          className="hover:opacity-70 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </FormWrapper>
    </DashboardLayout>
  );
};

export default ProdutoForm;
