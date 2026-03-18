import { useState } from 'react'
import './App.css'

function App() {
  const [selectedBlaster, setSelectedBlaster] = useState('none')
  const [extensions, setExtensions] = useState({ scope: false, drum: false, barrel: false })

  const blasterOptions = [
    { value: 'none', label: 'Žádný' },
    { value: 'infinus', label: 'Infinus' },
    { value: 'longstrike', label: 'LongStrike' }
  ]

  const getImageSrc = () => {
    if (selectedBlaster === 'none') return null

    const base = selectedBlaster === 'infinus' ? 'Infinus' : 'LongStrike'

    // Files in public are named using a fixed order for combined variants:
    // - InfinusWithDrumAndScope.png
    // - LongStrikeWithBarrelAndScope.png
    const hasScope = extensions.scope
    const hasDrum = extensions.drum
    const hasBarrel = extensions.barrel

    let suffix = ''
    if (selectedBlaster === 'infinus') {
      if (hasScope && hasDrum) suffix = 'WithDrumAndScope'
      else if (hasScope) suffix = 'WithScope'
      else if (hasDrum) suffix = 'WithDrum'
    } else {
      if (hasScope && hasBarrel) suffix = 'WithBarrelAndScope'
      else if (hasScope) suffix = 'WithScope'
      else if (hasBarrel) suffix = 'WithBarrel'
    }

    const root = import.meta.env.BASE_URL || '/'
    return `${root}${base}${suffix}.png`
  }

  const handleBlasterChange = (e) => {
    const newBlaster = e.target.value
    setSelectedBlaster(newBlaster)
    // Reset extensions
    setExtensions({ scope: false, drum: false, barrel: false })
    if (newBlaster !== 'none') {
      navigator.vibrate(150)
    }
  }

  const handleExtensionChange = (ext) => {
    setExtensions(prev => ({ ...prev, [ext]: !prev[ext] }))
    navigator.vibrate(150)
  }

  const renderExtensions = () => {
    if (selectedBlaster === 'none') return null
    const exts = selectedBlaster === 'infinus' ? ['scope', 'drum'] : ['scope', 'barrel']
    return (
      <>
        {exts.map(ext => {
          const label = ext === 'scope'
            ? 'Scope (puškohled)'
            : ext === 'drum'
              ? 'Drum (bubnový zásobník)'
              : 'Barrel (hlaveň)'
          return (
            <label className="toggle" key={ext}>
              <span>{label}</span>
              <span className="toggleControl">
                <input
                  type="checkbox"
                  checked={extensions[ext]}
                  onChange={() => handleExtensionChange(ext)}
                />
                <span className="toggleSwitch" />
              </span>
            </label>
          )
        })}
      </>
    )
  }

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">NERF Elite Configurator</h1>

        <section className="panel">
          <h2 className="panelTitle">Vyber svůj blaster</h2>
          <div className="selectWrapper">
            <select value={selectedBlaster} onChange={handleBlasterChange}>
              {blasterOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </section>

        {selectedBlaster !== 'none' && (
          <section className="panel">
            <h2 className="panelTitle">Vyber své doplňky</h2>
            <div className="toggles">
              {renderExtensions()}
            </div>
          </section>
        )}

        {selectedBlaster !== 'none' && (
          <div className="imageWrapper">
            <img src={getImageSrc()} alt={`${selectedBlaster} blaster`} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
