import { useMemo, useState } from "react";
import { PlusIcon } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { getUeColumns } from "@/components/ui/columns";
import { UeFormDialog } from "./UeFormDialog";
import { useUesAvecParcours } from "./useUesAvecParcours";

export function UePage() {
  const { ues, parcours, error, loading, reload } = useUesAvecParcours();
  const [createOpen, setCreateOpen] = useState(false);

  // Après chaque action (CRUD ou attribution), on recharge UE + parcours
  const columns = useMemo(
    () => getUeColumns(() => void reload(), parcours),
    [reload, parcours],
  );

  return (
    <PageContainer>
      <PageHeader
        title="UEs"
        description="Liste et gestion des unités d'enseignement."
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            <PlusIcon /> Créer une UE
          </Button>
        }
      />
      {error && !ues ? (
        <div className="space-y-2">
          <p className="text-destructive">Erreur lors du chargement.</p>
          <Button variant="outline" onClick={() => void reload()}>
            Réessayer
          </Button>
        </div>
      ) : loading && !ues ? (
        // seulement au premier chargement : le tableau reste affiché pendant un rechargement
        <p>Chargement…</p>
      ) : ues && ues.length === 0 ? (
        <div className="rounded-md border bg-card p-8 text-center">
          <p className="mb-4 text-muted-foreground">Aucune UE pour le moment.</p>
          <Button onClick={() => setCreateOpen(true)}>
            <PlusIcon /> Créer la première UE
          </Button>
        </div>
      ) : (
        <DataTable columns={columns} data={ues ?? []} />
      )}

      <UeFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSuccess={() => void reload()}
      />
    </PageContainer>
  );
}
