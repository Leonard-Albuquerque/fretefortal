import { getLinesOfBusinessAction } from '@/app/actions/common-action';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const linesOfBusiness = await getLinesOfBusinessAction();
    return NextResponse.json(linesOfBusiness);
  } catch (error) {
    console.error('Error fetching lines of business:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar ramos de atuação' },
      { status: 500 }
    );
  }
}
