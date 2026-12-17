'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();
  const [projets, setProjets] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [lienGithub, setLienGithub] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  async function chargerDonnees() {
    const resProjets = await fetch('/api/project');
    if (resProjets.ok) {
      setProjets(await resProjets.json());
    }

    const resMessages = await fetch('/api/messages');
    if (resMessages.status === 401) {
      router.push('/login');
      return;
    }
    if (resMessages.ok) {
      setMessages(await resMessages.json());
    }
  }

  useEffect(() => {
    chargerDonnees();
  }, []);

  async function ajouterProjet(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/project', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titre,
        description,
        lien_github: lienGithub,
        image_url: imageUrl,
      }),
    });

    if (res.ok) {
      setTitre('');
      setDescription('');
      setLienGithub('');
      setImageUrl('');
      chargerDonnees();
    }
  }

  async function supprimerProjet(id: number) {
    const res = await fetch('/api/project', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      chargerDonnees();
    }
  }

  async function supprimerMessage(id: number) {
    const res = await fetch('/api/messages', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      chargerDonnees();
    }
  }

  async function seDeconnecter() {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/login');
  }

  return (
    <main style={{ maxWidth: '900px', margin: '40px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Tableau de bord Admin</h1>
        <button onClick={seDeconnecter} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Déconnexion
        </button>
      </div>

      <section style={{ marginTop: '30px' }}>
        <h2>Ajouter un projet</h2>
        <form onSubmit={ajouterProjet} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Titre du projet"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Lien GitHub"
            value={lienGithub}
            onChange={(e) => setLienGithub(e.target.value)}
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="URL de l'image"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
            Ajouter
          </button>
        </form>
      </section>

      <section style={{ marginTop: '40px' }}>
        <h2>Mes projets ({projets.length})</h2>
        {projets.map((p) => (
          <div key={p.id_projet} style={{ border: '1px solid #ccc', padding: '12px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{p.titre}</strong>
              <p>{p.description}</p>
            </div>
            <button onClick={() => supprimerProjet(p.id_projet)} style={{ padding: '6px 12px', cursor: 'pointer' }}>
              Supprimer
            </button>
          </div>
        ))}
      </section>

      <section style={{ marginTop: '40px' }}>
        <h2>Messages reçus ({messages.length})</h2>
        {messages.map((m) => (
          <div key={m.id_message} style={{ border: '1px solid #ccc', padding: '12px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{m.nom} ({m.email})</strong>
              <p>{m.contenu}</p>
            </div>
            <button onClick={() => supprimerMessage(m.id_message)} style={{ padding: '6px 12px', cursor: 'pointer' }}>
              Supprimer
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}