import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const mockResults = {
  resumo: "Este vídeo explica os conceitos básicos da hereditariedade, incluindo os experimentos de Gregor Mendel e suas leis fundamentais.",
  mapaMental: {
    title: "Hereditariedade",
    nodes: [
      { id: 1, label: "Conceitos básicos", children: [2,3] },
      { id: 2, label: "Gene e Alelo", children: [] },
      { id: 3, label: "Gregor Mendel", children: [4] },
      { id: 4, label: "Leis de Mendel", children: [] }
    ]
  },
  questoes: [
    {
      id: 1,
      pergunta: "Quem foi Gregor Mendel?",
      alternativas: ["Um físico", "Um biólogo", "Um químico", "Um matemático"],
      correta: 1,
      explicacao: "Gregor Mendel é conhecido como o pai da genética."
    },
    {
      id: 2,
      pergunta: "O que é um gene?",
      alternativas: ["Uma unidade de hereditariedade", "Uma célula", "Um órgão", "Um vírus"],
      correta: 0,
      explicacao: "Gene é a unidade básica da hereditariedade."
    }
  ]
};

export default function VideoDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    if (!id) return;
    // Simula fetch info do vídeo do YouTube
    setTimeout(() => {
      setVideo({
        id,
        title: id === 'dQw4w9WgXcQ' ? 'Hereditariedade e Leis de Mendel' : 'Biotecnologia: O que é e como funciona',
        channel: id === 'dQw4w9WgXcQ' ? 'Canal Biologia' : 'Prof. Ciência',
        duration: id === 'dQw4w9WgXcQ' ? '12:34' : '15:47',
        thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`
      });
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading || !video) return <p className="p-6 text-center">Carregando...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-white p-6 max-w-3xl mx-auto">
      <Link href="/">
        <a className="text-green-700 underline mb-6 inline-block">&larr; Voltar</a>
      </Link>
      <h1 className="text-3xl font-bold mb-4">{video.title}</h1>
      <p className="text-gray-600 mb-2">{video.channel} • {video.duration}</p>
      <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-green-600 underline mb-6 block">Assistir no YouTube</a>

      <section className="mb-8 bg-white rounded p-4 shadow">
        <h2 className="text-2xl font-semibold mb-2">Resumo</h2>
        <p>{mockResults.resumo}</p>
      </section>

      <section className="mb-8 bg-white rounded p-4 shadow">
        <h2 className="text-2xl font-semibold mb-2">Mapa Mental (estrutura)</h2>
        <pre className="bg-gray-100 p-2 rounded overflow-auto text-sm">{JSON.stringify(mockResults.mapaMental, null, 2)}</pre>
      </section>

      <section className="mb-8 bg-white rounded p-4 shadow">
        <h2 className="text-2xl font-semibold mb-2">Questões</h2>
        {mockResults.questoes.map((q) => (
          <div key={q.id} className="mb-4">
            <p className="font-semibold">{q.pergunta}</p>
            <ul className="list-disc list-inside">
              {q.alternativas.map((alt, i) => (
                <li key={i} className={i === q.correta ? 'text-green-700 font-bold' : ''}>{alt}</li>
              ))}
            </ul>
            <p className="italic text-gray-600 mt-1">Explicação: {q.explicacao}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
