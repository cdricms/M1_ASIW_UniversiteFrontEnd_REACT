import { ConfirmDeleteDialog } from "@/components/form/ConfirmDeleteDialog"
import type { Parcours } from "@/types/types"

interface ParcoursDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  parcours: Parcours
  onSuccess?: () => void
}

export function ParcoursDeleteDialog({
  open,
  onOpenChange,
  parcours,
  onSuccess,
}: ParcoursDeleteDialogProps) {
  return (
    <ConfirmDeleteDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Supprimer le parcours ?"
      description={`Le parcours « ${parcours.nomParcours} » sera définitivement supprimé.`}
      confirmLabel="Entrez le nom du parcours pour confirmer la suppression."
      confirmValue={parcours.nomParcours}
      endpoint={`/parcours/${parcours.id}`}
      successMessage={`Parcours « ${parcours.nomParcours} » supprimé.`}
      onSuccess={onSuccess}
    />
  )
}
