import { EditIcon, Link2Icon, TrashIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Parcours, UeAvecParcours } from "@/types/types"
import { UeAttributionDialog } from "./UeAttributionDialog"
import { UeDeleteDialog } from "./UeDeleteDialog"
import { UeFormDialog } from "./UeFormDialog"

interface UeActionsProps {
  ue: UeAvecParcours
  parcours: Parcours[]
  onChanged?: () => void
}

export function UeActions({ ue, parcours, onChanged }: UeActionsProps) {
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [attributionOpen, setAttributionOpen] = useState(false)

  return (
    <>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-black hover:text-white"
          aria-label={`Gérer les parcours de ${ue.numeroUe}`}
          title="Gérer les parcours"
          onClick={() => setAttributionOpen(true)}
        >
          <Link2Icon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-black hover:text-white"
          aria-label={`Modifier ${ue.numeroUe}`}
          onClick={() => {
            setEditOpen(true)
          }
          }
        >
          <EditIcon />
        </Button>
          <Button
          variant="ghost"
          size="icon"
          className="text-destructive hover:bg-destructive hover:text-white"
          aria-label={`Supprimer ${ue.intitule}`}
          onClick={() => setDeleteOpen(true)}
        >
          <TrashIcon />
        </Button>
      </div>

      <UeFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        ue={ue}
        onSuccess={onChanged}
      />
      <UeDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        ue={ue}
        onSuccess={onChanged}/>
      <UeAttributionDialog
        open={attributionOpen}
        onOpenChange={setAttributionOpen}
        ue={ue}
        parcours={parcours}
        onChanged={onChanged}
      />
    </>
  )
}
