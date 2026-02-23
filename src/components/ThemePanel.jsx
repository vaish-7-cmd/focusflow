import { useState } from 'react'
import styles from './ThemePanel.module.css'

export default function ThemePanel({ theme, updateTheme, BG_PRESETS, CARD_PRESETS, onClose }) {
  const [tab, setTab] = useState('bg') // 'bg' | 'card'

  const bgSwatchColors = {
    aurora:   'linear-gradient(135deg, #818cf8, #38bdf8)',
    ocean:    'linear-gradient(135deg, #06b6d4, #0ea5e9)',
    blush:    'linear-gradient(135deg, #f472b6, #d946ef)',
    sage:     'linear-gradient(135deg, #34d399, #10b981)',
    sunset:   'linear-gradient(135deg, #fb923c, #f59e0b)',
    midnight: 'linear-gradient(135deg, #4338ca, #1e1b4b)',
    custom:   'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)',
  }

  const cardSwatchColors = {
    glass:   'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(199,210,254,0.4))',
    white:   '#ffffff',
    sky:     'linear-gradient(135deg, #bae6fd, #e0f2fe)',
    violet:  'linear-gradient(135deg, #ddd6fe, #ede9fe)',
    mint:    'linear-gradient(135deg, #a7f3d0, #d1fae5)',
    peach:   'linear-gradient(135deg, #fed7aa, #ffedd5)',
    rose:    'linear-gradient(135deg, #fecaca, #fee2e2)',
    dark:    'linear-gradient(135deg, #312e81, #1e1b4b)',
    custom:  'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)',
  }

  return (
    <div className={styles.panel} role="dialog" aria-label="Theme customizer">
      <div className={styles.panelHeader}>
        <div className={styles.panelTitle}>
          <span>🎨</span> Customize Theme
        </div>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close theme panel">×</button>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === 'bg' ? styles.tabActive : ''}`}
          onClick={() => setTab('bg')}
        >Background</button>
        <button
          className={`${styles.tab} ${tab === 'card' ? styles.tabActive : ''}`}
          onClick={() => setTab('card')}
        >Task Cards</button>
      </div>

      {/* Background tab */}
      {tab === 'bg' && (
        <div className={styles.section}>
          <p className={styles.sectionLabel}>Choose a background style</p>
          <div className={styles.swatchGrid}>
            {BG_PRESETS.map(preset => (
              <button
                key={preset.id}
                className={`${styles.swatch} ${theme.bgPreset === preset.id ? styles.swatchActive : ''}`}
                onClick={() => updateTheme({ bgPreset: preset.id })}
                title={preset.label}
                aria-label={`Background: ${preset.label}`}
              >
                <span
                  className={styles.swatchColor}
                  style={{ background: bgSwatchColors[preset.id] }}
                />
                <span className={styles.swatchLabel}>{preset.label}</span>
                {theme.bgPreset === preset.id && <span className={styles.swatchCheck}>✓</span>}
              </button>
            ))}
          </div>

          {theme.bgPreset === 'custom' && (
            <div className={styles.customRow}>
              <label className={styles.customLabel}>Custom Color</label>
              <div className={styles.customPickerRow}>
                <input
                  type="color"
                  value={theme.bgCustom || '#eef2ff'}
                  onChange={e => updateTheme({ bgCustom: e.target.value })}
                  className={styles.colorInput}
                />
                <span className={styles.colorHex}>{theme.bgCustom || '#eef2ff'}</span>
              </div>
              <p className={styles.customHint}>Solid color will fill the background</p>
            </div>
          )}
        </div>
      )}

      {/* Card tab */}
      {tab === 'card' && (
        <div className={styles.section}>
          <p className={styles.sectionLabel}>Choose a card color</p>
          <div className={styles.swatchGrid}>
            {CARD_PRESETS.map(preset => (
              <button
                key={preset.id}
                className={`${styles.swatch} ${theme.cardPreset === preset.id ? styles.swatchActive : ''}`}
                onClick={() => updateTheme({ cardPreset: preset.id })}
                title={preset.label}
                aria-label={`Card: ${preset.label}`}
              >
                <span
                  className={styles.swatchColor}
                  style={{ background: cardSwatchColors[preset.id] }}
                />
                <span className={styles.swatchLabel}>{preset.label}</span>
                {theme.cardPreset === preset.id && <span className={styles.swatchCheck}>✓</span>}
              </button>
            ))}
          </div>

          {theme.cardPreset === 'custom' && (
            <div className={styles.customRow}>
              <div className={styles.customDoubleRow}>
                <div>
                  <label className={styles.customLabel}>Card Background</label>
                  <div className={styles.customPickerRow}>
                    <input
                      type="color"
                      value={theme.cardCustom || '#ffffff'}
                      onChange={e => updateTheme({ cardCustom: e.target.value })}
                      className={styles.colorInput}
                    />
                    <span className={styles.colorHex}>{theme.cardCustom || '#ffffff'}</span>
                  </div>
                </div>
                <div>
                  <label className={styles.customLabel}>Card Border</label>
                  <div className={styles.customPickerRow}>
                    <input
                      type="color"
                      value={theme.cardBorderCustom || '#c7d2fe'}
                      onChange={e => updateTheme({ cardBorderCustom: e.target.value })}
                      className={styles.colorInput}
                    />
                    <span className={styles.colorHex}>{theme.cardBorderCustom || '#c7d2fe'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Preview card */}
          <div className={styles.previewWrap}>
            <p className={styles.sectionLabel}>Preview</p>
            <div
              className={styles.previewCard}
              style={{
                background: theme.cardPreset === 'custom' ? theme.cardCustom :
                  ({ glass: 'rgba(255,255,255,0.78)', white: '#fff', sky: 'rgba(224,242,254,0.85)', violet: 'rgba(237,233,254,0.85)', mint: 'rgba(209,250,229,0.8)', peach: 'rgba(255,237,213,0.85)', rose: 'rgba(255,228,230,0.85)', dark: 'rgba(30,27,75,0.9)' })[theme.cardPreset],
                borderColor: theme.cardPreset === 'custom' ? theme.cardBorderCustom :
                  ({ glass: 'rgba(199,210,254,0.5)', white: 'rgba(199,210,254,0.6)', sky: 'rgba(125,211,252,0.5)', violet: 'rgba(196,181,253,0.5)', mint: 'rgba(110,231,183,0.5)', peach: 'rgba(253,186,116,0.5)', rose: 'rgba(252,165,165,0.5)', dark: 'rgba(99,102,241,0.4)' })[theme.cardPreset],
                color: theme.cardPreset === 'dark' ? 'rgba(255,255,255,0.9)' : undefined,
              }}
            >
              <div className={styles.previewBadge}>📐 Mathematics</div>
              <div className={styles.previewTimer}>25:00</div>
              <div className={styles.previewStatus} style={{ color: theme.cardPreset === 'dark' ? 'rgba(255,255,255,0.5)' : undefined }}>25 min session</div>
            </div>
          </div>
        </div>
      )}

      <div className={styles.panelFooter}>
        <button
          className={styles.resetBtn}
          onClick={() => updateTheme({ bgPreset: 'aurora', cardPreset: 'glass' })}
        >↺ Reset to Default</button>
      </div>
    </div>
  )
}
