import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ProjectChartSpec } from '../data/projects';
import { FigureCaption } from './FigureCaption';

interface EditorialChartProps {
  spec: ProjectChartSpec;
}

export function EditorialChart({ spec }: EditorialChartProps) {
  const renderBody = () => {
    if (spec.kind === 'placeholder' || (!spec.data?.length && !spec.matrixValues?.length)) {
      return (
        <div className="flex min-h-[210px] flex-col items-center justify-center border border-dashed border-[var(--border-hairline)] bg-[var(--bg-primary)]/50 p-6 text-center">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-muted)]">
            {spec.isIllustrativePlaceholder ? 'Editable Data Placeholder' : 'Awaiting Experimental Data'}
          </p>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
            {spec.caption}
          </p>
          <p className="mt-3 font-mono-tech text-[10px] text-[var(--text-muted)]">
            Configure data points in <code className="text-[var(--text-primary)]">src/data/projects.ts</code>
          </p>
        </div>
      );
    }

    if (spec.kind === 'confusion-matrix' && spec.matrixLabels && spec.matrixValues) {
      return (
        <div className="overflow-x-auto py-2">
          <table className="w-full border-collapse font-mono-tech text-xs">
            <thead>
              <tr>
                <th className="border border-[var(--border-hairline)] p-2 text-left text-[10px] uppercase text-[var(--text-muted)]">
                  Actual \ Pred
                </th>
                {spec.matrixLabels.map((lbl) => (
                  <th
                    key={lbl}
                    className="border border-[var(--border-hairline)] p-2 text-center text-[11px] text-[var(--text-primary)]"
                  >
                    {lbl}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.matrixValues.map((row, rIdx) => (
                <tr key={rIdx}>
                  <td className="border border-[var(--border-hairline)] p-2 font-medium text-[var(--text-primary)]">
                    {spec.matrixLabels?.[rIdx]}
                  </td>
                  {row.map((val, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border border-[var(--border-hairline)] p-2 text-center ${
                        rIdx === cIdx
                          ? 'bg-[var(--accent-secondary)]/30 font-semibold text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    const data = spec.data ?? [];
    const firstRow = data[0] ?? {};
    const keys = Object.keys(firstRow);
    const xKey = keys[0] ?? 'name';
    const series = spec.seriesKeys ?? [
      { key: keys[1] ?? 'value', label: keys[1] ?? 'Value', color: '#557568' },
    ];

    if (spec.kind === 'line') {
      return (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
              <CartesianGrid stroke="var(--border-hairline)" strokeDasharray="3 3" />
              <XAxis
                dataKey={xKey}
                tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                stroke="var(--border-hairline)"
              />
              <YAxis
                tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                stroke="var(--border-hairline)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-hairline)',
                  fontFamily: 'IBM Plex Mono',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: '11px' }} />
              {series.map((s) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color ?? '#557568'}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (spec.kind === 'scatter') {
      return (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
              <CartesianGrid stroke="var(--border-hairline)" strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey={xKey}
                name={spec.xLabel ?? xKey}
                tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                stroke="var(--border-hairline)"
              />
              <YAxis
                type="number"
                dataKey={series[0]?.key ?? 'y'}
                name={spec.yLabel ?? series[0]?.label}
                tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                stroke="var(--border-hairline)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-hairline)',
                  fontFamily: 'IBM Plex Mono',
                  fontSize: '12px',
                }}
              />
              <Scatter name={spec.title} data={data} fill="#557568" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      );
    }

    // bar-comparison, histogram, feature-importance
    const isHorizontal = spec.kind === 'feature-importance';
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout={isHorizontal ? 'vertical' : 'horizontal'}
            barCategoryGap={spec.kind === 'histogram' ? 2 : '24%'}
            margin={{ top: 10, right: 20, left: isHorizontal ? 40 : 4, bottom: 16 }}
          >
            <CartesianGrid stroke="var(--border-hairline)" strokeDasharray="3 3" />
            {isHorizontal ? (
              <>
                <XAxis
                  type="number"
                  tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  stroke="var(--border-hairline)"
                />
                <YAxis
                  type="category"
                  dataKey={xKey}
                  width={120}
                  tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  stroke="var(--border-hairline)"
                />
              </>
            ) : (
              <>
                <XAxis
                  dataKey={xKey}
                  tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  stroke="var(--border-hairline)"
                />
                <YAxis
                  tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                  stroke="var(--border-hairline)"
                />
              </>
            )}
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-hairline)',
                fontFamily: 'IBM Plex Mono',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: '11px' }} />
            {series.map((s) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.label}
                fill={s.color ?? '#557568'}
                radius={[1, 1, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <figure className="editorial-panel p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-serif-editorial text-lg text-[var(--text-primary)]">{spec.title}</h4>
        {(spec.xLabel || spec.yLabel) && (
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {spec.xLabel ?? ''} {spec.xLabel && spec.yLabel ? 'vs.' : ''} {spec.yLabel ?? ''}
          </span>
        )}
      </div>
      {renderBody()}
      <FigureCaption
        figureNumber={spec.figureNumber}
        caption={spec.caption}
        note={spec.isIllustrativePlaceholder ? 'Placeholder' : 'Observed'}
      />
    </figure>
  );
}
