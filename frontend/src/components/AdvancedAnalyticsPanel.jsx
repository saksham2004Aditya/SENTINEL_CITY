import React, { useEffect, useState } from 'react';
import { getAnalyticsOverview } from '../api';

const AdvancedAnalyticsPanel = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getAnalyticsOverview();
        setAnalytics(res.data || null);
      } catch (err) {
        console.error(err);
        setError('Unable to load city-wide analytics.');
        setAnalytics(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  const wards = analytics?.wards || [];

  const anomalies = wards
    .filter((w) => w.situationOfConcern)
    .sort((a, b) => b.baselineDeltaPct - a.baselineDeltaPct)
    .slice(0, 5);

  const topSpread = [...wards]
    .sort((a, b) => b.spreadRiskScore - a.spreadRiskScore)
    .slice(0, 3);

  const topVulnerable = [...wards]
    .sort((a, b) => b.vulnerabilityIndex - a.vulnerabilityIndex)
    .slice(0, 3);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">
            Citywide intelligence
          </h2>
          <p className="text-xs text-gray-400">
            Overview of anomalies, spread risk and vulnerability across wards.
          </p>
        </div>
        {analytics && (
          <div className="text-[11px] text-gray-400 text-right">
            Baseline respiratory load{' '}
            <span className="font-semibold text-gray-100">
              {analytics.baseline.respiratoryBaseline}
            </span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center text-xs text-gray-400">
          Computing city-wide analytics…
        </div>
      ) : error ? (
        <div className="flex-1 flex items-center justify-center text-xs">
          <div className="text-danger border border-danger/40 bg-danger/5 rounded px-3 py-2 text-center w-full">
            {error}
          </div>
        </div>
      ) : !analytics ? (
        <div className="flex-1 flex items-center justify-center text-xs text-gray-500 text-center">
          No analytics available yet. Configure signals and disease data for wards to unlock insights.
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-3 text-xs overflow-y-auto pr-1">
          <section className="rounded-md border border-slate-800 px-3 py-2">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[11px] font-medium text-gray-200">
                Anomaly detection
              </h3>
              <span className="text-[10px] text-gray-500">
                5%+ above baseline is flagged
              </span>
            </div>
            {anomalies.length === 0 ? (
              <p className="text-[11px] text-gray-400">
                No wards currently exceed the respiratory baseline threshold.
              </p>
            ) : (
              <ul className="space-y-1">
                {anomalies.map((w) => (
                  <li
                    key={w.wardId}
                    className="flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-100">
                      {w.wardName}
                    </span>
                    <span className="text-[11px] text-amber-300 font-semibold">
                      +{w.baselineDeltaPct.toFixed(1)}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-md border border-slate-800 px-3 py-2">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[11px] font-medium text-gray-200">
                Spread risk (spatial)
              </h3>
              <span className="text-[10px] text-gray-500">
                Combines mobility and respiratory load
              </span>
            </div>
            {topSpread.length === 0 ? (
              <p className="text-[11px] text-gray-400">
                No spread hotspots detected yet.
              </p>
            ) : (
              <ul className="space-y-1">
                {topSpread.map((w) => (
                  <li key={w.wardId}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-100">
                        {w.wardName}
                      </span>
                      <span className="text-[11px] text-gray-300 font-semibold">
                        {w.spreadRiskScore}/100
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-accentSoft"
                        style={{ width: `${w.spreadRiskScore}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-md border border-slate-800 px-3 py-2">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[11px] font-medium text-gray-200">
                Vulnerability index
              </h3>
              <span className="text-[10px] text-gray-500">
                Higher scores indicate more fragile zones
              </span>
            </div>
            {topVulnerable.length === 0 ? (
              <p className="text-[11px] text-gray-400">
                Vulnerability scores will appear as signals accumulate.
              </p>
            ) : (
              <ul className="space-y-1">
                {topVulnerable.map((w) => (
                  <li
                    key={w.wardId}
                    className="flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-100">
                      {w.wardName}
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-slate-900 text-gray-100 text-[11px] font-semibold">
                      {w.vulnerabilityIndex}/100
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default AdvancedAnalyticsPanel;

