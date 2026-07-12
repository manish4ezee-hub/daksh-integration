import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import {
  FaArrowRight,
  FaCheck,
  FaChevronDown,
  FaEnvelope,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa'
import {
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiCloud,
  FiCpu,
  FiCreditCard,
  FiDatabase,
  FiDollarSign,
  FiGrid,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMonitor,
  FiPackage,
  FiRefreshCcw,
  FiShield,
  FiShoppingCart,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi'
import { MdOutlineAccountBalance, MdOutlineInventory2 } from 'react-icons/md'
import { RiExchangeDollarLine } from 'react-icons/ri'

const integrations = [
  { name: 'Tally Prime', description: 'Sync invoices, vouchers, and stock movement with accuracy.', icon: <FiBookOpen /> },
  { name: 'Zoho Books', description: 'Automate bookkeeping and multi-entity reconciliation.', icon: <FiCloud /> },
  { name: 'QuickBooks Online', description: 'Push sales and purchase data into your accounting stack.', icon: <FiDollarSign /> },
  { name: 'Xero', description: 'Keep contacts, bills, and receipts aligned in real time.', icon: <FiMonitor /> },
  { name: 'Accurate Accounting', description: 'Enable faster import workflows for finance teams.', icon: <FiCpu /> },
  { name: 'Busy Accounting', description: 'Bridge sales data with trusted ERP ledgers.', icon: <FiBriefcase /> },
  { name: 'SAP Business One', description: 'Streamline enterprise-grade financial data exchange.', icon: <FiGrid /> },
]

const transactions = [
  { title: 'Sales', icon: <FiShoppingCart /> },
  { title: 'Purchase', icon: <FiPackage /> },
  { title: 'Receipt', icon: <FiMail /> },
  { title: 'Payment', icon: <FiCreditCard /> },
  { title: 'Journal', icon: <MdOutlineAccountBalance /> },
  { title: 'Contra', icon: <RiExchangeDollarLine /> },
  { title: 'Stock Transfer', icon: <MdOutlineInventory2 /> },
  { title: 'Inventory', icon: <FiDatabase /> },
  { title: 'Customer Master', icon: <FiBriefcase /> },
  { title: 'Supplier Master', icon: <FiLayers /> },
  { title: 'Items', icon: <FiPackage /> },
  { title: 'GST Transactions', icon: <FiShield /> },
  { title: 'Tax Adjustments', icon: <FiTrendingUp /> },
  { title: 'Voucher Import', icon: <FiRefreshCcw /> },
]

const reasons = [
  { title: 'One Click Integration', description: 'Launch a workflow in minutes with prebuilt connectors.', icon: <FiZap /> },
  { title: 'Automatic Synchronization', description: 'Keep accounts, inventory, and vouchers in sync.', icon: <FiRefreshCcw /> },
  { title: 'Secure Data Transfer', description: 'Protect every import with role-based validation.', icon: <FiShield /> },
  { title: 'Lightning Fast Import', description: 'Move large bulk data without slowing your team down.', icon: <FiTrendingUp /> },
  { title: 'Error Validation', description: 'Catch issues before they affect your financial books.', icon: <FiCheckCircle /> },
  { title: 'Multi Company Support', description: 'Manage multiple legal entities from one control panel.', icon: <FiGrid /> },
]

const softwareGroups = [
  { title: 'Accounting', items: ['Tally', 'Zoho Books', 'QuickBooks', 'Xero', 'Accurate', 'Busy'] },
  { title: 'Business', items: ['Restaurant POS', 'Retail POS', 'Hotel PMS', 'Pharmacy Software', 'Manufacturing ERP', 'Custom ERP'] },
]

const testimonials = [
  {
    quote: 'Earlier it took us 5 hours every day to enter invoices manually. Now everything is automatic.',
    name: 'Rajesh Patel',
    location: 'Ahmedabad',
  },
  {
    quote: 'We connected our Hotel PMS with Zoho Books in less than one day.',
    name: 'Priya Shah',
    location: 'Mumbai',
  },
  {
    quote: 'Our accounting errors have reduced to almost zero.',
    name: 'Amit Verma',
    location: 'Delhi',
  },
  {
    quote: 'The support team helped us customize everything exactly as we needed.',
    name: 'Sneha Mehta',
    location: 'Pune',
  },
  {
    quote: 'We now transfer more than 50,000 invoices every month automatically.',
    name: 'Kunal Desai',
    location: 'Surat',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '₹4,999',
    cadence: 'per year',
    features: ['Excel Import', 'Sales', 'Purchase', 'Email Support'],
    cta: 'Buy Now',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '₹14,999',
    cadence: 'per year',
    features: ['Everything in Starter', 'POS Integration', 'PMS Integration', 'Journal Import', 'Payment Import', 'Receipt Import', 'Inventory', 'Priority Support'],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom Pricing',
    cadence: 'tailored for your team',
    features: ['Unlimited Companies', 'API Integration', 'Custom ERP', 'Dedicated Manager', 'On-site Installation', 'Premium Support'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

const faqs = [
  { question: 'How does integration work?', answer: 'We connect your source systems to the accounting platform through secure mapping rules and automated import jobs.' },
  { question: 'Can data be transferred automatically?', answer: 'Yes. Once configured, imports can run on a schedule or trigger instantly from your connected systems.' },
  { question: 'Do you support GST?', answer: 'Absolutely. Our workflows support GST-compliant vouchers, tax adjustments, and transaction mapping.' },
  { question: 'Do you support multiple companies?', answer: 'Yes. Multi-company and multi-entity setups are supported across the platform.' },
  { question: 'Can you customize integrations?', answer: 'We build customized transformations for your business rules, formats, and reporting requirements.' },
  { question: 'Do you provide installation support?', answer: 'Yes. We provide onboarding, setup, and ongoing support for deployment and optimization.' },
]

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
      <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeFaq, setActiveFaq] = useState(0)
  const [darkMode, setDarkMode] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormStatus('submitting')

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/{your-form-id}', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setFormStatus('success')
        form.reset()
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.1),_transparent_40%),linear-gradient(135deg,_#f8fbff_0%,_#f3f8ff_100%)] text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/75 shadow-lg backdrop-blur-xl dark:bg-slate-950/75' : 'bg-transparent'}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-lg font-semibold tracking-tight">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-lg">
              <FiZap />
            </span>
            <span className="text-slate-900 dark:text-white">Daksh Integration Software (DIS)</span>
          </a>
            <div className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex dark:text-slate-300">
            {['Home', 'Products', 'Features', 'Supported Software', 'Pricing', 'Testimonials', 'FAQ', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="nav-link transition hover:text-emerald-600">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              className="rounded-full border border-slate-200 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
            <a href="#contact" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400">
              Free Demo
            </a>
          </div>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40 dark:text-emerald-300">
              <FiZap /> Premium accounting integrations
            </div>
            <div className="space-y-5">
              <h1 className="hero-title text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Connect Every Business Software with Your Accounting Software
              </h1>
              <p className="hero-sub max-w-xl text-lg leading-8">
                Automatically transfer sales, purchase, receipt, payment, journal, credit notes, debit notes, inventory, customers, vendors, and more into your accounting software with a single click.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:scale-[1.02] dark:shadow-none">
                Book Free Demo <FaArrowRight />
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['500+', 'Businesses'],
                ['1M+', 'Transactions'],
                ['99.99%', 'Accuracy'],
                ['24×7', 'Support'],
              ].map(([value, label]) => (
                <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-xl font-semibold text-slate-900 dark:text-white">{value}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-emerald-400/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-[0_40px_120px_rgba(15,23,42,0.15)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
              <motion.div animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Live sync dashboard</p>
                    <p className="text-xl font-semibold">Daksh Sync Center</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm font-semibold text-emerald-300">Online</div>
                </div>
                <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-2xl bg-slate-900/90 p-4">
                    <div className="flex items-center justify-between text-sm text-slate-400">
                      <span>Imported today</span>
                      <span className="font-semibold text-emerald-300">+12.8k</span>
                    </div>
                    <div className="mt-4 flex items-end gap-2">
                      {[45, 72, 58, 83, 95].map((height) => (
                        <div key={height} className="flex-1 rounded-t-full bg-gradient-to-t from-sky-500 to-emerald-400" style={{ height: `${height}px` }} />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      ['Invoices', '2,430'],
                      ['Payments', '1,190'],
                      ['Stock', '480'],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                        <p className="text-sm text-slate-400">{label}</p>
                        <p className="text-lg font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Integration software" title="Integration Software We Have Built" description="Modern connectors for the world’s most trusted business systems across accounting, ERP, POS, and PMS platforms." />
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-emerald-600">
              Explore all integrations <FaArrowRight />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {integrations.map((item, index) => (
              <motion.article key={item.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.04 }} whileHover={{ y: -6, scale: 1.01 }} className="group rounded-[1.75rem] border border-slate-200 bg-white/80 p-7 shadow-sm backdrop-blur transition hover:border-emerald-400 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-xl text-white shadow-lg">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.08)] backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-12 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="space-y-6">
              <SectionHeading eyebrow="Automation" title="Excel to ERP Automation" description="Import thousands of invoices from Excel directly into your accounting software in seconds." />
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
                <h3 className="font-semibold text-slate-900 dark:text-white">Supported imports</h3>
                <div className="flex flex-wrap gap-2">
                  {['Sales', 'Purchase', 'Journal', 'Payment', 'Receipt', 'Credit Notes', 'Debit Notes', 'Stock', 'Items', 'Customers', 'Vendors'].map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{item}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-sky-500/10 via-white to-emerald-500/10 p-6 dark:border-slate-700">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                  <span>Excel</span>
                  <span>↓</span>
                  <span>Validation</span>
                  <span>↓</span>
                  <span>Transformation</span>
                  <span>↓</span>
                  <span>Accounting Software</span>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-950/70">
                  <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <div className="grid grid-cols-[1.2fr_0.7fr_0.9fr_1fr] rounded-xl bg-slate-100 px-3 py-2 font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                      <span>Invoice No.</span>
                      <span>Date</span>
                      <span>Amount</span>
                      <span>Status</span>
                    </div>
                    {[
                      ['INV-1001', '12/07', '₹24,500', 'Validated'],
                      ['INV-1002', '12/08', '₹89,300', 'Mapped'],
                      ['INV-1003', '12/09', '₹14,200', 'Imported'],
                    ].map(([invoice, date, amount, status]) => (
                      <div key={invoice} className="grid grid-cols-[1.2fr_0.7fr_0.9fr_1fr] rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-800">
                        <span>{invoice}</span>
                        <span>{date}</span>
                        <span>{amount}</span>
                        <span className="font-semibold text-emerald-600">{status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="POS & PMS" title="Connect Your POS & PMS Software to Your ERP Automatically" description="Whether you run a restaurant, retail store, hotel, hospital, or manufacturing operation, we connect your systems to your accounting software in real time." />
          </div>
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
              <div className="space-y-4">
                {['Restaurant POS', 'Retail POS', 'Hotel PMS', 'Hospital Software', 'Medical Software', 'Billing Software', 'Manufacturing ERP', 'Accounting Software'].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-sm text-white">{index + 1}</div>
                    <span className="font-medium text-slate-700 dark:text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-500/10 via-white to-emerald-500/10 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {['Tally Prime', 'Zoho Books', 'QuickBooks', 'Xero', 'Accurate Accounting', 'Busy'].map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 dark:border-slate-700 dark:bg-slate-950/70">{item}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="flex w-full max-w-xl items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-950/70">
                  <span className="font-medium text-slate-700 dark:text-slate-200">Restaurant POS</span>
                  <span className="text-slate-400">→</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">ERP</span>
                  <span className="text-slate-400">→</span>
                  <span className="font-medium text-emerald-600">Tally Prime</span>
                </div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg">
                  Sync in under 60 seconds
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="Transactions" title="Supported Transactions" description="Move every critical document and master data category into your financial system without manual re-entry." />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {transactions.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.3, delay: index * 0.03 }} whileHover={{ y: -6, scale: 1.01 }} className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:border-emerald-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-sky-600 dark:bg-slate-800 dark:text-sky-300">{item.icon}</div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="supported-software" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="Why choose us" title="Why Choose Daksh Integration Software?" description="Trusted by finance teams that need reliable imports, clear validation, and fast onboarding." />
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reasons.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.04 }} whileHover={{ y: -6, scale: 1.01 }} className="rounded-[1.75rem] border border-slate-200 bg-white/80 p-7 shadow-sm backdrop-blur transition hover:border-sky-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 text-2xl text-emerald-600 dark:text-emerald-300">{item.icon}</div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_35px_100px_rgba(2,6,23,0.35)] lg:p-12 dark:border-slate-800">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="Supported software" title="Supported Software" description="We connect modern accounting platforms with legacy and cloud systems to keep your business moving." />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              {softwareGroups.map((group) => (
                <div key={group.title} className="rounded-[1.5rem] border border-slate-800 bg-white/10 p-6 backdrop-blur">
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {group.items.map((item) => (
                      <motion.span key={item} whileHover={{ scale: 1.03 }} className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200">{item}</motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="Testimonials" title="Customer Testimonials" description="Trusted by growing businesses that need dependable finance automation and premium support." />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.article key={item.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.3, delay: index * 0.05 }} className="rounded-[1.75rem] border border-slate-200 bg-white/80 p-7 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-2 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 font-semibold text-white">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="Pricing" title="Pricing" description="Flexible options for growing teams, expanding operations, and enterprise transformation projects." />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <motion.div key={plan.name} whileHover={{ y: -6, scale: 1.01 }} className={`rounded-[2rem] border p-8 shadow-sm backdrop-blur ${plan.highlight ? 'border-emerald-400 bg-gradient-to-br from-sky-600 to-emerald-500 text-white shadow-2xl' : 'border-slate-200 bg-white/80 text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-white'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  {plan.highlight && <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">Most Popular</span>}
                </div>
                <p className="mt-4 text-sm opacity-80">{plan.cadence}</p>
                <p className="mt-6 text-4xl font-semibold">{plan.price}</p>
                <ul className="mt-8 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <FaCheck className="text-emerald-400" /> {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${plan.highlight ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400'}`}>
                  {plan.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" description="Everything you need to know about how Daksh Integration Software streamlines accounting integrations." />
          </div>
          <div className="space-y-4">
            {faqs.map((item, index) => (
              <div key={item.question} className="rounded-[1.25rem] border border-slate-200 bg-white/80 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
                <button type="button" onClick={() => setActiveFaq(index === activeFaq ? -1 : index)} className="flex w-full items-center justify-between px-6 py-5 text-left">
                  <span className="text-lg font-semibold text-slate-900 dark:text-white">{item.question}</span>
                  <FaChevronDown className={`transition ${index === activeFaq ? 'rotate-180 text-emerald-500' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {index === activeFaq && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-6 pb-5">
                      <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.08)] backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-12 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="space-y-6">
              <SectionHeading eyebrow="Contact" title="Request a Demo" description="Let’s design a seamless integration workflow for your accounting and business systems." />
              <div className="space-y-4 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><FaPhoneAlt /> +91 8758471389</div>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><FaEnvelope /> manish.tanna123@gmail.com</div>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><FiMapPin /> Surat, Gujarat, India</div>
              </div>
            </div>
            <form className="grid gap-4" action="https://formspree.io/f/{your-form-id}" method="POST" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value="New demo request from Daksh Integration Software" />
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span>Name</span>
                  <input name="name" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="Your name" />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span>Company</span>
                  <input name="company" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="Your company" />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span>Email</span>
                  <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="you@company.com" />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span>Phone</span>
                  <input name="phone" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="+91" />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Software currently used</span>
                <input name="software" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="Tally, Zoho, QuickBooks..." />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Message</span>
                <textarea name="message" rows={4} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 dark:border-slate-700 dark:bg-slate-950" placeholder="Tell us about your integration goals" />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  hidden
                  disabled={formStatus === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Request Demo'} <FaArrowRight />
                </button>
                <a href="tel:+918758471389" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200">
                  <FaPhoneAlt /> Call Now
                </a>
                <a href="https://wa.me/918758471389" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-950/30">
                  <FaWhatsapp /> WhatsApp
                </a>
              </div>

              <AnimatePresence mode="wait">
                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-200"
                  >
                    Thanks! Your demo request has been sent. We’ll be in touch soon.
                  </motion.div>
                )}
                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200"
                  >
                    Oops! Something went wrong. Please try again or contact us directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-10 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 text-sm text-slate-600 sm:px-6 lg:grid-cols-4 lg:px-8 dark:text-slate-300">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Daksh Integration Software (DIS)</h3>
            <p className="mt-3 leading-7">Premium accounting automation for modern businesses.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Products</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#products" className="transition hover:text-emerald-600">Integrations</a></li>
              <li><a href="#pricing" className="transition hover:text-emerald-600">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Support</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#faq" className="transition hover:text-emerald-600">FAQ</a></li>
              <li><a href="#contact" className="transition hover:text-emerald-600">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Follow us</h4>
            <div className="mt-3 flex gap-3">
              <a href="#" className="rounded-full border border-slate-200 p-2 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700"><FaTwitter /></a>
              <a href="#" className="rounded-full border border-slate-200 p-2 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700"><FaLinkedin /></a>
              <a href="#" className="rounded-full border border-slate-200 p-2 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700"><FaInstagram /></a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 px-4 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 dark:text-slate-400">
          <p>© 2026 Daksh Integration Software. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="transition hover:text-emerald-600">Privacy Policy</a>
            <a href="#" className="transition hover:text-emerald-600">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
