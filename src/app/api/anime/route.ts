import { NextRequest, NextResponse } from 'next/server';
import { getAnimeList, saveAnime, getAnimeById } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const slug = searchParams.get('slug');

  const list = getAnimeList();

  if (id) {
    const anime = list.find(a => a.id === id);
    if (!anime) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(anime);
  }
  if (slug) {
    const anime = list.find(a => a.slug === slug);
    if (!anime) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(anime);
  }

  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const list = getAnimeList();
  const newAnime = { ...body, id: uuidv4() };
  list.push(newAnime);
  saveAnime(list);
  return NextResponse.json(newAnime, { status: 201 });
}

export async function PUT(req: NextRequest) {
  if (!requireAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const list = getAnimeList();
  const idx = list.findIndex(a => a.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  list[idx] = body;
  saveAnime(list);
  return NextResponse.json(list[idx]);
}

export async function DELETE(req: NextRequest) {
  if (!requireAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
  const list = getAnimeList();
  const filtered = list.filter(a => a.id !== id);
  saveAnime(filtered);
  return NextResponse.json({ success: true });
}
