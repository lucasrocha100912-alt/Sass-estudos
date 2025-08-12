import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [topics, setTopics] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchVideos = () => {
    if (!topics.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setVideos([
        {
          id: 'dQw4w9WgXcQ',
          title: 'Hereditariedade e Leis de Mendel',
          channel: 'Canal Biologia',
          duration: '12:34',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
        },
        {
          id: '3JZ_D3ELwOQ',
          title: 'Biotecnologia: O que é e como funciona',
          channel: 'Prof. Ciência',
          duration: '15:47',
          thumbnail: 'https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg',
        },
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">SaaS de Estudos - Protótipo</h1>
      <div className="max-w-2xl mx-auto flex gap-2 mb-8">
        <input
          type="text"
          placeholder="Digite os assuntos da prova..."
          value={topics}
          onChange={(e) => setTopics(e.target.value)}
          className="flex-grow p-2 rounded border border-gray-300"
        />
        <button
          onClick={searchVideos}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50"
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
      <div className="max-w-2xl mx-auto grid gap-6">
        {videos.map((video) => (
          <Link key={video.id} href={`/video/${video.id}`} className="flex gap-4 items-center bg-white rounded shadow p-4 hover:shadow-lg transition">
            <img src={video.thumbnail} alt={video.title} className="w-32 rounded" />
            <div>
              <h2 className="font-semibold text-lg">{video.title}</h2>
              <p className="text-sm text-gray-600">{video.channel} • {video.duration}</p>
              <p className="mt-1 text-green-600 underline">Ver detalhes</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
