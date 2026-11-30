import type { Column, ColumnDef, RowData } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Parcours, Ue } from "@/types/types"
import type { features } from "@/lib/parcours-table.features"
import { ParcoursActions } from "@/features/parcours/ParcoursActions"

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

export const getUeColumns = (): ColumnDef<F, Ue>[] => [
  {
    accessorKey: "numeroUe",
    header: ({ column }) => <SortableHeader column={column} title="Numéro" />,
  },
  {
    accessorKey: "intitule",
    header: ({ column }) => <SortableHeader column={column} title="Intitulé" />,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => <SortableHeader column={column} title="Créée le" />,
    cell: ({ row }) =>
      new Date(row.getValue<string>("created_at")).toLocaleDateString("fr-FR"),
  },
]
