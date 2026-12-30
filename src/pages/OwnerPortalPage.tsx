import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Lock,
  LogOut,
  Phone,
  Search,
  Settings,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  FIELD_LIMITS,
  SERVICE_MODE_LABELS,
  STATUS_LABELS,
  TIME_WINDOW_LABELS,
  type RequestStatus,
  type ServiceRequestRecord,
} from '../lib/validation';
import { usePageMeta } from '../lib/router';

type OwnerTab = 'inbox' | 'settings';
type StatusFilter = 'all' | RequestStatus;

export function OwnerPortalPage() {
  const {
    authReady,
    user,
    isOwner,
    ownerSettings,
    refreshOwnerSettings,
    signInWithGoogle,
    signOutUser,
    authError,
  } = useFirebase();

  usePageMeta(
    'Owner Portal – JR Mobile Mechanic Repair',
    'Authorized lead and booking request management console for JR Mobile Mechanic Repair.'
  );

  const [activeTab, setActiveTab] = useState<OwnerTab>('inbox');
  const [requests, setRequests] = useState<ServiceRequestRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [quotedRangeDraft, setQuotedRangeDraft] = useState('');
  const [ownerNotesDraft, setOwnerNotesDraft] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const [hoursPublished, setHoursPublished] = useState(ownerSettings.hoursPublished);
  const [hoursSummary, setHoursSummary] = useState(ownerSettings.hoursSummary);
  const [acceptingRequests, setAcceptingRequests] = useState(ownerSettings.acceptingRequests);
  const [availabilityNotice, setAvailabilityNotice] = useState(ownerSettings.availabilityNotice);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState<string | null>(null);

  useEffect(() => {
    setHoursPublished(ownerSettings.hoursPublished);
    setHoursSummary(ownerSettings.hoursSummary);
    setAcceptingRequests(ownerSettings.acceptingRequests);
    setAvailabilityNotice(ownerSettings.availabilityNotice);
  }, [ownerSettings]);

  useEffect(() => {
    if (!authReady || !isOwner) {
      setRequests([]);
      return;
    }

    setLoadingList(true);
    setListError(null);
    const q = query(
      collection(db, 'serviceRequests'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: ServiceRequestRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ServiceRequestRecord, 'id'>),
        }));
        setRequests(docs);
        setLoadingList(false);
        setSelectedId((prev) => {
          if (prev && docs.some((r) => r.id === prev)) return prev;
          return docs[0]?.id ?? null;
        });
      },
      (error) => {
        setLoadingList(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'serviceRequests');
        } catch {
          setListError('Unable to load booking requests. Verify Firestore rules and owner access.');
        }
      }
    );

    return unsubscribe;
  }, [authReady, isOwner]);

  const selected = useMemo(
    () => requests.find((r) => r.id === selectedId) ?? null,
    [requests, selectedId]
  );

  useEffect(() => {
    if (selected) {
      setQuotedRangeDraft(selected.quotedRange || '');
      setOwnerNotesDraft(selected.ownerNotes || '');
      setFeedbackMessage(null);
      setConfirmDeleteId(null);
    }
  }, [selected?.id]);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((req) => {
      if (statusFilter !== 'all' && req.status !== statusFilter) return false;
      if (!q) return true;
      return (
        req.referenceCode.toLowerCase().includes(q) ||
        req.customerName.toLowerCase().includes(q) ||
        req.serviceType.toLowerCase().includes(q) ||
        req.serviceArea.toLowerCase().includes(q) ||
        `${req.vehicleYear} ${req.vehicleMake} ${req.vehicleModel}`.toLowerCase().includes(q)
      );
    });
  }, [requests, statusFilter, searchQuery]);

  const counts = useMemo(() => {
    const pending = requests.filter((r) => r.status === 'pending_confirmation').length;
    const confirmed = requests.filter((r) => r.status === 'confirmed').length;
    const completed = requests.filter((r) => r.status === 'completed').length;
    return { total: requests.length, pending, confirmed, completed };
  }, [requests]);

  const handleUpdateRequest = async (
    reqId: string,
    updates: {
      status?: RequestStatus;
      quotedRange?: string;
      ownerNotes?: string;
    },
    successLabel: string
  ) => {
    setSavingId(reqId);
    setFeedbackMessage(null);
    try {
      const payload: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (updates.status !== undefined) payload.status = updates.status;
      if (updates.quotedRange !== undefined) {
        payload.quotedRange = updates.quotedRange.trim().slice(0, FIELD_LIMITS.quotedRange.max);
      }
      if (updates.ownerNotes !== undefined) {
        payload.ownerNotes = updates.ownerNotes.trim().slice(0, FIELD_LIMITS.ownerNotes.max);
      }
      await updateDoc(doc(db, 'serviceRequests', reqId), payload);
      setFeedbackMessage(successLabel);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `serviceRequests/${reqId}`);
      } catch {
        setFeedbackMessage('Update failed. Please verify owner permissions and try again.');
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteRequest = async (reqId: string) => {
    setSavingId(reqId);
    try {
      await deleteDoc(doc(db, 'serviceRequests', reqId));
      setConfirmDeleteId(null);
      setFeedbackMessage('Request removed.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `serviceRequests/${reqId}`);
      } catch {
        setFeedbackMessage('Unable to delete this request.');
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMessage(null);
    try {
      await setDoc(doc(db, 'ownerSettings', 'public'), {
        hoursPublished,
        hoursSummary: hoursSummary.trim().slice(0, FIELD_LIMITS.hoursSummary.max),
        acceptingRequests,
        availabilityNotice: availabilityNotice
          .trim()
          .slice(0, FIELD_LIMITS.availabilityNotice.max),
        updatedAt: serverTimestamp(),
      });
      await refreshOwnerSettings();
      setSettingsMessage('Public availability settings saved.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, 'ownerSettings/public');
      } catch {
        setSettingsMessage('Unable to save settings. Confirm owner sign-in.');
      }
    } finally {
      setSavingSettings(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-5 py-20 text-center text-sm text-[#525860]">
        Checking session…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-5 py-20">
        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-[#2F52A3]">
            <Lock className="w-5 h-5" aria-hidden="true" />
            <p className="text-sm font-medium">Authorized access only</p>
          </div>
          <div className="space-y-2">
            <h1 className="font-display font-bold text-2xl text-[#111315]">
              Owner Booking Console
            </h1>
            <p className="text-sm text-[#525860] leading-relaxed">
              Sign in with the verified business owner Google account to review pending booking requests, confirm appointments, add estimate ranges, and manage published hours.
            </p>
          </div>
          {authError && (
            <p className="text-xs text-[#B42318] bg-[#FEF3F2] border border-[#FECDCA] p-3 rounded-xl">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full min-h-[48px] bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="max-w-lg mx-auto px-5 py-20">
        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-8 space-y-5">
          <h1 className="font-display font-bold text-2xl text-[#111315]">
            Access restricted
          </h1>
          <p className="text-sm text-[#525860] leading-relaxed">
            Signed in as <strong className="text-[#111315]">{user.email}</strong>. Customer booking requests contain private contact details and are restricted to the authorized business owner account.
          </p>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F4F5F6] border border-[#DFE3E7] rounded-full text-sm font-semibold text-[#111315] hover:border-[#111315] transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DFE3E7] pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display font-bold text-3xl text-[#111315] tracking-tight">
            Booking requests & leads
          </h1>
          <p className="text-sm text-[#525860]">Signed in as {user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
              activeTab === 'inbox'
                ? 'bg-[#111315] text-white'
                : 'bg-white text-[#525860] border border-[#DFE3E7] hover:text-[#111315]'
            }`}
          >
            Requests ({counts.total})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 text-sm font-semibold rounded-full inline-flex items-center gap-1.5 transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#111315] text-white'
                : 'bg-white text-[#525860] border border-[#DFE3E7] hover:text-[#111315]'
            }`}
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            Availability
          </button>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="px-3.5 py-2 text-sm text-[#525860] hover:text-[#111315] inline-flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {activeTab === 'settings' ? (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-2xl bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#111315]">Public availability settings</h2>
            <p className="text-sm text-[#525860]">
              Leave operating hours unpublished until confirmed. Changes apply live across the site.
            </p>
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptingRequests}
              onChange={(e) => setAcceptingRequests(e.target.checked)}
              className="mt-1 accent-[#2F52A3]"
            />
            <span className="text-sm text-[#111315]">
              Accept online booking requests
              <span className="block text-xs text-[#646B73] mt-0.5">
                When unchecked, the request form advises visitors to call directly.
              </span>
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hoursPublished}
              onChange={(e) => setHoursPublished(e.target.checked)}
              className="mt-1 accent-[#2F52A3]"
            />
            <span className="text-sm text-[#111315]">
              Publish confirmed operating hours
              <span className="block text-xs text-[#646B73] mt-0.5">
                Uncheck to keep hours unpublished (“Call for current availability”).
              </span>
            </span>
          </label>

          <div className="space-y-1.5">
            <label htmlFor="hours-summary" className="block text-sm font-medium text-[#111315]">
              Operating hours text
            </label>
            <input
              id="hours-summary"
              type="text"
              maxLength={FIELD_LIMITS.hoursSummary.max}
              value={hoursSummary}
              onChange={(e) => setHoursSummary(e.target.value)}
              placeholder="e.g. Mon–Sat: 8:00 AM – 6:00 PM"
              className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-[#111315] text-sm focus:bg-white focus:border-[#2F52A3] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="availability-notice" className="block text-sm font-medium text-[#111315]">
              Short availability note
            </label>
            <input
              id="availability-notice"
              type="text"
              maxLength={FIELD_LIMITS.availabilityNotice.max}
              value={availabilityNotice}
              onChange={(e) => setAvailabilityNotice(e.target.value)}
              placeholder="Call for current availability"
              className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-[#111315] text-sm focus:bg-white focus:border-[#2F52A3] focus:outline-none"
            />
          </div>

          {settingsMessage && <p className="text-sm font-medium text-[#2F52A3]">{settingsMessage}</p>}

          <button
            type="submit"
            disabled={savingSettings}
            className="px-6 py-2.5 bg-[#111315] hover:bg-[#23272C] disabled:opacity-60 text-white font-semibold text-sm rounded-full transition-colors"
          >
            {savingSettings ? 'Saving…' : 'Save Settings'}
          </button>
        </form>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total requests', value: counts.total },
              { label: 'Pending confirmation', value: counts.pending },
              { label: 'Confirmed', value: counts.confirmed },
              { label: 'Completed', value: counts.completed },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#E5E8EC] rounded-2xl p-5 space-y-1"
              >
                <p className="text-xs text-[#646B73]">{stat.label}</p>
                <p className="text-2xl font-bold text-[#111315] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { value: 'all', label: 'All' },
                  { value: 'pending_confirmation', label: 'Pending' },
                  { value: 'confirmed', label: 'Confirmed' },
                  { value: 'completed', label: 'Completed' },
                  { value: 'declined', label: 'Declined' },
                ] as { value: StatusFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                    statusFilter === tab.value
                      ? 'bg-[#111315] text-white'
                      : 'bg-white text-[#525860] border border-[#DFE3E7] hover:text-[#111315]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#8A9199] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ref, customer, vehicle…"
                className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-[#DFE3E7] text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#2F52A3] focus:outline-none"
              />
            </div>
          </div>

          {listError && (
            <div className="p-4 rounded-xl bg-[#FEF3F2] border border-[#FECDCA] text-sm text-[#B42318]">
              {listError}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-[#E5E8EC] rounded-2xl divide-y divide-[#ECEEF1] overflow-hidden">
              {loadingList ? (
                <p className="p-6 text-sm text-[#525860]">Loading requests…</p>
              ) : filteredRequests.length === 0 ? (
                <p className="p-6 text-sm text-[#525860]">
                  {requests.length === 0
                    ? 'No booking requests submitted yet. New online requests appear here automatically as Pending confirmation.'
                    : 'No requests match your current filter.'}
                </p>
              ) : (
                filteredRequests.map((req) => {
                  const active = req.id === selectedId;
                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => setSelectedId(req.id)}
                      className={`w-full text-left p-4 transition-colors ${
                        active ? 'bg-[#F4F6FA]' : 'hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#2F52A3] tabular-nums">
                          {req.referenceCode}
                        </span>
                        <span
                          className={
                            req.status === 'pending_confirmation'
                              ? 'text-[#B54708] font-medium'
                              : req.status === 'confirmed'
                              ? 'text-[#067647] font-medium'
                              : 'text-[#646B73]'
                          }
                        >
                          {STATUS_LABELS[req.status]}
                        </span>
                      </div>
                      <p className="font-semibold text-[#111315] mt-1">{req.customerName}</p>
                      <p className="text-xs text-[#525860] mt-0.5 truncate">
                        {req.vehicleYear} {req.vehicleMake} {req.vehicleModel} · {req.serviceType}
                      </p>
                      <p className="text-xs text-[#646B73] mt-1 tabular-nums">
                        {req.serviceArea} · {req.preferredDate} ({TIME_WINDOW_LABELS[req.preferredTimeWindow]})
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            <div className="lg:col-span-7">
              {selected ? (
                <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-7 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#ECEEF1] pb-5">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#2F52A3] tabular-nums">
                        {selected.referenceCode} · {STATUS_LABELS[selected.status]}
                      </p>
                      <h2 className="text-2xl font-bold text-[#111315]">
                        {selected.customerName}
                      </h2>
                      <p className="text-sm text-[#525860]">
                        {selected.vehicleYear} {selected.vehicleMake} {selected.vehicleModel} ·{' '}
                        {selected.serviceType}
                      </p>
                    </div>
                    <a
                      href={`tel:${selected.phone.replace(/[^0-9+]/g, '')}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#F4F5F6] border border-[#DFE3E7] hover:border-[#111315] rounded-full text-sm font-semibold text-[#111315] tabular-nums whitespace-nowrap self-start"
                    >
                      <Phone className="w-4 h-4 text-[#2F52A3]" aria-hidden="true" />
                      {selected.phone}
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#646B73]">Service preference</p>
                      <p className="text-[#111315] mt-0.5">
                        {SERVICE_MODE_LABELS[selected.serviceMode]}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#646B73]">Requested date & window</p>
                      <p className="text-[#111315] mt-0.5 tabular-nums">
                        {selected.preferredDate} · {TIME_WINDOW_LABELS[selected.preferredTimeWindow]}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#646B73]">Area & location details</p>
                      <p className="text-[#111315] mt-0.5">
                        {selected.serviceArea} — {selected.locationDetails}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#646B73]">Email</p>
                      <p className="text-[#111315] mt-0.5 break-all">
                        {selected.email || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-[#ECEEF1] pt-4">
                    <p className="text-xs text-[#646B73]">Customer symptom description</p>
                    <p className="text-sm text-[#111315] leading-relaxed whitespace-pre-wrap">
                      {selected.problemDescription}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-[#ECEEF1] pt-5">
                    <div className="space-y-1.5">
                      <label htmlFor="owner-quoted-range" className="block text-xs text-[#525860]">
                        Indicative quote range (internal record)
                      </label>
                      <input
                        id="owner-quoted-range"
                        type="text"
                        maxLength={FIELD_LIMITS.quotedRange.max}
                        value={quotedRangeDraft}
                        onChange={(e) => setQuotedRangeDraft(e.target.value)}
                        placeholder="Enter range after reviewing parts & labor"
                        className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-sm text-[#111315] focus:bg-white focus:border-[#2F52A3] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="owner-notes" className="block text-xs text-[#525860]">
                        Owner notes
                      </label>
                      <textarea
                        id="owner-notes"
                        rows={3}
                        maxLength={FIELD_LIMITS.ownerNotes.max}
                        value={ownerNotesDraft}
                        onChange={(e) => setOwnerNotesDraft(e.target.value)}
                        placeholder="Follow-up call summary, parts needed, bay assignment…"
                        className="w-full p-3.5 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-sm text-[#111315] focus:bg-white focus:border-[#2F52A3] focus:outline-none"
                      />
                    </div>

                    {feedbackMessage && (
                      <p className="text-xs font-medium text-[#2F52A3]">{feedbackMessage}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        disabled={savingId === selected.id}
                        onClick={() =>
                          void handleUpdateRequest(
                            selected.id,
                            {
                              status: 'confirmed',
                              quotedRange: quotedRangeDraft,
                              ownerNotes: ownerNotesDraft,
                            },
                            'Appointment marked Confirmed.'
                          )
                        }
                        className="px-4 py-2 bg-[#111315] hover:bg-[#23272C] disabled:opacity-60 text-white font-semibold text-xs rounded-full inline-flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Confirm appointment
                      </button>

                      <button
                        type="button"
                        disabled={savingId === selected.id}
                        onClick={() =>
                          void handleUpdateRequest(
                            selected.id,
                            {
                              quotedRange: quotedRangeDraft,
                              ownerNotes: ownerNotesDraft,
                            },
                            'Notes saved.'
                          )
                        }
                        className="px-4 py-2 bg-[#F4F5F6] border border-[#DFE3E7] hover:border-[#111315] disabled:opacity-60 text-[#111315] font-semibold text-xs rounded-full"
                      >
                        Save notes
                      </button>

                      <button
                        type="button"
                        disabled={savingId === selected.id}
                        onClick={() =>
                          void handleUpdateRequest(
                            selected.id,
                            {
                              status: 'completed',
                              quotedRange: quotedRangeDraft,
                              ownerNotes: ownerNotesDraft,
                            },
                            'Marked Completed.'
                          )
                        }
                        className="px-4 py-2 bg-[#F4F5F6] border border-[#DFE3E7] hover:border-[#111315] disabled:opacity-60 text-[#111315] font-semibold text-xs rounded-full"
                      >
                        Mark completed
                      </button>

                      <button
                        type="button"
                        disabled={savingId === selected.id}
                        onClick={() =>
                          void handleUpdateRequest(
                            selected.id,
                            {
                              status: 'declined',
                              quotedRange: quotedRangeDraft,
                              ownerNotes: ownerNotesDraft,
                            },
                            'Marked Declined.'
                          )
                        }
                        className="px-4 py-2 bg-[#F4F5F6] border border-[#DFE3E7] hover:border-[#B42318] disabled:opacity-60 text-[#525860] hover:text-[#B42318] font-semibold text-xs rounded-full inline-flex items-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Decline
                      </button>
                    </div>

                    <div className="pt-3 border-t border-[#ECEEF1] flex items-center justify-between gap-3">
                      {confirmDeleteId === selected.id ? (
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-[#525860]">Delete permanently?</span>
                          <button
                            type="button"
                            onClick={() => void handleDeleteRequest(selected.id)}
                            className="px-3 py-1.5 bg-[#B42318] text-white rounded-full font-semibold"
                          >
                            Yes, delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-3 py-1.5 text-[#525860] hover:text-[#111315]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(selected.id)}
                          className="text-xs text-[#646B73] hover:text-[#B42318] inline-flex items-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Delete request
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-[#E5E8EC] rounded-2xl p-10 text-center text-sm text-[#525860]">
                  Select a booking request from the list to review details and update its status.
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
