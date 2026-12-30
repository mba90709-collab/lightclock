function formatTime(seconds) {
  const units = [[31557600, 'yr'], [86400, 'd'], [3600, 'h'], [60, 'min'], [1, 's'], [0.001, 'ms']]
  const [scale, unit] = units.find(([scale]) => seconds >= scale) || units.at(-1)
  return Number((seconds / scale).toPrecision(5)) + ' ' + unit
}

const get = id => document.getElementById(id)
const target = get('target'), distance = get('distance'), unit = get('unit')
const copy = get('copy')

function update() {
  const seconds = distance.valueAsNumber * Number(unit.value) / 299792.458
  const valid = seconds > 0 && Number.isFinite(2 * seconds)
  get('one').textContent = valid ? formatTime(seconds) : 'Enter a positive distance'
  get('two').textContent = valid ? formatTime(2 * seconds) : '—'
  copy.disabled = !valid
  copy.textContent = 'Copy caption'
}

target.onchange = () => {
  if (!target.value) return distance.focus()
  distance.value = target.value
  unit.selectedIndex = target.selectedIndex === 3 ? 2 : 0
  update()
}
distance.oninput = unit.onchange = () => {
  target.value = ''
  update()
}
copy.onclick = async () => {
  const caption = distance.value + ' ' + unit.selectedOptions[0].text.toLowerCase() +
    ' • Light travel time: ' + get('one').textContent + ' one way, ' + get('two').textContent + ' round trip.'
  try {
    await navigator.clipboard.writeText(caption)
    copy.textContent = 'Copied'
  } catch {
    window.prompt('Copy this caption', caption)
  }
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  get('pulse').animate([{transform:'translateX(0)'}, {transform:'translateX(475px)'}],
    {duration:2400, iterations:Infinity, direction:'alternate'})
}
update()
