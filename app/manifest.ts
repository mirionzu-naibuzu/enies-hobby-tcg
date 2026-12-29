import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Enies Hobby TCG',
    short_name: 'Enies Hobby TCG',
    description: 'Browse One Piece TCG cards',
    start_url: '/',
    display: 'fullscreen',
    background_color: '#111827',
    theme_color: '#111827',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}