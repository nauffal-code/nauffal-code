import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Calendar, Check, Copy, MapPin } from 'lucide-react';

interface WeddingInvitationViewProps {
  edition: '1' | '2';
  onNavigate: (path: string) => void;
}

interface WishEntry {
  id: string;
  name: string;
  attendance: 'attending' | 'unable';
  message: string;
  createdAt: string;
}

const INVITE_DATA = {
  '1': {
    couple: 'Alya & Raka',
    subtitle: 'Botanical Minimalist Edition',
    dateLabel: 'Saturday, 15 May 2027',
    targetIso: '2027-05-15T09:00:00+07:00',
    venue: 'Kebun Raya Botanical Pavilion, Bogor',
    address: 'Jl. Ir. H. Juanda No. 13, Bogor, West Java',
    akadTime: '09:00 – 10:30 WIB',
    receptionTime: '11:30 – 14:30 WIB',
    giftBank: 'Sample Bank Account · 1234 5678 9012',
    giftNote: 'Alya & Raka (Demo placeholder account)',
    storageKey: 'nauffal_rsvp_inv_1',
    defaultWishes: [
      {
        id: 'w-1',
        name: 'Dimas Pratama',
        attendance: 'attending' as const,
        message: 'Wishing you both a lifetime of warmth, laughter, and calm mornings together.',
        createdAt: 'Sample wish',
      },
    ],
  },
  '2': {
    couple: 'Nadia & Farhan',
    subtitle: 'Modern Editorial Edition',
    dateLabel: 'Sunday, 22 August 2027',
    targetIso: '2027-08-22T10:00:00+07:00',
    venue: 'Glasshouse Hall, South Jakarta',
    address: 'Jl. Kemang Selatan Raya No. 88, Jakarta',
    akadTime: '10:00 – 11:30 WIB',
    receptionTime: '18:30 – 21:30 WIB',
    giftBank: 'Sample Bank Account · 9876 5432 1098',
    giftNote: 'Nadia & Farhan (Demo placeholder account)',
    storageKey: 'nauffal_rsvp_inv_2',
    defaultWishes: [
      {
        id: 'w-2',
        name: 'Siti Rahma',
        attendance: 'attending' as const,
        message: 'So honored to celebrate this milestone with you. Counting down the days.',
        createdAt: 'Sample wish',
      },
    ],
  },
};

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function parseWishEntries(raw: string | null, fallback: WishEntry[]): WishEntry[] {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const valid = parsed.filter((item): item is WishEntry => {
      if (!item || typeof item !== 'object') return false;
      const entry = item as Record<string, unknown>;
      return (
        typeof entry.id === 'string' &&
        typeof entry.name === 'string' &&
        (entry.attendance === 'attending' || entry.attendance === 'unable') &&
        typeof entry.message === 'string' &&
        typeof entry.createdAt === 'string'
      );
    });
    return valid.length > 0 ? valid.slice(0, 100) : fallback;
  } catch {
    return fallback;
  }
}

