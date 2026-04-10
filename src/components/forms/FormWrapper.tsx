import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { ReactNode } from "react";
import { ArrowLeft, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface FormWrapperProps {
  form: UseFormReturn<any>;
  children: ReactNode;
  onSubmit: (data: any) => void | Promise<void>;
  title: string;
  description?: string;
  isLoading?: boolean;
  submitText?: string;
  showBackButton?: boolean;
}

export const FormWrapper = ({
  form,
  children,
  onSubmit,
  title,
  description,
  isLoading = false,
  submitText = "Salvar",
  showBackButton = true,
}: FormWrapperProps) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        {showBackButton && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">{title}</h1>
          {description && (
            <p className="text-muted-foreground text-sm mt-1">{description}</p>
          )}
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {children}
          
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="gap-2"
            >
              {isLoading && <Loader className="w-4 h-4 animate-spin" />}
              {submitText}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
