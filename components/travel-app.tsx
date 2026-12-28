'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CalendarDays, MapPin, Plus, Route, Wallet } from 'lucide-react';
import Workspace from './workspace';
import Dialog from './dialog';
import NewTripForm from './new-trip-form';
import { accountWorkspaceKey, readAccountWorkspace, saveAccountWorkspace, restoreAccountWorkspace,
  captureAccountWorkspaceRecovery, recoverAccountWorkspace, accountWorkspaceRecoveryArchives,
  type AccountUser, type AccountWorkspaceRecoveryTicket } from '@/lib/account-workspace';
import { initialWorkspace, importSharedPlan, exportWorkspaceBackup, parseWorkspaceBackup, MAX_BACKUP_FILE_BYTES, makeId, formatDate } from '@/lib/trip';
import type { Trip, WorkspaceState } from '@/lib/types';

type EntryForm = 'trip';

// Keep the existing browser namespace. A saved account ID is never proof of ownership.
const browserUser = null;

export default function TravelApp() {
  const [loading, setLoading] = useState(true), [pending, setPending] = useState(false);
  const [workspace, setWorkspace] = useState<WorkspaceState | null>(null), [inTrip, setInTrip] = useState(false);
  const [sharedPlan, setSharedPlan] = useState<{tripId: string; hash: string} | undefined>(undefined);
  const [form, setForm] = useState<EntryForm | null>(null);
  const [notice, setNotice] = useState(''), [error, setError] = useState('');
  const [incoming, setIncoming] = useState(false);
  const [recovery, setRecovery] = useState<{ ticket: AccountWorkspaceRecoveryTicket; workspace: WorkspaceState; generation: number; read: number } | null>(null);
  const [recoveryArchiveCount, setRecoveryArchiveCount] = useState(0);
  const backup = useRef<HTMLInputElement>(null), epoch = useRef(0), working = useRef(false);
  const backupReadGeneration = useRef(0);
  const renderAccountEpoch = epoch.current;
  function showForm(value: EntryForm) {
    backupReadGeneration.current++; setRecovery(null); setForm(value);
  }
  function openSavedTrip(trip: Trip) {
    if (!workspace) return;
    backupReadGeneration.current++; setWorkspace({ ...workspace, selectedTripId: trip.id }); setInTrip(true);
  }
  function load(user: AccountUser | null) {
    setRecovery(null);
    try { setRecoveryArchiveCount(accountWorkspaceRecoveryArchives(localStorage, user).length); }
    catch { setRecoveryArchiveCount(0); }
    try { const value = readAccountWorkspace(localStorage, user); setWorkspace(value); return value; }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Saved trips could not be opened.'); setWorkspace(null); return null; }
  }
  useEffect(() => {
    setIncoming(window.location.hash.startsWith('#plan='));
    if (new URLSearchParams(window.location.search).has('trip')) {
      setNotice('Public directory links have been retired. Ask the traveler for a snapshot link instead.');
    }
    // Discard sensitive fragments from old confirmation links without using them.
    if (/^#(?:access_token|refresh_token|error)=/.test(window.location.hash)) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search);
    }
    load(browserUser);
    setLoading(false);
    return () => { epoch.current++; };
  }, []);
  function enter() {
    if (working.current) return;
    backupReadGeneration.current++;
    const value = load(browserUser); if (!value) return;
    if (value.trips.length) { setSharedPlan(undefined); setInTrip(true); setError(''); return; }
    const shared = importSharedPlan(value, window.location.href);
    if (shared.status === 'imported') {
      setSharedPlan({ tripId: shared.workspace.selectedTripId, hash: window.location.hash });
      setWorkspace(shared.workspace); setInTrip(true);
      return;
    }
    if (shared.status === 'invalid' || shared.status === 'full') { setError('This itinerary cannot be added. Your saved trips and shared link have been kept.'); return; }
    setForm('trip');
  }
  function create(trip: Trip) {
    backupReadGeneration.current++;
    const current = workspace || initialWorkspace();
    const next = { ...current, trips: [...current.trips, trip], selectedTripId: trip.id };
    try { saveAccountWorkspace(localStorage, browserUser, next); setWorkspace(next); setSharedPlan(undefined); setForm(null); setInTrip(true); setError(''); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Your first trip could not be saved. Please keep this page open.'); }
  }
  function downloadJSON(value: string | object, filename = 'trippin-storage-recovery.json') {
    const raw = typeof value === 'string' ? value : JSON.stringify(value);
    const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = filename;
    try { link.click(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }
  function exportSavedTrips() {
    if (working.current || renderAccountEpoch !== epoch.current) return;
    try {
      const current = readAccountWorkspace(localStorage, browserUser);
      if (!current.trips.length) throw new Error('There are no saved trips to export in this space.');
      const backup = exportWorkspaceBackup(current);
      downloadJSON(backup.serialized, backup.withinWorkspaceLimit ? 'trippin-backup.json' : 'trippin-recovery.json');
      setError('');
      if (!backup.withinWorkspaceLimit) {
        setNotice('Keep the recovery archive. It needs repair or a smaller workspace before restoring as a whole.');
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Your saved trips could not be exported.');
    }
  }
  function downloadSavedData() {
    if (working.current || renderAccountEpoch !== epoch.current) return;
    try {
      const targetKey = accountWorkspaceKey(browserUser), current = localStorage.getItem(targetKey);
      const sourceKey = current === null && !browserUser ? 'trippin.workspace.v1' : targetKey;
      const raw = sourceKey === targetKey ? current : localStorage.getItem(sourceKey);
      if (raw === null) throw new Error('There is no saved data in this space.');
      // JSON preserves malformed UTF-16 strings that a raw Blob would replace.
      downloadJSON({ version: 1, kind: 'trippin.storage-recovery', sourceKey, raw });
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Browser storage could not be read.'); }
  }
  function downloadRecoveryArchives() {
    if (working.current || renderAccountEpoch !== epoch.current) return;
    try {
      const archives = accountWorkspaceRecoveryArchives(localStorage, browserUser);
      if (!archives.length) throw new Error('There are no original recovery archives in this space.');
      downloadJSON({ version: 1, kind: 'trippin.storage-recovery-collection', archives });
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Recovery archives could not be read.'); }
  }
  function cancelRecovery() {
    if (working.current || !recovery || recovery.generation !== epoch.current || recovery.read !== backupReadGeneration.current) return;
    backupReadGeneration.current++; setRecovery(null);
    setError('Recovery canceled. Check this space before trying again, and keep your downloaded original archive and backup.');
  }
  function downloadSelectedRecovery() {
    if (working.current || !recovery || recovery.generation !== epoch.current || recovery.read !== backupReadGeneration.current
      || recovery.ticket.targetKey !== accountWorkspaceKey(browserUser)) return;
    try { downloadJSON({ version: 1, kind: 'trippin.storage-recovery', sourceKey: recovery.ticket.sourceKey, raw: recovery.ticket.sourceRaw }); }
    catch { setError('The original archive could not be downloaded. Keep this page open and try again.'); }
  }
  async function confirmRecovery() {
    if (working.current || !recovery) return;
    const selected = recovery;
    const current = () => selected.generation === epoch.current && selected.read === backupReadGeneration.current
      && selected.ticket.targetKey === accountWorkspaceKey(browserUser);
    if (!current()) return;
    working.current = true; setPending(true); setError('');
    try {
      const restored = await recoverAccountWorkspace(localStorage, browserUser, selected.ticket, selected.workspace, navigator.locks, current);
      if (!current()) return;
      setWorkspace(restored.workspace); setSharedPlan(undefined); setInTrip(restored.workspace.trips.length > 0); setRecovery(null);
      try { setRecoveryArchiveCount(accountWorkspaceRecoveryArchives(localStorage, browserUser).length); }
      catch { setRecoveryArchiveCount(1); }
      setNotice('Your original saved data was archived on this device, and your backup was restored. Original archives remain available in Your trips.');
    } catch (reason) {
      if (current()) setError(reason instanceof Error ? reason.message : 'Recovery was not confirmed. Your original data or its verified archive has been kept.');
    } finally { working.current = false; if (selected.generation === epoch.current) setPending(false); }
  }
  const key = accountWorkspaceKey(browserUser);
  const hasTrips = Boolean(workspace?.trips.length);
  if (inTrip && workspace?.trips.length) return <Workspace key={key} initialState={workspace} storageKey={key}
    initialSharedPlan={sharedPlan} onHome={() => { setInTrip(false); setSharedPlan(undefined); load(browserUser); }} restoring={pending}
    onEmpty={value => { setWorkspace(value); setSharedPlan(undefined); setInTrip(false); }} />;
  return <div className="travel-home">
    <a href="#travel-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('travel-content')?.focus(); }}>Skip to your travel space</a>
    <header className="travel-header"><a className="brand" href="/">trippin<span>✳</span></a><div>
      <span className="account-label">On this device</span>
    </div></header>
    <main id="travel-content" tabIndex={-1}>
      {(notice || error) && !form && <div className={error ? 'home-notice home-error' : 'home-notice'} role={error ? 'alert' : 'status'}>{error || notice}</div>}
      {!workspace && error && <><button className="secondary" disabled={loading || pending} onClick={downloadSavedData}>Download saved data for recovery</button>
        <p className="form-note">Keep this original recovery archive. To reopen this space, choose a valid Trippin backup below; recovery archives are for manual repair.</p></>}
      {loading ? <p className="home-loading" role="status">Opening your travel space…</p> : <>
        <section className={`travel-intro${hasTrips ? ' travel-intro-returning' : ''}`}><div><p className="page-eyebrow">{hasTrips ? 'YOUR TRAVEL SPACE' : 'A FEW DAYS AWAY. ALL YOUR OWN.'}</p>
          <h1>{hasTrips ? <>Your next escape,<br/><em>ready when you are.</em></> : <>Less planning.<br/>More <em>getting lost.</em></>}</h1>
          <p>{hasTrips ? 'Pick up a saved plan or make room for somewhere new.' : 'A place for your next escape. Keep the days flexible, the places together, and the little expenses in reach.'}</p>
          <div className="home-actions"><button className="primary" disabled={pending} onClick={enter}>{pending ? 'Opening…' : incoming ? 'Open shared itinerary' : workspace?.trips.length ? 'Open your trips' : 'Plan your first trip'} <ArrowUpRight size={18}/></button>
          </div>
          <small>Plan one trip at a time. Your trips and expenses stay in this browser. Download a backup before switching devices or clearing site data.</small>
        </div>{!hasTrips && <div className="home-photo"><img src="/images/lisbon.jpg" alt="Lisbon rooftops in the afternoon light"/><span><MapPin size={15}/>Leave room for a good detour.</span></div>}</section>
        <section className="home-saved" aria-labelledby="saved-trips-title"><div><h2 id="saved-trips-title">{hasTrips ? 'Your trips' : 'A fresh page for your next trip'}</h2><p>{hasTrips ? 'Saved in this space, on this device.' : 'No sample travelers, bookings or trips. Start with somewhere you want to go.'}</p></div>
          <button className="secondary" onClick={() => showForm('trip')} disabled={pending || !workspace || workspace.trips.length >= 40}><Plus size={16}/>New trip</button>
          {!!workspace?.trips.length && <div className="home-trip-grid">{workspace.trips.map(trip => <button type="button" key={trip.id} disabled={pending} onClick={() => openSavedTrip(trip)}><img src={trip.image} alt="" loading="lazy" decoding="async"/><span><strong>{trip.title}</strong><small>{trip.city}, {trip.country}</small><small><time dateTime={trip.startDate}>{formatDate(trip.startDate, { day: 'numeric', month: 'short', year: 'numeric' })}</time> — <time dateTime={trip.endDate}>{formatDate(trip.endDate, { day: 'numeric', month: 'short', year: 'numeric' })}</time></small></span><ArrowUpRight size={18} aria-hidden="true"/></button>)}</div>}
          {workspace && workspace.trips.length >= 40 && <p className="form-note">You have 40 saved trips in this space. Export a backup before removing a trip to make room.</p>}
          {recoveryArchiveCount > 0 && <button className="text-button" disabled={pending} onClick={downloadRecoveryArchives}>Download original recovery archives</button>}
          {hasTrips && <button className="text-button" disabled={pending} onClick={exportSavedTrips}>Export current trips</button>}
          <button className="text-button" disabled={pending} aria-describedby={hasTrips ? 'backup-replaces-trips' : undefined} onClick={() => { if (working.current) return; backupReadGeneration.current++; setRecovery(null); backup.current?.click(); }}>Restore your own backup</button>
          {hasTrips && <p id="backup-replaces-trips" className="form-note">Restoring replaces the trips in this browser space. Export your current trips first if you want to keep them.</p>}
          <input hidden ref={backup} type="file" disabled={pending} accept="application/json,.json" onChange={async event => {
            if (working.current) return;
            const input = event.currentTarget, file = input.files?.[0], generation = epoch.current, read = ++backupReadGeneration.current;
            setRecovery(null);
            if (!file) return;
            try { if (file.size > MAX_BACKUP_FILE_BYTES) throw new Error('Choose a backup of 16 MiB or smaller.');
              const ticket = captureAccountWorkspaceRecovery(localStorage, browserUser, makeId('recovery'));
              const bytes = new Uint8Array(await file.arrayBuffer());
              if (generation !== epoch.current || read !== backupReadGeneration.current) return;
              const value = parseWorkspaceBackup(bytes);
              if (ticket) {
                setRecovery({ ticket, workspace: value, generation, read }); setForm(null); setError(''); return;
              }
              restoreAccountWorkspace(localStorage, browserUser, value); setWorkspace(value); setInTrip(value.trips.length > 0); setError('');
            } catch (reason) { if (generation === epoch.current && read === backupReadGeneration.current) setError(reason instanceof Error ? reason.message : 'The backup could not be restored.'); }
            finally { if (input.files?.[0] === file) input.value = ''; }
          }}/>
        </section>
        {!hasTrips && <section className="travel-features" aria-label="Your trip, in one place">{[
          { icon: CalendarDays, title: 'Days with room to breathe', copy: 'Arrange stops, change your mind, and keep a rain plan nearby.' },
          { icon: Route, title: 'Your day, ready to walk', copy: 'Open your stops in Google Maps, in the order you planned them.' },
          { icon: Wallet, title: 'One budget per adventure', copy: 'Plans, reservations and actual spending live inside each trip.' },
        ].map(item => <article key={item.title}><item.icon size={25}/><h2>{item.title}</h2><p>{item.copy}</p></article>)}</section>}
      </>}
    </main>
    {recovery && recovery.generation === epoch.current && recovery.read === backupReadGeneration.current && recovery.ticket.targetKey === key && !form && <Dialog title="Recover your saved travel space" onClose={cancelRecovery}>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="dialog-form">
        <p>The saved data in this browser cannot be opened. This backup contains {recovery.workspace.trips.length} {recovery.workspace.trips.length === 1 ? 'saved trip' : 'saved trips'}.</p>
        <p id="recovery-warning" className="form-note">Recovery first keeps a verified original archive in this browser, then replaces only this space with your chosen backup. Other spaces and public-plan access data are kept. Keep a downloaded original archive too.</p>
        {recovery.ticket.publicRecoveryIncomplete && <p className="form-note">Some original public-plan details could not be read. Keep the archive for manual recovery; saved publishing access data will be retained.</p>}
        <button className="secondary" disabled={pending} onClick={downloadSelectedRecovery}>Download selected original archive</button>
        <button className="primary" disabled={pending} aria-describedby="recovery-warning" onClick={confirmRecovery}>{pending ? 'Recovering…' : 'Archive original and restore backup'}</button>
        <button className="text-button" disabled={pending} onClick={cancelRecovery}>Cancel recovery</button>
      </div>
    </Dialog>}
    {form && <Dialog title="Your next little escape" onClose={() => { if (!pending) { setForm(null); setError(''); } }}>
      {error && <p className="form-error" role="alert">{error}</p>}
      <NewTripForm onCreate={create}/>
    </Dialog>}
  </div>;
}
