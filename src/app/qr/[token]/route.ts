import { NextRequest, NextResponse } from 'next/server';
import { getStoreByQrTokenAction } from '@/app/actions/store-action';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  if (!token) {
    return new NextResponse('QR Code inválido', { status: 404 });
  }

  try {
    const store = await getStoreByQrTokenAction(token);

    if (!store || !store.slug) {
      return new NextResponse('QR Code inválido', { status: 404 });
    }

    const targetUrl = new URL(`/${store.slug}`, request.url);
    return NextResponse.redirect(targetUrl, 302);
  } catch (error) {
    return new NextResponse('QR Code inválido', { status: 404 });
  }
}
