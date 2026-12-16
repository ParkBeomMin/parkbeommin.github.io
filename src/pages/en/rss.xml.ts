import type { APIContext } from 'astro';
import { feedResponse } from '../../utils/feed';

export const GET = (context: APIContext) => feedResponse(context, 'en');
