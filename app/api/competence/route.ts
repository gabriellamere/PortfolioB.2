import { NextResponse } from 'next/server';
import db from '../../../src/Database/db';
import { verifierSession } from '../../../src/Database/securite';

export async function GET() {
  try {
    const [competences] = await db.query('SELECT * FROM competence ORDER BY niveau DESC');
    return NextResponse.json(competences);
  } catch (error) {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await verifierSession();
    if (!session) {
      return NextResponse.json({ message: 'Non autorise' }, { status: 401 });
    }

    const { nom, niveau, categorie } = await request.json();

    await db.query(
      'INSERT INTO competence (nom, niveau, categorie) VALUES (?, ?, ?)',
      [nom, niveau, categorie]
    );

    return NextResponse.json({ message: 'Competence ajoutee' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}