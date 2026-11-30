import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, type ReactNode } from "react"
import { useForm, type FieldValues, type UseFormReturn } from "react-hook-form"
import type * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"
import { toast } from "@/components/ui/toast"
import useApi from "@/lib/useApi"

interface EntityFormDialogProps<TForm extends FieldValues, TResponse> {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  submitLabel: string
  schema: z.ZodType<TForm, TForm>
  values: TForm
  endpoint: string
  method: "POST" | "PUT"
  successMessage: string
  onSuccess?: (response: TResponse) => void
  isSubmitDisabled?: (form: UseFormReturn<TForm>) => boolean
  children: (form: UseFormReturn<TForm>) => ReactNode
}

export function EntityFormDialog<TForm extends FieldValues, TResponse>({
  open,
  onOpenChange,
  title,
  description,
  submitLabel,
  schema,
  values,
  endpoint,
  method,
  successMessage,
  onSuccess,
  isSubmitDisabled,
  children,
}: EntityFormDialogProps<TForm, TResponse>) {
  const form = useForm<TForm>({ resolver: zodResolver(schema) })

  // Remplit (édition) ou vide (création) le formulaire à chaque ouverture
  const { reset } = form
  useEffect(() => {
    if (open) reset(values)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement à l'ouverture
  }, [open, reset])

  const { submit, error } = useApi<TResponse, TForm>(endpoint, { method })

  useEffect(() => {
    if (error) toast.add({ title: error })
  }, [error])

  const onSubmit = async (data: TForm) => {
    const res = await submit(data)
    if (!res) return // erreur : on laisse le dialogue ouvert
    toast.add({ title: successMessage })
    onSuccess?.(res)
    onOpenChange(false)
  }

  const { isSubmitting } = form.formState

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            {children(form)}
            <div className="flex justify-end gap-2">
              <Button
                type="submit"
                disabled={isSubmitting || isSubmitDisabled?.(form)}
              >
                {isSubmitting ? "Enregistrement…" : submitLabel}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}
