import { source } from '@/lib/source';
import { isPagesExport } from '@/lib/site-path';
import { createFromSource } from 'fumadocs-core/search/server';

const search = createFromSource(source);

export const revalidate = false;
export const GET = isPagesExport ? search.staticGET : search.GET;
