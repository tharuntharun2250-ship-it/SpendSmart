
import { useState, useEffect } from 'react'
import './App.css'
import Auth from './components/Auth.jsx'
import { getCurrentUser } from './api/auth'

const initialTransactions = [
  { id: 1, name: 'Bank Transfer', category: 'Income', date: '22 Dec 2026', amount: 17000, type: 'income' },
  { id: 2, name: 'House Rent', category: 'Housing', date: '21 Dec 2026', amount: 9000, type: 'expense' },
  { id: 3, name: 'Grocery Shopping', category: 'Food & Drinks', date: '21 Dec 2026', amount: 1200, type: 'expense' },
  { id: 4, name: 'Petrol', category: 'Travel', date: '20 Dec 2026', amount: 800, type: 'expense' },
  { id: 5, name: 'Electricity Bill', category: 'Utilities', date: '19 Dec 2026', amount: 950, type: 'expense' },
]

const money = value =>
  '₹' + Number(value).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })

// AUTHENTICATION CONTROLLER
function App() {
  const [user, setUser] = useState(null)

  const [token, setToken] = useState(
    () => localStorage.getItem('spendsmart-token')
  )

  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    let active = true

    async function verifyLogin() {
      if (!token) {
        setCheckingAuth(false)
        return
      }

      try {
        const data = await getCurrentUser(token)

        if (active) {
          setUser({
            id: data.user._id,
            name: data.user.name,
            email: data.user.email,
          })
        }
      } catch (error) {
        localStorage.removeItem('spendsmart-token')

        if (active) {
          setToken(null)
          setUser(null)
        }
      } finally {
        if (active) {
          setCheckingAuth(false)
        }
      }
    }

    verifyLogin()

    return () => {
      active = false
    }
  }, [token])

  function handleLogin(userData, newToken) {
    localStorage.setItem('spendsmart-token', newToken)
    setUser(userData)
    setToken(newToken)
  }

  function handleLogout() {
    localStorage.removeItem('spendsmart-token')
    setToken(null)
    setUser(null)
  }

  if (checkingAuth) {
    return (
      <div className="auth-page">
        Checking your account...
      </div>
    )
  }

  if (!user || !token) {
    return <Auth onLogin={handleLogin} />
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
    />
  )
}

