import { NextRequest, NextResponse } from 'next/server';
import { getEpisodeList, saveEpisodes } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const animeId = searchParams.get('animeId');
  const id = searchParams.get('id');
  const episode = searchParams.get('episode');

  const list = getEpisodeList();

  if (id) {
    const ep = list.find(e => e.id === id);
    if (!ep) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(ep);
  }
  if (animeId && episode) {
    const ep = list.find(e => e.animeId === animeId && e.episode === Number(episode));
    if (!ep) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(ep);
  }
  if (animeId) {
    return NextResponse.json(list.filter(e => e.animeId === animeId).sort((a, b) => a.episode - b.episode));
  }
  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const list = getEpisodeList();

  // Support bulk insert
  if (Array.isArray(body)) {
    const newEps = body.map(ep => ({ ...ep, id: uuidv4() }));
    newEps.forEach(ep => list.push(ep));
    saveEpisodes(list);
    return NextResponse.json(newEps, { status: 201 });
  }

  const newEp = { ...body, id: uuidv4() };
  list.push(newEp);
  saveEpisodes(list);
  return NextResponse.json(newEp, { status: 201 });
}

export async function PUT(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const list = getEpisodeList();
  const idx = list.findIndex(e => e.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  list[idx] = body;
  saveEpisodes(list);
  return NextResponse.json(list[idx]);
}

export async function DELETE(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
  const list = getEpisodeList();
  saveEpisodes(list.filter(e => e.id !== id));
  return NextResponse.json({ success: true });
}
