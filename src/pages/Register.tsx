import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function Register() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [accept, setAccept] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const CHECKS = [
    { labelKey: 'auth.password.minChars', test: (s: string) => s.length >= 8 },
    { labelKey: 'auth.password.upper', test: (s: string) => /[A-Z]/.test(s) },
    { labelKey: 'auth.password.number', test: (s: string) => /\d/.test(s) },
    { labelKey: 'auth.password.symbol', test: (s: string) => /[^A-Za-z0-9]/.test(s) },
  ];

  const checks = useMemo(
    () => CHECKS.map((c) => ({ ...c, ok: c.test(password) })),
    [password]
  );
  const strength = checks.filter((c) => c.ok).length;
  const labelKeys = [
    'auth.password.weak',
    'auth.password.weak',
    'auth.password.ok',
    'auth.password.good',
    'auth.password.excellent',
  ];
  const strengthLabel = t(labelKeys[strength]);
  const strengthColor = ['bg-neutral-300', 'bg-brand-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-500'][strength];

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name || !email || !password) return setError(t('auth.error.fillAll'));
    if (password !== confirm) return setError(t('auth.error.passMismatch'));
    if (strength < 3) return setError(t('auth.error.passWeak'));
    if (!accept) return setError(t('auth.error.terms'));
    setLoading(true);
    try {
      await signUp(name, email, password);
      navigate('/');
    } catch {
      setError(t('auth.error.signUp'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title={t('auth.signUp.title')} subtitle={t('auth.signUp.subtitle')}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label={t('auth.fullName')}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('auth.fullName.placeholder')}
            autoComplete="name"
            className="input w-full"
          />
        </Field>

        <Field label={t('auth.workEmail')}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('auth.workEmail.placeholder')}
            autoComplete="email"
            className="input w-full"
          />
        </Field>

        <Field label={t('auth.password')}>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              placeholder={t('auth.password.create')}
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
          {password && (
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-1.5 flex-1 gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={cn(
                        'h-full flex-1 rounded-full transition-colors',
                        i < strength ? strengthColor : 'bg-neutral-200 dark:bg-neutral-800'
                      )}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  {strengthLabel}
                </span>
              </div>
              <ul className="grid grid-cols-2 gap-y-1 text-[11px]">
                {checks.map((c) => (
                  <li
                    key={c.labelKey}
                    className={cn(
                      'flex items-center gap-1.5',
                      c.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-500 dark:text-neutral-400'
                    )}
                  >
                    <CheckCircle2 className={cn('h-3 w-3', c.ok ? 'opacity-100' : 'opacity-30')} />
                    {t(c.labelKey)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Field>

        <Field label={t('auth.password.confirm')}>
          <input
            type={show ? 'text' : 'password'}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder={t('auth.password.confirmPh')}
            autoComplete="new-password"
            className="input w-full"
          />
        </Field>

        <label className="flex cursor-pointer items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
          <input
            type="checkbox"
            checked={accept}
            onChange={(e) => setAccept(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-brand-600 focus:ring-brand-500 dark:border-neutral-700"
          />
          <span>
            {t('auth.terms.pre')}{' '}
            <a href="#" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
              {t('auth.terms.tos')}
            </a>{' '}
            {t('auth.terms.and')}{' '}
            <a href="#" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
              {t('auth.terms.privacy')}
            </a>
            {t('auth.terms.dot')}
          </span>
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
              {t('auth.signUp.loading')}
            </>
          ) : (
            <>
              {t('auth.signUp.cta')}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-neutral-500 dark:text-neutral-400">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
          {t('auth.signIn.link')}
        </Link>
      </p>
    </AuthLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
        {label}
      </label>
      {children}
    </div>
  );
}
