import { useState } from 'react'

const assets = [
  { ticker: 'PETR4', name: 'Petrobras PN', type: 'Ação', qty: 200, avgPrice: 38.4, current: 42.1, allocation: 22 },
  { ticker: 'ITSA4', name: 'Itaúsa PN', type: 'Ação', qty: 500, avgPrice: 10.2, current: 11.8, allocation: 16 },
  { ticker: 'MXRF11', name: 'Maxi Renda FII', type: 'FII', qty: 120, avgPrice: 10.5, current: 10.85, allocation: 14 },
  { ticker: 'CDB-BB-2028', name: 'CDB Banco do Brasil 2028', type: 'Renda Fixa', qty: 1, avgPrice: 25000, current: 27310, allocation: 28 },
  { ticker: 'LCI-CEF', name: 'LCI Caixa Econômica', type: 'Renda Fixa', qty: 1, avgPrice: 10000, current: 10840, allocation: 11 },
  { ticker: 'BTC', name: 'Bitcoin', type: 'Cripto', qty: 0.18, avgPrice: 280000, current: 342000, allocation: 9 },
]

const typeColors: Record<string, string> = {
  'Ação': '#3B82F6',
  'FII': '#F59E0B',
  'Renda Fixa': '#00C853',
  'Cripto': '#A855F7',
}

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

export default function InvestmentPortfolioScreen() {
  const [filter, setFilter] = useState('Todos')
  const types = ['Todos', 'Ação', 'FII', 'Renda Fixa', 'Cripto']

  const totalInvested = assets.reduce((a, x) => a + x.avgPrice * x.qty, 0)
  const totalCurrent = assets.reduce((a, x) => a + x.current * x.qty, 0)
  const totalReturn = totalCurrent - totalInvested
  const totalReturnPct = ((totalReturn / totalInvested) * 100).toFixed(2)

  const filtered = assets.filter(a => filter === 'Todos' || a.type === filter)

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Header */}
      <div className="px-12 py-8 border-b" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: 'var(--color-navy-400)' }}>Carteira</p>
          <h1 className="font-display text-2xl font-semibold mb-5" style={{ color: 'var(--color-navy)' }}>
            Portfólio de Investimentos
          </h1>

          {/* Summary cards — Gestalt: semelhança, proximidade */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Investido', value: fmt(totalInvested), color: 'var(--color-navy)' },
              { label: 'Valor Atual', value: fmt(totalCurrent), color: 'var(--color-navy)' },
              { label: 'Rendimento Total', value: fmt(totalReturn), color: totalReturn >= 0 ? '#009B3A' : '#E53935' },
              { label: 'Variação (%)', value: `${Number(totalReturnPct) >= 0 ? '+' : ''}${totalReturnPct}%`, color: Number(totalReturnPct) >= 0 ? '#009B3A' : '#E53935' },
            ].map(c => (
              <div key={c.label} className="rounded-sm border px-5 py-4" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}>
                <p className="text-xs font-mono uppercase tracking-wider mb-1.5" style={{ color: 'var(--color-navy-400)' }}>{c.label}</p>
                <p className="font-display text-xl font-semibold" style={{ color: c.color }}>{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-12 py-6 max-w-[1400px] mx-auto grid gap-6" style={{ gridTemplateColumns: '1fr 300px' }}>
        {/* Left: table */}
        <div>
          {/* Filter tabs — Gestalt: semelhança, continuidade */}
          <div className="flex items-center gap-2 mb-5">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-colors"
                style={{
                  background: filter === t ? 'var(--color-navy)' : 'var(--color-surface)',
                  color: filter === t ? '#fff' : 'var(--color-navy-400)',
                  border: filter === t ? '1px solid var(--color-navy)' : '1px solid var(--color-border)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {t !== 'Todos' && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: typeColors[t] }}
                  />
                )}
                {t}
              </button>
            ))}
          </div>

          <div className="rounded-sm border overflow-hidden" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  {['Ativo', 'Tipo', 'Qtd', 'Preço Médio', 'Preço Atual', 'Total', 'Rentab.'].map(h => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs font-medium tracking-widest uppercase"
                      style={{ color: 'var(--color-navy-400)', fontFamily: 'var(--font-mono)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => {
                  const ret = ((a.current - a.avgPrice) / a.avgPrice) * 100
                  const total = a.current * a.qty
                  return (
                    <tr
                      key={a.ticker}
                      style={{
                        borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border)' : 'none',
                      }}
                    >
                      <td className="px-5 py-3">
                        <p className="text-sm font-semibold font-mono" style={{ color: 'var(--color-navy)' }}>{a.ticker}</p>
                        <p className="text-xs" style={{ color: 'var(--color-navy-400)' }}>{a.name}</p>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded-full"
                          style={{
                            background: `${typeColors[a.type]}18`,
                            color: typeColors[a.type],
                            border: `1px solid ${typeColors[a.type]}40`,
                          }}
                        >
                          {a.type}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-sm font-mono" style={{ color: 'var(--color-navy)' }}>{a.qty}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-sm font-mono" style={{ color: 'var(--color-navy-400)' }}>{fmt(a.avgPrice)}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-sm font-mono font-medium" style={{ color: 'var(--color-navy)' }}>{fmt(a.current)}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-sm font-mono font-semibold" style={{ color: 'var(--color-navy)' }}>{fmt(total)}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            background: ret >= 0 ? '#E8FAF0' : '#FDECEA',
                            color: ret >= 0 ? '#009B3A' : '#E53935',
                          }}
                        >
                          {ret >= 0 ? '+' : ''}{ret.toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: allocation — Gestalt: pregnância, fechamento */}
        <div className="flex flex-col gap-5">
          <div
            className="rounded-sm border p-6"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <h2 className="font-display font-semibold text-sm mb-5" style={{ color: 'var(--color-navy)' }}>
              Alocação por Tipo
            </h2>
            {/* Segmented bar — Gestalt: pregnância */}
            <div className="flex gap-0.5 h-3 rounded-full overflow-hidden mb-5">
              {Object.entries(typeColors).map(([type, color]) => {
                const pct = assets.filter(a => a.type === type).reduce((s, a) => s + a.allocation, 0)
                return <div key={type} style={{ width: `${pct}%`, background: color }} />
              })}
            </div>
            <div className="flex flex-col gap-3">
              {Object.entries(typeColors).map(([type, color]) => {
                const pct = assets.filter(a => a.type === type).reduce((s, a) => s + a.allocation, 0)
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
                      <span className="text-xs font-medium" style={{ color: 'var(--color-navy)' }}>{type}</span>
                    </div>
                    <span className="text-xs font-mono font-semibold" style={{ color: 'var(--color-navy)' }}>{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div
            className="rounded-sm border p-6"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <h2 className="font-display font-semibold text-sm mb-4" style={{ color: 'var(--color-navy)' }}>
              Melhores Ativos
            </h2>
            {assets
              .map(a => ({ ...a, ret: ((a.current - a.avgPrice) / a.avgPrice) * 100 }))
              .sort((a, b) => b.ret - a.ret)
              .slice(0, 3)
              .map((a, i) => (
                <div key={a.ticker} className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold font-mono"
                      style={{ background: '#E8FAF0', color: '#009B3A' }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-xs font-mono font-semibold" style={{ color: 'var(--color-navy)' }}>{a.ticker}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold" style={{ color: '#009B3A' }}>
                    +{a.ret.toFixed(2)}%
                  </span>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
