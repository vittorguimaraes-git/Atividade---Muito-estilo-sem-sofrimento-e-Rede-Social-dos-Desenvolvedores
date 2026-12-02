import { useState } from 'react'

interface Props {
  onLogin: () => void
}

export default function LoginScreen({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(false)
    if (!email || !password) { setError(true); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); onLogin() }, 900)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 16px',
    fontSize: '0.875rem',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#fff',
    borderRadius: '2px',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    transition: 'border-color 0.15s',
  }

  return (
    <div
      className="min-h-screen grid"
      style={{ gridTemplateColumns: '1fr 480px', background: 'var(--color-navy)' }}
    >
      {/* Left — brand + visual — Gestalt: pregnância, fechamento */}
      <div
        className="relative flex flex-col justify-between px-16 py-14 overflow-hidden"
        style={{ background: 'var(--color-navy)' }}
      >
        {/* Background grid lines — Gestalt: continuidade */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.04 }}
          preserveAspectRatio="none"
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={`${i * 5.26}%`} y1="0"
              x2={`${i * 5.26}%`} y2="100%"
              stroke="white" strokeWidth="1"
            />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0" y1={`${i * 6.67}%`}
              x2="100%" y2={`${i * 6.67}%`}
              stroke="white" strokeWidth="1"
            />
          ))}
        </svg>

        {/* Accent circle — Gestalt: pregnância */}
        <div
          className="absolute"
          style={{
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,200,83,0.12) 0%, transparent 70%)',
            bottom: '-100px',
            left: '-80px',
            pointerEvents: 'none',
          }}
        />

        <div className="relative">
          <p
            className="font-display font-semibold text-lg tracking-widest uppercase mb-1"
            style={{ color: 'var(--color-accent)', letterSpacing: '0.14em' }}
          >
            NexoPay
          </p>
          <p className="text-xs font-mono tracking-wider" style={{ color: 'var(--color-navy-400)' }}>
            Plataforma Financeira
          </p>
        </div>

        <div className="relative">
          <h1
            className="font-display font-semibold leading-tight mb-6"
            style={{ fontSize: '3rem', color: '#fff', lineHeight: 1.1 }}
          >
            Suas finanças<br />
            <span style={{ color: 'var(--color-accent)' }}>inteligentes</span><br />
            em um lugar.
          </h1>
          <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--color-navy-200)' }}>
            Gerencie investimentos, realize transferências e acompanhe cada centavo com clareza e segurança.
          </p>

          {/* Stats row — Gestalt: semelhança, proximidade */}
          <div className="flex gap-10 mt-10">
            {[
              { val: 'R$ 2,4 bi', label: 'Gerenciados' },
              { val: '840 mil', label: 'Clientes' },
              { val: '99,98%', label: 'Uptime' },
            ].map(s => (
              <div key={s.label}>
                <p className="font-display font-semibold text-xl" style={{ color: '#fff' }}>{s.val}</p>
                <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--color-navy-400)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <p className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>
            © 2026 NexoPay · Todos os direitos reservados
          </p>
        </div>
      </div>

      {/* Right — login form — Gestalt: fechamento, pregnância */}
      <div
        className="flex flex-col justify-center px-12 py-14"
        style={{ background: 'var(--color-navy-800)', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: 'var(--color-navy-400)' }}>
            Acesso à plataforma
          </p>
          <h2 className="font-display text-2xl font-semibold text-white">
            Bem-vindo de volta
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.09em',
                color: 'var(--color-navy-200)',
                marginBottom: '8px',
                fontWeight: 500,
              }}
            >
              E-mail
            </label>
            <input
              type="email"
              style={inputStyle}
              placeholder="seu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: 'var(--color-navy-200)',
                  fontWeight: 500,
                }}
              >
                Senha
              </label>
              <button
                type="button"
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--color-accent)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Esqueci a senha
              </button>
            </div>
            <input
              type="password"
              style={inputStyle}
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-sm text-xs font-mono"
              style={{ background: 'rgba(229,57,53,0.12)', border: '1px solid rgba(229,57,53,0.3)', color: '#EF9A9A' }}
            >
              <span>⚠</span> E-mail ou senha incorretos. Tente novamente.
            </div>
          )}

          {/* Remember me — Gestalt: proximidade */}
          <label
            className="flex items-center gap-3 cursor-pointer select-none"
            style={{ marginTop: '-4px' }}
          >
            <div
              onClick={() => setRemember(r => !r)}
              className="w-4 h-4 rounded-sm flex items-center justify-center flex-shrink-0 transition-colors"
              style={{
                background: remember ? 'var(--color-accent)' : 'transparent',
                border: remember ? '1px solid var(--color-accent)' : '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {remember && <span style={{ fontSize: '10px', color: '#000', fontWeight: 700 }}>✓</span>}
            </div>
            <span className="text-xs" style={{ color: 'var(--color-navy-200)', fontFamily: 'var(--font-mono)' }}>
              Manter conectado por 30 dias
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="py-3 font-display font-semibold text-sm rounded-sm transition-opacity mt-1"
            style={{
              background: loading ? 'rgba(0,200,83,0.6)' : 'var(--color-accent)',
              color: '#000',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Verificando...' : 'Entrar na conta →'}
          </button>
        </form>

        {/* Divider — Gestalt: continuidade */}
        <div className="flex items-center gap-4 my-7">
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <span className="text-xs font-mono" style={{ color: 'var(--color-navy-400)' }}>ou</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Social login — Gestalt: semelhança */}
        <div className="flex flex-col gap-3">
          {[
            { icon: 'G', label: 'Continuar com Google' },
            { icon: '🪪', label: 'Entrar com Gov.br' },
          ].map(opt => (
            <button
              key={opt.label}
              type="button"
              className="flex items-center justify-center gap-3 py-2.5 text-sm font-medium rounded-sm transition-colors"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              <span style={{ fontSize: '0.9rem' }}>{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>

        <p className="text-center text-xs mt-8" style={{ color: 'var(--color-navy-400)', fontFamily: 'var(--font-mono)' }}>
          Não tem conta?{' '}
          <span style={{ color: 'var(--color-accent)', cursor: 'pointer' }}>
            Cadastre-se grátis
          </span>
        </p>

        <div
          className="flex items-center justify-center gap-2 mt-6 pt-6 border-t text-xs font-mono"
          style={{ borderColor: 'rgba(255,255,255,0.06)', color: 'var(--color-navy-400)' }}
        >
          <span>🔒</span> Conexão criptografada · SSL/TLS
        </div>
      </div>
    </div>
  )
}
