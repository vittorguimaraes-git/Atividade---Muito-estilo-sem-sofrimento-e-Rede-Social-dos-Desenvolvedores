import './index.css'

const money = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Math.abs(value))

const loginScreen = document.querySelector('#login-screen')
const bankingApp = document.querySelector('#banking-app')
const loginForm = document.querySelector('#login-form')
const loginError = document.querySelector('#login-error')
const mobileMenuButton = document.querySelector('#mobile-menu-button')
const appNavigation = document.querySelector('#app-navigation')

function showApp(screen = 'dashboard') {
  loginScreen.classList.add('hidden')
  bankingApp.classList.remove('hidden')
  switchScreen(screen)
}

function switchScreen(screen) {
  document.querySelectorAll('.app-screen').forEach((section) => section.classList.add('hidden'))
  document.querySelector(`#${screen}`)?.classList.remove('hidden')
  document.querySelectorAll('.nav-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.screen === screen)
  })
  appNavigation.classList.remove('open')
  mobileMenuButton.setAttribute('aria-expanded', 'false')
  window.scrollTo({ top: 0, behavior: 'instant' })
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault()
  const email = document.querySelector('#login-email').value.trim()
  const password = document.querySelector('#login-password').value.trim()
  if (!email || !password) {
    loginError.classList.remove('hidden')
    return
  }
  loginError.classList.add('hidden')
  const button = loginForm.querySelector('[type="submit"]')
  button.textContent = 'Verificando...'
  button.disabled = true
  window.setTimeout(() => {
    button.textContent = 'Entrar na conta →'
    button.disabled = false
    showApp()
  }, 500)
})

document.querySelectorAll('.nav-button').forEach((button) => {
  button.addEventListener('click', () => switchScreen(button.dataset.screen))
})

mobileMenuButton.addEventListener('click', () => {
  const isOpen = appNavigation.classList.toggle('open')
  mobileMenuButton.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll('[data-go]').forEach((button) => {
  button.addEventListener('click', () => switchScreen(button.dataset.go))
})

document.querySelector('#logout-button').addEventListener('click', () => {
  bankingApp.classList.add('hidden')
  loginScreen.classList.remove('hidden')
  loginForm.reset()
})

// Cadastro em quatro etapas
const registrationTitles = ['Dados pessoais', 'Acesso', 'Endereço', 'Conta']
let registrationStep = 1

function renderRegistrationStep() {
  document.querySelectorAll('[data-step-panel]').forEach((panel) => {
    panel.classList.toggle('hidden', Number(panel.dataset.stepPanel) !== registrationStep)
  })
  document.querySelector('#step-counter').textContent = `Passo ${registrationStep} de 4`
  document.querySelector('#step-title').textContent = registrationTitles[registrationStep - 1]
  document.querySelector('#registration-back').classList.toggle('invisible', registrationStep === 1)
  document.querySelector('#registration-next').textContent =
    registrationStep === 4 ? 'Criar conta' : 'Continuar →'

  document.querySelectorAll('#registration-steps .step-item').forEach((item, index) => {
    item.classList.toggle('active', index + 1 === registrationStep)
    item.classList.toggle('done', index + 1 < registrationStep)
    item.querySelector('span').textContent = index + 1 < registrationStep ? '✓' : String(index + 1)
    item.querySelector('small').textContent = index + 1 === registrationStep ? 'Em andamento' : ''
  })

  if (registrationStep === 4) {
    const form = document.querySelector('#registration-form')
    document.querySelector('#summary-name').textContent = form.elements.name.value || '—'
    document.querySelector('#summary-email').textContent = form.elements.email.value || '—'
  }
}

document.querySelector('#registration-next').addEventListener('click', () => {
  if (registrationStep < 4) {
    registrationStep += 1
    renderRegistrationStep()
  } else {
    document.querySelector('#registration-next').textContent = 'Conta criada'
  }
})

document.querySelector('#registration-back').addEventListener('click', () => {
  registrationStep = Math.max(1, registrationStep - 1)
  renderRegistrationStep()
})

document.querySelectorAll('[data-account]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-account]').forEach((item) => item.classList.remove('selected'))
    button.classList.add('selected')
    document.querySelector('#summary-account').textContent = button.dataset.account
  })
})

