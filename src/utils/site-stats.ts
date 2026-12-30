import { execSync } from 'node:child_process';
import { getCollection } from 'astro:content';
import { PEOPLE } from '../data/people';
import { PUBLICATIONS } from '../data/publications';
import { RECORD_COUNT } from '../i18n/ui';
import { TIMELINE_ENTRIES } from '../data/timeline';

export const ONLINE_SINCE = '2026-12-25';

/** Date of the latest commit, so that the daily rebuild does not count as an update. */
function lastUpdated() {
  try {
    return execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

export async function holdings() {
  const records = await getCollection('materials', ({ data }) => data.locale === 'zh' && !data.isPlaceholder);
  if (records.length !== RECORD_COUNT) {
    throw new Error(`${records.length} records are published but the catalog summary says ${RECORD_COUNT}: update RECORD_COUNT and the lists in src/i18n/ui.ts and AboutView.astro.`);
  }
  return {
    records: records.length,
    people: PEOPLE.length,
    publications: PUBLICATIONS.length,
    timeline: TIMELINE_ENTRIES.length,
    updated: lastUpdated(),
  };
}
