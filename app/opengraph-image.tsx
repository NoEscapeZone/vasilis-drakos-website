import { ImageResponse } from 'next/og'

export const alt = 'Vasilis Drakos - Web Developer in Thessaloniki'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: 80, background: '#080808',
          backgroundImage: 'radial-gradient(circle at 85% 10%, rgba(217,70,239,0.35), transparent 50%), radial-gradient(circle at 10% 95%, rgba(59,130,246,0.35), transparent 50%)',
          color: '#fff',
        }}
      >
        <div style={{ fontSize: 30, color: '#a8a8b3', letterSpacing: 6, display: 'flex' }}>SOFTWARE SOLUTIONS</div>
        <div
          style={{
            fontSize: 112, fontWeight: 800, marginTop: 20, display: 'flex',
            backgroundImage: 'linear-gradient(135deg, #d946ef, #3b82f6)', backgroundClip: 'text', color: 'transparent',
          }}
        >
          Vasilis Drakos.
        </div>
        <div style={{ fontSize: 48, marginTop: 28, display: 'flex' }}>Web Developer in Thessaloniki</div>
        <div style={{ fontSize: 30, marginTop: 20, color: '#a8a8b3', display: 'flex' }}>
          Websites - E-shops - Web Apps - SEO
        </div>
      </div>
    ),
    size,
  )
}
