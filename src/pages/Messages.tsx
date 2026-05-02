import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, User, ArrowLeft } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { THREADS, type MessageThread } from '@/lib/mockData';
import { cn, relativeTime } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

export default function Messages() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<MessageThread | null>(THREADS[0]);
  // On mobile we toggle between the list and the conversation view
  const [mobileView, setMobileView] = useState<'list' | 'thread'>('list');

  function selectThread(th: MessageThread) {
    setActive(th);
    setMobileView('thread');
  }

  return (
    <>
      <PageHeader title={t('messages.title')} subtitle={t('messages.subtitle')} />

      <div className="grid h-[calc(100vh-12rem)] grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
        {/* Threads list */}
        <Card
          className={cn(
            'flex flex-col overflow-hidden p-0',
            mobileView === 'thread' && 'hidden lg:flex'
          )}
        >
          <div className="border-b border-neutral-200/60 p-4 dark:border-neutral-800/60">
            <input className="input w-full" placeholder={t('messages.searchThread')} />
          </div>
          <div className="flex-1 overflow-y-auto">
            {THREADS.map((thread) => (
              <button
                key={thread.id}
                onClick={() => selectThread(thread)}
                className={cn(
                  'flex w-full items-start gap-3 border-b border-neutral-200/40 p-4 text-left transition dark:border-neutral-800/40',
                  active?.id === thread.id
                    ? 'bg-brand-50/60 dark:bg-brand-500/5'
                    : 'hover:bg-neutral-50/80 dark:hover:bg-neutral-900/40'
                )}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-semibold text-white">
                  {thread.leadName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{thread.leadName}</span>
                    <span className="num shrink-0 text-[10px] text-neutral-500 dark:text-neutral-400">
                      {relativeTime(thread.at, lang)}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <Badge variant="info">{thread.channel}</Badge>
                    <Badge variant="neutral">{thread.language}</Badge>
                  </div>
                  <p className="mt-1 truncate text-xs text-neutral-500 dark:text-neutral-400">
                    {thread.preview}
                  </p>
                </div>
                {thread.unread > 0 && (
                  <span className="num mt-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-600 px-1.5 text-[10px] font-semibold text-white">
                    {thread.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Thread view */}
        <Card
          className={cn(
            'flex flex-col overflow-hidden p-0',
            mobileView === 'list' && 'hidden lg:flex'
          )}
        >
          {active && (
            <>
              <div className="flex items-center gap-3 border-b border-neutral-200/60 p-4 dark:border-neutral-800/60">
                <button
                  onClick={() => setMobileView('list')}
                  className="btn-ghost h-8 w-8 p-0 lg:hidden"
                  aria-label="Back"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{active.leadName}</div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <Badge variant="info">{active.channel}</Badge>
                    <Badge variant="neutral">{active.language}</Badge>
                  </div>
                </div>
                <button className="btn-outline shrink-0 hidden sm:inline-flex">{t('common.viewLead')}</button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                {active.messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={cn('flex gap-3', m.from === 'lead' ? '' : 'flex-row-reverse')}
                  >
                    <div
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                        m.from === 'lead'
                          ? 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                          : m.from === 'bot'
                          ? 'bg-brand-600 text-white'
                          : 'bg-emerald-500 text-white'
                      )}
                    >
                      {m.from === 'lead' ? (
                        <User className="h-4 w-4" />
                      ) : m.from === 'bot' ? (
                        <Sparkles className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={cn(
                        'max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-2.5 text-sm',
                        m.from === 'lead'
                          ? 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800/80 dark:text-neutral-200'
                          : m.from === 'bot'
                          ? 'bg-brand-600 text-white'
                          : 'bg-emerald-500 text-white'
                      )}
                    >
                      {m.text}
                      <div
                        className={cn(
                          'num mt-1 text-[10px] opacity-70',
                          m.from === 'lead' ? 'text-neutral-500 dark:text-neutral-400' : 'text-white/80'
                        )}
                      >
                        {relativeTime(m.at, lang)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-neutral-200/60 p-3 sm:p-4 dark:border-neutral-800/60">
                <div className="flex items-center gap-2">
                  <input className="input flex-1" placeholder={t('messages.placeholder')} />
                  <button className="btn-primary shrink-0">
                    <Send className="h-4 w-4" />
                    <span className="hidden sm:inline">{t('common.send')}</span>
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                  <Sparkles className="h-3 w-3 text-brand-500" />
                  {t('messages.aiHint')}
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </>
  );
}
