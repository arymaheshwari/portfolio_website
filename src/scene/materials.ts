import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

function texture(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  paint(ctx)
  const result = new CanvasTexture(canvas)
  result.colorSpace = SRGBColorSpace
  result.anisotropy = 8
  return result
}

export function woodTexture() {
  const result = texture(1024, 512, (ctx) => {
    ctx.fillStyle = '#6c4b36'
    ctx.fillRect(0, 0, 1024, 512)
    for (let i = 0; i < 950; i++) {
      const y = (i * 37.71) % 512
      ctx.strokeStyle = i % 3 ? 'rgba(77,37,17,0.07)' : 'rgba(255,222,169,0.12)'
      ctx.lineWidth = 0.4 + (i % 5) * 0.3
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(260, y + Math.sin(i) * 9, 630, y - Math.cos(i) * 7, 1024, y + Math.sin(i * 3) * 3)
      ctx.stroke()
    }
    for (let i = 1; i < 5; i++) {
      ctx.fillStyle = 'rgba(58,29,12,0.1)'
      ctx.fillRect(0, i * 102, 1024, 1)
    }
  })
  result.wrapS = result.wrapT = RepeatWrapping
  result.repeat.set(1.6, 1)
  return result
}

export function screenTexture() {
  return texture(1536, 872, ctx => {
    const background = ctx.createLinearGradient(0, 0, 1536, 872)
    background.addColorStop(0, '#202932'); background.addColorStop(.6, '#363c42'); background.addColorStop(1, '#5a4c40')
    ctx.fillStyle = background; ctx.fillRect(0, 0, 1536, 872)
    const glow = ctx.createRadialGradient(1105, 345, 8, 1105, 345, 270)
    glow.addColorStop(0, '#bd865e20'); glow.addColorStop(1, '#bd865e00')
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 1536, 872)
    const moon = ctx.createLinearGradient(1025, 255, 1185, 435)
    moon.addColorStop(0, '#bfa78a'); moon.addColorStop(1, '#89755f')
    ctx.fillStyle = moon; ctx.beginPath(); ctx.arc(1105, 345, 79, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#272e34'; ctx.beginPath(); ctx.moveTo(0, 645)
    ctx.bezierCurveTo(420, 410, 795, 835, 1536, 485); ctx.lineTo(1536, 872); ctx.lineTo(0, 872); ctx.fill()
    ctx.fillStyle = '#3e3d3b'; ctx.beginPath(); ctx.moveTo(0, 760)
    ctx.bezierCurveTo(470, 560, 940, 820, 1536, 655); ctx.lineTo(1536, 872); ctx.lineTo(0, 872); ctx.fill()
    ctx.fillStyle = '#4d463f'; ctx.beginPath(); ctx.moveTo(0, 855)
    ctx.bezierCurveTo(520, 720, 1110, 920, 1536, 765); ctx.lineTo(1536, 872); ctx.lineTo(0, 872); ctx.fill()
  })
}

export function recordTexture() {
  return texture(768, 768, (ctx) => {
    ctx.fillStyle = '#141618'; ctx.fillRect(0, 0, 768, 768)
    ctx.fillStyle = '#eeeee8'; ctx.font = 'italic bold 37px sans-serif'
    ctx.fillText('ARCTIC', 46, 62); ctx.fillText('MONKEYS', 40, 100)
    ctx.strokeStyle = '#f3f2df'; ctx.lineWidth = 5
    ctx.beginPath()
    for (let x = 20; x < 748; x++) {
      const amplitude = 20 + 112 * Math.pow(Math.sin(x * 0.0109), 2)
      const y = 399 + Math.sin(x * 0.12) * amplitude
      if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    ctx.stroke()
  })
}

export function keyTexture(label: string) {
  return texture(128, 128, (ctx) => {
    ctx.clearRect(0, 0, 128, 128)
    ctx.fillStyle = '#39352f'; ctx.font = '500 38px sans-serif'; ctx.textAlign = 'center'
    ctx.fillText(label, 64, 76)
  })
}

export function artTexture(variant: 'arches' | 'bauhaus' | 'botanical') {
  return texture(768, 1024, ctx => {
    ctx.fillStyle = '#c8b28d'; ctx.fillRect(0, 0, 768, 1024)
    ctx.fillStyle = '#29251e'; ctx.textAlign = 'center'; ctx.font = '38px sans-serif'
    ctx.fillText(variant === 'botanical' ? 'MATISSE' : 'BAUHAUS', 384, 95)
    ctx.font = '14px sans-serif'; ctx.fillText('FORM  /  COLOUR  /  SPACE', 384, 132)
    if (variant === 'arches') {
      ctx.strokeStyle = '#302a23'; ctx.lineWidth = 13
      for (let i = 0; i < 8; i++) {
        const radius = 230 - i * 23
        ctx.beginPath(); ctx.moveTo(384 - radius, 830); ctx.lineTo(384 - radius, 455)
        ctx.arc(384, 455, radius, Math.PI, Math.PI * 2); ctx.lineTo(384 + radius, 830); ctx.stroke()
      }
      ctx.fillStyle = '#b54c22'; ctx.beginPath(); ctx.arc(384, 735, 144, 0, Math.PI * 2); ctx.fill()
    } else if (variant === 'bauhaus') {
      ctx.fillStyle = '#a24523'; ctx.beginPath(); ctx.arc(475, 330, 175, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#252520'; ctx.fillRect(115, 340, 160, 170)
      ctx.fillStyle = '#ac622e'; ctx.fillRect(275, 505, 180, 175)
      ctx.fillStyle = '#9d3b1e'; ctx.beginPath(); ctx.arc(275, 510, 160, 0, Math.PI / 2); ctx.lineTo(275, 510); ctx.fill()
      ctx.fillStyle = '#292723'; ctx.beginPath(); ctx.arc(475, 690, 180, 0, Math.PI); ctx.lineTo(295, 525); ctx.lineTo(655, 525); ctx.fill()
    } else {
      ctx.fillStyle = '#25352d'
      for (let i = 0; i < 9; i++) {
        ctx.save(); ctx.translate(360 + Math.sin(i * 2.1) * 135, 230 + i * 65); ctx.rotate(Math.sin(i * 2.1) * 1.1)
        ctx.beginPath(); ctx.ellipse(0, 0, 44, 110, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      }
    }
    ctx.fillStyle = '#504536'; ctx.font = '17px sans-serif'; ctx.fillText('STUDIES IN BALANCE', 384, 944)
    ctx.font = '12px sans-serif'; ctx.fillText('AN ORIGINAL STUDIO PRINT', 384, 975)
  })
}
