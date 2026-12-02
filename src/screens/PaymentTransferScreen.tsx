import { useState } from 'react'

type Step = 'form' | 'confirm' | 'success'

const contacts = [
  { id: 'c1', name: 'Carlos Mendes', bank: 'Nubank', key: 'carlos@email.com' },
  { id: 'c2', name: 'Fernanda Lima', bank: 'Itaú', key: '(11) 98765-4321' },
  { id: 'c3', name: 'Rafael Torres', bank: 'Bradesco', key: '012.345.678-90' },
  { id: 'c4', name: 'Ana Beatriz Costa', bank: 'Caixa', key: 'anabeatriz@pix.com' },
]

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

export default function PaymentTransferScreen() {
  const [step, setStep] = useState<Step>('form')
  const [selected, setSelected] = useState<string>('')
  const [keyType, setKeyType] = useState('pix')
  const [keyValue, setKeyValue] = useState('')
  const [amount, setAmount] = useState('')
  const [desc, setDesc] = useState('')
  const [method, setMethod] = useState<'pix' | 'ted'>('pix')

  const contact = contacts.find(c => c.id === selected)
  const amountNum = parseFloat(amount.replace(',', '.')) || 0

  const inputStyle = {
    background: 'var(--color-bg)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-navy)',
    fontFamily: 'var(--font-body)',
  }
  const labelStyle = {
    display: 'block',
    fontSize: '0.7rem',
    fontFamily: 'var(--font-mono)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    color: 'var(--color-navy-400)',
    marginBottom: '6px',
    fontWeight: 500,
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-[1100px] mx-auto px-12 py-10">
        <p className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: 'var(--color-navy-400)' }}>Operações</p>
        <h1 className="font-display text-2xl font-semibold mb-8" style={{ color: 'var(--color-navy)' }}>
          Transferência e Pagamento
        </h1>

        {step === 'form' && (
          <div className="grid gap-6" style={{ gridTemplateColumns: '1fr 360px' }}>
            {/* Left: form */}
            <div className="flex flex-col gap-5">
              {/* Method selector — Gestalt: semelhança */}
              <div
                className="rounded-sm border p-5"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <label style={labelStyle}>Tipo de Transferência</label>
                <div className="flex gap-3 mt-1">
                  {([['pix', 'PIX', 'Instantâneo, 24h'], ['ted', 'TED', 'Dias úteis, até 17h']] as const).map(([v, label, sub]) => (
                    <button
                      key={v}
                      onClick={() => setMethod(v)}
                      className="flex-1 p-4 rounded-sm border text-left transition-all"
                      style={{
                        border: method === v ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                        background: method === v ? 'var(--color-accent-light)' : 'var(--color-bg)',
                        cursor: 'pointer',
                      }}
                    >
                      <p className="font-display font-semibold text-sm mb-0.5" style={{ color: 'var(--color-navy)' }}>{label}</p>
                      <p className="text-xs" style={{ color: 'var(--color-navy-400)' }}>{sub}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient — Gestalt: proximidade, fechamento */}
              <div
                className="rounded-sm border p-5"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <p className="font-display font-semibold text-sm mb-4" style={{ color: 'var(--color-navy)' }}>
                  Destinatário
                </p>
                {method === 'pix' && (
                  <div className="flex flex-col gap-4">
                    <div>
                      <label style={labelStyle}>Tipo de Chave PIX</label>
                      <div className="flex gap-2 mt-1">
                        {['CPF/CNPJ', 'E-mail', 'Telefone', 'Aleatória'].map(k => (
                          <button
                            key={k}
                            onClick={() => setKeyType(k)}
                            className="px-3 py-1.5 text-xs rounded-full border transition-colors"
                            style={{
                              background: keyType === k ? 'var(--color-navy)' : 'transparent',
                              color: keyType === k ? '#fff' : 'var(--color-navy-400)',
                              border: keyType === k ? '1px solid var(--color-navy)' : '1px solid var(--color-border)',
                              cursor: 'pointer',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                            }}
                          >
                            {k}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label style={labelStyle}>Chave PIX</label>
                      <input
                        className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none"
                        style={inputStyle}
                        placeholder="Informe a chave PIX"
                        value={keyValue}
                        onChange={e => setKeyValue(e.target.value)}
                      />
                    </div>
                  </div>
                )}
                {method === 'ted' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label style={labelStyle}>Banco</label>
                      <select className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none" style={inputStyle}>
                        <option>Selecione o banco</option>
                        <option>Itaú (341)</option>
                        <option>Bradesco (237)</option>
                        <option>Banco do Brasil (001)</option>
                        <option>Caixa (104)</option>
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Agência</label>
                      <input className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none" style={inputStyle} placeholder="0000" />
                    </div>
                    <div>
                      <label style={labelStyle}>Conta</label>
                      <input className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none" style={inputStyle} placeholder="00000-0" />
                    </div>
                    <div>
                      <label style={labelStyle}>Nome do Titular</label>
                      <input className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none" style={inputStyle} placeholder="Nome completo" />
                    </div>
                  </div>
                )}
              </div>

              {/* Amount + description */}
              <div
                className="rounded-sm border p-5"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <p className="font-display font-semibold text-sm mb-4" style={{ color: 'var(--color-navy)' }}>Valor e Descrição</p>
                <div className="flex flex-col gap-4">
                  <div>
                    <label style={labelStyle}>Valor (R$)</label>
                    <input
                      className="w-full px-4 py-3 text-xl font-semibold font-mono border rounded-sm outline-none"
                      style={{ ...inputStyle, letterSpacing: '0.02em' }}
                      placeholder="0,00"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                    />
                    <p className="mt-1.5 text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>
                      Saldo disponível: R$ 48.320,00
                    </p>
                  </div>
                  <div>
                    <label style={labelStyle}>Descrição (opcional)</label>
                    <input
                      className="w-full px-4 py-2.5 text-sm border rounded-sm outline-none"
                      style={inputStyle}
                      placeholder="Ex: Pagamento de serviços"
                      value={desc}
                      onChange={e => setDesc(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep('confirm')}
                disabled={!amountNum}
                className="px-8 py-3 font-display font-semibold text-sm rounded-sm transition-opacity"
                style={{
                  background: 'var(--color-accent)',
                  color: '#000',
                  border: 'none',
                  cursor: amountNum ? 'pointer' : 'not-allowed',
                  opacity: amountNum ? 1 : 0.4,
                }}
              >
                Revisar Transferência →
              </button>
            </div>

            {/* Right: contacts — Gestalt: semelhança, proximidade */}
            <div
              className="rounded-sm border p-5 self-start"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <p className="font-display font-semibold text-sm mb-4" style={{ color: 'var(--color-navy)' }}>
                Contatos Frequentes
              </p>
              <div className="flex flex-col gap-2">
                {contacts.map(c => (
                  <button
                    key={c.id}
                    onClick={() => { setSelected(c.id); setKeyValue(c.key) }}
                    className="flex items-center gap-3 p-3 rounded-sm border text-left transition-all w-full"
                    style={{
                      border: selected === c.id ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: selected === c.id ? 'var(--color-accent-light)' : 'var(--color-bg)',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display font-semibold text-sm flex-shrink-0"
                      style={{ background: 'var(--color-navy)', color: '#fff' }}
                    >
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--color-navy)' }}>{c.name}</p>
                      <p className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{c.bank} · {c.key}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'confirm' && (
          <div className="max-w-[520px] mx-auto">
            <div
              className="rounded-sm border p-8"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <p className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--color-navy-400)' }}>Confirmação</p>
              <h2 className="font-display text-xl font-semibold mb-6" style={{ color: 'var(--color-navy)' }}>Revise os dados</h2>

              <div
                className="rounded-sm p-5 mb-6 text-center"
                style={{ background: 'var(--color-accent-light)', border: '1px solid var(--color-accent)' }}
              >
                <p className="text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--color-accent-dark)' }}>
                  Valor da Transferência
                </p>
                <p className="font-display text-3xl font-semibold" style={{ color: 'var(--color-navy)' }}>
                  {fmt(amountNum)}
                </p>
              </div>

              <div className="flex flex-col gap-4 mb-6">
                {[
                  { k: 'Tipo', v: method.toUpperCase() },
                  { k: 'Destinatário', v: contact ? contact.name : keyValue },
                  { k: 'Chave / Dados', v: contact ? contact.key : keyValue },
                  { k: 'Descrição', v: desc || '—' },
                  { k: 'Data', v: '21/09/2026' },
                ].map(row => (
                  <div key={row.k} className="flex justify-between items-center py-2 border-b" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--color-navy-400)' }}>{row.k}</span>
                    <span className="text-sm font-medium" style={{ color: 'var(--color-navy)' }}>{row.v}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('form')}
                  className="flex-1 py-2.5 text-sm font-medium rounded-sm border"
                  style={{ border: '1px solid var(--color-border)', color: 'var(--color-navy-400)', background: 'transparent', cursor: 'pointer' }}
                >
                  ← Editar
                </button>
                <button
                  onClick={() => setStep('success')}
                  className="flex-1 py-2.5 font-display font-semibold text-sm rounded-sm"
                  style={{ background: 'var(--color-accent)', color: '#000', border: 'none', cursor: 'pointer' }}
                >
                  Confirmar Transferência
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="max-w-[480px] mx-auto text-center">
            <div
              className="rounded-sm border p-10"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6"
                style={{ background: 'var(--color-accent)', color: '#000' }}
              >
                ✓
              </div>
              <h2 className="font-display text-2xl font-semibold mb-2" style={{ color: 'var(--color-navy)' }}>
                Transferência Realizada!
              </h2>
              <p className="text-sm mb-6" style={{ color: 'var(--color-navy-400)' }}>
                {fmt(amountNum)} foram enviados com sucesso via {method.toUpperCase()}.
              </p>
              <p className="text-xs font-mono mb-8" style={{ color: 'var(--color-navy-400)' }}>
                ID: TXN-9822 · 21/09/2026 às 14:32
              </p>
              <button
                onClick={() => { setStep('form'); setAmount(''); setDesc(''); setSelected(''); setKeyValue('') }}
                className="px-8 py-2.5 font-display font-semibold text-sm rounded-sm"
                style={{ background: 'var(--color-navy)', color: '#fff', border: 'none', cursor: 'pointer' }}
              >
                Nova Transferência
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
