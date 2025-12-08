const File2Base64 = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = error => reject(error)
  })
}

const Base642File = (base64, fileName = 'fileName') => {
  const [head, body] = base64.split(',')
  const mime = head.match(/:(.*?);/)[1]
  const bstr = atob(body)
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) u8arr[n] = bstr.charCodeAt(n)
  return new File([u8arr], fileName, { type: mime })
}

const File2Blob = file => {
  return new Blob([file], { type: file.type })
}

const Blob2File = (blob, fileName = 'fileName') => {
  return new File([blob], fileName, { type: blob.type })
}

const Blob2Base64 = blob => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(blob)
    reader.onload = () => resolve(reader.result)
    reader.onerror = error => reject(error)
  })
}

const Base642Blob = base64 => {
  const [head, body] = base64.split(',')
  const mime = head.match(/:(.*?);/)[1]
  const bstr = atob(body)
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) u8arr[n] = bstr.charCodeAt(n)
  return new Blob([u8arr], { type: mime })
}
