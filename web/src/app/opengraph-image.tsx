import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'André Ramos | Junior Software Engineer'
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: '#f2eee5',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 72,
                    color: '#17171a',
                    fontFamily: 'serif',
                    borderBottom: '24px solid #d9480f',
                }}
            >
                <div style={{ display: 'flex', fontSize: 28, fontFamily: 'monospace', color: '#6f6d66' }}>
                    ANDRE-RAMOS.DEV
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 150, lineHeight: 1 }}>André Ramos.</div>
                    <div style={{ fontSize: 40, marginTop: 24, fontFamily: 'monospace', color: '#4a4944' }}>
                        Junior software engineer · Backend · Cloud · Linux
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
