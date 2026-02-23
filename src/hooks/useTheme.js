import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'focusflow_theme'

const BG_PRESETS = [
  {
    id: 'aurora',
    label: 'Aurora',
    value: `
      radial-gradient(ellipse 80% 40% at 10% 0%, rgba(14,165,233,0.14) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 92% 0%, rgba(167,139,250,0.17) 0%, transparent 58%),
      radial-gradient(ellipse 100% 60% at 50% 100%, rgba(99,102,241,0.09) 0%, transparent 70%),
      linear-gradient(160deg, #eef2ff 0%, #f5f8ff 35%, #fafbff 62%, #f8f4ff 100%)
    `.trim(),
  },
  {
    id: 'ocean',
    label: 'Ocean',
    value: `
      radial-gradient(ellipse 70% 40% at 0% 0%, rgba(6,182,212,0.18) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 100% 10%, rgba(14,165,233,0.20) 0%, transparent 55%),
      linear-gradient(150deg, #ecfeff 0%, #e0f2fe 40%, #f0f9ff 70%, #f8fffe 100%)
    `.trim(),
  },
  {
    id: 'blush',
    label: 'Blush',
    value: `
      radial-gradient(ellipse 70% 40% at 0% 0%, rgba(244,114,182,0.14) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 100% 0%, rgba(217,70,239,0.12) 0%, transparent 55%),
      linear-gradient(150deg, #fdf4ff 0%, #fce7f3 40%, #fdf2f8 70%, #fff 100%)
    `.trim(),
  },
  {
    id: 'sage',
    label: 'Sage',
    value: `
      radial-gradient(ellipse 70% 40% at 0% 0%, rgba(52,211,153,0.14) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 100% 0%, rgba(16,185,129,0.10) 0%, transparent 55%),
      linear-gradient(150deg, #ecfdf5 0%, #f0fdf4 40%, #f8fffe 70%, #fff 100%)
    `.trim(),
  },
  {
    id: 'sunset',
    label: 'Sunset',
    value: `
      radial-gradient(ellipse 70% 45% at 0% 0%, rgba(251,146,60,0.15) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 100% 0%, rgba(245,158,11,0.13) 0%, transparent 55%),
      linear-gradient(150deg, #fff7ed 0%, #ffedd5 35%, #fef9f0 65%, #fff 100%)
    `.trim(),
  },
  {
    id: 'midnight',
    label: 'Midnight',
    value: `
      radial-gradient(ellipse 70% 40% at 10% 0%, rgba(99,102,241,0.22) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 90% 0%, rgba(139,92,246,0.18) 0%, transparent 55%),
      linear-gradient(150deg, #1e1b4b 0%, #312e81 30%, #1e1b4b 70%, #0f172a 100%)
    `.trim(),
  },
  { id: 'custom', label: 'Custom', value: null },
]

const CARD_PRESETS = [
  { id: 'glass',   label: 'Glass',   bg: 'rgba(255,255,255,0.78)', border: 'rgba(199,210,254,0.5)' },
  { id: 'white',   label: 'White',   bg: '#ffffff',                 border: 'rgba(199,210,254,0.6)' },
  { id: 'sky',     label: 'Sky',     bg: 'rgba(224,242,254,0.85)',  border: 'rgba(125,211,252,0.5)' },
  { id: 'violet',  label: 'Violet',  bg: 'rgba(237,233,254,0.85)',  border: 'rgba(196,181,253,0.5)' },
  { id: 'mint',    label: 'Mint',    bg: 'rgba(209,250,229,0.80)',  border: 'rgba(110,231,183,0.5)' },
  { id: 'peach',   label: 'Peach',   bg: 'rgba(255,237,213,0.85)',  border: 'rgba(253,186,116,0.5)' },
  { id: 'rose',    label: 'Rose',    bg: 'rgba(255,228,230,0.85)',  border: 'rgba(252,165,165,0.5)' },
  { id: 'dark',    label: 'Dark',    bg: 'rgba(30,27,75,0.90)',     border: 'rgba(99,102,241,0.4)',  dark: true },
  { id: 'custom',  label: 'Custom',  bg: null,                      border: null },
]

function loadTheme() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { bgPreset: 'aurora', bgCustom: '#eef2ff', cardPreset: 'glass', cardCustom: '#ffffff', cardBorderCustom: 'rgba(199,210,254,0.5)' }
}

export function useTheme() {
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(theme)) } catch {}
  }, [theme])

  const updateTheme = useCallback((patch) => {
    setTheme(prev => ({ ...prev, ...patch }))
  }, [])

  // Derive actual CSS values
  const bgPresetObj  = BG_PRESETS.find(p => p.id === theme.bgPreset)
  const cardPresetObj = CARD_PRESETS.find(p => p.id === theme.cardPreset)

  const bgStyle = theme.bgPreset === 'custom'
    ? theme.bgCustom
    : bgPresetObj?.value ?? BG_PRESETS[0].value

  const cardBg = theme.cardPreset === 'custom'
    ? theme.cardCustom
    : cardPresetObj?.bg ?? 'rgba(255,255,255,0.78)'

  const cardBorder = theme.cardPreset === 'custom'
    ? theme.cardBorderCustom
    : cardPresetObj?.border ?? 'rgba(199,210,254,0.5)'

  const cardIsDark = theme.cardPreset === 'dark'

  return {
    theme,
    updateTheme,
    bgStyle,
    cardBg,
    cardBorder,
    cardIsDark,
    BG_PRESETS,
    CARD_PRESETS,
  }
}
