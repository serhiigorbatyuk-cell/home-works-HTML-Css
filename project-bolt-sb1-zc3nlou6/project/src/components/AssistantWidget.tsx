import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Check, MapPin, RotateCcw, Send, ShoppingBag, Sparkles, X } from 'lucide-react';
import type { KitId } from '@/data/fishing';
import { getKit } from '@/data/fishing';
import { getAssistantReply, assistantQuickPrompts } from '@/lib/assistant';
import { getProducts } from '@/data/products';
import { currency, useLanguage } from '@/lib/ui';

type ChatMessage = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  kitIds: KitId[];
  waterId?: string;
};

type AssistantSeed = { text: string; nonce: number } | null;

type AssistantWidgetProps = {
  open: boolean;
  seed: AssistantSeed;
  onOpen: () => void;
  onClose: () => void;
  onAddKit: (kitId: KitId) => void;
  onOpenMap: (waterId?: string) => void;
};

const REPLY_DELAY_MS = 650;

export function AssistantWidget({ open, seed, onOpen, onClose, onAddKit, onOpenMap }: AssistantWidgetProps) {
  const { t, language } = useLanguage();
  const products = useMemo(() => getProducts(language), [language]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [addedKits, setAddedKits] = useState<KitId[]>([]);

  const nextId = useRef(1);
  const replyTimer = useRef<number | undefined>(undefined);
  const seedTimer = useRef<number | undefined>(undefined);
  const addedTimers = useRef<Map<KitId, number>>(new Map());
  const lastSeed = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      window.clearTimeout(replyTimer.current);
      window.clearTimeout(seedTimer.current);
      addedTimers.current.forEach((timer) => window.clearTimeout(timer));
      addedTimers.current.clear();
    },
    [],
  );

  const submit = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      const id = nextId.current++;
      setMessages((current) => [...current, { id, role: 'user', text, kitIds: [] }]);
      setDraft('');
      setTyping(true);

      window.clearTimeout(replyTimer.current);
      // Small pause so the reply feels like the assistant is "picking gear".
      replyTimer.current = window.setTimeout(() => {
        const reply = getAssistantReply(text, language, t);
        setMessages((current) => [
          ...current,
          { id: nextId.current++, role: 'assistant', text: reply.text, kitIds: reply.kitIds, waterId: reply.waterId },
        ]);
        setTyping(false);
      }, REPLY_DELAY_MS);
    },
    [language, t],
  );

  // Focus the input whenever the panel opens.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // A seed message (e.g. from a "not sure which fish?" button) is sent right away.
  useEffect(() => {
    if (!open || !seed || seed.nonce === lastSeed.current) return;
    lastSeed.current = seed.nonce;
    window.clearTimeout(seedTimer.current);
    seedTimer.current = window.setTimeout(() => submit(seed.text), 220);
    return () => window.clearTimeout(seedTimer.current);
  }, [open, seed, submit]);

  // Auto-scroll the transcript.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = list.scrollHeight;
  }, [messages, typing, open]);

  const ask = (text: string) => submit(text);

  const handleAddKit = (kitId: KitId) => {
    onAddKit(kitId);
    setAddedKits((current) => (current.includes(kitId) ? current : [...current, kitId]));
    const existing = addedTimers.current.get(kitId);
    if (existing) window.clearTimeout(existing);
    const timer = window.setTimeout(() => {
      setAddedKits((current) => current.filter((id) => id !== kitId));
      addedTimers.current.delete(kitId);
    }, 2200);
    addedTimers.current.set(kitId, timer);
  };

  const followUpPrompts = useMemo(
    () => assistantQuickPrompts.filter((key) => key !== 'assistantQuickRod'),
    [],
  );

  return (
    <>
      {/* Floating panel */}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={t('assistantTitle')}
          className="animate-assistant-in fixed bottom-24 right-3 z-[70] flex h-[min(640px,calc(100dvh-128px))] w-[min(392px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-[var(--accent-border)] bg-[var(--surface)] shadow-[0_30px_90px_rgba(0,0,0,0.65),0_0_0_1px_var(--glow)] sm:right-5"
        >
          {/* Header */}
          <header className="relative flex shrink-0 items-center gap-3 border-b border-[var(--border)] bg-[linear-gradient(135deg,var(--accent-soft)_0%,transparent_70%)] px-4 py-3.5">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_24px_var(--glow)]">
              <Sparkles size={19} />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-display text-[15px] font-bold leading-tight text-[var(--ink)]">
                {t('assistantTitle')}
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" /> 24/7
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  window.clearTimeout(replyTimer.current);
                  setTyping(false);
                  setMessages([]);
                  inputRef.current?.focus();
                }}
                aria-label={t('reset')}
                title={t('reset')}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
              >
                <RotateCcw size={15} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t('close')}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
            >
              <X size={17} />
            </button>
          </header>

          {/* Transcript */}
          <div
            ref={listRef}
            className="assistant-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {/* Greeting follows the active language */}
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <Sparkles size={13} />
              </span>
              <p className="max-w-[85%] rounded-2xl rounded-tl-md border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-[13px] leading-5 text-[var(--ink-2)]">
                {t('assistantGreeting')}
              </p>
            </div>

            {messages.map((message) =>
              message.role === 'user' ? (
                <div key={message.id} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-tr-md bg-[var(--accent)] px-3.5 py-2.5 text-[13px] font-semibold leading-5 text-[var(--accent-ink)]">
                    {message.text}
                  </p>
                </div>
              ) : (
                <div key={message.id} className="animate-fade-up flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Sparkles size={13} />
                  </span>
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <p className="whitespace-pre-line rounded-2xl rounded-tl-md border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-[13px] leading-5 text-[var(--ink-2)]">
                      {message.text}
                    </p>

                    {message.kitIds.map((kitId) => {
                      const kit = getKit(kitId, language);
                      const added = addedKits.includes(kitId);
                      return (
                        <article
                          key={`${message.id}-${kitId}`}
                          className="overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--surface-2)]"
                        >
                          <div className="p-3">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-[13.5px] font-bold leading-snug text-[var(--ink)]">
                                {kit.name}
                              </h3>
                              <span className="shrink-0 font-display text-[13.5px] font-bold text-[var(--accent)]">
                                {currency(kit.price)}
                              </span>
                            </div>
                            <p className="mt-1 text-[11.5px] leading-[1.45] text-[var(--ink-2)]">{kit.description}</p>
                            <ul className="mt-2 flex flex-wrap gap-1.5">
                              {kit.items.map((item) => {
                                const product = products.find((entry) => entry.id === item.productId);
                                return (
                                  <li
                                    key={item.productId}
                                    className="max-w-full truncate rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--muted)]"
                                  >
                                    {product?.name ?? item.productId}
                                    {item.quantity > 1 ? ` ×${item.quantity}` : ''}
                                  </li>
                                );
                              })}
                            </ul>
                            <button
                              type="button"
                              onClick={() => handleAddKit(kitId)}
                              className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2 text-xs font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
                              aria-live="polite"
                            >
                              {added ? <Check size={14} /> : <ShoppingBag size={14} />}
                              {added ? t('assistantAdded') : t('assistantAddKit')}
                            </button>
                          </div>
                        </article>
                      );
                    })}

                    {message.waterId && (
                      <button
                        type="button"
                        onClick={() => {
                          onOpenMap(message.waterId);
                          onClose();
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-xs font-bold text-[var(--accent)] transition hover:bg-[var(--accent-soft-2)]"
                      >
                        <MapPin size={14} /> {t('exploreMap')} <ArrowUp size={13} className="rotate-45" />
                      </button>
                    )}
                  </div>
                </div>
              ),
            )}

            {typing && (
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Sparkles size={13} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-xs font-semibold text-[var(--muted)]">
                  {t('assistantTyping')}
                  <span className="flex gap-1" aria-hidden="true">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--accent)]"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="scrollbar-hidden flex shrink-0 gap-1.5 overflow-x-auto border-t border-[var(--border)] px-4 py-2.5">
            {(messages.length ? followUpPrompts : assistantQuickPrompts).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => ask(t(key))}
                disabled={typing}
                className="shrink-0 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--ink-2)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent)] disabled:cursor-wait disabled:opacity-50"
              >
                {t(key)}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
            className="flex shrink-0 items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-3"
          >
            <label className="sr-only" htmlFor="assistant-input">
              {t('assistantPlaceholder')}
            </label>
            <input
              id="assistant-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t('assistantPlaceholder')}
              autoComplete="off"
              maxLength={240}
              className="h-11 min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--field)] px-3.5 text-[13px] text-[var(--ink)] outline-none transition placeholder:text-[var(--placeholder)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--ring)]"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label={t('assistantSend')}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)] hover:shadow-[0_0_22px_var(--glow)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={17} />
            </button>
          </form>

          <p className="shrink-0 border-t border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[10px] leading-4 text-[var(--muted)]">
            {t('assistantDisclaimer')}
          </p>
        </section>
      )}

      {/* Floating launcher */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={t('assistant')}
        aria-expanded={open}
        className={`fixed bottom-5 right-4 z-[71] flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_14px_40px_-8px_var(--glow),0_0_0_1px_rgba(0,0,0,0.25)] transition duration-200 hover:scale-105 hover:bg-[var(--accent-hover)] sm:right-6 ${
          open ? 'pointer-events-none scale-90 opacity-0' : ''
        }`}
      >
        <Sparkles size={23} />
        <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[var(--accent)] opacity-20" />
      </button>
    </>
  );
}
