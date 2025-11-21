import { NextResponse } from 'next/server';
import db from '../../../lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get('level');

  try {
    let query = 'SELECT * FROM sentences';
    const params = [];

    if (level) {
      query += ' WHERE level = ?';
      params.push(level);
    }

    const stmt = db.prepare(query);
    const sentences = stmt.all(...params);

    return NextResponse.json(sentences);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sentences' }, { status: 500 });
  }
}
