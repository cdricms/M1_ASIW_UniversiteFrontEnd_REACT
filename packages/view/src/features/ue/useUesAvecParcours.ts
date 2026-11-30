import { useCallback, useEffect, useState } from "react"
import { apiFetch } from "@/lib/api"
import type { Parcours, Ue, UeAvecParcours } from "@/types/types"

async function getJson<T>(endpoint: string): Promise<T> {
  const res = await apiFetch(endpoint)
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return (await res.json()) as T
}

/**
 * Charge les UE et la relation UE ↔ parcours.
 * GET /ues ne renvoie pas les parcours : on part des parcours (moins nombreux
 * que les UE) et on demande les UE de chacun → 2 + P requêtes, en parallèle.
 */
export function useUesAvecParcours() {
  const [ues, setUes] = useState<UeAvecParcours[] | null>(null)
  const [parcours, setParcours] = useState<Parcours[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [listeUes, listeParcours] = await Promise.all([
        getJson<Ue[]>("/ues"),
        getJson<Parcours[]>("/parcours"),
      ])
      const uesParParcours = await Promise.all(
        listeParcours.map((p) => getJson<Ue[]>(`/parcours/${p.id}/ues`)),
      )

      // ueId → parcours où elle est enseignée
      const index = new Map<number, UeAvecParcours["parcours"]>()
      listeParcours.forEach((p, i) => {
        for (const ue of uesParParcours[i]) {
          const ref = { id: p.id, nomParcours: p.nomParcours, anneeFormation: p.anneeFormation }
          index.set(ue.id, [...(index.get(ue.id) ?? []), ref])
        }
      })

      setParcours(listeParcours)
      setUes(listeUes.map((ue) => ({ ...ue, parcours: index.get(ue.id) ?? [] })))
    } catch {
      setError("Une erreur est survenue.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  return { ues, parcours, error, loading, reload }
}
