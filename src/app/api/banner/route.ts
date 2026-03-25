import { NextRequest, NextResponse } from 'next/server';
import { getBannerList, saveBanners } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
  return NextResponse.json(getBannerList());
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const list = getBannerList();
  const newBanner = { ...body, id: uuidv4() };
  list.push(newBanner);
  saveBanners(list);
  return NextResponse.json(newBanner, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
  saveBanners(getBannerList().filter(b => b.id !== id));
  return NextResponse.json({ success: true });
}
