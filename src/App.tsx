import { useState } from 'react'
import LoginScreen from './screens/LoginScreen'
import RegistrationScreen from './screens/RegistrationScreen'
import TransactionListScreen from './screens/TransactionListScreen'
import InvestmentPortfolioScreen from './screens/InvestmentPortfolioScreen'
import PaymentTransferScreen from './screens/PaymentTransferScreen'
import DashboardScreen from './screens/DashboardScreen'

const screens = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'registration', label: 'Cadastro' },
  { id: 'transactions', label: 'Transações' },
  { id: 'investments', label: 'Investimentos' },
  { id: 'transfer', label: 'Transferência' },
]

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [active, setActive] = useState('dashboard')

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Top nav */}
      <div
        className="fixed top-0 left-0 right-0 z-50 flex items-center"
        style={{
          background: 'var(--color-navy)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          className="px-6 py-3 font-display font-semibold text-sm tracking-widest uppercase"
          style={{ color: 'var(--color-accent)', letterSpacing: '0.12em' }}
        >
          NexoPay
        </div>
        <div className="flex items-center ml-4">
          {screens.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className="px-5 py-3 text-xs font-medium tracking-wide transition-colors cursor-pointer"
              style={{
                fontFamily: 'var(--font-body)',
                color: active === s.id ? 'var(--color-accent)' : 'var(--color-navy-200)',
                borderBottom: active === s.id ? '2px solid var(--color-accent)' : '2px solid transparent',
                background: 'transparent',
                border: 'none',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setLoggedIn(false)}
          className="ml-auto mr-4 px-4 py-1.5 text-xs font-mono rounded-sm transition-colors"
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: 'var(--color-navy-200)',
            border: '1px solid rgba(255,255,255,0.1)',
            cursor: 'pointer',
          }}
        >
          Sair
        </button>
      </div>

      <div className="pt-[48px]">
        {active === 'dashboard' && <DashboardScreen />}
        {active === 'registration' && <RegistrationScreen />}
        {active === 'transactions' && <TransactionListScreen />}
        {active === 'investments' && <InvestmentPortfolioScreen />}
        {active === 'transfer' && <PaymentTransferScreen />}
      </div>
    </div>
  )
}
