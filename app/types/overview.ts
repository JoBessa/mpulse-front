// Shared types for the WoW Guild Dashboard

export type ContentType = 'raid' | 'mythic_plus'

export type Difficulty = 'normal' | 'heroic' | 'mythic' | 'mm'

export interface SelectOption<T extends string = string> {
  label: string
  value: T
}

// Content type options for the toolbar select
export const CONTENT_TYPE_OPTIONS: SelectOption<ContentType>[] = [
  { label: '⚔️  Raid',     value: 'raid'        },
  { label: '🗝️  Mythic+', value: 'mythic_plus' },
]

// Difficulty options (filtered by content type at usage)
export const DIFFICULTY_OPTIONS: Record<ContentType, SelectOption<Difficulty>[]> = {
  raid: [
    { label: 'Normal',  value: 'normal' },
    { label: 'Heroic',  value: 'heroic' },
    { label: 'Mythic',  value: 'mythic' },
    { label: 'Mythic+', value: 'mm'     },
  ],
  mythic_plus: [
    { label: 'Toutes',  value: 'mythic' },
    { label: '15–19',   value: 'heroic' },
    { label: '20+',     value: 'mm'     },
  ],
}