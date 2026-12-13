import { useState } from 'react'

// useState qui se souvient du choix du visiteur.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) || initial
    } catch {
      return initial
    }
  })
  const save = (next) => {
    setValue(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // stockage indisponible : le choix vaut pour cette visite
    }
  }
  return [value, save]
}
