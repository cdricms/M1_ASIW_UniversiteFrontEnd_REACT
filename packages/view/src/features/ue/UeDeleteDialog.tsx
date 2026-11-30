import { ConfirmDeleteDialog } from "@/components/form/ConfirmDeleteDialog"
import type { UeAvecParcours } from "@/types/types"

interface UeDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  ue: UeAvecParcours
  onSuccess?: () => void
}

export function UeDeleteDialog({
  open,
  onOpenChange,
  ue,
  onSuccess,
}: UeDeleteDialogProps) {
  return (
    <ConfirmDeleteDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Supprimer l'UE ${ue.numeroUe} ?`}
      description={
        `L'UE « ${ue.intitule} » sera définitivement supprimée.` +
        (ue.parcours.length > 0
          ? ` Elle sera aussi retirée de : ${ue.parcours.map((p) => p.nomParcours).join(", ")}.`
          : "")
      }
      confirmLabel="Entrez le nom de l'UE pour confirmer la suppression."
      confirmValue={ue.intitule}
      endpoint={`/ues/${ue.id}`}
      successMessage={`UE « ${ue.intitule} » supprimée.`}
      onSuccess={onSuccess}
    />
  )
}
