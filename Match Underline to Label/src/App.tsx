import { useEffect, useRef, useState } from 'react';

type Modality = 'video' | 'audio';
type Quality = 'best' | 'save-data';
type Section = 'Home' | 'Movies' | 'Series' | 'Podcasts' | 'My Library';
type AccountTab = 'Overview' | 'Membership' | 'Devices' | 'Privacy';
type IconName = 'back' | 'captions' | 'card' | 'check' | 'close' | 'devices' | 'download' | 'menu' | 'next' | 'pause' | 'play' | 'search' | 'settings' | 'shield' | 'sliders' | 'volume';

const iconPaths: Record<IconName, React.ReactNode> = {
  back: <path d="m15 18-6-6 6-6" />,
  captions: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h4M7 14h6M15 10h2M15 14h2" /></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  devices: <><rect x="3" y="4" width="14" height="11" rx="1" /><path d="M8 20h4M10 15v5M19 9h2v11h-6v-3" /></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M4 20h16" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  next: <><path d="m6 5 9 7-9 7V5Z" /><path d="M18 5v14" /></>,
  pause: <path d="M8 5v14M16 5v14" />,
  play: <path d="m8 5 11 7-11 7V5Z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19 12h3M2 12h3M12 5V2M12 22v-3M17 7l2-2M5 19l2-2M17 17l2 2M5 5l2 2" /></>,
  shield: <><path d="M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z" /><path d="m9 12 2 2 4-5" /></>,
  sliders: <><path d="M4 7h5M15 7h5M4 17h8M18 17h2" /><circle cx="12" cy="7" r="3" /><circle cx="15" cy="17" r="3" /></>,
  volume: <><path d="M5 10H2v4h3l4 4V6l-4 4Z" /><path d="M13 9c1.5 1.5 1.5 4.5 0 6M16 6c3.5 3.5 3.5 8.5 0 12" /></>,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>;
}

const content = [
  { id: 'vid-01', modality: 'video' as const, category: 'Film', title: 'Name of the Movie', length: 'Length', year: 'Year', genre: 'Drama', description: 'A short description of the movie goes here.', shade: 'from-zinc-200 to-zinc-950', progress: 38 },
  { id: 'vid-02', modality: 'video' as const, category: 'Film', title: 'Name of the Movie', length: 'Length', year: 'Year', genre: 'Thriller', description: 'A short description of the movie goes here.', shade: 'from-zinc-400 to-black', progress: 67 },
  { id: 'vid-05', modality: 'video' as const, category: 'Film', title: 'Name of the Movie', length: 'Length', year: 'Year', genre: 'Documentary', description: 'A short description of the movie goes here.', shade: 'from-zinc-300 to-zinc-800', progress: 14 },
  { id: 'vid-07', modality: 'video' as const, category: 'Film', title: 'Name of the Movie', length: 'Length', year: 'Year', genre: 'Comedy', description: 'A short description of the movie goes here.', shade: 'from-zinc-200 to-zinc-800', progress: 29 },
  { id: 'vid-03', modality: 'video' as const, category: 'Series', title: 'Name of the Series', length: 'Length', episodes: 8, year: 'Year', genre: 'Drama', description: 'A short description of the series goes here.', shade: 'from-zinc-100 to-zinc-700', progress: 22 },
  { id: 'vid-04', modality: 'video' as const, category: 'Series', title: 'Name of the Series', length: 'Length', episodes: 8, year: 'Year', genre: 'Sci-Fi', description: 'A short description of the series goes here.', shade: 'from-zinc-700 to-black', progress: 51 },
  { id: 'vid-06', modality: 'video' as const, category: 'Series', title: 'Name of the Series', length: 'Length', episodes: 8, year: 'Year', genre: 'Crime', description: 'A short description of the series goes here.', shade: 'from-zinc-500 to-zinc-950', progress: 44 },
  { id: 'aud-01', modality: 'audio' as const, category: 'Podcast', title: 'Name of the Podcast', length: 'Length', episodes: 8, year: 'Year', genre: 'Culture', description: 'A short description of the podcast goes here.', shade: 'from-zinc-200 to-zinc-800', progress: 45 },
  { id: 'aud-02', modality: 'audio' as const, category: 'Podcast', title: 'Name of the Podcast', length: 'Length', episodes: 8, year: 'Year', genre: 'News', description: 'A short description of the podcast goes here.', shade: 'from-zinc-400 to-zinc-950', progress: 73 },
  { id: 'aud-03', modality: 'audio' as const, category: 'Podcast', title: 'Name of the Podcast', length: 'Length', episodes: 8, year: 'Year', genre: 'Technology', description: 'A short description of the podcast goes here.', shade: 'from-zinc-300 to-zinc-900', progress: 18 },
];

const qualityDetails = {
  best: { label: 'Best quality', description: 'Sharper picture and sound', bitrate: '5.2 Mbps', saving: '25%' },
  'save-data': { label: 'Save data', description: 'Watch using less data', bitrate: '700 kbps', saving: '82%' },
};

const subtitleCopy: Record<string, string> = {
  English: 'Subtitle text appears here.',
  Português: 'O texto das legendas aparece aqui.',
  Español: 'El texto de los subtítulos aparece aquí.',
  Français: 'Le texte des sous-titres apparaît ici.',
};

// Replace this bridge with calls to the Python streaming client.
function sendStreamCommand(command: string, payload: Record<string, string | boolean>) {
  window.dispatchEvent(new CustomEvent(`stream:${command}`, { detail: payload }));
}

