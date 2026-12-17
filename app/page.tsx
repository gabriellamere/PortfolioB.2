'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [profil, setProfil] = useState<any>({});
  const [projets, setProjets] = useState<any[]>([]);
  const [competences, setCompetences] = useState<any[]>([]);
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [contenu, setContenu] = useState('');
  const [statut, setStatut] = useState('');

  useEffect(() => {
    async function chargerPortfolio() {
      const resProfil = await fetch('/api/profil');
      if (resProfil.ok) setProfil(await resProfil.json());

      const resProjets = await fetch('/api/project');
      if (resProjets.ok) setProjets(await resProjets.json());

      const resCompetences = await fetch('/api/competence');
      if (resCompetences.ok) setCompetences(await resCompetences.json());
    }

    chargerPortfolio();
  }, []);

  async function envoyerMessage(e: React.FormEvent) {
    e.preventDefault();
    setStatut('');

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom, email, contenu }),
    });

    if (res.ok) {
      setNom('');
      setEmail('');
      setContenu('');
      setStatut('Message envoyé avec succès !');
    } else {
      setStatut("Erreur lors de l'envoi du message.");
    }
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1>{profil.prenom} {profil.nom || 'Mon Portfolio'}</h1>
        <Link href="/login" style={{ padding: '8px 14px', border: '1px solid #333', textDecoration: 'none', color: '#333' }}>
          Admin
        </Link>
      </header>

      <section style={{ marginBottom: '40px' }}>
        <h2>À propos</h2>
        <p>{profil.bio || 'Bienvenue sur mon portfolio.'}</p>
        {profil.email && <p>Email : {profil.email}</p>}
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Compétences</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {competences.map((c) => (
            <span key={c.id_competence} style={{ padding: '6px 12px', border: '1px solid #ccc', borderRadius: '4px' }}>
              {c.nom}
            </span>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Mes Projets</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
          {projets.map((p) => (
            <article key={p.id_projet} style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '4px' }}>
              {p.image_url && (
                <img src={p.image_url} alt={p.titre} style={{ width: '100%', height: '140px', objectFit: 'cover', marginBottom: '10px' }} />
              )}
              <h3>{p.titre}</h3>
              <p>{p.description}</p>
              {p.lien_github && (
                <a href={p.lien_github} target="_blank" rel="noreferrer">
                  Voir sur GitHub
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Contact</h2>
        <form onSubmit={envoyerMessage} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Votre nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
            style={{ padding: '10px' }}
          />
          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: '10px' }}
          />
          <textarea
            placeholder="Votre message"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            required
            rows={4}
            style={{ padding: '10px' }}
          />
          <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
            Envoyer
          </button>
          {statut && <p>{statut}</p>}
        </form>
      </section>
    </main>
  );
}