import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Bookmark,
  Box,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileText,
  Heart,
  Image as ImageIcon,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { MEDIA_TYPES, STARTER_WORKS } from './data.js';

const TYPE_ICONS = {
  image: ImageIcon,
  video: Video,
  audio: AudioLines,
  '3d': Box,
  text: FileText,
  code: Code2,
};

const TYPE_NAMES = {
  image: '图像',
  video: '影像',
  audio: '声音',
  '3d': '3D',
  text: '文字',
  code: '代码',
};

const SCENE_WORDS = {
  silence: ['AFTER / IMAGE 001', 'SILENCE HAS A SHAPE'],
  collision: ['MOTION STUDY 04', 'A QUIET COLLISION'],
  silt: ['FIELD NOTES / 01', 'SILT — 02:41'],
  halo: ['OBJECT / 04', 'HALO IN LOW ORBIT'],
  garden: ['FRAGMENT / 008', 'AFTER THE LAST GARDEN'],
  orbit: ['GENERATIVE STUDY', 'ORBIT / CANVAS'],
  ruin: ['STILL IMAGE / 014', 'SOFT RUIN'],
  signal: ['TRANSMISSION / 0007', 'SIGNAL FROM NOWHERE'],
  moonroom: ['MOVING IMAGE / 019', 'A ROOM FOR THE MOON'],
  moss: ['MATERIAL STUDY / 03', 'MOSS / MATTER'],
  becoming: ['FIELD LETTER / 012', 'NOTES ON BECOMING'],
  tidal: ['TYPE EXPERIMENT', 'TIDAL / VARIABLE'],
  submitted: ['COMMUNITY / NEW', 'JUST ADDED'],
};

