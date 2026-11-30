import { useMemo, useState } from "react";
import { PlusIcon } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/Page";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { getUeColumns } from "@/components/ui/columns";
import useApi from "@/lib/useApi";
import type { Ue } from "@/types/types";
import { UeFormDialog } from "./UeFormDialog";

export function UePage() {
  const { error, data, loading, submit: refetch } = useApi<Ue[], void>("/ues", {
    immediate: true,
  });
  const [createOpen, setCreateOpen] = useState(false);

  const columns = useMemo(() => getUeColumns(), []);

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
      {error ? (
        <p className="text-destructive">Erreur lors du chargement.</p>
      ) : loading && !data ? (
        <p>Chargement…</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} />
      )}

      <UeFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSuccess={() => refetch()}
      />
    </PageContainer>
  );
}
