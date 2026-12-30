// node SVG 元素
// multiple 缩放倍率
// bgColor 背景颜色
// padding 边距
((node, multiple = 1, bgColor = '#ffffff00', padding = 0) => {
  const Serializer = new XMLSerializer()
  const Source = `<?xml version="1.0" standalone="no"?>\r\n${Serializer.serializeToString(node)}`
  const Img = new Image()
  Img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(Source)}`
  Img.onload = () => {
    const width = Img.naturalWidth * multiple
    const height = Img.naturalHeight * multiple
    const gap = padding * multiple
    const CanvasEl = document.createElement('canvas')
    CanvasEl.width = width + gap * 2
    CanvasEl.height = height + gap * 2
    const ctx = CanvasEl.getContext('2d')
    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, CanvasEl.width, CanvasEl.height)
    ctx.drawImage(Img, gap, gap, width, height)
    const a = document.createElement('a')
    a.href = CanvasEl.toDataURL()
    a.download = Date.now()
    a.click()
  }
})($0 /* 选中 Svg 元素，控制台注入代码 */)