function storageRead(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function storageReadArray(key) {
  const value = storageRead(key, []);
  return Array.isArray(value) ? value : [];
}

function storageWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function TypeIcon({ type, size = 14, ...props }) {
  const Icon = TYPE_ICONS[type] || Sparkles;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" {...props} />;
}

function ArtworkVisual({ work, large = false, moving = false }) {
  const safeUrl = typeof work.mediaUrl === 'string' && /^https?:\/\//i.test(work.mediaUrl) ? work.mediaUrl : '';

  if (safeUrl && work.type === 'image') {
    return <div className={`artwork-visual uploaded-visual${large ? ' is-large' : ''}`}><img src={safeUrl} alt={work.title} /></div>;
  }
  if (safeUrl && work.type === 'video' && large) {
    return <div className={`artwork-visual uploaded-visual${large ? ' is-large' : ''}`}><video src={safeUrl} controls playsInline preload="metadata" /></div>;
  }
  if (safeUrl && work.type === 'audio' && large) {
    return <div className={`artwork-visual uploaded-visual audio-upload${large ? ' is-large' : ''}`}><AudioLines size={42} /><audio src={safeUrl} controls preload="metadata" /></div>;
  }

  const [eyebrow, title] = SCENE_WORDS[work.variant] || SCENE_WORDS.submitted;
  const isVisual = work.type === 'image' || work.type === 'video';

  return (
    <div className={`artwork-visual scene-${work.variant || 'submitted'} type-${work.type}${large ? ' is-large' : ''}${moving ? ' is-moving' : ''}`}>
      <div className="art-noise" />
      <div className="art-topline">
        <span>{eyebrow}</span>
        <span className="art-type-mark"><TypeIcon type={work.type} size={13} /></span>
      </div>

      {isVisual && (
        <div className="image-composition" aria-hidden="true">
          <div className="composition-halo" />
          <div className="composition-core" />
          <div className="composition-shadow" />
          <span className="composition-star star-a">✳</span>
          <span className="composition-star star-b">✳</span>
          <span className="composition-caption">{title}</span>
          {work.type === 'video' && <span className="composition-play"><Play size={16} fill="currentColor" /></span>}
        </div>
      )}

      {work.type === 'audio' && (
        <div className="audio-composition" aria-hidden="true">
          <div className="audio-orb"><span /><span /><span /></div>
          <div className="audio-wave">
            {Array.from({ length: 37 }, (_, index) => (
              <i key={index} style={{ '--bar': `${14 + ((index * 19 + 7) % 73)}%`, '--delay': `${(index % 9) * -0.13}s` }} />
            ))}
          </div>
          <span className="audio-scene-title">{title}</span>
          <span className="audio-duration">{work.duration || '01:24'} / STEREO</span>
        </div>
      )}

      {work.type === '3d' && (
        <div className="three-composition" aria-hidden="true">
          <div className="three-grid" />
          <div className="three-orbit orbit-one" />
          <div className="three-orbit orbit-two" />
          <div className="three-object"><span /></div>
          <div className="three-floor" />
          <span className="three-caption">{title}</span>
          <span className="three-coordinate">X 04.8 &nbsp; Y 12.0</span>
        </div>
      )}

      {work.type === 'text' && (
        <div className="text-composition">
          <span className="text-index">{work.variant === 'garden' ? 'A SMALL FUTURE / 08' : 'NOTES FROM THE EDGE / 02'}</span>
          <p>{work.excerpt?.split('\n\n')[0] || work.description}</p>
          <span className="text-rule" />
          <span className="text-byline">A GENERATED FRAGMENT — {work.creator.toUpperCase()}</span>
        </div>
      )}

      {work.type === 'code' && (
        <div className="code-composition" aria-hidden="true">
          <div className="code-window-bar"><i /><i /><i /><span>{work.language || 'GENERATIVE / JSX'}</span></div>
          <pre><code><span className="code-purple">const</span> orbit = {'{'}{ '\n' }  <span className="code-green">gravity</span>: <span className="code-number">0.42</span>,{ '\n' }  <span className="code-green">bodies</span>: <span className="code-number">108</span>,{ '\n' }  <span className="code-green">mood</span>: <span className="code-pink">"soft chaos"</span>{ '\n'}{'}'};{ '\n\n'}<span className="code-purple">return</span> <span className="code-yellow">render</span>(orbit);</code></pre>
          <span className="code-stamp">{title}</span>
        </div>
      )}

      <div className="art-bottomline">
        <span>AFTR / ARCHIVE</span>
        <span>NO. {String(Number(work.id?.replace(/\D/g, '') || 1)).padStart(3, '0')}</span>
      </div>
    </div>
  );
}

function WorkCard({ work, saved, liked, onOpen, onSave, onLike, style }) {
  return (
    <article className={`work-card work-${work.type}`} style={style}>
      <button className="card-art-button" onClick={onOpen} aria-label={`查看作品：${work.title}`}>
        <ArtworkVisual work={work} />
        <span className="card-open-cue"><ArrowUpRight size={16} /></span>
      </button>
      <div className="work-card-info">
        <div className="work-card-heading">
          <div className="work-title-wrap">
            <span className="work-kind"><TypeIcon type={work.type} size={12} />{TYPE_NAMES[work.type]}</span>
            <h3>{work.title}</h3>
          </div>
          <button className={`bookmark-button${saved ? ' is-active' : ''}`} onClick={onSave} aria-label={saved ? '取消收藏' : '收藏作品'} title={saved ? '取消收藏' : '收藏作品'}>
            <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="work-card-meta">
          <button className="creator-link" onClick={onOpen}><span className="creator-avatar">{work.creator.slice(0, 1).toUpperCase()}</span>{work.creator}</button>
          <span className="meta-separator">/</span>
          <span className="model-name">{work.model.split(' · ')[0]}</span>
          <button className={`like-button${liked ? ' is-liked' : ''}`} onClick={onLike} aria-label={liked ? '取消喜欢' : '喜欢作品'}>
            <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
            <span>{(work.likes || 0) + (liked ? 1 : 0)}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <div className="hero-art-grid" />
      <div className="hero-art-orbit hero-art-orbit-a" />
      <div className="hero-art-orbit hero-art-orbit-b" />
      <div className="hero-art-orbit hero-art-orbit-c" />
      <div className="hero-art-core"><span /></div>
      <div className="hero-art-spark spark-one">✳</div>
      <div className="hero-art-spark spark-two">✳</div>
      <div className="hero-art-caption"><span>GENERATIVE OBJECT / Nº 001</span><strong>THE IN-BETWEEN</strong></div>
      <div className="hero-art-corner">01<br />∞</div>
      <div className="hero-art-index"><span>STUDY / 01</span><span>26° 08′ 31″ N</span></div>
    </div>
  );
}

function DetailDialog({ work, saved, liked, onClose, onSave, onLike, onRemix, notify }) {
  const [moving, setMoving] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioContextRef = useRef(null);

  useEffect(() => () => {
    const context = audioContextRef.current;
    if (context && context.state !== 'closed') context.close().catch(() => {});
  }, []);

  const toggleSound = async () => {
    if (audioContextRef.current) {
      await audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
      setAudioPlaying(false);
      return;
    }
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return notify('当前浏览器不支持声音演示');
      const context = new AudioContextClass();
      const master = context.createGain();
      const filter = context.createBiquadFilter();
      const low = context.createOscillator();
      const high = context.createOscillator();
      master.gain.value = 0.035;
      filter.type = 'lowpass';
      filter.frequency.value = 460;
      low.type = 'sine';
      low.frequency.value = 110;
      high.type = 'triangle';
      high.frequency.value = 164.81;
      high.detune.value = -7;
      low.connect(filter);
      high.connect(filter);
      filter.connect(master);
      master.connect(context.destination);
      await context.resume();
      low.start();
      high.start();
      audioContextRef.current = context;
      setAudioPlaying(true);
    } catch {
      notify('无法启动声音演示');
    }
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(work.prompt || '');
      notify('Prompt 已复制');
    } catch {
      notify('复制失败，请手动选择 Prompt');
    }
  };

  const TypeIconComponent = TYPE_ICONS[work.type] || Sparkles;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-dialog-top">
          <div className="detail-kicker"><span className="status-dot" />作品档案 / {String(Number(work.id?.replace(/\D/g, '') || 1)).padStart(3, '0')}</div>
          <button className="icon-button dialog-close" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </div>
        <div className="detail-content">
          <div className="detail-media-column">
            <ArtworkVisual work={work} large moving={moving} />
            {work.type === 'video' && !work.mediaUrl && (
              <button className={`media-demo-control${moving ? ' is-active' : ''}`} onClick={() => setMoving(!moving)}>
                {moving ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                {moving ? '暂停动态概念预览' : '播放动态概念预览'}
              </button>
            )}
            {work.type === 'audio' && !work.mediaUrl && (
              <button className={`media-demo-control${audioPlaying ? ' is-active' : ''}`} onClick={toggleSound}>
                {audioPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                {audioPlaying ? '停止合成声景' : '试听合成声景演示'}
              </button>
            )}
            <p className="preview-note">{work.mediaUrl ? '外部媒体预览' : '概念展品预览 · 首版示例内容'}</p>
          </div>
          <div className="detail-info-column">
            <div className="detail-type"><TypeIconComponent size={14} />{TYPE_NAMES[work.type]}<span>·</span>{work.date || '刚刚加入'}</div>
            <h2 id="detail-title" data-dialog-initial-focus tabIndex={-1}>{work.title}</h2>
            <p className="detail-description">{work.description}</p>
            <button className="detail-creator" onClick={() => notify(`${work.creator} 的创作者主页即将开放`)}>
              <span className="creator-avatar creator-avatar-large">{work.creator.slice(0, 1).toUpperCase()}</span>
              <span><strong>{work.creator}</strong><small>{work.handle || '@new.creator'}</small></span>
              <ArrowUpRight size={16} />
            </button>

            <div className="detail-meta-grid">
              <div><span>生成模型</span><strong>{work.model}</strong></div>
              <div><span>创作类型</span><strong>{TYPE_NAMES[work.type]} / AI assisted</strong></div>
            </div>

            <div className="prompt-block">
              <div className="prompt-heading"><span>原始 Prompt</span><button onClick={copyPrompt}><Copy size={13} />复制</button></div>
              <p>{work.prompt || '创作者尚未添加 Prompt。'}</p>
            </div>

            <div className="detail-tags">{(work.tags || []).map((tag) => <span key={tag}>#{tag}</span>)}</div>

            <div className="detail-actions">
              <button className={`detail-action${liked ? ' is-liked' : ''}`} onClick={onLike}><Heart size={16} fill={liked ? 'currentColor' : 'none'} />{(work.likes || 0) + (liked ? 1 : 0)}</button>
              <button className={`detail-action${saved ? ' is-saved' : ''}`} onClick={onSave}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />{saved ? '已收藏' : '收藏'}</button>
              <button className="remix-button" onClick={() => onRemix(work)}><Sparkles size={15} />基于此创作<ArrowRight size={15} /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SubmitDialog({ draft, setDraft, onClose, onSubmit }) {
  const update = (key) => (event) => setDraft((current) => ({ ...current, [key]: event.target.value }));
  return (
    <div className="dialog-backdrop submit-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="submit-dialog" role="dialog" aria-modal="true" aria-labelledby="submit-title">
        <div className="submit-heading">
          <div><span className="eyebrow">ADD TO THE ARCHIVE / 001</span><h2 id="submit-title">把你的作品放进来。</h2></div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </div>
        <form onSubmit={onSubmit} className="submit-form">
          <label>作品名称<input data-dialog-initial-focus required maxLength={72} value={draft.title} onChange={update('title')} placeholder="给它一个名字" /></label>
          <div className="form-row">
            <label>作品类型<select required value={draft.type} onChange={update('type')}>{MEDIA_TYPES.filter((type) => type.id !== 'all').map((type) => <option value={type.id} key={type.id}>{type.label}</option>)}</select></label>
            <label>创作者<input required maxLength={36} value={draft.creator} onChange={update('creator')} placeholder="你的名字" /></label>
          </div>
          <label>使用模型<input required maxLength={60} value={draft.model} onChange={update('model')} placeholder="例如 Midjourney v7 / Suno" /></label>
          <label>作品介绍<textarea maxLength={260} rows={2} value={draft.description} onChange={update('description')} placeholder="这件作品想表达什么？" /></label>
          <label>创作 Prompt<textarea required maxLength={800} rows={3} value={draft.prompt} onChange={update('prompt')} placeholder="分享生成作品时使用的提示词" /></label>
          <label>媒体链接 <span className="optional-label">选填，支持公开的 https 图片 / 视频 / 音频地址</span><input type="url" value={draft.mediaUrl} onChange={update('mediaUrl')} placeholder="https://..." /></label>
          <div className="submit-note"><Sparkles size={15} />当前预览版会把作品保存在此浏览器。媒体文件请使用公开链接；云端账号与上传将在下一阶段接入。</div>
          <button className="submit-button" type="submit"><Send size={15} />发布到本地作品集<ArrowRight size={16} /></button>
        </form>
      </section>
    </div>
  );
}

function App() {
  const [customWorks, setCustomWorks] = useState(() => storageReadArray('aftr-custom-works'));
  const [savedIds, setSavedIds] = useState(() => storageReadArray('aftr-saved-ids').filter((id) => typeof id === 'string'));
  const [likedIds, setLikedIds] = useState(() => storageReadArray('aftr-liked-ids').filter((id) => typeof id === 'string'));
  const [activeType, setActiveType] = useState('all');
  const [activeView, setActiveView] = useState('discover');
  const [sortMode, setSortMode] = useState('featured');
  const [query, setQuery] = useState('');
  const [selectedWork, setSelectedWork] = useState(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState({ title: '', type: 'image', creator: '', model: '', description: '', prompt: '', mediaUrl: '' });
  const searchRef = useRef(null);
  const dialogReturnFocusRef = useRef(null);
  const works = useMemo(() => [...customWorks, ...STARTER_WORKS], [customWorks]);

  useEffect(() => {
    if (!selectedWork && !submitOpen) return undefined;
    const dialog = document.querySelector('.detail-dialog, .submit-dialog');
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusInitial = () => {
      const target = dialog?.querySelector('[data-dialog-initial-focus]') || dialog?.querySelector(focusableSelector) || dialog;
      target?.focus({ preventScroll: true });
    };
    focusInitial();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setSelectedWork(null);
        setSubmitOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll(focusableSelector)].filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    document.body.classList.add('has-dialog-open');
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('has-dialog-open');
      if (!document.querySelector('.detail-dialog, .submit-dialog')) {
        const returnFocus = dialogReturnFocusRef.current;
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
        dialogReturnFocusRef.current = null;
      }
    };
  }, [selectedWork, submitOpen]);

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', handleSearchShortcut);
    return () => document.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const filteredWorks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let result = works.filter((work) => {
      const matchesType = activeType === 'all' || work.type === activeType;
      const matchesView = activeView !== 'saved' || savedIds.includes(work.id);
      const searchable = [work.title, work.creator, work.model, work.description, work.prompt, ...(work.tags || [])].join(' ').toLowerCase();
      return matchesType && matchesView && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
    if (activeView === 'popular' || sortMode === 'popular') result = [...result].sort((a, b) => b.likes - a.likes);
    else if (sortMode === 'latest') result = [...result].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    else result = [...result].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || String(b.date || '').localeCompare(String(a.date || '')));
    return result;
  }, [works, activeType, activeView, savedIds, query, sortMode]);

  const notify = (message) => setNotice(message);
  const toggleSaved = (id) => {
    const next = savedIds.includes(id) ? savedIds.filter((item) => item !== id) : [id, ...savedIds];
    setSavedIds(next);
    if (!storageWrite('aftr-saved-ids', next)) notify('收藏只在当前页面生效；浏览器存储不可用，刷新后不会保留。');
  };
  const toggleLiked = (id) => {
    const next = likedIds.includes(id) ? likedIds.filter((item) => item !== id) : [id, ...likedIds];
    setLikedIds(next);
    if (!storageWrite('aftr-liked-ids', next)) notify('喜欢只在当前页面生效；浏览器存储不可用，刷新后不会保留。');
  };

  const chooseView = (view) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const openWork = (work) => {
    if (!selectedWork && !submitOpen) {
      dialogReturnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setSelectedWork(work);
  };

  const openSubmit = (work = null) => {
    if (!selectedWork && !submitOpen) {
      dialogReturnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setDraft({
      title: work ? `Remix — ${work.title}` : '',
      type: work?.type || 'image',
      creator: '',
      model: work?.model || '',
      description: work ? `灵感来自「${work.title}」` : '',
      prompt: work?.prompt || '',
      mediaUrl: '',
    });
    setSelectedWork(null);
    setSubmitOpen(true);
  };

  const publishWork = (event) => {
    event.preventDefault();
    const newWork = {
      ...draft,
      id: `community-${Date.now()}`,
      handle: '@new.creator',
      variant: 'submitted',
      likes: 0,
      featured: false,
      date: new Date().toISOString().slice(0, 10),
      tags: ['社区投稿', TYPE_NAMES[draft.type]],
    };
    const nextWorks = [newWork, ...customWorks];
    const persisted = storageWrite('aftr-custom-works', nextWorks);
    setCustomWorks(nextWorks);
    setActiveType('all');
    setActiveView('discover');
    setSortMode('latest');
    setQuery('');
    setSubmitOpen(false);
    setNotice(persisted
      ? '作品已加入此浏览器的作品集'
      : '作品已临时加入当前页面；浏览器存储不可用，刷新后不会保留。');
  };

  const cycleSort = () => setSortMode((current) => current === 'featured' ? 'latest' : current === 'latest' ? 'popular' : 'featured');
  const sortLabel = sortMode === 'featured' ? '精选排序' : sortMode === 'latest' ? '最新发布' : '最多喜欢';

  return (
    <div className="app-shell">
      <header className="site-header">
        <a href="#top" className="brand-lockup" aria-label="AFTR 首页" onClick={() => chooseView('discover')}>
          <span className="brand-mark"><i /><i /><i /></span>
          <span className="brand-word">AFTR<span className="brand-period">.</span><small>AI CREATIVE ARCHIVE</small></span>
        </a>
        <button className="mobile-menu-toggle icon-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="打开导航"><Menu size={20} /></button>
        <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="主导航">
          <button className={activeView === 'discover' ? 'active' : ''} onClick={() => chooseView('discover')}><span>01</span>发现</button>
          <button className={activeView === 'popular' ? 'active' : ''} onClick={() => chooseView('popular')}><span>02</span>趋势</button>
          <button className={activeView === 'saved' ? 'active' : ''} onClick={() => chooseView('saved')}><span>03</span>我的收藏{savedIds.length > 0 && <b className="nav-count">{savedIds.length}</b>}</button>
        </nav>
        <div className="header-actions">
          <button className="header-search" onClick={() => searchRef.current?.focus()} aria-label="搜索作品"><Search size={17} /><span>搜索作品</span><kbd>/</kbd></button>
          <button className="header-submit" onClick={() => openSubmit()}><Plus size={16} /><span>提交作品</span></button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-overline"><span className="live-pulse" />MULTIMODAL ART ARCHIVE <span className="overline-divider">/</span> VOL. 01</div>
            <h1>机器在造物，<br /><em>人类在发现。</em></h1>
            <p className="hero-description">图像、影像、声音、文字、3D 与代码。<br />一座持续生长的 AI 创作档案馆。</p>
            <div className="hero-cta-row">
              <a className="hero-primary" href="#archive" onClick={() => chooseView('discover')}>进入档案馆<ArrowRight size={16} /></a>
              <button className="hero-secondary" onClick={() => openSubmit()}><Plus size={15} />提交你的作品</button>
            </div>
            <div className="hero-stats">
              <div><strong>{String(works.length).padStart(2, '0')}</strong><span>件展品</span></div>
              <div><strong>06</strong><span>种媒介</span></div>
              <div><strong>∞</strong><span>种可能</span></div>
              <span className="stats-note">持续更新中 <span>↗</span></span>
            </div>
          </div>
          <div className="hero-art-wrap"><HeroArtwork /></div>
          <div className="hero-side-note"><span>CURATED BY PEOPLE</span><i /></div>
        </section>

        <section className="medium-strip" aria-label="作品类型">
          <div className="medium-strip-label">EXPLORE BY MEDIUM</div>
          <div className="medium-list">
            {MEDIA_TYPES.filter((type) => type.id !== 'all').map((type, index) => {
              const Icon = TYPE_ICONS[type.id];
              return <button key={type.id} onClick={() => { setActiveType(type.id); setActiveView('discover'); document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' }); }}><Icon size={15} strokeWidth={1.6} /><span>{type.label}</span><small>0{index + 1}</small></button>;
            })}
          </div>
          <span className="medium-strip-end">SCROLL TO EXPLORE ↓</span>
        </section>

        <section className="archive-section" id="archive">
          <div className="section-topline"><span>THE ARCHIVE</span><span className="section-topline-center">AN OPEN COLLECTION OF HUMAN + MACHINE IMAGINATION</span><span>INDEX / 001 — 0{works.length}</span></div>
          <div className="archive-heading-row">
            <div><h2>{activeView === 'saved' ? '你的收藏' : activeView === 'popular' ? '正在发生' : '灵感档案'}</h2><p>{activeView === 'saved' ? '留住那些想再次遇见的作品。' : activeView === 'popular' ? '此刻被最多人喜欢的作品。' : '来自不同媒介、模型与想象的作品。'}</p></div>
            <div className="archive-tools">
              <label className="archive-search"><Search size={16} /><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索作品、模型、创作者…" aria-label="搜索作品、模型、创作者" /><kbd>/</kbd>{query && <button onClick={() => setQuery('')} aria-label="清空搜索"><X size={14} /></button>}</label>
              <button className="sort-button" onClick={cycleSort} title="切换排序方式"><ArrowDownUp size={15} /><span>{sortLabel}</span><ChevronDown size={13} /></button>
            </div>
          </div>

          <div className="filter-row">
            <div className="type-filters" role="tablist" aria-label="按作品类型筛选">
              {MEDIA_TYPES.map((type) => {
                const Icon = TYPE_ICONS[type.id];
                return <button key={type.id} role="tab" aria-selected={activeType === type.id} className={activeType === type.id ? 'active' : ''} onClick={() => setActiveType(type.id)}>{Icon && <Icon size={14} />}<span>{type.label}</span></button>;
              })}
            </div>
            <div className="result-count"><span className="result-dot" />显示 <strong>{filteredWorks.length}</strong> 件作品</div>
          </div>

          {filteredWorks.length ? (
            <div className="works-masonry">
              {filteredWorks.map((work, index) => <WorkCard key={work.id} work={work} saved={savedIds.includes(work.id)} liked={likedIds.includes(work.id)} onOpen={() => openWork(work)} onSave={() => toggleSaved(work.id)} onLike={() => toggleLiked(work.id)} style={{ '--item-index': index }} />)}
            </div>
          ) : (
            <div className="empty-state"><div className="empty-symbol"><Sparkles size={22} /></div><h3>{activeView === 'saved' ? '这里还空着。' : '没有找到这件作品。'}</h3><p>{activeView === 'saved' ? '收藏喜欢的作品，它们会在这里等你。' : '换个关键词，或者探索其他媒介。'}</p><button onClick={() => { setQuery(''); setActiveType('all'); chooseView('discover'); }}>回到全部作品<ArrowRight size={15} /></button></div>
          )}

          <div className="archive-endcap"><span>YOU ARE AT THE EDGE OF THE KNOWN.</span><button onClick={() => openSubmit()}>让下一件作品来自你 <ArrowUpRight size={15} /></button></div>
        </section>

        <section className="submit-banner">
          <div className="banner-orbit" aria-hidden="true"><i /><i /><i /></div>
          <div className="banner-content"><span className="eyebrow">THE ARCHIVE IS OPEN</span><h2>灵感不该只停在<br /><em>你的硬盘里。</em></h2><p>分享你的作品、模型与 Prompt。<br />让下一次创作，从这里开始。</p></div>
          <button className="banner-button" onClick={() => openSubmit()}><span>提交一件作品</span><ArrowUpRight size={17} /></button>
          <div className="banner-index">AFTR / COMMUNITY<br />EST. 2026</div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="footer-brand">AFTR<span>.</span></a>
        <span>一座关于机器想象力的开放档案馆。</span>
        <div><a href="#archive">作品索引</a><button onClick={() => notify('关于 AFTR：持续收录由 AI 参与创作的作品。')}>关于</button><span>© 2026 AFTR ARCHIVE</span></div>
      </footer>

      {selectedWork && <DetailDialog key={selectedWork.id} work={selectedWork} saved={savedIds.includes(selectedWork.id)} liked={likedIds.includes(selectedWork.id)} onClose={() => setSelectedWork(null)} onSave={() => toggleSaved(selectedWork.id)} onLike={() => toggleLiked(selectedWork.id)} onRemix={openSubmit} notify={notify} />}
      {submitOpen && <SubmitDialog draft={draft} setDraft={setDraft} onClose={() => setSubmitOpen(false)} onSubmit={publishWork} />}
      {notice && <div className="toast-message" role="status"><Check size={15} />{notice}</div>}
      <button className="floating-submit" onClick={() => openSubmit()} aria-label="提交作品"><Plus size={21} /></button>
    </div>
  );
}

export default App;
