import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import { useAuth, DEMO_CREDENTIALS } from '@/hooks/useAuth';
import { useI18n } from '@/lib/i18n';

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError(t('auth.error.bothRequired'));
      return;
    }
    setLoading(true);
    try {
      await signIn(email, password);
      navigate('/');
    } catch {
      setError(t('auth.error.signIn'));
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
  }

  return (
    <AuthLayout title={t('auth.signIn.title')} subtitle={t('auth.signIn.subtitle')}>
      <button
        type="button"
        onClick={fillDemo}
        className="group mb-5 flex w-full items-start gap-3 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-3 text-left transition hover:border-brand-300 hover:shadow-soft-light dark:border-brand-500/30 dark:from-brand-500/10 dark:to-transparent dark:hover:border-brand-500/50 dark:hover:shadow-soft-dark"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-brand-700 dark:text-brand-400">
              {t('auth.demo.title')}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-brand-600/80 group-hover:text-brand-700 dark:text-brand-400/80">
              {t('auth.demo.fill')} →
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-neutral-600 dark:text-neutral-400">
            {t('auth.demo.body')}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
            <span>
              <span className="opacity-60">email:</span> {DEMO_CREDENTIALS.email}
            </span>
            <span>
              <span className="opacity-60">password:</span> {DEMO_CREDENTIALS.password}
            </span>
          </div>
        </div>
      </button>

      <form onSubmit={onSubmit} className="space-y-4">
        <Field label={t('auth.email')}>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('auth.email.placeholder')}
            className="input w-full"
          />
        </Field>

        <Field
          label={t('auth.password')}
          right={
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
            >
              {t('auth.forgot')}
            </Link>
          }
        >
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth.password.placeholder')}
              className="input w-full pr-10"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500 dark:border-neutral-700"
          />
          {t('auth.remember')}
        </label>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-brand-50 px-3 py-2 text-xs text-brand-700 dark:bg-brand-500/10 dark:text-brand-400"
          >
            {error}
          </motion.div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t('auth.signIn.loading')}
            </>
          ) : (
            <>
              {t('auth.signIn.cta')}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <Divider>{t('auth.or')}</Divider>

      <button className="btn-outline w-full">
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {t('auth.google')}
      </button>

      <p className="mt-6 text-center text-xs text-neutral-500 dark:text-neutral-400">
        {t('auth.noAccount')}{' '}
        <Link to="/register" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
          {t('auth.createAccount')}
        </Link>
      </p>
    </AuthLayout>
  );
}

function Field({
  label,
  right,
  children,
}: {
  label: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{label}</label>
        {right}
      </div>
      {children}
    </div>
  );
}

function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
      <span className="text-[10px] uppercase tracking-wider text-neutral-400">{children}</span>
      <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}