// Transações
const transactions = [
  { id: 'TXN-9821', description: 'Salário — Empresa XYZ', category: 'Receita', amount: 12500, date: '21/09/2026', method: 'TED' },
  { id: 'TXN-9820', description: 'Netflix', category: 'Assinatura', amount: -45.9, date: '20/09/2026', method: 'Débito' },
  { id: 'TXN-9819', description: 'Pão de Açúcar', category: 'Alimentação', amount: -382.4, date: '19/09/2026', method: 'Crédito' },
  { id: 'TXN-9818', description: 'Transferência — Carlos Mendes', category: 'Receita', amount: 800, date: '18/09/2026', method: 'PIX' },
  { id: 'TXN-9817', description: 'Aluguel — Imobiliária Central', category: 'Moradia', amount: -2200, date: '15/09/2026', method: 'TED' },
  { id: 'TXN-9816', description: 'Farmácia São Paulo', category: 'Saúde', amount: -128.5, date: '14/09/2026', method: 'Débito' },
  { id: 'TXN-9815', description: 'Rendimento CDB', category: 'Receita', amount: 310.2, date: '13/09/2026', method: 'Automático' },
  { id: 'TXN-9814', description: 'Uber', category: 'Transporte', amount: -62, date: '12/09/2026', method: 'Crédito' },
  { id: 'TXN-9813', description: 'iFood', category: 'Alimentação', amount: -89.9, date: '11/09/2026', method: 'Crédito' },
  { id: 'TXN-9812', description: 'Academia Smart Fit', category: 'Saúde', amount: -119.9, date: '10/09/2026', method: 'Débito' },
  { id: 'TXN-9811', description: 'Dividendos ITSA4', category: 'Receita', amount: 540, date: '08/09/2026', method: 'Automático' },
  { id: 'TXN-9810', description: 'Combustível Shell', category: 'Transporte', amount: -180, date: '07/09/2026', method: 'Crédito' },
]

let transactionCategory = 'Todas'
let selectedTransaction = null

function filteredTransactions() {
  const search = document.querySelector('#tx-search').value.trim().toLocaleLowerCase('pt-BR')
  return transactions.filter(
    (transaction) =>
      (transactionCategory === 'Todas' || transaction.category === transactionCategory) &&
      transaction.description.toLocaleLowerCase('pt-BR').includes(search),
  )
}

function renderTransactions() {
  const list = filteredTransactions()
  document.querySelector('#tx-count').textContent = `${list.length} resultado${list.length === 1 ? '' : 's'}`
  document.querySelector('#transactions-body').innerHTML = list
    .map(
      (transaction) => `
        <tr data-transaction="${transaction.id}" class="${selectedTransaction?.id === transaction.id ? 'bg-green-50' : ''} cursor-pointer hover:bg-slate-50">
          <td>${transaction.id}</td>
          <td class="cell-main">${transaction.description}</td>
          <td><span class="tag">${transaction.category}</span></td>
          <td>${transaction.method}</td>
          <td>${transaction.date}</td>
          <td class="${transaction.amount > 0 ? 'amount-positive' : 'amount-negative'}">
            ${transaction.amount > 0 ? '+' : '-'}${money(transaction.amount)}
          </td>
        </tr>`,
    )
    .join('')

  const total = list.reduce((sum, item) => sum + item.amount, 0)
  const income = list.filter((item) => item.amount > 0).reduce((sum, item) => sum + item.amount, 0)
  const expense = list.filter((item) => item.amount < 0).reduce((sum, item) => sum + item.amount, 0)
  document.querySelector('#tx-total').textContent = `${total < 0 ? '-' : ''}${money(total)}`
  document.querySelector('#tx-income').textContent = money(income)
  document.querySelector('#tx-expense').textContent = `-${money(expense)}`

  document.querySelectorAll('[data-transaction]').forEach((row) => {
    row.addEventListener('click', () => {
      selectedTransaction = transactions.find((item) => item.id === row.dataset.transaction)
      renderTransactions()
      renderTransactionDetail()
    })
  })
}

