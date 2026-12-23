import { useParams } from 'react-router-dom'
import { getContent, levels } from '../data'

// Resolves :levelId from the URL; `level` is undefined for unknown ids.
export function useLevel(section) {
  const { levelId } = useParams()
  const level = levels.find((l) => l.id === levelId)
  const items = level && section ? getContent(level.id, section) : undefined
  return { level, items }
}
