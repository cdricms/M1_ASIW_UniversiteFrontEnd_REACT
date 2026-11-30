import { useState } from "react"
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
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import useApi from "@/lib/useApi"

/**
 * Dialogue de suppression générique : l'utilisateur doit retaper
 * `confirmValue` (nom, numéro…) pour activer le bouton Supprimer.
 */
interface ConfirmDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  confirmValue: string
  endpoint: string
  successMessage: string
  onSuccess?: () => void
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  confirmValue,
  endpoint,
  successMessage,
  onSuccess,
}: ConfirmDeleteDialogProps) {
  const [saisie, setSaisie] = useState("")
  const invalide = saisie !== confirmValue

  const { submit, loading } = useApi<{ message: string }, void>(endpoint, {
    method: "DELETE",
  })

  const onConfirm = async () => {
    if (invalide) return
    const res = await submit()
    if (!res) {
      toast.add({ title: "La suppression a échoué.", type: "error" })
      return // le dialogue reste ouvert pour pouvoir réessayer
    }
    toast.add({ title: successMessage, type: "success" })
    onOpenChange(false)
    onSuccess?.()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description} Cette action est irréversible.
          </DialogDescription>
        </DialogHeader>
        <Field data-invalid={invalide}>
          <FieldLabel htmlFor="input-confirmation">{confirmLabel}</FieldLabel>
          <Input
            id="input-confirmation"
            placeholder={confirmValue}
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            aria-invalid={invalide}
          />
          <FieldDescription>
            {invalide && (
              <span className="text-destructive">
                La valeur saisie ne correspond pas.
              </span>
            )}
          </FieldDescription>
        </Field>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" disabled={loading} />}>
            Annuler
          </DialogClose>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={loading || invalide}
          >
            {loading ? "Suppression…" : "Supprimer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
