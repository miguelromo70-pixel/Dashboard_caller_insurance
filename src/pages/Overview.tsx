import { Users, PhoneCall, ArrowRightLeft, TrendingUp, Download, Filter } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import KpiCard from '@/components/dashboard/KpiCard';
import TrendChart from '@/components/dashboard/TrendChart';
import SourceChart from '@/components/dashboard/SourceChart';
import ConversionFunnel from '@/components/dashboard/ConversionFunnel';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import ScoreDistribution from '@/components/dashboard/ScoreDistribution';
import { computeKpis } from '@/lib/mockData';
import { useI18n } from '@/lib/i18n';

export default function Overview() {
  const { t } = useI18n();
  const k = computeKpis();
  return (
    <>
      <PageHeader
        title={t('overview.title')}
        subtitle={t('overview.subtitle')}
        actions={
          <>
            <button className="btn-outline">
              <Filter className="h-4 w-4" />
              {t('common.filters')}
            </button>
            <button className="btn-outline">
              <Download className="h-4 w-4" />
              {t('common.export')}
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label={t('overview.kpi.leads')}
          value={k.total.toLocaleString()}
          delta={12.4}
          hint={t('overview.kpi.leads.hint')}
          icon={Users}
          accent="red"
          delay={0}
        />
        <KpiCard
          label={t('overview.kpi.callsToday')}
          value="84"
          delta={8.1}
          hint={t('overview.kpi.callsToday.hint')}
          icon={PhoneCall}
          accent="amber"
          delay={0.05}
        />
        <KpiCard
          label={t('overview.kpi.transfers')}
          value="187"
          delta={-3.2}
          hint={t('overview.kpi.transfers.hint')}
          icon={ArrowRightLeft}
          accent="emerald"
          delay={0.1}
        />
        <KpiCard
          label={t('overview.kpi.qualRate')}
          value={`${k.transferRate.toFixed(0)}%`}
          delta={4.6}
          hint={t('overview.kpi.qualRate.hint')}
          icon={TrendingUp}
          accent="sky"
          delay={0.15}
        />
      </div>

      <div className="mt-6">
        <ConversionFunnel />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
        <ActivityFeed />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ScoreDistribution />
        <SourceChart />
      </div>
    </>
  );
}
