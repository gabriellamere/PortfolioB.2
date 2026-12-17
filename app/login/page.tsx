'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErreur('');

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse }),
    });

    if (res.ok) {
      router.push('/admin');
    } else {
      const data = await res.json();
      setErreur(data.message || 'Identifiants incorrects');
    }
  }

  return (
    <main style={{ maxWidth: '400px', margin: '80px auto', padding: '20px' }}>
      <h1>Connexion Admin</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '10px' }}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
          style={{ padding: '10px' }}
        />

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Se connecter
        </button>
      </form>
    </main>
  );
}