function renderTransactionDetail() {
  const detail = document.querySelector('#transaction-detail')
  if (!selectedTransaction) {
    detail.classList.add('hidden')
    return
  }
  detail.classList.remove('hidden')
  detail.innerHTML = `
    <div class="mb-5 flex items-center justify-between">
      <h2 class="section-title">Detalhe</h2>
      <button id="close-transaction" class="font-mono text-xs text-slate-500">Fechar</button>
    </div>
    <div class="mb-5 bg-${selectedTransaction.amount > 0 ? 'green' : 'red'}-50 p-4 text-center">
      <strong class="font-mono text-xl ${selectedTransaction.amount > 0 ? 'text-accent-dark' : 'text-red'}">
        ${selectedTransaction.amount > 0 ? '+' : '-'}${money(selectedTransaction.amount)}
      </strong>
    </div>
    <dl>
      <div class="detail-row"><dt>ID</dt><dd>${selectedTransaction.id}</dd></div>
      <div class="detail-row"><dt>Descrição</dt><dd>${selectedTransaction.description}</dd></div>
      <div class="detail-row"><dt>Categoria</dt><dd>${selectedTransaction.category}</dd></div>
      <div class="detail-row"><dt>Método</dt><dd>${selectedTransaction.method}</dd></div>
      <div class="detail-row"><dt>Status</dt><dd>Concluída</dd></div>
    </dl>`
  document.querySelector('#close-transaction').addEventListener('click', () => {
    selectedTransaction = null
    renderTransactionDetail()
    renderTransactions()
  })
}

document.querySelector('#tx-search').addEventListener('input', renderTransactions)
document.querySelectorAll('#tx-filters [data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    transactionCategory = button.dataset.category
    document.querySelectorAll('#tx-filters .filter-chip').forEach((chip) => chip.classList.remove('active'))
    button.classList.add('active')
    renderTransactions()
  })
})

// Investimentos
const assets = [
  { ticker: 'PETR4', name: 'Petrobras PN', type: 'Ação', quantity: 200, average: 38.4, current: 42.1 },
  { ticker: 'ITSA4', name: 'Itaúsa PN', type: 'Ação', quantity: 500, average: 10.2, current: 11.8 },
  { ticker: 'MXRF11', name: 'Maxi Renda FII', type: 'FII', quantity: 120, average: 10.5, current: 10.85 },
  { ticker: 'CDB-BB-2028', name: 'CDB Banco do Brasil 2028', type: 'Renda Fixa', quantity: 1, average: 25000, current: 27310 },
  { ticker: 'LCI-CEF', name: 'LCI Caixa Econômica', type: 'Renda Fixa', quantity: 1, average: 10000, current: 10840 },
  { ticker: 'BTC', name: 'Bitcoin', type: 'Cripto', quantity: 0.18, average: 280000, current: 342000 },
]

function renderAssets(type = 'Todos') {
  const list = assets.filter((asset) => type === 'Todos' || asset.type === type)
  document.querySelector('#assets-body').innerHTML = list
    .map((asset) => {
      const returnValue = ((asset.current - asset.average) / asset.average) * 100
      return `
        <tr>
          <td><span class="block font-semibold text-navy">${asset.ticker}</span><small class="font-sans">${asset.name}</small></td>
          <td><span class="tag">${asset.type}</span></td>
          <td>${asset.quantity}</td>
          <td>${money(asset.average)}</td>
          <td class="!font-semibold !text-navy">${money(asset.current)}</td>
          <td class="!font-semibold !text-navy">${money(asset.current * asset.quantity)}</td>
          <td><span class="positive-pill">+${returnValue.toFixed(2)}%</span></td>
        </tr>`
    })
    .join('')
}

document.querySelectorAll('#asset-filters [data-type]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('#asset-filters .filter-chip').forEach((chip) => chip.classList.remove('active'))
    button.classList.add('active')
    renderAssets(button.dataset.type)
  })
})

