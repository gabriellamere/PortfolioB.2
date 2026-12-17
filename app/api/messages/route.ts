import { NextResponse } from 'next/server';
import db from '../../../src/Database/db';
import { verifierSession } from '../../../src/Database/securite';

export async function GET() {
  const session = await verifierSession();
  if (!session) {
    return NextResponse.json({ message: 'Non autorise' }, { status: 401 });
  }

  try {
    const [messages] = await db.query('SELECT * FROM message ORDER BY date_envoi DESC');
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { nom, email, contenu } = await request.json();

    if (!nom || !email || !contenu) {
      return NextResponse.json({ message: 'Champs manquants' }, { status: 400 });
    }

    await db.query(
      'INSERT INTO message (nom, email, contenu) VALUES (?, ?, ?)',
      [nom, email, contenu]
    );

    return NextResponse.json({ message: 'Message envoye' }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await verifierSession();
  if (!session) {
    return NextResponse.json({ message: 'Non autorise' }, { status: 401 });
  }

  try {
    const { id } = await request.json();
    await db.query('DELETE FROM message WHERE id_message = ?', [id]);
    return NextResponse.json({ message: 'Message supprime' });
  } catch {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}