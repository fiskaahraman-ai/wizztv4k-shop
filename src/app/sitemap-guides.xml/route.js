import { urlsetResponse } from '@/lib/sitemap';

export const dynamic = 'force-static';
export const GET = () => urlsetResponse('guides');
