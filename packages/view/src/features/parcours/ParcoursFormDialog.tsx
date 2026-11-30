import { Input } from "@base-ui/react"
import { Controller } from "react-hook-form"
import * as z from "zod"
import { EntityFormDialog } from "@/components/form/EntityFormDialog"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Parcours, ParcoursForm, ParcoursResponse } from "@/types/types"

const parcoursSchema = z.object({
  nomParcours: z.string().trim().min(1, "Le nom du parcours est obligatoire"),
  anneeFormation: z.union([z.literal(1), z.literal(2)]),
})

export const ANNEE_FORMATION_ITEMS = [
  { value: 1, label: "M1" },
  { value: 2, label: "M2" },
] as const

const EMPTY_FORM: ParcoursForm = { nomParcours: "", anneeFormation: 1 }

interface ParcoursFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Absent : création (POST). Présent : modification (PUT). */
  parcours?: Parcours
  onSuccess?: (parcours: Parcours) => void
}

export function ParcoursFormDialog({
  open,
  onOpenChange,
  parcours,
  onSuccess,
}: ParcoursFormDialogProps) {
  const isEdit = parcours !== undefined

  return (
    <EntityFormDialog<ParcoursForm, ParcoursResponse>
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Modifier le parcours" : "Créer un parcours"}
      description="Renseignez le nom du parcours et son année de formation."
      submitLabel={isEdit ? "Enregistrer" : "Créer le parcours"}
      schema={parcoursSchema}
      values={
        isEdit
          ? {
              nomParcours: parcours.nomParcours,
              anneeFormation: parcours.anneeFormation,
            }
          : EMPTY_FORM
      }
      endpoint={isEdit ? `/parcours/${parcours.id}` : "/parcours"}
      method={isEdit ? "PUT" : "POST"}
      successMessage={isEdit ? "Parcours modifié." : "Parcours créé."}
      onSuccess={(res) => onSuccess?.(res.parcours)}
      // En édition : rien à enregistrer tant que le nom n'a pas changé
      isSubmitDisabled={(form) =>
        isEdit &&
        (form.watch("nomParcours") ?? "").trim() ===
          parcours.nomParcours.trim()
      }
    >
      {(form) => (
        <>
          <Field>
            <Label htmlFor="nomParcours">Nom du parcours</Label>
            <Input
              className="border rounded-md p-1 pl-2.5"
              id="nomParcours"
              {...form.register("nomParcours")}
            />
            {form.formState.errors.nomParcours && (
              <p className="text-sm text-destructive">
                {form.formState.errors.nomParcours.message}
              </p>
            )}
          </Field>

          <Controller
            control={form.control}
            name="anneeFormation"
            render={({ field, fieldState }) => (
              <Field>
                <Label htmlFor="anneeFormation">Année de formation</Label>
                <Select
                  items={ANNEE_FORMATION_ITEMS}
                  value={field.value}
                  onValueChange={(v) => field.onChange(v)}
                >
                  <SelectTrigger
                    id="anneeFormation"
                    className="w-full"
                    aria-invalid={fieldState.invalid}
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder="Choisir l'année" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANNEE_FORMATION_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </Field>
            )}
          />
        </>
      )}
    </EntityFormDialog>
  )
}
