export const themes = [
  { id: 'obsidian', name: 'Obsidian', color: '#63e6be' },
  { id: 'hacker-terminal', name: 'Hacker Terminal', color: '#00ff66' },
  { id: 'cyber-midnight', name: 'Cyber Midnight', color: '#b9a8ff' },
  { id: 'nordic-frost', name: 'Nordic Frost', color: '#a8dbf0' },
  { id: 'studio-daylight', name: 'Studio Daylight', color: '#096a52' },
] as const

export type ThemeId = (typeof themes)[number]['id']
export const defaultTheme: ThemeId = 'obsidian'

export function findTheme(value: string) {
  return themes.find(theme => theme.id === value || theme.name.toLowerCase() === value)
}
