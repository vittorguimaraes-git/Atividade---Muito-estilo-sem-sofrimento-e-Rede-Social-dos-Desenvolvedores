import { useState } from 'react'

const ALL_TX = [
  { id: 'TXN-9821', desc: 'Salário — Empresa XYZ', category: 'Receita', amount: 12500, date: '21/09/2026', method: 'TED' },
  { id: 'TXN-9820', desc: 'Netflix', category: 'Assinatura', amount: -45.9, date: '20/09/2026', method: 'Débito' },
  { id: 'TXN-9819', desc: 'Pão de Açúcar', category: 'Alimentação', amount: -382.4, date: '19/09/2026', method: 'Crédito' },
  { id: 'TXN-9818', desc: 'Transferência — Carlos Mendes', category: 'Receita', amount: 800, date: '18/09/2026', method: 'PIX' },
  { id: 'TXN-9817', desc: 'Aluguel — Imobiliária Central', category: 'Moradia', amount: -2200, date: '15/09/2026', method: 'TED' },
  { id: 'TXN-9816', desc: 'Farmácia São Paulo', category: 'Saúde', amount: -128.5, date: '14/09/2026', method: 'Débito' },
  { id: 'TXN-9815', desc: 'Rendimento CDB', category: 'Receita', amount: 310.2, date: '13/09/2026', method: 'Automático' },
  { id: 'TXN-9814', desc: 'Uber', category: 'Transporte', amount: -62.0, date: '12/09/2026', method: 'Crédito' },
  { id: 'TXN-9813', desc: 'iFood', category: 'Alimentação', amount: -89.9, date: '11/09/2026', method: 'Crédito' },
  { id: 'TXN-9812', desc: 'Academia Smart Fit', category: 'Saúde', amount: -119.9, date: '10/09/2026', method: 'Débito' },
  { id: 'TXN-9811', desc: 'Dividendos ITSA4', category: 'Receita', amount: 540, date: '08/09/2026', method: 'Automático' },
  { id: 'TXN-9810', desc: 'Combustível Shell', category: 'Transporte', amount: -180, date: '07/09/2026', method: 'Crédito' },
]

const cats = ['Todas', 'Receita', 'Alimentação', 'Moradia', 'Saúde', 'Transporte', 'Assinatura']

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Math.abs(v))

export default function TransactionListScreen() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('Todas')
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = ALL_TX.filter(
    (t) =>
      (cat === 'Todas' || t.category === cat) &&
      t.desc.toLowerCase().includes(search.toLowerCase())
  )

  const selectedTx = ALL_TX.find((t) => t.id === selected)

  const total = filtered.reduce((a, t) => a + t.amount, 0)
  const income = filtered.filter(t => t.amount > 0).reduce((a, t) => a + t.amount, 0)
  const expense = filtered.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0)

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Page header */}
      <div className="px-12 py-8 border-b" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div className="flex items-end justify-between max-w-[1400px] mx-auto">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: 'var(--color-navy-400)' }}>
              Extrato
            </p>
            <h1 className="font-display text-2xl font-semibold" style={{ color: 'var(--color-navy)' }}>
              Histórico de Transações
            </h1>
          </div>
          {/* Summary pills — Gestalt: semelhança, proximidade */}
          <div className="flex gap-4">
            {[
              { label: 'Total', val: total, color: total >= 0 ? 'var(--color-accent-dark)' : 'var(--color-red)' },
              { label: 'Entradas', val: income, color: 'var(--color-accent-dark)' },
              { label: 'Saídas', val: expense, color: 'var(--color-red)' },
            ].map(s => (
              <div key={s.label} className="px-5 py-2 rounded-sm border" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)' }}>
                <p className="text-xs font-mono uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-navy-400)' }}>{s.label}</p>
                <p className="text-sm font-semibold font-mono" style={{ color: s.color }}>
                  {s.val >= 0 ? '' : '-'}{fmt(s.val)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-12 py-6 max-w-[1400px] mx-auto flex gap-6">
        {/* Main list */}
        <div className="flex-1">
          {/* Filters — Gestalt: proximidade, continuidade */}
          <div className="flex items-center gap-3 mb-5">
            <input
              className="px-4 py-2 text-sm rounded-sm border outline-none"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-navy)',
                width: '240px',
              }}
              placeholder="Buscar transação..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex gap-1.5">
              {cats.map(c => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className="px-3 py-1.5 text-xs font-medium rounded-full transition-colors"
                  style={{
                    background: cat === c ? 'var(--color-navy)' : 'var(--color-surface)',
                    color: cat === c ? '#fff' : 'var(--color-navy-400)',
                    border: cat === c ? '1px solid var(--color-navy)' : '1px solid var(--color-border)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="ml-auto text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Table — Gestalt: semelhança, continuidade */}
          <div className="rounded-sm border overflow-hidden" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  {['ID', 'Descrição', 'Categoria', 'Método', 'Data', 'Valor'].map(h => (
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
                {filtered.map((tx, i) => (
                  <tr
                    key={tx.id}
                    onClick={() => setSelected(selected === tx.id ? null : tx.id)}
                    style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border)' : 'none',
                      background: selected === tx.id ? 'var(--color-accent-light)' : 'transparent',
                      cursor: 'pointer',
                      transition: 'background 0.12s',
                    }}
                  >
                    <td className="px-5 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{tx.id}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-sm font-medium" style={{ color: 'var(--color-navy)' }}>{tx.desc}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{ background: 'var(--color-bg)', color: 'var(--color-navy-400)', border: '1px solid var(--color-border)' }}
                      >
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{tx.method}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{tx.date}</span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className="text-sm font-semibold font-mono"
                        style={{ color: tx.amount > 0 ? 'var(--color-accent-dark)' : 'var(--color-red)' }}
                      >
                        {tx.amount > 0 ? '+' : '-'}{fmt(tx.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel — Gestalt: fechamento */}
        {selectedTx && (
          <div
            className="w-72 rounded-sm border p-6 self-start sticky top-6"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <div className="flex items-start justify-between mb-5">
              <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--color-navy)' }}>
                Detalhe
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-xs"
                style={{ color: 'var(--color-navy-400)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
            <div
              className="rounded-sm p-4 mb-5 text-center"
              style={{ background: selectedTx.amount > 0 ? 'var(--color-accent-light)' : 'var(--color-red-light)' }}
            >
              <p className="text-2xl font-semibold font-mono" style={{ color: selectedTx.amount > 0 ? 'var(--color-accent-dark)' : 'var(--color-red)' }}>
                {selectedTx.amount > 0 ? '+' : '-'}{fmt(selectedTx.amount)}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { k: 'ID', v: selectedTx.id },
                { k: 'Descrição', v: selectedTx.desc },
                { k: 'Categoria', v: selectedTx.category },
                { k: 'Método', v: selectedTx.method },
                { k: 'Data', v: selectedTx.date },
                { k: 'Status', v: 'Concluída' },
              ].map(row => (
                <div key={row.k}>
                  <p className="text-xs font-mono uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-navy-400)' }}>{row.k}</p>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-navy)' }}>{row.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