export function WeddingInvitationView({ edition, onNavigate }: WeddingInvitationViewProps) {
  const config = INVITE_DATA[edition];
  const isEditorial = edition === '2';

  const [isOpened, setIsOpened] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdown(config.targetIso));
  const [copiedGift, setCopiedGift] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      return parseWishEntries(localStorage.getItem(config.storageKey), config.defaultWishes);
    } catch {
      return config.defaultWishes;
    }
  });

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'unable'>('attending');
  const [wishText, setWishText] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSaved, setRsvpSaved] = useState(false);

  useEffect(() => {
    setIsOpened(false);
    setRsvpSaved(false);
    setRsvpError('');
    setCountdown(getCountdown(config.targetIso));
    try {
      setWishes(parseWishEntries(localStorage.getItem(config.storageKey), config.defaultWishes));
    } catch {
      setWishes(config.defaultWishes);
    }
  }, [edition, config.storageKey, config.targetIso, config.defaultWishes]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(config.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.targetIso]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyGift = async () => {
    try {
      await navigator.clipboard.writeText(config.giftBank.split('·')[1]?.trim() || config.giftBank);
      setCopiedGift(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedGift(false), 2000);
    } catch {
      setCopiedGift(false);
    }
  };

  const handleRsvpSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRsvpError('');
    setRsvpSaved(false);

    if (guestName.trim().length < 2 || wishText.trim().length < 4) {
      setRsvpError('Please enter your name and a short wish.');
      return;
    }

    const entry: WishEntry = {
      id: `${Date.now()}`,
      name: guestName.trim(),
      attendance,
      message: wishText.trim(),
      createdAt: 'Just now',
    };
    const next = [entry, ...wishes];
    setWishes(next);
    try {
      localStorage.setItem(config.storageKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setGuestName('');
    setWishText('');
    setRsvpSaved(true);
  };

  return (
    <div className={isEditorial ? 'min-h-screen bg-[#f6f3f4] text-[#151515]' : 'min-h-screen bg-[#fafafa] text-[#151515]'}>
      {/* Compact back bar */}
      <div className="border-b border-[#e4e6eb] bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3 text-sm">
          <a
            href="/projects?category=invitation"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects?category=invitation');
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-[#555b6e] transition-colors hover:text-[#0a66c2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </a>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <a
              href="/invitations/1"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/invitations/1');
              }}
              className={edition === '1' ? 'text-[#2f855a]' : 'text-[#555b6e] hover:text-[#151515]'}
            >
              Edition I
            </a>
            <span className="text-[#e4e6eb]">|</span>
            <a
              href="/invitations/2"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/invitations/2');
              }}
              className={edition === '2' ? 'text-[#0a66c2]' : 'text-[#555b6e] hover:text-[#151515]'}
            >
              Edition II
            </a>
          </div>
        </div>
      </div>

      {/* Hero Cover */}
      <section
        className={`relative overflow-hidden ${
          isEditorial ? 'bg-[#2a2d3e] text-white' : 'bg-[#f4f2ec] text-[#2a2d3e]'
        }`}
      >
        <div className="mx-auto grid max-w-4xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className={`text-xs font-medium ${isEditorial ? 'text-white/75' : 'text-[#2f855a]'}`}>
              Demo Wedding Invitation · {config.subtitle}
            </p>
            <h1 className="mt-3 font-editorial text-[clamp(2.5rem,6vw,4rem)] font-medium leading-tight">
              {config.couple}
            </h1>
            <p className={`mt-3 text-sm sm:text-base ${isEditorial ? 'text-white/80' : 'text-[#555b6e]'}`}>
              {config.dateLabel} · {config.venue}
            </p>

            {!isOpened ? (
              <button
                type="button"
                onClick={() => setIsOpened(true)}
                className={`mt-7 inline-flex min-h-[44px] items-center rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors ${
                  isEditorial
                    ? 'bg-[#0a66c2] text-white hover:bg-[#1976d2]'
                    : 'bg-[#2f855a] text-white hover:bg-[#236945]'
                }`}
              >
                Open Invitation
              </button>
            ) : (
              <p className={`mt-6 text-sm font-medium ${isEditorial ? 'text-white/85' : 'text-[#2f855a]'}`}>
                Welcome — scroll below for countdown, schedule, and RSVP.
              </p>
            )}
          </div>

          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-black/10">
              <img
                src="/src/assets/images/project_wedding_editorial_1797748075290.jpg"
                alt="Ivory wedding stationery with sage wax seal"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-4xl space-y-12 px-5 py-14 sm:px-8">
        {/* Countdown */}
        <section className="rounded-xl border border-[#e4e6eb] bg-white p-6 sm:p-8 text-center">
          <h2 className="font-editorial text-2xl font-medium text-[#2a2d3e]">Counting Down</h2>
          <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-6">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-[#fafafa] py-4 border border-[#e4e6eb]">
                <p className="font-heading text-2xl font-bold text-[#2a2d3e] tabular-nums sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-[#555b6e]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule & Venue */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#e4e6eb] bg-white p-6">
            <div className="flex items-center gap-2 text-[#2f855a]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#2a2d3e]">Event Schedule</h2>
            </div>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-semibold text-[#2a2d3e]">Akad / Ceremony</p>
                <p className="text-[#555b6e] tabular-nums">{config.akadTime}</p>
              </div>
              <div className="border-t border-[#e4e6eb] pt-3">
                <p className="font-semibold text-[#2a2d3e]">Reception</p>
                <p className="text-[#555b6e] tabular-nums">{config.receptionTime}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e4e6eb] bg-white p-6">
            <div className="flex items-center gap-2 text-[#0a66c2]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#2a2d3e]">Location &amp; Digital Gift</h2>
            </div>
            <p className="mt-4 text-sm font-semibold text-[#2a2d3e]">{config.venue}</p>
            <p className="mt-1 text-sm text-[#555b6e]">{config.address}</p>

            <div className="mt-5 border-t border-[#e4e6eb] pt-4">
              <p className="text-xs text-[#555b6e]">{config.giftNote}</p>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#fafafa] px-3 py-2 border border-[#e4e6eb]">
                <span className="text-xs font-semibold text-[#2a2d3e] tabular-nums">
                  {config.giftBank}
                </span>
                <button
                  type="button"
                  onClick={handleCopyGift}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0a66c2]"
                >
                  {copiedGift ? <Check className="h-3.5 w-3.5 text-[#2f855a]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedGift ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive RSVP & Guestbook */}
        <section className="rounded-xl border border-[#e4e6eb] bg-white p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#2a2d3e]">RSVP &amp; Wishes</h2>
          <p className="mt-1 text-sm text-[#555b6e]">
            Demo guestbook entries are stored locally in your browser.
          </p>

          <form onSubmit={handleRsvpSubmit} className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-semibold text-[#2a2d3e]">
                  Your Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  maxLength={80}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest name"
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="rsvp-status" className="block text-xs font-semibold text-[#2a2d3e]">
                  Attendance
                </label>
                <select
                  id="rsvp-status"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value as 'attending' | 'unable')}
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3 text-sm"
                >
                  <option value="attending">Joyfully Attending</option>
                  <option value="unable">Unable to Attend</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="rsvp-wish" className="block text-xs font-semibold text-[#2a2d3e]">
                Wishes
              </label>
              <textarea
                id="rsvp-wish"
                rows={3}
                maxLength={500}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Write a warm message for the couple..."
                className="mt-1 w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] p-3 text-sm"
              />
            </div>

            {rsvpError && (
              <p role="alert" className="text-xs font-medium text-[#c53030]">
                {rsvpError}
              </p>
            )}
            {rsvpSaved && (
              <p role="status" className="text-xs font-medium text-[#2f855a]">
                Thank you — your RSVP wish has been added below.
              </p>
            )}

            <button
              type="submit"
              className={`min-h-[42px] w-fit rounded-lg px-5 py-2 text-sm font-semibold text-white transition-colors ${
                isEditorial
                  ? 'bg-[#2a2d3e] hover:bg-[#1e202e]'
                  : 'bg-[#2f855a] hover:bg-[#236945]'
              }`}
            >
              Send RSVP &amp; Wish
            </button>
          </form>

          <ul className="mt-8 divide-y divide-[#e4e6eb] border-t border-[#e4e6eb]">
            {wishes.map((wish) => (
              <li key={wish.id} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-[#2a2d3e]">{wish.name}</p>
                  <p className="text-xs text-[#555b6e]">
                    {wish.attendance === 'attending' ? 'Attending' : 'Unable to attend'} · {wish.createdAt}
                  </p>
                </div>
                <p className="mt-1 text-sm text-[#555b6e]">{wish.message}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
