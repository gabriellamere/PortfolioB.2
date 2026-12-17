import { NextResponse } from 'next/server';
import db from '../../../src/Database/db';
import { verifierSession } from '../../../src/Database/securite';

export async function GET() {
  try {
    const [projets] = await db.query(`
      SELECT p.*, c.nom AS nom_categorie
      FROM projet p
      LEFT JOIN categorie c ON p.id_categorie = c.id_categorie
      ORDER BY p.date_creation DESC
    `);

    return NextResponse.json(projets);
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

    const { titre, description, lien_github, lien_demo, id_categorie } = await request.json();

    await db.query(
      'INSERT INTO projet (titre, description, lien_github, lien_demo, id_categorie, id_utilisateur) VALUES (?, ?, ?, ?, ?, ?)',
      [titre, description, lien_github, lien_demo, id_categorie || null, session.id]
    );

    return NextResponse.json({ message: 'Projet ajoute' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}