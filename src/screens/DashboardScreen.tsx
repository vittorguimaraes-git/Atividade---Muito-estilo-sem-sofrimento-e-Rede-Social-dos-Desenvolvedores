export default function DashboardScreen() {
  const cards = [
    { label: 'Saldo Disponível', value: 'R$ 48.320,00', delta: '+2,4%', positive: true },
    { label: 'Investido', value: 'R$ 124.000,00', delta: '+8,1%', positive: true },
    { label: 'Despesas do Mês', value: 'R$ 6.840,00', delta: '+12%', positive: false },
    { label: 'Receita do Mês', value: 'R$ 18.500,00', delta: '+4,6%', positive: true },
  ]

  const recentTx = [
    { id: 'TXN-9821', desc: 'Salário Recebido', category: 'Entrada', amount: '+R$ 12.500,00', date: '21/09/2026', positive: true },
    { id: 'TXN-9820', desc: 'Netflix', category: 'Assinatura', amount: '-R$ 45,90', date: '20/09/2026', positive: false },
    { id: 'TXN-9819', desc: 'Supermercado Pão de Açúcar', category: 'Alimentação', amount: '-R$ 382,40', date: '19/09/2026', positive: false },
    { id: 'TXN-9818', desc: 'Transferência Recebida', category: 'Entrada', amount: '+R$ 800,00', date: '18/09/2026', positive: true },
    { id: 'TXN-9817', desc: 'Aluguel', category: 'Moradia', amount: '-R$ 2.200,00', date: '15/09/2026', positive: false },
  ]

  const alerts = [
    { type: 'info', msg: 'Fatura do cartão vence em 4 dias — R$ 1.240,00' },
    { type: 'success', msg: 'Meta de investimento atingida em 78%' },
    { type: 'warn', msg: 'Gastos com alimentação 18% acima da média' },
  ]

  const alertColors: Record<string, { bg: string; text: string; dot: string }> = {
    info: { bg: '#EFF6FF', text: '#1E40AF', dot: '#3B82F6' },
    success: { bg: 'var(--color-accent-light)', text: 'var(--color-accent-dark)', dot: 'var(--color-accent)' },
    warn: { bg: 'var(--color-amber-light)', text: '#92400E', dot: 'var(--color-amber)' },
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Header strip */}
      <div
        className="px-12 py-10"
        style={{ background: 'var(--color-navy)' }}
      >
        <p className="text-xs tracking-widest uppercase mb-1 font-mono" style={{ color: 'var(--color-navy-200)' }}>
          Segunda-feira, 21 de Setembro de 2026
        </p>
        <h1 className="font-display text-3xl font-semibold text-white mb-1">
          Olá, Marina Souza
        </h1>
        <p style={{ color: 'var(--color-navy-200)', fontSize: '0.875rem' }}>
          Aqui está um resumo da sua conta NexoPay
        </p>
      </div>

      <div className="px-12 py-8 max-w-[1400px] mx-auto">
        {/* KPI Cards — Gestalt: proximidade + semelhança */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {cards.map((c) => (
            <div
              key={c.label}
              className="rounded-sm p-6 border"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <p className="text-xs uppercase tracking-widest mb-3 font-mono" style={{ color: 'var(--color-navy-400)' }}>
                {c.label}
              </p>
              <p className="font-display text-2xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
                {c.value}
              </p>
              <span
                className="inline-flex items-center gap-1 text-xs font-mono font-medium px-2 py-0.5 rounded-full"
                style={{
                  background: c.positive ? 'var(--color-accent-light)' : 'var(--color-red-light)',
                  color: c.positive ? 'var(--color-accent-dark)' : 'var(--color-red)',
                }}
              >
                {c.positive ? '▲' : '▼'} {c.delta}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Recent transactions — Gestalt: continuidade */}
          <div
            className="col-span-2 rounded-sm border"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
              <h2 className="font-display font-semibold text-base" style={{ color: 'var(--color-navy)' }}>
                Movimentações Recentes
              </h2>
              <button
                className="text-xs font-medium"
                style={{ color: 'var(--color-accent)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Ver todas →
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  {['ID', 'Descrição', 'Categoria', 'Data', 'Valor'].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                      style={{ color: 'var(--color-navy-400)', fontFamily: 'var(--font-mono)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentTx.map((tx, i) => (
                  <tr
                    key={tx.id}
                    style={{
                      borderBottom: i < recentTx.length - 1 ? '1px solid var(--color-border)' : 'none',
                    }}
                  >
                    <td className="px-6 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{tx.id}</span>
                    </td>
                    <td className="px-6 py-3">
                      <span className="text-sm font-medium" style={{ color: 'var(--color-navy)' }}>{tx.desc}</span>
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{ background: 'var(--color-bg)', color: 'var(--color-navy-400)', border: '1px solid var(--color-border)' }}
                      >
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{tx.date}</span>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span
                        className="text-sm font-semibold font-mono"
                        style={{ color: tx.positive ? 'var(--color-accent-dark)' : 'var(--color-red)' }}
                      >
                        {tx.amount}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Alerts + Spending bar — Gestalt: fechamento + pregnância */}
          <div className="flex flex-col gap-5">
            <div
              className="rounded-sm border p-6"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <h2 className="font-display font-semibold text-base mb-4" style={{ color: 'var(--color-navy)' }}>
                Alertas
              </h2>
              <div className="flex flex-col gap-3">
                {alerts.map((a, i) => {
                  const colors = alertColors[a.type]
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-sm px-3 py-2.5"
                      style={{ background: colors.bg }}
                    >
                      <span
                        className="mt-1 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: colors.dot }}
                      />
                      <p className="text-xs leading-relaxed" style={{ color: colors.text }}>{a.msg}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div
              className="rounded-sm border p-6 flex-1"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <h2 className="font-display font-semibold text-base mb-5" style={{ color: 'var(--color-navy)' }}>
                Gastos por Categoria
              </h2>
              {[
                { cat: 'Moradia', pct: 62, val: 'R$ 2.200' },
                { cat: 'Alimentação', pct: 28, val: 'R$ 980' },
                { cat: 'Transporte', pct: 18, val: 'R$ 620' },
                { cat: 'Lazer', pct: 12, val: 'R$ 420' },
              ].map((item) => (
                <div key={item.cat} className="mb-4">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs font-medium" style={{ color: 'var(--color-navy)' }}>{item.cat}</span>
                    <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{item.val}</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: 'var(--color-bg)' }}>
                    <div
                      className="h-1.5 rounded-full"
                      style={{
                        width: `${item.pct}%`,
                        background: 'var(--color-accent)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
