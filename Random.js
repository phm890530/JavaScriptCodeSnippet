const RandomColorHEX = () => {
  return `#${((Math.random() * 0xffffff) | 0).toString(16).padStart(6, '0')}`
}
const RandomColorRGB = () => {
  const r = Math.floor(Math.random() * 256)
  const g = Math.floor(Math.random() * 256)
  const b = Math.floor(Math.random() * 256)
  return `rgb(${r}, ${g}, ${b})`
}
const RandomColorRGBA = () => {
  const r = Math.floor(Math.random() * 256)
  const g = Math.floor(Math.random() * 256)
  const b = Math.floor(Math.random() * 256)
  const a = +Math.random().toFixed(2)
  return `rgba(${r}, ${g}, ${b}, ${a})`
}
const RandomInteger = (min, max, type = '[]') => {
  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    throw new TypeError('RandomNumber: min 和 max 必须是整数')
  }
  if (!['[]', '()', '(]', '[)'].includes(type)) {
    throw new TypeError('RandomNumber: type 必须是 [], (), (], [) 之一')
  }
  if (min > max) [min, max] = [max, min]
  switch (type) {
    case '[]':
      return Math.floor(Math.random() * (max - min + 1)) + min
    case '()':
      return Math.floor(Math.random() * (max - min)) + min + 1
    case '(]':
      return Math.floor(Math.random() * (max - min + 1)) + min + 1
    case '[)':
      return Math.floor(Math.random() * (max - min)) + min
  }
}
