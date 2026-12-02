import { useState } from 'react'

export default function RegistrationScreen() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', cpf: '', birthdate: '', phone: '',
    email: '', password: '', confirm: '',
    street: '', number: '', complement: '', city: '', state: '', zip: '',
    accountType: 'pessoal',
  })

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const steps = ['Dados Pessoais', 'Acesso', 'Endereço', 'Conta']

  const inputCls =
    'w-full px-4 py-2.5 text-sm border rounded-sm outline-none transition-colors'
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
    <div
      className="min-h-screen grid"
      style={{ gridTemplateColumns: '420px 1fr', background: 'var(--color-bg)' }}
    >
      {/* Left sidebar — Gestalt: pregnância, fechamento */}
      <div
        className="flex flex-col justify-between px-12 py-12"
        style={{ background: 'var(--color-navy)', minHeight: 'calc(100vh - 48px)' }}
      >
        <div>
          <div className="mb-12">
            <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: 'var(--color-navy-400)' }}>
              NexoPay
            </p>
            <h1 className="font-display text-3xl font-semibold text-white leading-tight">
              Crie sua<br />conta gratuita
            </h1>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-navy-200)' }}>
              Acesso completo a todas as funcionalidades da plataforma financeira mais completa do Brasil.
            </p>
          </div>

          {/* Step indicator — Gestalt: continuidade, semelhança */}
          <nav className="flex flex-col gap-0">
            {steps.map((s, i) => {
              const n = i + 1
              const done = step > n
              const curr = step === n
              return (
                <div key={s} className="flex items-start gap-4 relative">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 font-mono"
                      style={{
                        background: done ? 'var(--color-accent)' : curr ? 'var(--color-accent)' : 'var(--color-navy-800)',
                        color: done || curr ? '#000' : 'var(--color-navy-400)',
                        border: curr ? 'none' : done ? 'none' : '1px solid var(--color-navy-600)',
                      }}
                    >
                      {done ? '✓' : n}
                    </div>
                    {i < steps.length - 1 && (
                      <div
                        className="w-px mt-1 mb-1"
                        style={{
                          height: '32px',
                          background: done ? 'var(--color-accent)' : 'var(--color-navy-600)',
                        }}
                      />
                    )}
                  </div>
                  <div className="pt-0.5 pb-8">
                    <p
                      className="text-sm font-medium"
                      style={{ color: curr || done ? '#fff' : 'var(--color-navy-400)' }}
                    >
                      {s}
                    </p>
                    {curr && (
                      <p className="text-xs mt-0.5" style={{ color: 'var(--color-navy-200)' }}>
                        Em andamento
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </nav>
        </div>

        <p className="text-xs" style={{ color: 'var(--color-navy-400)' }}>
          Ao criar uma conta você concorda com nossos{' '}
          <span style={{ color: 'var(--color-accent)', cursor: 'pointer' }}>Termos de Uso</span> e{' '}
          <span style={{ color: 'var(--color-accent)', cursor: 'pointer' }}>Política de Privacidade</span>.
        </p>
      </div>

      {/* Right form area */}
      <div className="px-16 py-12 overflow-y-auto">
        <div className="max-w-[600px]">
          <div className="mb-8">
            <p className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: 'var(--color-navy-400)' }}>
              Passo {step} de {steps.length}
            </p>
            <h2 className="font-display text-2xl font-semibold" style={{ color: 'var(--color-navy)' }}>
              {steps[step - 1]}
            </h2>
          </div>

          {step === 1 && (
            <div className="flex flex-col gap-5">
              <div>
                <label style={labelStyle}>Nome Completo</label>
                <input className={inputCls} style={inputStyle} placeholder="Marina de Souza Alves" value={form.name} onChange={set('name')} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>CPF</label>
                  <input className={inputCls} style={inputStyle} placeholder="000.000.000-00" value={form.cpf} onChange={set('cpf')} />
                </div>
                <div>
                  <label style={labelStyle}>Data de Nascimento</label>
                  <input className={inputCls} style={inputStyle} type="date" value={form.birthdate} onChange={set('birthdate')} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Telefone</label>
                <input className={inputCls} style={inputStyle} placeholder="(11) 99999-0000" value={form.phone} onChange={set('phone')} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <div>
                <label style={labelStyle}>E-mail</label>
                <input className={inputCls} style={inputStyle} type="email" placeholder="marina@email.com" value={form.email} onChange={set('email')} />
              </div>
              <div>
                <label style={labelStyle}>Senha</label>
                <input className={inputCls} style={inputStyle} type="password" placeholder="Mínimo 8 caracteres" value={form.password} onChange={set('password')} />
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-1 flex-1 rounded-full" style={{
                      background: form.password.length >= i * 2 ? 'var(--color-accent)' : 'var(--color-border)',
                    }} />
                  ))}
                </div>
              </div>
              <div>
                <label style={labelStyle}>Confirmar Senha</label>
                <input className={inputCls} style={inputStyle} type="password" placeholder="Repita a senha" value={form.confirm} onChange={set('confirm')} />
                {form.confirm && form.password !== form.confirm && (
                  <p className="mt-1.5 text-xs" style={{ color: 'var(--color-red)' }}>As senhas não coincidem</p>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-3">
                  <label style={labelStyle}>Logradouro</label>
                  <input className={inputCls} style={inputStyle} placeholder="Rua, Avenida..." value={form.street} onChange={set('street')} />
                </div>
                <div>
                  <label style={labelStyle}>Número</label>
                  <input className={inputCls} style={inputStyle} placeholder="123" value={form.number} onChange={set('number')} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Complemento</label>
                <input className={inputCls} style={inputStyle} placeholder="Apto, Bloco (opcional)" value={form.complement} onChange={set('complement')} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label style={labelStyle}>Cidade</label>
                  <input className={inputCls} style={inputStyle} placeholder="São Paulo" value={form.city} onChange={set('city')} />
                </div>
                <div>
                  <label style={labelStyle}>CEP</label>
                  <input className={inputCls} style={inputStyle} placeholder="00000-000" value={form.zip} onChange={set('zip')} />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-5">
              <div>
                <label style={labelStyle}>Tipo de Conta</label>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  {[{ val: 'pessoal', label: 'Conta Pessoal', desc: 'Para uso individual' }, { val: 'empresarial', label: 'Conta Empresarial', desc: 'Para pessoa jurídica' }].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setForm(f => ({ ...f, accountType: opt.val }))}
                      className="p-4 rounded-sm border text-left transition-all"
                      style={{
                        border: form.accountType === opt.val ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                        background: form.accountType === opt.val ? 'var(--color-accent-light)' : 'var(--color-surface)',
                        cursor: 'pointer',
                      }}
                    >
                      <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>{opt.label}</p>
                      <p className="text-xs" style={{ color: 'var(--color-navy-400)' }}>{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div
                className="p-4 rounded-sm border"
                style={{ background: 'var(--color-accent-light)', borderColor: 'var(--color-accent)' }}
              >
                <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>Resumo</p>
                <div className="flex flex-col gap-1">
                  {[
                    { k: 'Nome', v: form.name || '—' },
                    { k: 'E-mail', v: form.email || '—' },
                    { k: 'Tipo', v: form.accountType === 'pessoal' ? 'Conta Pessoal' : 'Conta Empresarial' },
                  ].map(row => (
                    <div key={row.k} className="flex justify-between">
                      <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>{row.k}</span>
                      <span className="text-xs font-medium" style={{ color: 'var(--color-navy)' }}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
            {step > 1 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="px-6 py-2.5 text-sm font-medium rounded-sm border transition-colors"
                style={{ border: '1px solid var(--color-border)', color: 'var(--color-navy-400)', background: 'transparent', cursor: 'pointer' }}
              >
                ← Voltar
              </button>
            ) : <div />}
            <button
              onClick={() => step < 4 ? setStep(s => s + 1) : undefined}
              className="px-8 py-2.5 text-sm font-semibold rounded-sm transition-colors"
              style={{
                background: 'var(--color-accent)',
                color: '#000',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
              }}
            >
              {step < 4 ? 'Continuar →' : 'Criar Conta'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
