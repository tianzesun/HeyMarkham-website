import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Hey Markham - Voice Assistant for Markham Residents'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  // Same mark as the app icon and the header logo
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), 'public/logo.png'))).toString('base64')}`
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px' }}>
          <img src={logo} width={88} height={88} alt="" style={{ borderRadius: '20px' }} />
          <div style={{ fontSize: '56px', fontWeight: 700 }}>Hey Markham</div>
        </div>
        <div style={{ fontSize: '64px', fontWeight: 700, lineHeight: 1.1, marginBottom: '28px' }}>
          Just say &ldquo;Hey Markham&rdquo;
        </div>
        <div style={{ fontSize: '32px', color: '#bcccdc' }}>
          Instant answers about Markham city services, 24/7.
        </div>
      </div>
    ),
    size,
  )
}
