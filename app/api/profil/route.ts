import { NextResponse } from 'next/server';
import db from '../../../src/Database/db';
import { verifierSession } from '../../../src/Database/securite';

export async function GET() {
  try {
    const [lignes]: any = await db.query('SELECT * FROM profil LIMIT 1');
    return NextResponse.json(lignes[0] || {});
  } catch {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await verifierSession();
  if (!session) {
    return NextResponse.json({ message: 'Non autorise' }, { status: 401 });
  }

  try {
    const { id_profil, nom, prenom, bio, email } = await request.json();

    await db.query(
      'UPDATE profil SET nom = ?, prenom = ?, bio = ?, email = ? WHERE id_profil = ?',
      [nom, prenom, bio, email, id_profil]
    );

    return NextResponse.json({ message: 'Profil mis a jour' });
  } catch {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}