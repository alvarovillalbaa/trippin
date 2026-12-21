import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GET } from '../../app/api/health/route.ts';

const source = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const entry = source('components/travel-app.tsx');
const editor = source('components/workspace.tsx');

test('trip entry and editor do not contact account or community services', () => {
  for (const route of ['auth', 'community']) {
    assert.equal(existsSync(new URL('../../app/api/' + route + '/route.ts', import.meta.url)), false);
    assert.ok(!entry.includes('/api/' + route));
    assert.ok(!editor.includes('/api/' + route));
  }
  assert.doesNotMatch(entry + editor, /Sign up|Log in|Sign in|Log out|Request to join|Forgot password/);
  assert.doesNotMatch(source('.env.example'), /UPSTASH_REDIS|TRIPPIN_SUPABASE/);
});

test('the browser opens the guest namespace without claiming earlier account data', () => {
  assert.match(entry, /const browserUser = null/);
  assert.match(entry, /load\(browserUser\)/);
  assert.match(entry, /saveAccountWorkspace\(localStorage, browserUser, next\)/);
  assert.match(editor, /accountManagedStorage\(\(\)=>window.localStorage,null\)/);
  assert.match(editor, /#plan=/);
  assert.match(editor, /publicTripSnapshot\(shareTrip\)/);
});

test('the health endpoint reports browser storage without reading credentials', async () => {
  const result = await GET();
  assert.equal(result.headers.get('Cache-Control'), 'no-store');
  const body = await result.json();
  assert.equal(body.storage, 'browser-local');
  assert.equal(body.communityConfigured, false);
});
