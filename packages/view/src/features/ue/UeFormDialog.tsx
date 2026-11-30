import { Input } from "@base-ui/react"
import * as z from "zod"
import { EntityFormDialog } from "@/components/form/EntityFormDialog"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import type { Ue, UeForm, UeResponse } from "@/types/types"

const ueSchema = z.object({
  numeroUe: z.string().trim().min(1, "Le numéro de l'UE est obligatoire"),
  intitule: z.string().trim().min(1, "L'intitulé est obligatoire"),
})

const EMPTY_FORM: UeForm = { numeroUe: "", intitule: "" }

interface UeFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  ue?: Ue
  onSuccess?: (ue: Ue) => void
}

export function UeFormDialog({
  open,
  onOpenChange,
  ue,
  onSuccess,
}: UeFormDialogProps) {
  const isEdit = ue !== undefined

  return (
    <EntityFormDialog<UeForm, UeResponse>
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Modifier l'UE" : "Créer une UE"}
      description="Renseignez le numéro (ex. UE-ASIW-01) et l'intitulé de l'UE."
      submitLabel={isEdit ? "Enregistrer" : "Créer l'UE"}
      schema={ueSchema}
      values={
        isEdit ? { numeroUe: ue.numeroUe, intitule: ue.intitule } : EMPTY_FORM
      }
      endpoint={isEdit ? `/ues/${ue.id}` : "/ues"}
      method={isEdit ? "PUT" : "POST"}
      successMessage={isEdit ? "UE modifiée." : "UE créée."}
      errorMessages={{ 409: "Une UE avec ce numéro existe déjà." }}
      onSuccess={(res) => onSuccess?.(res.ue)}
    >
      {(form) => (
        <>
          <Field>
            <Label htmlFor="numeroUe">Numéro</Label>
            <Input
              className="border rounded-md p-1 pl-2.5"
              id="numeroUe"
              placeholder="UE-ASIW-01"
              {...form.register("numeroUe")}
            />
            {form.formState.errors.numeroUe && (
              <p className="text-sm text-destructive">
                {form.formState.errors.numeroUe.message}
              </p>
            )}
          </Field>
          <Field>
            <Label htmlFor="intitule">Intitulé</Label>
            <Input
              className="border rounded-md p-1 pl-2.5"
              id="intitule"
              {...form.register("intitule")}
            />
            {form.formState.errors.intitule && (
              <p className="text-sm text-destructive">
                {form.formState.errors.intitule.message}
              </p>
            )}
          </Field>
        </>
      )}
    </EntityFormDialog>
  )
}