// PROTECTED DASHBOARD
function Dashboard({ user, onLogout }) {
  // Separate browser storage for each account
  const transactionStorageKey = `spendsmart-transactions-${user.id}`
  const planStorageKey = `spendsmart-plans-${user.id}`

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(transactionStorageKey)
      return saved ? JSON.parse(saved) : initialTransactions
    } catch {
      return initialTransactions
    }
  })

  const [plans, setPlans] = useState(() => {
    try {
      const saved = localStorage.getItem(planStorageKey)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [showForm, setShowForm] = useState(false)
  const [showPlanForm, setShowPlanForm] = useState(false)

  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('Food & Drinks')

  const [planName, setPlanName] = useState('')
  const [planAmount, setPlanAmount] = useState('')
  const [planCategory, setPlanCategory] = useState('Utilities')
  const [planDate, setPlanDate] = useState('')

  const [activeMenu, setActiveMenu] = useState('Dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  useEffect(() => {
    localStorage.setItem(
      transactionStorageKey,
      JSON.stringify(transactions)
    )
  }, [transactions, transactionStorageKey])

  useEffect(() => {
    localStorage.setItem(
      planStorageKey,
      JSON.stringify(plans)
    )
  }, [plans, planStorageKey])

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const balance = income - expenses

  const filteredTransactions = transactions.filter(item => {
    const query = searchTerm.toLowerCase()

    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.date.toLowerCase().includes(query)
    )
  })

  const upcomingPlans = plans
    .filter(plan => !plan.paid)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  function navigate(page) {
    setActiveMenu(page)
    setShowNotifications(false)
    setShowProfile(false)
  }

  function addTransaction(event) {
    event.preventDefault()

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter a valid name and amount.')
      return
    }

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
      type,
      category: type === 'income' ? 'Income' : category,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    }

    setTransactions(previous => [newItem, ...previous])
    setName('')
    setAmount('')
    setType('expense')
    setCategory('Food & Drinks')
    setShowForm(false)
  }

  function deleteTransaction(id) {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(previous =>
        previous.filter(t => t.id !== id)
      )
    }
  }

  function addPlan(event) {
    event.preventDefault()

    if (
      !planName.trim() ||
      !planAmount ||
      Number(planAmount) <= 0 ||
      !planDate
    ) {
      alert('Please enter a bill name, valid amount and due date.')
      return
    }

    const newPlan = {
      id: Date.now(),
      name: planName.trim(),
      amount: Number(planAmount),
      category: planCategory,
      dueDate: planDate,
      paid: false,
    }

    setPlans(previous => [...previous, newPlan])
    setPlanName('')
    setPlanAmount('')
    setPlanCategory('Utilities')
    setPlanDate('')
    setShowPlanForm(false)
  }

  function markPlanPaid(id) {
    setPlans(previous =>
      previous.map(plan =>
        plan.id === id
          ? { ...plan, paid: !plan.paid }
          : plan
      )
    )
  }

  function deletePlan(id) {
    if (window.confirm('Delete this planned bill?')) {
      setPlans(previous => previous.filter(plan => plan.id !== id))
    }
  }

  function downloadReport() {
    const headings = ['Name', 'Category', 'Date', 'Type', 'Amount']

    const rows = transactions.map(item => [
      item.name,
      item.category,
      item.date,
      item.type,
      item.amount,
    ])

    const csv = [headings, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value).replaceAll('"', '""')}"`
        ).join(',')
      )
      .join('\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'SpendSmart-Report.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const menuItems = [
    { label: 'Dashboard', icon: '▦' },
    { label: 'Transactions', icon: '↔' },
    { label: 'Analytics', icon: '▥' },
    { label: 'Planning', icon: '◷' },
    { label: 'Settings', icon: '⚙' },
    { label: 'Help', icon: '?' },
  ]

  function TransactionTable({ items }) {
    return (
      <div className="transaction-table">
        <div className="table-header">
          <span>TRANSACTION</span>
          <span>DATE</span>
          <span>CATEGORY</span>
          <span>AMOUNT</span>
          <span></span>
        </div>

        {items.length === 0 ? (
          <p className="empty-message">No matching transactions found.</p>
        ) : (
          items.map(item => (
            <div className="table-row" key={item.id}>
              <div className="table-transaction">
                <span className={`transaction-symbol ${item.type}`}>
                  {item.type === 'income' ? '↙' : '↗'}
                </span>
                <strong>{item.name}</strong>
              </div>

              <span className="muted">{item.date}</span>
              <span className="category-pill">{item.category}</span>

              <strong className={
                item.type === 'income' ? 'income-text' : 'expense-text'
              }>
                {item.type === 'income' ? '+' : '−'}
                {money(item.amount)}
              </strong>

              <button
                className="remove-button"
                onClick={() => deleteTransaction(item.id)}
                title="Delete transaction"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    )
  }

  function PageHeading({ title, description }) {
    return (
      <div style={{ marginBottom: 24 }}>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    )
  }

  function InfoCard({ title, value }) {
    return (
      <article className="metric-card">
        <h2>{value}</h2>
        <p>{title}</p>
      </article>
    )
  }

  function renderOtherPages() {
    switch (activeMenu) {
      case 'Transactions':
        return (
          <>
            <PageHeading
              title="Transactions"
              description="View, search and manage your financial activity."
            />

            <div className="white-panel history-panel">
              <div className="panel-heading">
                <div>
                  <h3>All Transactions</h3>
                  <p>{filteredTransactions.length} transactions found</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowForm(true)}
                >
                  ＋ Add Transaction
                </button>
              </div>

              <TransactionTable items={filteredTransactions} />
            </div>
          </>
        )

      case 'Analytics':
        return (
          <>
            <PageHeading
              title="Analytics"
              description="Understand your financial performance."
            />

            <div className="summary-cards">
              <InfoCard title="Total Income" value={money(income)} />
              <InfoCard title="Total Expenses" value={money(expenses)} />
              <InfoCard title="Current Balance" value={money(balance)} />
              <InfoCard
                title="Savings Rate"
                value={
                  income > 0
                    ? `${((balance / income) * 100).toFixed(1)}%`
                    : '0%'
                }
              />
            </div>

            <div
              className="white-panel"
              style={{ padding: 24, marginTop: 20 }}
            >
              <h3>Income vs Expenses</h3>
              <p>Based on all saved transactions</p>

              <div style={{ marginTop: 25 }}>
                <p>Income: {money(income)}</p>

                <div style={{
                  background: '#eee',
                  height: 14,
                  borderRadius: 10,
                }}>
                  <div style={{
                    width: `${income + expenses
                      ? income / (income + expenses) * 100
                      : 0}%`,
                    height: '100%',
                    background: '#4b2bd7',
                    borderRadius: 10,
                  }} />
                </div>

                <p style={{ marginTop: 20 }}>
                  Expenses: {money(expenses)}
                </p>

                <div style={{
                  background: '#eee',
                  height: 14,
                  borderRadius: 10,
                }}>
                  <div style={{
                    width: `${income + expenses
                      ? expenses / (income + expenses) * 100
                      : 0}%`,
                    height: '100%',
                    background: '#f07cb5',
                    borderRadius: 10,
                  }} />
                </div>
              </div>
            </div>
          </>
        )

      case 'Planning':
        return (
          <>
            <PageHeading
              title="Payment Planning"
              description="Plan your bills and keep track of upcoming payments."
            />

            <div
              className="white-panel payments-panel"
              style={{ padding: 24 }}
            >
              <div className="panel-heading">
                <div>
                  <h3>My Planned Bills</h3>
                  <p>{plans.length} bills added</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowPlanForm(true)}
                >
                  ＋ Add Plan
                </button>
              </div>

              {plans.length === 0 ? (
                <p className="empty-message">
                  No bills planned yet. Select Add Plan to create your first bill.
                </p>
              ) : (
                [...plans]
                  .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
                  .map(plan => (
                    <div className="payment-row" key={plan.id}>
                      <div className="payment-date">
                        <strong>
                          {new Date(
                            `${plan.dueDate}T00:00:00`
                          ).getDate()}
                        </strong>

                        <small>
                          {new Date(
                            `${plan.dueDate}T00:00:00`
                          ).toLocaleDateString('en-IN', {
                            month: 'short',
                          }).toUpperCase()}
                        </small>
                      </div>

                      <div className="payment-name">
                        <strong>{plan.name}</strong>
                        <small>{plan.category}</small>
                      </div>

                      <strong>{money(plan.amount)}</strong>

                      <button
                        className="text-button"
                        onClick={() => markPlanPaid(plan.id)}
                      >
                        {plan.paid ? 'Undo' : 'Mark paid'}
                      </button>

                      <span className={
                        plan.paid ? 'income-text' : 'muted'
                      }>
                        {plan.paid ? 'Paid' : 'Upcoming'}
                      </span>

                      <button
                        className="remove-button"
                        onClick={() => deletePlan(plan.id)}
                        title="Delete bill"
                      >
                        ×
                      </button>
                    </div>
                  ))
              )}
            </div>
          </>
        )

      case 'Generate Report':
        return (
          <>
            <PageHeading
              title="Reports"
              description="Review and export your financial records."
            />

            <div className="summary-cards">
              <InfoCard title="Total Income" value={money(income)} />
              <InfoCard title="Total Expenses" value={money(expenses)} />
              <InfoCard title="Net Balance" value={money(balance)} />
              <InfoCard title="Transactions" value={transactions.length} />
            </div>

            <div
              className="white-panel"
              style={{ padding: 24, marginTop: 20 }}
            >
              <h3>Download your report</h3>
              <p>Export all your saved transactions as a CSV file.</p>

              <button
                className="primary-button"
                style={{ marginTop: 20 }}
                onClick={downloadReport}
              >
                ↓ Download CSV Report
              </button>

              <button
                className="export-button"
                style={{ margin: '20px 0 0 12px' }}
                onClick={() => window.print()}
              >
                Print Report
              </button>
            </div>
          </>
        )

      case 'Settings':
        return (
          <>
            <PageHeading
              title="Settings"
              description="Manage your SpendSmart preferences."
            />

            <div className="white-panel" style={{ padding: 24 }}>
              <h3>Preferences</h3>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0',
                borderBottom: '1px solid #eee',
              }}>
                <div>
                  <strong>Notifications</strong>
                  <p>Enable or disable dashboard notifications.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() =>
                    setNotificationsEnabled(previous => !previous)
                  }
                >
                  {notificationsEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>

              <div style={{ paddingTop: 20 }}>
                <strong>Transaction data</strong>
                <p>Remove all transactions saved in this browser.</p>

                <button
                  className="export-button"
                  style={{ marginTop: 12 }}
                  onClick={() => {
                    if (window.confirm(
                      'Delete all transactions permanently from this browser?'
                    )) {
                      setTransactions([])
                    }
                  }}
                >
                  Clear all transactions
                </button>
              </div>
            </div>
          </>
        )

      case 'Help':
        return (
          <>
            <PageHeading
              title="Help & Support"
              description="Learn how to use SpendSmart."
            />

            <div className="white-panel" style={{ padding: 24 }}>
              <h3>Frequently Asked Questions</h3>

              <div style={{
                padding: '16px 0',
                borderBottom: '1px solid #eee',
              }}>
                <strong>How do I add a transaction?</strong>
                <p>
                  Click Add Transaction, enter the details and select Save Transaction.
                </p>
              </div>

              <div style={{
                padding: '16px 0',
                borderBottom: '1px solid #eee',
              }}>
                <strong>Where is my data saved?</strong>
                <p>
                  Your transactions and bill plans are currently saved in your browser.
                </p>
              </div>

              <div style={{ padding: '16px 0' }}>
                <strong>How do I plan a bill?</strong>
                <p>
                  Open Planning, select Add Plan and enter your bill details.
                </p>
              </div>
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <div className="dashboard-app">
      <aside
        className="side-panel"
        style={sidebarCollapsed ? { width: 85, minWidth: 85 } : {}}
      >
        <div className="brand">
          <div className="brand-mark">S</div>
          {!sidebarCollapsed && <span>SpendSmart</span>}

          <button
            className="collapse-button"
            onClick={() =>
              setSidebarCollapsed(previous => !previous)
            }
            title="Collapse sidebar"
          >
            ◧
          </button>
        </div>

        <div className="side-menu">
          <button
            className="menu-label"
            onClick={() => navigate('Dashboard')}
          >
            {sidebarCollapsed ? 'O' : 'Overview'}
          </button>

          {menuItems.slice(0, 4).map(item => (
            <button
              key={item.label}
              className={`menu-link ${
                activeMenu === item.label ? 'selected' : ''
              }`}
              onClick={() => navigate(item.label)}
              title={item.label}
            >
              <span>{item.icon}</span>
              {!sidebarCollapsed && item.label}
            </button>
          ))}

          <button
            className="menu-label"
            onClick={() => navigate('Generate Report')}
          >
            {sidebarCollapsed ? 'R' : 'Reports'}
          </button>

          <button
            className={`menu-link ${
              activeMenu === 'Generate Report' ? 'selected' : ''
            }`}
            onClick={() => navigate('Generate Report')}
          >
            <span>▤</span>
            {!sidebarCollapsed && 'Generate Report'}
          </button>

          <button
            className="menu-label"
            onClick={() => navigate('Settings')}
          >
            {sidebarCollapsed ? 'O' : 'Others'}
          </button>

          {menuItems.slice(4).map(item => (
            <button
              key={item.label}
              className={`menu-link ${
                activeMenu === item.label ? 'selected' : ''
              }`}
              onClick={() => navigate(item.label)}
            >
              <span>{item.icon}</span>
              {!sidebarCollapsed && item.label}
            </button>
          ))}
        </div>

        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            © 2026 SpendSmart
          </div>
        )}
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {activeMenu}
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <span>⌕</span>

              <input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={event => {
                  setSearchTerm(event.target.value)
                  if (event.target.value) {
                    setActiveMenu('Transactions')
                  }
                }}
              />

              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  title="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <button
              className="icon-button"
              onClick={() => {
                setShowNotifications(previous => !previous)
                setShowProfile(false)
              }}
              title="Notifications"
            >
              ♧
            </button>

            <button
              className="user-avatar"
              onClick={() => {
                setShowProfile(previous => !previous)
                setShowNotifications(false)
              }}
              title="Profile"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
          </div>

          {showNotifications && (
            <div style={{
              position: 'absolute',
              right: 75,
              top: 65,
              zIndex: 10,
              background: 'white',
              padding: 20,
              borderRadius: 12,
              boxShadow: '0 5px 25px #0002',
              width: 250,
            }}>
              <strong>Notifications</strong>
              <p style={{ marginTop: 12 }}>
                {notificationsEnabled
                  ? upcomingPlans.length
                    ? `You have ${upcomingPlans.length} upcoming bills.`
                    : 'You are all caught up!'
                  : 'Notifications are disabled in Settings.'}
              </p>
            </div>
          )}

          {showProfile && (
            <div style={{
              position: 'absolute',
              right: 20,
              top: 65,
              zIndex: 10,
              background: 'white',
              padding: 20,
              borderRadius: 12,
              boxShadow: '0 5px 25px #0002',
              width: 210,
            }}>
              <strong>{user.name}</strong>
              <p>{user.email}</p>

              <button
                className="text-button"
                onClick={() => navigate('Settings')}
              >
                Account settings →
              </button>

              <button
                className="text-button"
                onClick={onLogout}
                style={{
                  color: '#dc2626',
                  marginTop: 12,
                }}
              >
                Logout
              </button>
            </div>
          )}
        </header>

        <div className="page-content">
          {activeMenu === 'Dashboard' ? (
            <>
              <section className="welcome-row">
                <div>
                  <h1>Good afternoon, {user.name.split(' ')[0]}!</h1>
                  <p>
                    Track your cashflow and stay in control of your budget.
                  </p>
                </div>

                <div className="welcome-actions">
                  <button
                    className="export-button"
                    onClick={downloadReport}
                  >
                    ↓ Export
                  </button>

                  <button
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                  >
                    ＋ Add Transaction
                  </button>
                </div>
              </section>

              <section className="overview-layout">
                <div className="summary-cards">
                  <article className="metric-card">
                    <div className="metric-top">
                      <span className="metric-icon purple">▣</span>
                      <span className="metric-change">Overview</span>
                    </div>
                    <h2>{money(balance)}</h2>
                    <p>Total Balance</p>
                  </article>

                  <article className="metric-card">
                    <div className="metric-top">
                      <span className="metric-icon cyan">↙</span>
                      <span className="metric-change">Income</span>
                    </div>
                    <h2>{money(income)}</h2>
                    <p>Total Income</p>
                  </article>

                  <article className="metric-card">
                    <div className="metric-top">
                      <span className="metric-icon pink">↗</span>
                      <span className="metric-change">Expenses</span>
                    </div>
                    <h2>{money(expenses)}</h2>
                    <p>Total Expenses</p>
                  </article>

                  <article className="metric-card">
                    <div className="metric-top">
                      <span className="metric-icon orange">◷</span>
                      <span className="metric-change">Monthly</span>
                    </div>
                    <h2>{money(Math.max(balance, 0) * 0.1)}</h2>
                    <p>Estimated Savings</p>
                  </article>
                </div>
              </section>

              <section className="middle-layout">
                <article className="white-panel cashflow-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Balance Cashflow</h3>
                      <p>Your income and expenses over time</p>
                    </div>
                    <span className="period-label">Sample chart</span>
                  </div>

                  <div className="cashflow-total">
                    {money(balance)}
                    <span>Current balance</span>
                  </div>

                  <CashflowChart />
                </article>

                <article className="white-panel payments-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Upcoming Bills</h3>
                      <p>Bills added in Payment Planning</p>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => navigate('Planning')}
                    >
                      See all →
                    </button>
                  </div>

                  {upcomingPlans.length === 0 ? (
                    <p className="empty-message">
                      No upcoming bills. Add a bill in Payment Planning.
                    </p>
                  ) : (
                    upcomingPlans.slice(0, 3).map(plan => (
                      <div className="payment-row" key={plan.id}>
                        <div className="payment-date">
                          <strong>
                            {new Date(
                              `${plan.dueDate}T00:00:00`
                            ).getDate()}
                          </strong>
                          <small>
                            {new Date(
                              `${plan.dueDate}T00:00:00`
                            ).toLocaleDateString('en-IN', {
                              month: 'short',
                            }).toUpperCase()}
                          </small>
                        </div>

                        <div className="payment-name">
                          <strong>{plan.name}</strong>
                          <small>{plan.category}</small>
                        </div>

                        <strong>{money(plan.amount)}</strong>
                      </div>
                    ))
                  )}
                </article>
              </section>

              <section className="bottom-layout">
                <article className="white-panel history-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Transaction History</h3>
                      <p>Your latest financial activity</p>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => navigate('Transactions')}
                    >
                      View all →
                    </button>
                  </div>

                  <TransactionTable items={transactions.slice(0, 5)} />
                </article>

                <article className="white-panel statistics-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Statistics</h3>
                      <p>Income vs expenses</p>
                    </div>
                    <span className="period-label">All records</span>
                  </div>

                  <div className="donut-wrap">
                    <div
                      className="donut-chart"
                      style={{
                        background: `conic-gradient(#4b2bd7 0deg ${
                          income + expenses
                            ? income / (income + expenses) * 360
                            : 0
                        }deg, #f07cb5 0deg 360deg)`,
                      }}
                    >
                      <div className="donut-center">
                        <small>Total Income</small>
                        <strong>{money(income)}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="stat-line">
                    <span>
                      <i className="dot income-dot" /> Income
                    </span>
                    <strong>{money(income)}</strong>
                  </div>

                  <div className="stat-line">
                    <span>
                      <i className="dot expense-dot" /> Expenses
                    </span>
                    <strong>{money(expenses)}</strong>
                  </div>

                  <div className="stat-line">
                    <span>
                      <i className="dot saving-dot" /> Balance
                    </span>
                    <strong>{money(balance)}</strong>
                  </div>
                </article>
              </section>
            </>
          ) : renderOtherPages()}
        </div>
      </main>

      {showForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="transaction-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Add Transaction</h2>
              <button onClick={() => setShowForm(false)}>✕</button>
            </div>

            <form onSubmit={addTransaction}>
              <label>Transaction name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Grocery shopping"
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />

              <label>Type</label>
              <select
                value={type}
                onChange={e => setType(e.target.value)}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>

              <label>Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="Food & Drinks">Food & Drinks</option>
                <option value="Shopping">Shopping</option>
                <option value="Travel">Travel</option>
                <option value="Housing">Housing</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
              </select>

              <button type="submit" className="primary-button">
                Save Transaction
              </button>
            </form>
          </div>
        </div>
      )}

      {showPlanForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowPlanForm(false)}
        >
          <div
            className="transaction-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Add Bill Plan</h2>
              <button onClick={() => setShowPlanForm(false)}>✕</button>
            </div>

            <form onSubmit={addPlan}>
              <label>Bill name</label>
              <input
                type="text"
                value={planName}
                onChange={e => setPlanName(e.target.value)}
                placeholder="e.g. Electricity Bill"
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                min="1"
                value={planAmount}
                onChange={e => setPlanAmount(e.target.value)}
                placeholder="Enter bill amount"
                required
              />

              <label>Category</label>
              <select
                value={planCategory}
                onChange={e => setPlanCategory(e.target.value)}
              >
                <option value="Utilities">Utilities</option>
                <option value="Housing">Housing</option>
                <option value="Internet">Internet</option>
                <option value="Shopping">Shopping</option>
                <option value="Education">Education</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
              </select>

              <label>Due date</label>
              <input
                type="date"
                value={planDate}
                onChange={e => setPlanDate(e.target.value)}
                required
              />

              <button type="submit" className="primary-button">
                Save Plan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

function CashflowChart() {
  return (
    <div className="cashflow-chart">
      <div className="chart-legend">
        <span>
          <i className="legend-income"></i> Income
        </span>
        <span>
          <i className="legend-expense"></i> Expenses
        </span>
      </div>

      <svg
        viewBox="0 0 600 220"
        role="img"
        aria-label="Sample income and expense chart"
      >
        {[40, 80, 120, 160].map(y => (
          <line
            key={y}
            x1="35"
            y1={y}
            x2="580"
            y2={y}
            stroke="#e9edf5"
            strokeDasharray="4 5"
          />
        ))}

        <path
          d="M35 130 C85 115 95 65 145 85 S225 135 255 95 S335 55 365 80 S445 120 475 65 S545 45 580 55"
          fill="none"
          stroke="#6759e8"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M35 165 C85 150 105 125 145 145 S225 165 255 135 S335 145 365 125 S445 160 475 135 S545 115 580 125"
          fill="none"
          stroke="#20b486"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(
          (month, index) => (
            <text
              key={month}
              x={35 + index * 90}
              y="205"
              textAnchor="middle"
              fill="#8992a5"
              fontSize="11"
            >
              {month}
            </text>
          )
        )}
      </svg>
    </div>
  )
}
