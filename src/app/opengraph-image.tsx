import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0b0b0f 0%, #121218 50%, #0b0b0f 100%)',
        }}
      >
        <div
          style={{
            fontSize: 64,
            color: '#f2f5f7',
            fontWeight: 800,
          }}
        >
          whereismain — мои боты и проекты
        </div>
        <div
          style={{
            marginTop: 24,
            height: 8,
            width: 480,
            background: 'linear-gradient(90deg, #00ffe1, #ff9f43)',
            filter: 'blur(4px)',
            borderRadius: 999,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
