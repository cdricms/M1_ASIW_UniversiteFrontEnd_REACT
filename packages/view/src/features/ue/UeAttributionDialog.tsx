import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/toast"
import useApi from "@/lib/useApi"
import type { Parcours, UeAvecParcours } from "@/types/types"

interface UeAttributionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  ue: UeAvecParcours
  /** Tous les parcours existants (choix possibles) */
  parcours: Parcours[]
  /** Appelé après succès ET après échec : l'affichage doit refléter le serveur */
  onChanged?: () => void
}

/**
 * Attribution d'une UE aux parcours : cases à cocher, puis un seul
 * PUT /ues/:id/parcours avec la liste complète (remplacement atomique côté serveur).
 */
export function UeAttributionDialog({
  open,
  onOpenChange,
  ue,
  parcours,
  onChanged,
}: UeAttributionDialogProps) {
  const [selection, setSelection] = useState<Set<number>>(new Set())

  // À chaque ouverture : on repart des parcours actuellement attribués
  useEffect(() => {
    if (open) setSelection(new Set(ue.parcours.map((p) => p.id)))
  }, [open, ue.parcours])

  const { submit, loading } = useApi<unknown, { parcoursIds: number[] }>(
    `/ues/${ue.id}/parcours`,
    { method: "PUT" },
  )

  const toggle = (id: number) =>
    setSelection((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const inchange =
    selection.size === ue.parcours.length &&
    ue.parcours.every((p) => selection.has(p.id))

  const onSave = async () => {
    const res = await submit({ parcoursIds: [...selection] })
    onChanged?.() // succès ou échec : on resynchronise avec le serveur
    if (!res) {
      toast.add({ title: "L'attribution a échoué. Réessayez.", type: "error" })
      return
    }
    toast.add({ title: `Parcours de l'UE ${ue.numeroUe} mis à jour.`, type: "success" })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Parcours de l'UE {ue.numeroUe}</DialogTitle>
          <DialogDescription>
            Cochez les parcours dans lesquels « {ue.intitule} » est enseignée.
          </DialogDescription>
        </DialogHeader>

        {parcours.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun parcours n'existe encore.{" "}
            <Link to="/parcours" className="underline">
              Créez d'abord un parcours
            </Link>
            .
          </p>
        ) : (
          <fieldset disabled={loading} className="max-h-72 space-y-1 overflow-y-auto">
            <legend className="sr-only">Parcours</legend>
            {parcours.map((p) => (
              <label
                key={p.id}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
              >
                <input
                  type="checkbox"
                  checked={selection.has(p.id)}
                  onChange={() => toggle(p.id)}
                />
                <span className="flex-1">{p.nomParcours}</span>
                <span className="text-xs text-muted-foreground">
                  M{p.anneeFormation}
                </span>
              </label>
            ))}
          </fieldset>
        )}

        <DialogFooter>
          <DialogClose render={<Button variant="outline" disabled={loading} />}>
            Annuler
          </DialogClose>
          <Button
            onClick={onSave}
            disabled={loading || inchange || parcours.length === 0}
          >
            {loading ? "Enregistrement…" : "Enregistrer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