// Transferência
const contacts = [
  { name: 'Carlos Mendes', bank: 'Nubank', key: 'carlos@email.com' },
  { name: 'Fernanda Lima', bank: 'Itaú', key: '(11) 98765-4321' },
  { name: 'Rafael Torres', bank: 'Bradesco', key: '012.345.678-90' },
  { name: 'Ana Beatriz Costa', bank: 'Caixa', key: 'anabeatriz@pix.com' },
]

let transferMethod = 'pix'
let selectedContact = null

document.querySelector('#contacts').innerHTML = contacts
  .map(
    (contact, index) => `
      <button class="contact-card" type="button" data-contact="${index}">
        <span>${contact.name.charAt(0)}</span>
        <span><b>${contact.name}</b><small>${contact.bank} · ${contact.key}</small></span>
      </button>`,
  )
  .join('')

document.querySelectorAll('[data-method]').forEach((button) => {
  button.addEventListener('click', () => {
    transferMethod = button.dataset.method
    document.querySelectorAll('[data-method]').forEach((item) => item.classList.remove('selected'))
    button.classList.add('selected')
    document.querySelector('#pix-fields').classList.toggle('hidden', transferMethod !== 'pix')
    document.querySelector('#ted-fields').classList.toggle('hidden', transferMethod !== 'ted')
    document.querySelector('#ted-fields').classList.toggle('grid', transferMethod === 'ted')
  })
})

document.querySelectorAll('[data-contact]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedContact = contacts[Number(button.dataset.contact)]
    document.querySelectorAll('[data-contact]').forEach((item) => item.classList.remove('selected'))
    button.classList.add('selected')
    document.querySelector('#pix-key').value = selectedContact.key
  })
})

const transferAmount = document.querySelector('#transfer-amount')
const reviewTransfer = document.querySelector('#review-transfer')
transferAmount.addEventListener('input', () => {
  reviewTransfer.disabled = !(Number.parseFloat(transferAmount.value.replace(',', '.')) > 0)
})

function setTransferView(view) {
  document.querySelector('#transfer-form-view').classList.toggle('hidden', view !== 'form')
  document.querySelector('#transfer-confirm-view').classList.toggle('hidden', view !== 'confirm')
  document.querySelector('#transfer-success-view').classList.toggle('hidden', view !== 'success')
}

reviewTransfer.addEventListener('click', () => {
  const amountValue = Number.parseFloat(transferAmount.value.replace(',', '.'))
  const key = document.querySelector('#pix-key').value || 'Dados bancários informados'
  const recipient = selectedContact?.name || key
  const description = document.querySelector('#transfer-description').value || '—'
  document.querySelector('#confirm-amount').textContent = money(amountValue)
  document.querySelector('#transfer-summary').innerHTML = `
    <div class="detail-row"><dt>Tipo</dt><dd>${transferMethod.toUpperCase()}</dd></div>
    <div class="detail-row"><dt>Destinatário</dt><dd>${recipient}</dd></div>
    <div class="detail-row"><dt>Chave / Dados</dt><dd>${key}</dd></div>
    <div class="detail-row"><dt>Descrição</dt><dd>${description}</dd></div>
    <div class="detail-row"><dt>Data</dt><dd>21/09/2026</dd></div>`
  setTransferView('confirm')
})

document.querySelector('#edit-transfer').addEventListener('click', () => setTransferView('form'))
document.querySelector('#confirm-transfer').addEventListener('click', () => {
  const amountValue = Number.parseFloat(transferAmount.value.replace(',', '.'))
  document.querySelector('#success-message').textContent =
    `${money(amountValue)} foram enviados com sucesso via ${transferMethod.toUpperCase()}.`
  setTransferView('success')
})

document.querySelector('#new-transfer').addEventListener('click', () => {
  transferAmount.value = ''
  document.querySelector('#transfer-description').value = ''
  document.querySelector('#pix-key').value = ''
  reviewTransfer.disabled = true
  selectedContact = null
  document.querySelectorAll('[data-contact]').forEach((item) => item.classList.remove('selected'))
  setTransferView('form')
})

renderRegistrationStep()
renderTransactions()
renderAssets()
