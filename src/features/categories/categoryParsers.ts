import type { CategoryDto } from '@/features/categories/types'

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object') return null
  return value as Record<string, unknown>
}

export function normalizeSubcategories(raw: unknown): string[] {
  if (raw === null || raw === undefined) return []
  if (Array.isArray(raw)) {
    return raw
      .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
      .filter(Boolean)
  }
  if (typeof raw === 'string') {
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  return []
}

export function parseCategoryDto(raw: unknown): CategoryDto | null {
  const o = asRecord(raw)
  if (!o) return null
  const id = typeof o.id === 'number' ? o.id : Number(o.id)
  if (!Number.isFinite(id)) return null
  const name = typeof o.name === 'string' ? o.name.trim() : ''
  if (!name) return null
  return {
    id,
    name,
    subcategories: normalizeSubcategories(o.subcategories),
    subcategories_count:
      typeof o.subcategories_count === 'number' ? o.subcategories_count : undefined,
    business_count: (() => {
      const raw = o.business_count
      if (typeof raw === 'number' && Number.isFinite(raw)) return raw
      if (typeof raw === 'string' && raw.trim() !== '') {
        const n = Number(raw)
        return Number.isFinite(n) ? n : 0
      }
      return 0
    })(),
    icon: typeof o.icon === 'string' ? o.icon : null,
    icon_url: typeof o.icon_url === 'string' ? o.icon_url : null,
    created_at: typeof o.created_at === 'string' ? o.created_at : null,
    updated_at: typeof o.updated_at === 'string' ? o.updated_at : null,
  }
}

/** Laravel JsonResource collections may serialize as `{ data: [...] }`. */
export function unwrapResourceList(raw: unknown): unknown[] {
  if (Array.isArray(raw)) return raw
  const wrapped = asRecord(raw)
  if (wrapped && Array.isArray(wrapped.data)) {
    return wrapped.data
  }
  return []
}

export function parseCategoryList(raw: unknown): CategoryDto[] {
  return unwrapResourceList(raw)
    .map(parseCategoryDto)
    .filter((c): c is CategoryDto => c !== null)
}

export function laravelInnerData(body: unknown): Record<string, unknown> | null {
  const root = asRecord(body)
  if (!root) return null
  const data = root.data
  if (!data || typeof data !== 'object') return null
  return data as Record<string, unknown>
}
