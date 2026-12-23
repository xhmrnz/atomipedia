// Approximation at one atmosphere for an isolated pure substance.
// See DATA.md, including the special cases C, As, He and white P.
export const phaseColors = {padat:'#89b5ff',cair:'#52efd0',gas:'#ffac70',transition:'#f899e1',unknown:'#a1a9bb'}
export function phaseAt(e,temperature) {
  if (!Number.isFinite(temperature)) return e.phase
  if (e.phase==='unknown'||temperature< -273.15) return 'unknown'
  const sub=({C:3825,As:616})[e.symbol]
  if (sub!=null) return temperature===sub?'transition':temperature<sub?'padat':'gas'
  if (e.melt===temperature || e.boil===temperature) return 'transition'
  if (e.melt!=null && temperature<e.melt) return 'padat'
  if (e.boil==null) return 'unknown'
  if (temperature>e.boil) return 'gas'
  if (e.melt!=null || e.symbol==='He') return 'cair'
  return 'unknown'
}
