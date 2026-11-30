import type { Column, ColumnDef, RowData } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Parcours, UeAvecParcours } from "@/types/types"
import type { features } from "@/lib/parcours-table.features"
import { ParcoursActions } from "@/features/parcours/ParcoursActions"
import { UeActions } from "@/features/ue/UeActions"

type F = typeof features

function SortableHeader<TData extends RowData>({
  column,
  title,
}: {
  column: Column<F, TData>
  title: string
}) {
  const sorted = column.getIsSorted() // false | "asc" | "desc"
  return (
    <Button
      variant="ghost"
      className="-ml-3"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {title}
      {sorted === "asc" ? (
        <ArrowUp />
      ) : sorted === "desc" ? (
        <ArrowDown />
      ) : (
        <ArrowUpDown />
      )}
    </Button>
  )
}

export const getParcoursColumns = (
  onChanged?: () => void,
): ColumnDef<F, Parcours>[] => [
  {
    accessorKey: "nomParcours",
    header: ({ column }) => <SortableHeader column={column} title="Nom" />,
  },
  {
    accessorKey: "anneeFormation",
    header: ({ column }) => (
      <SortableHeader column={column} title="Année de formation" />
    ),
    // colonne réduite à la largeur de l'en-tête, valeurs alignées à droite dessous
    meta: { className: "text-left" },
    filterFn: (row, id, value) => String(row.getValue(id)) === value,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => <SortableHeader column={column} title="Créé le" />,
    cell: ({ row }) =>
      new Date(row.getValue<string>("created_at")).toLocaleDateString("fr-FR"),
  },
  {
    id: "actions", // colonne d'affichage : aucune donnée liée
    header: "Actions",
    enableSorting: false,
    enableGlobalFilter: false,
    // largeur réduite au contenu : plus d'espace vide à droite
    meta: { className: "w-0 whitespace-nowrap pr-5" },
    cell: ({ row }) => (
      <ParcoursActions parcours={row.original} onChanged={onChanged} />
    ),
  },
]

export const getUeColumns = (
  onChanged?: () => void,
  tousLesParcours: Parcours[] = [],
): ColumnDef<F, UeAvecParcours>[] => [
  {
    accessorKey: "numeroUe",
    header: ({ column }) => <SortableHeader column={column} title="Numéro" />,
  },
  {
    accessorKey: "intitule",
    header: ({ column }) => <SortableHeader column={column} title="Intitulé" />,
  },
  {
    // Noms des parcours en texte : la recherche globale les trouve aussi
    id: "parcours",
    accessorFn: (ue) => ue.parcours.map((p) => p.nomParcours).join(", "),
    header: "Parcours",
    enableSorting: false,
    cell: ({ row }) =>
      row.original.parcours.length === 0 ? (
        <span className="text-sm text-muted-foreground">Aucun parcours</span>
      ) : (
        <div className="flex flex-wrap gap-1">
          {row.original.parcours.map((p) => (
            <span
              key={p.id}
              className="rounded-full border bg-muted px-2 py-0.5 text-xs"
              title={`M${p.anneeFormation}`}
            >
              {p.nomParcours}
            </span>
          ))}
        </div>
      ),
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => <SortableHeader column={column} title="Créée le" />,
    cell: ({ row }) =>
      new Date(row.getValue<string>("created_at")).toLocaleDateString("fr-FR"),
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    enableGlobalFilter: false,
    meta: { className: "w-0 whitespace-nowrap pr-5" },
    cell: ({ row }) => (
      <UeActions
        ue={row.original}
        parcours={tousLesParcours}
        onChanged={onChanged}
      />
    ),
  },
]