export default function App() {
  const [section, setSection] = useState<Section>('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('All genres');
  const [detail, setDetail] = useState<typeof content[number] | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [episodePicker, setEpisodePicker] = useState<typeof content[number] | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<AccountTab>('Overview');
  const [accountNotice, setAccountNotice] = useState('');
  const [library, setLibrary] = useState<string[]>(['vid-03', 'aud-01']);
  const [downloads, setDownloads] = useState<string[]>(['vid-03']);
  const [twoStep, setTwoStep] = useState(false);
  const [wifiDownloads, setWifiDownloads] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [activeDevices, setActiveDevices] = useState([
    { id: 1, name: 'Chrome on Mac', detail: 'Current device · Lisbon, PT', current: true },
    { id: 2, name: 'Living room TV', detail: 'Last active 2 hours ago', current: false },
    { id: 3, name: 'Mia’s tablet', detail: 'Downloaded 3 titles', current: false },
  ]);
  const [listView, setListView] = useState('');
  const [profiles, setProfiles] = useState([
    { id: 1, name: 'Alex', child: false, blockMature: false },
    { id: 2, name: 'Mia', child: true, blockMature: true },
    { id: 3, name: 'Leo', child: true, blockMature: true },
  ]);
  const [selected, setSelected] = useState(content[0]);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(75);
  const [position, setPosition] = useState(17);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [automatic, setAutomatic] = useState(true);
  const [quality, setQuality] = useState<Quality>('best');
  const [resolution, setResolution] = useState('Auto');
  const [audioTrack, setAudioTrack] = useState('English');
  const [subtitleLanguage, setSubtitleLanguage] = useState('English');
  const [captionSize, setCaptionSize] = useState('Medium');
  const [playbackSpeed, setPlaybackSpeed] = useState('1×');
  const [playbackMode, setPlaybackMode] = useState<Modality>('video');
  const [qualityNotice, setQualityNotice] = useState('');
  const [captions, setCaptions] = useState(false);
  const [autoCaptions, setAutoCaptions] = useState(true);
  const [ambientLevel, setAmbientLevel] = useState(12);
  const [monitoring, setMonitoring] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef<number | null>(null);
  const playerFullscreenRef = useRef(false);

  const sectionItems = content.filter((item) =>
    section === 'Home' ||
    (section === 'Movies' && item.category === 'Film') ||
    (section === 'Series' && item.category === 'Series') ||
    (section === 'Podcasts' && item.modality === 'audio') ||
    (section === 'My Library' && library.includes(item.id))
  );
  const genreOptions = ['All genres', ...Array.from(new Set(sectionItems.map((item) => item.genre)))];
  const available = sectionItems.filter((item) => {
    const matchesSection =
      section === 'Home' ||
      (section === 'Movies' && item.category === 'Film') ||
      (section === 'Series' && item.category === 'Series') ||
      (section === 'Podcasts' && item.modality === 'audio') ||
      (section === 'My Library' && library.includes(item.id));
    const matchesGenre = genreFilter === 'All genres' || item.genre === genreFilter;
    return matchesSection && matchesGenre && item.title.toLowerCase().includes(query.toLowerCase());
  });
  const contextCaptions = playbackMode === 'video' && autoCaptions && ambientLevel > 55;
  const captionsVisible = playbackMode === 'video' && (captions || contextCaptions);
  const videoMbps = automatic
    ? quality === 'best' ? 2.5 : 0.7
    : resolution === '1080p' ? 5.2 : resolution === '720p' ? 2.5 : 0.7;
  const effectiveAudioBitrate = quality === 'save-data' ? '64' : '256';
  const sessionMinutes = selected.modality === 'video' ? 134 : 42;
  const estimatedMegabytes = Math.round(((playbackMode === 'video' ? videoMbps : Number(effectiveAudioBitrate) / 1000) * sessionMinutes * 60) / 8);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setPosition((value) => value >= 100 ? 0 : value + 0.16), 500);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    sendStreamCommand('configure', { automatic, quality, resolution, audioBitrate: effectiveAudioBitrate, audioTrack, subtitleLanguage, captionSize, playbackSpeed, modality: playbackMode });
  }, [automatic, quality, resolution, effectiveAudioBitrate, audioTrack, subtitleLanguage, captionSize, playbackSpeed, playbackMode]);

  const stopNoiseDetection = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    void audioContextRef.current?.close();
    streamRef.current = null;
    audioContextRef.current = null;
    setMonitoring(false);
    setAmbientLevel(12);
  };

  const startNoiseDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      context.createMediaStreamSource(stream).connect(analyser);
      const samples = new Uint8Array(analyser.frequencyBinCount);
      streamRef.current = stream;
      audioContextRef.current = context;
      setMonitoring(true);
      const measure = () => {
        analyser.getByteFrequencyData(samples);
        setAmbientLevel(Math.min(100, Math.round(samples.reduce((sum, value) => sum + value, 0) / samples.length * 1.45)));
        frameRef.current = requestAnimationFrame(measure);
      };
      measure();
    } catch {
      setMonitoring(false);
    }
  };

  useEffect(() => () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    void audioContextRef.current?.close();
  }, []);

  const openPlayer = (item: typeof content[number], episode = selectedEpisode) => {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      void document.documentElement.requestFullscreen()
        .then(() => { playerFullscreenRef.current = true; })
        .catch(() => { playerFullscreenRef.current = false; });
    }
    setSelected(item);
    if (item.episodes) setSelectedEpisode(episode);
    setEpisodePicker(null);
    setPlaybackMode(item.modality);
    setPlayerOpen(true);
    setPlaying(true);
    setSettingsOpen(false);
    setAccessibilityOpen(false);
    setPosition(8);
    setQualityNotice('');
    sendStreamCommand('play', { contentId: item.id, modality: item.modality, episode: item.episodes ? String(episode) : '' });
  };

  const closePlayer = () => {
    if (playerFullscreenRef.current && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    playerFullscreenRef.current = false;
    setPlayerOpen(false);
    setPlaying(false);
    setSettingsOpen(false);
    setAccessibilityOpen(false);
    stopNoiseDetection();
    sendStreamCommand('stop', { contentId: selected.id, modality: selected.modality });
  };

  const changeAutomatic = (value: boolean) => {
    setAutomatic(value);
    setResolution(value ? 'Auto' : resolution === 'Auto' ? '1080p' : resolution);
    setQualityNotice(value ? 'Automatic quality is on. We’ll keep playback smooth if your connection changes.' : 'You’re choosing the quality. Your resolution will stay the same.');
  };

  const changeQuality = (value: Quality) => {
    setQuality(value);
    setQualityNotice(value === 'save-data' ? 'Data saver is on. This title will use less data.' : 'Best quality is on. Playback may use more data when your connection allows.');
  };

  const changeResolution = (value: string) => {
    setResolution(value);
    setQualityNotice(`Video quality changed to ${value}.`);
  };

  const playNextEpisode = () => {
    if (!selected.episodes || selectedEpisode >= selected.episodes) return;
    const next = selectedEpisode + 1;
    setSelectedEpisode(next);
    setPosition(0);
    setPlaying(true);
    setQualityNotice(`Episode ${next} is now playing.`);
    sendStreamCommand('play', { contentId: selected.id, modality: selected.modality, episode: String(next) });
  };

  const requestPlayback = (item: typeof content[number]) => {
    if (item.episodes) {
      setEpisodePicker(item);
    } else {
      openPlayer(item);
    }
  };

  const togglePlayback = () => {
    const next = !playing;
    setPlaying(next);
    sendStreamCommand(next ? 'resume' : 'pause', { contentId: selected.id, modality: playbackMode });
  };

  const seekPlayback = (event: React.MouseEvent<HTMLDivElement>) => {
    const next = event.nativeEvent.offsetX / event.currentTarget.clientWidth * 100;
    setPosition(next);
    sendStreamCommand('seek', { contentId: selected.id, position: next.toFixed(2) });
  };

  const toggleMuted = () => {
    const next = !muted;
    setMuted(next);
    sendStreamCommand('volume', { contentId: selected.id, muted: next, level: String(volume) });
  };

  const changeVolume = (next: number) => {
    setVolume(next);
    setMuted(next === 0);
    sendStreamCommand('volume', { contentId: selected.id, muted: next === 0, level: String(next) });
  };

  const toggleCaptions = () => {
    const next = !captions;
    setCaptions(next);
    sendStreamCommand('captions', { contentId: selected.id, enabled: next, language: subtitleLanguage });
  };

  const toggleLibrary = (id: string) => {
    setLibrary((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const toggleDownload = (id: string) => {
    setDownloads((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const openDetails = (item: typeof content[number]) => {
    setDetail(item);
    setSelectedEpisode(1);
  };

  const renderCard = (item: typeof content[number], showProgress = false, horizontal = false) => (
    <article key={item.id} className={`group min-w-0 ${horizontal ? 'w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[320px]' : ''}`}>
      <div className="relative aspect-video overflow-hidden border-2 border-zinc-950 bg-gradient-to-br from-zinc-400 to-zinc-700">
        <button onClick={() => openDetails(item)} className="absolute inset-0 w-full text-left" aria-label={`View ${item.title}`}>
          <span className="absolute inset-0 wire-grid-light opacity-30" />
        </button>
        {showProgress && <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/30"><div className="h-full bg-white" style={{ width: `${item.progress}%` }} /></div>}
      </div>
      <button onClick={() => openDetails(item)} className="mt-3 block text-left"><h3 className="font-black">{item.title}</h3><p className="mt-1 text-xs text-zinc-500">{item.year} · {item.genre} · {item.length}</p></button>
    </article>
  );

  const renderShelf = (title: string, items: typeof content, showProgress = false, horizontal = false) => (
    <section className="mb-14">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-[-0.04em]">{title}</h2>
        <button onClick={() => setListView(title)} className="px-3 py-2 text-xs font-bold text-zinc-500 hover:bg-zinc-200 hover:text-zinc-950">See all</button>
      </div>
      <div className={horizontal ? 'flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-4' : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'}>
        {(horizontal ? items : items.slice(0, 4)).map((item) => renderCard(item, showProgress, horizontal))}
      </div>
    </section>
  );

  useEffect(() => {
    if (!playerOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === ' ') {
        event.preventDefault();
        togglePlayback();
      } else if (key === 'm') {
        toggleMuted();
      } else if (key === 'c' && playbackMode === 'video') {
        toggleCaptions();
      } else if (key === 'n' && selected.episodes) {
        playNextEpisode();
      } else if (key === 'e' && selected.episodes) {
        setEpisodePicker(selected);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [playerOpen, playing, muted, captions, subtitleLanguage, playbackMode, selected, selectedEpisode]);

  return (
    <div className="min-h-screen bg-[#f3f3f1] text-zinc-950">
      <header className="relative z-40 bg-[#f3f3f1]">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-8 px-5 sm:px-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              setSection('Home');
              setQuery('');
              setGenreFilter('All genres');
              setDetail(null);
              setAccountOpen(false);
              setListView('');
              setMobileMenuOpen(false);
            }}
            className="text-xl font-black tracking-[-0.05em]"
            aria-label="Go to home"
          >
            Name
          </a>
          <nav className="hidden h-full items-center md:flex" aria-label="Primary navigation">
            {(['Home', 'Movies', 'Series', 'Podcasts', 'My Library'] as Section[]).map((item) => (
              <button key={item} onClick={() => { setSection(item); setQuery(''); setGenreFilter('All genres'); setDetail(null); setAccountOpen(false); setListView(''); }} className={`px-3 py-2 text-sm font-bold ${section === item && !accountOpen ? '' : 'text-zinc-500 hover:text-zinc-950'}`}><span className={`border-b-2 pb-2 ${section === item && !accountOpen ? 'border-zinc-950' : 'border-transparent'}`}>{item}</span></button>
            ))}
          </nav>
          <label className="ml-auto hidden w-full max-w-[220px] items-center gap-2 rounded-full border-2 border-zinc-950 bg-white px-4 py-2 md:flex">
            <Icon name="search" size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search titles" />
            {section !== 'Home' && (
              <select aria-label="Filter by genre" value={genreFilter} onChange={(event) => setGenreFilter(event.target.value)} className="max-w-24 border-l border-zinc-300 bg-transparent pl-2 text-[11px] font-medium text-zinc-500 outline-none">
                {genreOptions.map((genre) => <option key={genre}>{genre}</option>)}
              </select>
            )}
          </label>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="ml-auto grid size-10 place-items-center border-2 border-zinc-950 bg-white hover:bg-zinc-100 md:hidden" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}><Icon name={mobileMenuOpen ? 'close' : 'menu'} size={20} /></button>
          <button onClick={() => { setAccountOpen(true); setAccountTab('Overview'); setDetail(null); setListView(''); setMobileMenuOpen(false); }} className={`grid size-9 shrink-0 place-items-center rounded-full border-2 border-zinc-950 text-xs font-black ${accountOpen ? 'bg-zinc-950 text-white' : ''}`} aria-label="Account settings">A</button>
        </div>
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-full border-b-2 border-zinc-950 bg-[#f3f3f1] p-5 shadow-xl md:hidden">
            <label className="flex items-center gap-2 border-2 border-zinc-950 bg-white px-3 py-3">
              <Icon name="search" size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') setMobileMenuOpen(false); }} className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search titles" />
              {section !== 'Home' && (
                <select aria-label="Filter by genre" value={genreFilter} onChange={(event) => setGenreFilter(event.target.value)} className="max-w-28 border-l border-zinc-300 bg-transparent pl-2 text-[11px] font-medium text-zinc-500 outline-none">
                  {genreOptions.map((genre) => <option key={genre}>{genre}</option>)}
                </select>
              )}
            </label>
            <nav className="mt-4 grid" aria-label="Mobile navigation">
              {(['Home', 'Movies', 'Series', 'Podcasts', 'My Library'] as Section[]).map((item) => (
                <button key={item} onClick={() => { setSection(item); setQuery(''); setGenreFilter('All genres'); setDetail(null); setAccountOpen(false); setListView(''); setMobileMenuOpen(false); }} className={`flex items-center justify-between border-t border-zinc-300 py-4 text-left text-base font-black last:border-b ${section === item && !accountOpen ? 'text-zinc-950' : 'text-zinc-500'}`}><span>{item}</span>{section === item && !accountOpen && <span className="size-2 rounded-full bg-zinc-950" />}</button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {accountOpen ? (
          <section className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 lg:py-14">
            <div className="mb-8"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">Family plan · Active</p><h1 className="text-4xl font-black tracking-[-0.05em]">Account settings</h1></div>
            <nav className="mb-7 flex gap-2 overflow-x-auto pb-2" aria-label="Account settings">
              {(['Overview', 'Membership', 'Devices', 'Privacy'] as AccountTab[]).map((tab) => (
                <button key={tab} onClick={() => { setAccountTab(tab); setAccountNotice(''); }} className={`shrink-0 border-2 border-zinc-950 px-5 py-2.5 text-sm font-bold ${accountTab === tab ? 'bg-zinc-950 text-white' : 'bg-white hover:bg-zinc-100'}`}>{tab}</button>
              ))}
            </nav>
            {accountNotice && <div role="status" className="mb-6 flex items-center gap-3 border-2 border-zinc-950 bg-white p-4 text-sm font-bold"><span className="grid size-7 place-items-center rounded-full bg-zinc-950 text-white"><Icon name="check" size={15} /></span>{accountNotice}</div>}

            {accountTab === 'Overview' && (
              <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
                <div className="h-fit border-2 border-zinc-950 bg-white p-6">
                  <h2 className="text-xl font-black">Your account</h2>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div><dt className="text-zinc-500">Email</dt><dd className="mt-1 font-bold">alex@example.com</dd></div>
                    <div><dt className="text-zinc-500">Plan</dt><dd className="mt-1 font-bold">Family · 4 simultaneous streams</dd></div>
                    <div><dt className="text-zinc-500">Next payment</dt><dd className="mt-1 font-bold">€17.99 on 18 July</dd></div>
                    <div><dt className="text-zinc-500">Downloads</dt><dd className="mt-1 font-bold">{downloads.length} of 25 titles</dd></div>
                  </dl>
                  <button onClick={() => setAccountNotice('Account detail editing is ready for secure verification.')} className="mt-7 w-full border-2 border-zinc-950 bg-white py-3 text-sm font-bold hover:bg-zinc-100">Edit account details</button>
                </div>
                <div className="border-2 border-zinc-950 bg-white">
                  <div className="flex items-center justify-between border-b-2 border-zinc-950 p-5"><div><h2 className="text-xl font-black">Family profiles</h2><p className="mt-1 text-xs text-zinc-500">{profiles.length} of 5 profiles used</p></div>{profiles.length < 5 && <button onClick={() => setProfiles((current) => [...current, { id: Date.now(), name: `Profile ${current.length + 1}`, child: false, blockMature: false }])} className="border-2 border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-zinc-950">Add profile</button>}</div>
                  <div className="divide-y divide-zinc-200">
                    {profiles.map((profile) => (
                      <div key={profile.id} className="p-5">
                        <div className="flex items-center gap-4">
                          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-zinc-200 font-black">{profile.name.charAt(0)}</span>
                          <div className="min-w-0 flex-1"><h3 className="font-black">{profile.name}</h3><p className="mt-0.5 text-xs text-zinc-500">{profile.child ? 'Child profile' : 'Standard profile'}</p></div>
                          <button onClick={() => setProfiles((current) => current.map((item) => item.id === profile.id ? { ...item, child: !item.child, blockMature: !item.child } : item))} className={`relative h-6 w-11 shrink-0 rounded-full border-2 border-zinc-950 ${profile.child ? 'bg-white' : 'bg-zinc-200'}`} aria-label={`Child controls for ${profile.name}`}><span className={`absolute top-0.5 size-4 rounded-full bg-zinc-950 transition-transform ${profile.child ? 'translate-x-5' : 'translate-x-0.5'}`} /></button>
                        </div>
                        {profile.child && <div className="ml-15 mt-4 flex items-center justify-between border-l-2 border-zinc-950 pl-4"><div><p className="text-sm font-bold">Block mature content</p><p className="mt-1 text-xs text-zinc-500">Hide titles with adult themes.</p></div><button onClick={() => setProfiles((current) => current.map((item) => item.id === profile.id ? { ...item, blockMature: !item.blockMature } : item))} className={`rounded-full px-3 py-1.5 text-xs font-bold ${profile.blockMature ? 'bg-zinc-950 text-white' : 'border border-zinc-400'}`}>{profile.blockMature ? 'Blocked' : 'Allowed'}</button></div>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {accountTab === 'Membership' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <article className="border-2 border-zinc-950 bg-zinc-950 p-7 text-white">
                  <div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Current plan</p><h2 className="mt-2 text-3xl font-black">Family</h2></div><Icon name="card" size={30} /></div>
                  <p className="mt-5 text-sm leading-6 text-zinc-300">4K video, spatial audio, 4 simultaneous streams and downloads on 6 devices.</p>
                  <div className="mt-8 flex items-end justify-between"><p><span className="text-3xl font-black">€17.99</span><span className="text-sm text-zinc-400"> / month</span></p><span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-zinc-950">Active</span></div>
                </article>
                <div className="border-2 border-zinc-950 bg-white p-7">
                  <h2 className="text-xl font-black">Payment & billing</h2>
                  <div className="mt-5 flex items-center gap-4 border-y border-zinc-200 py-4"><span className="grid size-11 place-items-center rounded-full bg-zinc-100"><Icon name="card" /></span><div><p className="text-sm font-bold">Visa ending in 4821</p><p className="mt-1 text-xs text-zinc-500">Expires 08/28 · Next bill 18 July</p></div></div>
                  <div className="mt-5 flex flex-wrap gap-3"><button onClick={() => setAccountNotice('Payment method update started.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Update payment</button><button onClick={() => setAccountNotice('Your latest invoice is ready to download.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Billing history</button></div>
                </div>
                <div className="border-2 border-zinc-950 bg-white p-7 lg:col-span-2">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><h2 className="text-xl font-black">Manage membership</h2><p className="mt-2 text-sm text-zinc-500">Change your plan, pause for up to three months, or cancel anytime.</p></div><div className="flex flex-wrap gap-3"><button onClick={() => setAccountNotice('Plan comparison opened.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Change plan</button><button onClick={() => setAccountNotice('Membership pause options opened.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Pause membership</button></div></div>
                </div>
              </div>
            )}

            {accountTab === 'Devices' && (
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="border-2 border-zinc-950 bg-white">
                  <div className="border-b-2 border-zinc-950 p-6"><h2 className="text-xl font-black">Active devices</h2><p className="mt-1 text-xs text-zinc-500">Review devices with access to your account.</p></div>
                  <div className="divide-y divide-zinc-200">
                    {activeDevices.map((device) => <div key={device.id} className="flex items-center gap-4 p-5"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-zinc-100"><Icon name="devices" /></span><div className="min-w-0 flex-1"><p className="font-black">{device.name}</p><p className="mt-1 text-xs text-zinc-500">{device.detail}</p></div>{device.current ? <span className="text-xs font-bold">This device</span> : <button onClick={() => { setActiveDevices((current) => current.filter((item) => item.id !== device.id)); setAccountNotice(`${device.name} was signed out.`); }} className="border border-zinc-400 px-3 py-2 text-xs font-bold">Sign out</button>}</div>)}
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="border-2 border-zinc-950 bg-white p-6"><h2 className="text-xl font-black">Downloads</h2><p className="mt-2 text-sm text-zinc-500">{downloads.length} titles · 1.8 GB used</p><div className="mt-5 h-2 overflow-hidden rounded-full bg-zinc-200"><div className="h-full w-[18%] bg-zinc-950" /></div><p className="mt-2 text-xs text-zinc-500">Up to 25 titles on 6 devices</p></div>
                  <div className="border-2 border-zinc-950 bg-white p-6"><div className="flex items-center justify-between gap-4"><div><h3 className="font-black">Wi-Fi downloads only</h3><p className="mt-1 text-xs text-zinc-500">Avoid mobile data charges.</p></div><button onClick={() => setWifiDownloads(!wifiDownloads)} className={`relative h-7 w-12 shrink-0 border-2 border-zinc-950 ${wifiDownloads ? 'bg-zinc-950' : 'bg-zinc-200'}`} aria-pressed={wifiDownloads}><span className={`absolute top-1 size-3.5 rounded-full bg-white transition-transform ${wifiDownloads ? 'translate-x-6' : 'translate-x-1'}`} /></button></div></div>
                </div>
              </div>
            )}

            {accountTab === 'Privacy' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="border-2 border-zinc-950 bg-white p-6"><div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-zinc-950 text-white"><Icon name="shield" /></span><div><h2 className="text-xl font-black">Security</h2><p className="mt-1 text-sm text-zinc-500">Protect your account and sessions.</p></div></div><div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200"><div className="flex items-center justify-between py-4"><div><p className="text-sm font-bold">Password</p><p className="mt-1 text-xs text-zinc-500">Last changed 3 months ago</p></div><button onClick={() => setAccountNotice('Password reset instructions were prepared.')} className="text-xs font-black underline">Change</button></div><div className="flex items-center justify-between py-4"><div><p className="text-sm font-bold">Two-step verification</p><p className="mt-1 text-xs text-zinc-500">Require a code on new devices.</p></div><button onClick={() => { setTwoStep(!twoStep); setAccountNotice(`Two-step verification ${twoStep ? 'disabled' : 'enabled'}.`); }} className={`relative h-7 w-12 border-2 border-zinc-950 ${twoStep ? 'bg-zinc-950' : 'bg-zinc-200'}`} aria-pressed={twoStep}><span className={`absolute top-1 size-3.5 rounded-full bg-white transition-transform ${twoStep ? 'translate-x-6' : 'translate-x-1'}`} /></button></div></div></div>
                <div className="border-2 border-zinc-950 bg-white p-6"><h2 className="text-xl font-black">Playback preferences</h2><div className="mt-5 space-y-5"><div className="flex items-center justify-between gap-4"><div><p className="text-sm font-bold">Autoplay next episode</p><p className="mt-1 text-xs text-zinc-500">Continue series without interruption.</p></div><button onClick={() => setAutoplay(!autoplay)} className={`relative h-7 w-12 shrink-0 border-2 border-zinc-950 ${autoplay ? 'bg-zinc-950' : 'bg-zinc-200'}`} aria-pressed={autoplay}><span className={`absolute top-1 size-3.5 rounded-full bg-white transition-transform ${autoplay ? 'translate-x-6' : 'translate-x-1'}`} /></button></div><div className="flex items-center justify-between gap-4"><div><p className="text-sm font-bold">Product updates</p><p className="mt-1 text-xs text-zinc-500">Occasional email about new features.</p></div><button onClick={() => setMarketing(!marketing)} className={`relative h-7 w-12 shrink-0 border-2 border-zinc-950 ${marketing ? 'bg-zinc-950' : 'bg-zinc-200'}`} aria-pressed={marketing}><span className={`absolute top-1 size-3.5 rounded-full bg-white transition-transform ${marketing ? 'translate-x-6' : 'translate-x-1'}`} /></button></div></div></div>
                <div className="border-2 border-zinc-950 bg-white p-6 lg:col-span-2"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><h2 className="text-xl font-black">Your data & viewing activity</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">Review watched titles, download a copy of your data, or clear recommendation history.</p></div><div className="flex flex-wrap gap-3"><button onClick={() => setAccountNotice('Viewing activity opened.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Viewing activity</button><button onClick={() => setAccountNotice('Your data export is being prepared.')} className="border-2 border-zinc-950 px-4 py-2.5 text-xs font-bold">Download my data</button></div></div></div>
              </div>
            )}
          </section>
        ) : detail ? (
          <section className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 lg:py-12">
            <button onClick={() => setDetail(null)} className="mb-6 flex items-center gap-2 px-3 py-2 text-sm font-bold hover:bg-zinc-200"><Icon name="back" size={18} /> Back to {section}</button>
            <div className={`relative min-h-[520px] overflow-hidden border-2 border-zinc-950 bg-gradient-to-br sm:min-h-[600px] ${detail.shade}`}>
              <div className="absolute inset-0 wire-grid-light opacity-25" />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent" />
              <div className="relative z-10 flex min-h-[520px] max-w-2xl flex-col justify-end p-6 text-white sm:min-h-[600px] sm:p-12">
                {detail.category !== 'Film' && <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">{detail.category}</p>}
                <h1 className="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-6xl lg:text-7xl">{detail.title}</h1>
                <p className="mt-4 text-sm font-semibold text-zinc-300">{detail.year} · {detail.genre} · {detail.length}</p>
                <p className="mt-6 max-w-lg text-base leading-7 text-zinc-300">{detail.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={() => requestPlayback(detail)} className="flex items-center gap-3 border-2 border-white bg-white px-6 py-3.5 text-sm font-black text-zinc-950 shadow-lg hover:border-white hover:bg-white"><Icon name="play" size={18} /> {detail.modality === 'video' ? 'Watch' : 'Listen'}</button>
                  <button onClick={() => toggleLibrary(detail.id)} className={`self-center px-3 py-2 text-xs font-bold text-zinc-300 hover:bg-white/10 hover:text-white ${library.includes(detail.id) ? 'bg-white/15 text-white' : ''}`}>{library.includes(detail.id) ? 'Saved' : 'Save to library'}</button>
                  <button onClick={() => toggleDownload(detail.id)} className={`flex items-center gap-2 self-center px-3 py-2 text-xs font-bold text-zinc-300 hover:bg-white/10 hover:text-white ${downloads.includes(detail.id) ? 'bg-white/15 text-white' : ''}`}><Icon name={downloads.includes(detail.id) ? 'check' : 'download'} size={15} /> {downloads.includes(detail.id) ? 'Downloaded' : 'Download'}</button>
                </div>
              </div>
            </div>
          </section>
        ) : listView ? (
          <section className="mx-auto max-w-[1320px] px-5 py-10 sm:px-8 lg:py-14">
            <button onClick={() => setListView('')} className="mb-6 flex items-center gap-2 px-3 py-2 text-sm font-bold hover:bg-zinc-200"><Icon name="back" size={18} /> Back</button>
            <h1 className="mb-8 text-4xl font-black tracking-[-0.05em]">{listView}</h1>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">{available.map((item) => renderCard(item, listView === 'Continue watching'))}</div>
          </section>
        ) : (
          <>
            {section === 'Home' && !query && (
              <section>
                <div className="relative min-h-[clamp(520px,82svh,860px)] overflow-hidden bg-zinc-300">
                  <div className="absolute inset-0 wire-grid opacity-50" /><div className="absolute inset-0 bg-gradient-to-r from-zinc-200 via-zinc-200/95 to-transparent" />
                  <div className="relative z-10 mx-auto flex min-h-[clamp(520px,82svh,860px)] w-full max-w-[1320px] items-end px-5 sm:px-8">
                    <div className="flex max-w-3xl flex-col justify-end py-12 sm:py-16 lg:py-20"><p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em]">Featured this week</p><h1 className="text-[clamp(3rem,8vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.065em]">{content[0].title}</h1><p className="mt-5 max-w-md text-sm leading-6 sm:text-base sm:leading-7">{content[0].description}</p><div className="mt-7 flex flex-wrap items-center gap-3"><button onClick={() => openPlayer(content[0])} className="flex items-center gap-3 border-2 border-zinc-950 bg-zinc-950 px-6 py-4 text-sm font-black text-white shadow-lg hover:bg-white hover:text-zinc-950"><Icon name="play" size={18} /> Play now</button><button onClick={() => openDetails(content[0])} className="px-4 py-3 text-sm font-bold text-zinc-600 hover:bg-zinc-200 hover:text-zinc-950">More info</button></div></div>
                  </div>
                </div>
              </section>
            )}
            <div className={`mx-auto max-w-[1320px] px-5 pb-10 sm:px-8 ${section === 'Home' && !query ? 'pt-14' : 'pt-10'}`}>
              {section !== 'Home' && (
                <div className="mb-10 border-b-2 border-zinc-950 pb-6">
                  <h1 className="text-4xl font-black tracking-[-0.05em]">{section}</h1>
                </div>
              )}
              {query ? (
                <>{renderShelf(`Search results for “${query}”`, available)}</>
              ) : available.length ? (
                <>
                  {renderShelf('Continue watching', available.filter((item) => item.progress > 20), true, section === 'Home')}
                  {section === 'My Library' && downloads.length > 0 && renderShelf('Available offline', available.filter((item) => downloads.includes(item.id)))}
                  {renderShelf('Most popular', [...available].reverse(), false, section === 'Home')}
                  {renderShelf(section === 'Podcasts' ? 'More to listen to' : section === 'My Library' ? 'Saved for later' : 'Recommended for you', available.slice(1).concat(available.slice(0, 1)), false, section === 'Home')}
                </>
              ) : (
                <div className="border-2 border-dashed border-zinc-400 py-16 text-center"><p className="font-bold">Your library is empty</p><button onClick={() => setSection('Home')} className="mt-3 text-sm underline">Browse titles</button></div>
              )}
            </div>
          </>
        )}
      </main>

      {playerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-950 text-white">
          <header className="absolute inset-x-0 top-0 z-30 flex h-16 items-center bg-gradient-to-b from-black/80 to-transparent px-5 sm:px-8">
            <button onClick={closePlayer} className="flex items-center gap-2 px-3 py-2 text-sm font-bold hover:bg-zinc-800"><Icon name="back" size={20} /> Back</button>
            <p className="ml-6 hidden text-sm font-black sm:block">{selected.title}{selected.episodes ? ` · Episode ${selectedEpisode}` : ''}</p>
            <button onClick={closePlayer} className="ml-auto grid size-9 place-items-center" aria-label="Close"><Icon name="close" size={20} /></button>
          </header>

          <div className="relative h-dvh">
            <div className="flex h-full flex-col">
              <div className={`relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br ${selected.shade}`}>
                <div className="absolute inset-0 wire-grid-light opacity-20" />
                {playbackMode === 'audio' && (
                  <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-8">
                    <div className="grid aspect-square w-[min(42vw,16rem)] place-items-center border-2 border-white/30 bg-black/20"><Icon name="volume" size={68} /></div>
                    <div className="mt-6 flex h-12 w-full items-end justify-center gap-1 sm:mt-12 sm:h-16">
                      {Array.from({ length: 48 }).map((_, index) => <span key={index} className="w-1 bg-white/50" style={{ height: `${18 + (index * 19 % 47)}px` }} />)}
                    </div>
                  </div>
                )}

                {!playing && <button onClick={togglePlayback} className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-white text-zinc-950"><Icon name="play" size={30} /></button>}
                {qualityNotice && <button onClick={() => setQualityNotice('')} role="status" aria-live="polite" className="absolute left-1/2 top-5 z-20 max-w-lg -translate-x-1/2 border border-white/30 bg-black/85 px-4 py-3 text-left text-xs font-semibold leading-5 shadow-xl">{qualityNotice}<span className="ml-3 text-zinc-400">Dismiss</span></button>}
                {captionsVisible && <div aria-live="polite" className={`absolute bottom-32 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 bg-black/90 px-5 py-2 text-center font-semibold sm:bottom-20 ${captionSize === 'Small' ? 'text-xs' : captionSize === 'Large' ? 'text-lg' : 'text-sm'}`}>{subtitleCopy[subtitleLanguage]}</div>}
                {contextCaptions && <span className="absolute left-5 top-5 bg-white px-3 py-2 text-[10px] font-black uppercase text-zinc-950">Subtitles enabled automatically</span>}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-5 pt-20 sm:px-8">
                  <div className="mb-4 h-1.5 cursor-pointer bg-white/30" onClick={seekPlayback}><div className="h-full bg-white" style={{ width: `${position}%` }} /></div>
                  <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-5">
                    <button onClick={togglePlayback} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} size={22} /></button>
                    <div className="flex items-center gap-2">
                      <button onClick={toggleMuted} className={muted ? 'opacity-40' : ''} aria-label={muted ? 'Unmute' : 'Mute'}><Icon name="volume" size={21} /></button>
                      <input aria-label="Volume" type="range" min="0" max="100" value={muted ? 0 : volume} onChange={(event) => changeVolume(Number(event.target.value))} className="h-1 w-16 accent-white sm:w-24" />
                    </div>
                    <span className="hidden text-xs font-semibold sm:inline">24:18 / {selected.modality === 'video' ? '2:14:00' : '42:00'}</span>
                    <div className="ml-0 flex w-full items-center justify-end gap-2 sm:ml-auto sm:w-auto sm:gap-4">
                      {selected.episodes && <button onClick={() => setEpisodePicker(selected)} className="border border-white/40 px-3 py-1.5 text-[10px] font-bold uppercase">Episodes</button>}
                      {selected.episodes && <button onClick={playNextEpisode} disabled={selectedEpisode >= selected.episodes} className="flex items-center gap-2 border border-white/40 px-3 py-1.5 text-[10px] font-bold uppercase disabled:cursor-not-allowed disabled:opacity-30" aria-label="Play next episode"><Icon name="next" size={15} /> Next</button>}
                      {playbackMode === 'video' && <button onClick={() => { setAccessibilityOpen(!accessibilityOpen); setSettingsOpen(false); }} className={`grid size-9 place-items-center ${accessibilityOpen || captionsVisible ? 'bg-white text-zinc-950' : 'bg-white/10 hover:bg-white/20'}`} aria-label="Subtitle and accessibility settings"><Icon name="captions" size={22} /></button>}
                      <button onClick={() => { setSettingsOpen(!settingsOpen); setAccessibilityOpen(false); }} className={`grid size-9 place-items-center bg-white/10 hover:bg-white/20 ${settingsOpen ? 'bg-white text-zinc-950' : ''}`} aria-label="Playback settings"><Icon name="sliders" size={21} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {settingsOpen && (
              <aside role="dialog" aria-label="Playback settings" className="fixed bottom-20 right-3 z-40 max-h-[calc(100vh-96px)] w-[calc(100vw-24px)] max-w-[360px] overflow-y-auto border border-zinc-600 bg-[#181818] shadow-2xl sm:right-6">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-700 bg-[#181818] px-4 py-3"><div><h2 className="font-black">Playback settings</h2><p className="mt-0.5 text-[11px] text-zinc-500">Changes apply right away</p></div><button onClick={() => setSettingsOpen(false)} className="grid size-8 place-items-center rounded-full bg-zinc-800" aria-label="Close settings"><Icon name="close" size={17} /></button></div>
                <div className="space-y-5 p-4">
                  {playbackMode === 'video' && (
                    <>
                      <section>
                        <h3 className="mb-2 text-xs font-bold text-zinc-300">Video quality</h3>
                        <div className="grid grid-cols-2 gap-2">
                          <button onClick={() => changeAutomatic(true)} className={`h-10 border px-3 text-xs font-bold ${automatic ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>Automatic</button>
                          <button onClick={() => changeAutomatic(false)} className={`h-10 border px-3 text-xs font-bold ${!automatic ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>Choose myself</button>
                        </div>
                        <p className="mt-2 text-[11px] leading-4 text-zinc-500">{automatic ? 'Adjusts quality as your connection changes.' : 'Your chosen resolution stays fixed.'}</p>
                        {automatic && (
                          <label className="mt-3 block">
                            <span className="mb-1.5 block text-[11px] text-zinc-500">Mode</span>
                            <select value={quality} onChange={(event) => changeQuality(event.target.value as Quality)} className="h-10 w-full border border-zinc-600 bg-zinc-900 px-3 text-xs font-bold outline-none">
                              <option value="best">Best quality</option>
                              <option value="save-data">Data saver</option>
                            </select>
                          </label>
                        )}
                      </section>

                      {!automatic && (
                        <section>
                          <h3 className="mb-2 text-xs font-bold text-zinc-300">Resolution</h3>
                          <div className="grid grid-cols-3 gap-2">
                            {['1080p', '720p', '360p'].map((option) => <button key={option} onClick={() => changeResolution(option)} className={`h-10 border px-2 text-xs font-bold ${resolution === option ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>{option}</button>)}
                          </div>
                        </section>
                      )}
                    </>
                  )}

                  {playbackMode === 'audio' && (
                    <section>
                      <h3 className="mb-2 text-xs font-bold text-zinc-300">Quality mode</h3>
                      <select value={quality} onChange={(event) => changeQuality(event.target.value as Quality)} className="h-10 w-full border border-zinc-600 bg-zinc-900 px-3 text-xs font-bold outline-none">
                        <option value="best">Best quality</option>
                        <option value="save-data">Data saver</option>
                      </select>
                    </section>
                  )}

                  <div className="flex items-center justify-between border border-zinc-700 bg-zinc-900 p-3">
                    <p className="text-xs font-bold">Estimated data usage</p>
                    <span className="text-lg font-black text-white">≈ {estimatedMegabytes >= 1000 ? `${(estimatedMegabytes / 1000).toFixed(1)} GB` : `${estimatedMegabytes} MB`}</span>
                  </div>

                  {selected.category === 'Podcast' && (
                    <section className="border-t border-zinc-700 pt-5">
                      <h3 className="mb-3 text-xs font-bold text-zinc-300">Podcast playback</h3>
                      <label className="block">
                        <span className="mb-1.5 block text-[11px] text-zinc-500">Audio language</span>
                        <select value={audioTrack} onChange={(event) => { setAudioTrack(event.target.value); setQualityNotice(`Audio changed to ${event.target.value}.`); }} className="h-10 w-full border border-zinc-600 bg-zinc-900 px-3 text-xs font-bold outline-none">
                          <option>English</option><option>Português</option><option>Español</option><option>Français</option>
                        </select>
                      </label>
                      <div className="mt-3">
                        <span className="mb-1.5 block text-[11px] text-zinc-500">Playback speed</span>
                        <div className="grid grid-cols-5 gap-1">
                          {['0.75×', '1×', '1.25×', '1.5×', '2×'].map((speed) => <button key={speed} onClick={() => { setPlaybackSpeed(speed); setQualityNotice(`Playback speed changed to ${speed}.`); sendStreamCommand('speed', { contentId: selected.id, speed }); }} className={`h-10 border text-xs font-bold ${playbackSpeed === speed ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>{speed}</button>)}
                        </div>
                      </div>
                    </section>
                  )}
                </div>
              </aside>
            )}

            {accessibilityOpen && playbackMode === 'video' && (
              <aside role="dialog" aria-label="Language and accessibility" className="fixed bottom-20 right-14 z-40 max-h-[calc(100vh-96px)] w-[calc(100vw-24px)] max-w-[360px] overflow-y-auto border border-zinc-600 bg-[#181818] shadow-2xl sm:right-20">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-700 bg-[#181818] px-4 py-3"><h2 className="font-black">Language & accessibility</h2><button onClick={() => setAccessibilityOpen(false)} className="grid size-8 place-items-center bg-zinc-800" aria-label="Close language and accessibility"><Icon name="close" size={17} /></button></div>
                <div className="space-y-5 p-4">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] text-zinc-500">Audio language</span>
                    <select value={audioTrack} onChange={(event) => { setAudioTrack(event.target.value); setQualityNotice(`Audio changed to ${event.target.value}.`); }} className="h-10 w-full border border-zinc-600 bg-zinc-900 px-3 text-xs font-bold outline-none">
                      <option>English</option><option>Português</option><option>Español</option><option>Français</option><option>English · Audio description</option>
                    </select>
                  </label>
                  <section>
                    <h3 className="mb-2 text-xs font-bold text-zinc-300">Subtitles</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => { if (captions) toggleCaptions(); }} className={`h-10 border text-xs font-bold ${!captions ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>Off</button>
                      <button onClick={() => { if (!captions) toggleCaptions(); }} className={`h-10 border text-xs font-bold ${captions ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>On</button>
                    </div>
                  </section>
                  {captions && (
                    <>
                      <label className="block">
                        <span className="mb-1.5 block text-[11px] text-zinc-500">Subtitle language</span>
                        <select value={subtitleLanguage} onChange={(event) => { setSubtitleLanguage(event.target.value); setQualityNotice(`Subtitles changed to ${event.target.value}.`); }} className="h-10 w-full border border-zinc-600 bg-zinc-900 px-3 text-xs font-bold outline-none">
                          <option>English</option><option>Português</option><option>Español</option><option>Français</option>
                        </select>
                      </label>
                      <div>
                        <span className="mb-1.5 block text-[11px] text-zinc-500">Subtitle size</span>
                        <div className="grid grid-cols-3 gap-2">
                          {['Small', 'Medium', 'Large'].map((size) => <button key={size} onClick={() => setCaptionSize(size)} className={`h-10 border text-xs font-bold ${captionSize === size ? 'border-white bg-white text-zinc-950' : 'border-zinc-700'}`}>{size}</button>)}
                        </div>
                      </div>
                    </>
                  )}
                  <section className="border-t border-zinc-700 pt-5">
                    <div className="flex items-start justify-between gap-4">
                      <div><h3 className="text-sm font-bold">Subtitles in noisy places</h3><p className="mt-1 text-[11px] leading-4 text-zinc-500">Turn subtitles on when it’s hard to hear.</p></div>
                      <button onClick={() => setAutoCaptions(!autoCaptions)} className={`relative h-6 w-11 shrink-0 rounded-full border border-zinc-500 ${autoCaptions ? 'bg-white' : 'bg-zinc-700'}`} aria-label="Toggle automatic subtitles"><span className={`absolute top-[3px] size-4 rounded-full bg-zinc-950 transition-transform ${autoCaptions ? 'translate-x-5' : 'translate-x-1'}`} /></button>
                    </div>
                    {autoCaptions && <button onClick={monitoring ? stopNoiseDetection : startNoiseDetection} className="mt-3 flex h-10 w-full items-center justify-center gap-2 border border-zinc-600 text-xs font-bold"><Icon name="volume" size={15} /> {monitoring ? `Listening · ${ambientLevel}%` : 'Check background noise'}</button>}
                  </section>
                </div>
              </aside>
            )}
          </div>
        </div>
      )}

      {episodePicker && (
        <div className="fixed inset-0 z-[60] bg-black/55">
          <button className="absolute inset-0 h-full w-full cursor-default" onClick={() => setEpisodePicker(null)} aria-label="Close episode list" />
          <section role="dialog" aria-modal="true" aria-label={`Choose an episode of ${episodePicker.title}`} className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto border-t-2 border-zinc-950 bg-[#f3f3f1] p-5 text-zinc-950 shadow-2xl sm:p-7">
            <div className="mx-auto max-w-[1320px]">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">{episodePicker.title}</p>
                  <h2 className="mt-1 text-2xl font-black">Choose an episode</h2>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  {episodePicker.category === 'Series' && <select className="border-2 border-zinc-950 bg-white px-3 py-2 text-xs font-bold" aria-label="Select season"><option>Season 1</option></select>}
                <button onClick={() => setEpisodePicker(null)} className="grid size-9 place-items-center rounded-full bg-zinc-950 text-white hover:bg-zinc-700" aria-label="Close"><Icon name="close" size={17} /></button>
                </div>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {Array.from({ length: episodePicker.episodes ?? 0 }).map((_, index) => {
                  const episode = index + 1;
                  const active = selected.id === episodePicker.id && selectedEpisode === episode;
                  return (
                    <button key={episode} onClick={() => openPlayer(episodePicker, episode)} className={`w-[78vw] max-w-56 shrink-0 rounded-none border-2 p-3 text-left ${active ? 'border-zinc-950 bg-zinc-200' : 'border-zinc-300 bg-white hover:border-zinc-950'}`}>
                      <span className={`block aspect-video w-full border-2 border-zinc-950 bg-gradient-to-br ${episodePicker.shade}`} />
                      <span className="mt-3 block text-[10px] font-bold uppercase tracking-wider text-zinc-500">Episode {episode} · {episodePicker.modality === 'video' ? 42 + episode : 24 + episode} min</span>
                      <span className="mt-1 block truncate text-sm font-black">{episode === 1 ? 'The Beginning' : episode === 2 ? 'Crossing Lines' : `Chapter ${episode}`}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
