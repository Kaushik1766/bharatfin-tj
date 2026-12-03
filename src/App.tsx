import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeIndianRupee,
  Bell,
  Check,
  ChevronRight,
  CircleCheck,
  CircleHelp,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileCheck,
  FileText,
  Fingerprint,
  Headphones,
  HeartPulse,
  House,
  Landmark,
  LockKeyhole,
  LogOut,
  MessageCircleQuestion,
  Phone,
  ReceiptIndianRupee,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  User,
  Users,
  WalletCards,
  X,
  Zap,
} from 'lucide-react';

/* ==========================================================================
   GLOBAL CONSTANTS & TYPES
   ========================================================================== */
export const PRODUCTS = {
  loan: {
    title: 'Personal Loan',
    subtitle: '₹50,00,000 max',
    range: '₹50,000 – ₹10,00,000',
    description: 'Illustrative range • Partner terms apply',
    icon: BadgeIndianRupee,
    tone: 'blue',
  },
  fd: {
    title: 'Fixed Deposits',
    subtitle: 'Up to 7.40% p.a.',
    range: '₹10,000 – ₹10,00,000',
    description: 'Compare verified partner rates',
    icon: Landmark,
    tone: 'green',
  },
  insurance: {
    title: 'Insurance',
    subtitle: 'Life • Health • Motor',
    range: 'Cover up to ₹50 Lakhs',
    description: 'Protect what matters to you',
    icon: HeartPulse,
    tone: 'violet',
  },
  card: {
    title: 'Credit Cards',
    subtitle: 'Cards that fit your life',
    range: 'Instant limit up to ₹2.5L',
    description: 'Compare fees and benefits',
    icon: CreditCard,
    tone: 'orange',
  },
  bill: {
    title: 'Bill Payment',
    subtitle: 'FASTag • Utilities',
    range: 'Instant BBPS receipt',
    description: 'Secure, instant bill payments',
    icon: ReceiptIndianRupee,
    tone: 'teal',
  },
} as const;

export type ProductKey = keyof typeof PRODUCTS;

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      className={compact ? 'brand brand--compact' : 'brand'}
      src="/assets/bharatfincred-logo.png"
      alt="Bharatfincred — Loans that empower"
    />
  );
}

export function PrimaryButton({
  children,
  onClick,
  secondary = false,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      className={`primary-button ${secondary ? 'primary-button--secondary' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{children}</span>
      {!secondary && <ArrowRight size={19} strokeWidth={2.2} />}
    </button>
  );
}

export function TopHeader({
  title,
  onBack,
  action,
}: {
  title: string;
  onBack?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <header className="top-header">
      <button className="icon-button" onClick={onBack} aria-label="Go back">
        <ArrowLeft size={21} />
      </button>
      <h1>{title}</h1>
      <div className="header-action">{action ?? <span />}</div>
    </header>
  );
}

export function FormField({
  label,
  value,
  hint,
  onClick,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  onClick?: () => void;
}) {
  return (
    <label className="form-field" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <span>{label}</span>
      <div>
        {value}
        <ChevronRight size={18} />
      </div>
      {hint && <small>{hint}</small>}
    </label>
  );
}

/* ==========================================================================
   1. PERSONAL LOAN DRILL DOWN (6 STEPS)
   Matches user screenshot & Figma specifications
   ========================================================================== */
export function PersonalLoanDrillDown({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [loanAmount, setLoanAmount] = useState<number>(300000);
  const [loanPurpose, setLoanPurpose] = useState<string>('Home renovation');
  const [tenure, setTenure] = useState<number>(24);
  const [activePicker, setActivePicker] = useState<'purpose' | 'tenure' | 'employment' | null>(null);

  const [monthlySalary, setMonthlySalary] = useState<string>('₹ 65,000');
  const [employmentType, setEmploymentType] = useState<string>('Salaried');
  const [companyName, setCompanyName] = useState<string>('Infosys Ltd.');
  const [existingEmi, setExistingEmi] = useState<string>('₹ 12,000');
  const [panNumber, setPanNumber] = useState<string>('ABCPS1234F');
  const [dob, setDob] = useState<string>('14 Aug 1992');
  const [address, setAddress] = useState<string>('402, Green Glen Layout, Bellandur, Bengaluru');
  const [bank, setBank] = useState<string>('HDFC Bank (•••• 4891)');

  const annualRate = 0.105;
  const monthlyRate = annualRate / 12;
  const calculatedEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1)
  );

  const stepsList = [
    { num: 1, label: 'Lead' },
    { num: 2, label: 'Eligibility' },
    { num: 3, label: 'Application' },
    { num: 4, label: 'KYC/docs' },
    { num: 5, label: 'Offer' },
    { num: 6, label: 'Status' },
  ];

  const sliderPercent = ((loanAmount - 50000) / (1000000 - 50000)) * 100;
  const stepperProgressWidth = ((step - 1) / (stepsList.length - 1)) * 100;

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <main className="entry entry--light drill-screen">
      <div className="drill-top-nav">
        <button className="drill-icon-btn" onClick={handleBack} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <button className="drill-icon-btn" onClick={() => showToast('Need loan help? Call 1800-200-8421')} aria-label="Help">
          <CircleHelp size={21} />
        </button>
      </div>

      <div className="drill-stepper">
        <div className="drill-stepper-progress">
          <div
            className="drill-stepper-progress-fill"
            style={{ width: `${stepperProgressWidth}%` }}
          />
        </div>
        {stepsList.map((s) => {
          const isDone = s.num < step;
          const isActive = s.num === step;
          return (
            <button
              key={s.num}
              className="drill-step-item"
              onClick={() => setStep(s.num)}
            >
              <span
                className={`drill-step-circle ${
                  isActive ? 'active' : isDone ? 'completed' : ''
                }`}
              >
                {isDone ? <Check size={13} strokeWidth={2.8} /> : s.num}
              </span>
              <span className={`drill-step-label ${isActive ? 'active' : ''}`}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '0 20px' }}>
        {step === 1 && (
          <div>
            <p className="drill-eyebrow">STEP 1 OF 6 · LEAD</p>
            <h1 className="drill-heading">Tell us what you need</h1>
            <p className="drill-subtext">
              Share a few basics to start your personal loan journey.
            </p>

            <div className="drill-hero">
              <div className="drill-hero-badge">
                <BadgeIndianRupee size={28} />
              </div>
              <div>
                <span className="drill-hero-tag">Flexible personal loans</span>
                <strong className="drill-hero-val">₹50,000 – ₹10,00,000</strong>
                <span className="drill-hero-desc">Quick digital application · No collateral</span>
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Loan amount</label>
              <div className="drill-box">
                <strong>₹ {loanAmount.toLocaleString('en-IN')}</strong>
                <ChevronRight className="drill-chevron" size={18} />
              </div>
              <div className="drill-slider-wrap">
                <input
                  type="range"
                  min={50000}
                  max={1000000}
                  step={10000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="drill-slider"
                  style={{
                    background: `linear-gradient(to right, #0B2E6D ${sliderPercent}%, #E2E8F0 ${sliderPercent}%)`,
                  }}
                />
                <div className="drill-slider-labels">
                  <span>₹50,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Loan purpose</label>
              <button
                type="button"
                className="drill-box"
                onClick={() => setActivePicker('purpose')}
              >
                <span className="val">{loanPurpose}</span>
                <ChevronRight className="drill-chevron" size={18} />
              </button>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Preferred tenure</label>
              <button
                type="button"
                className="drill-box"
                onClick={() => setActivePicker('tenure')}
              >
                <span className="val">{tenure} months</span>
                <ChevronRight className="drill-chevron" size={18} />
              </button>
            </div>

            <div
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                margin: '16px 0 6px',
              }}
            >
              <span style={{ fontSize: '12px', color: '#64748B' }}>
                Indicative EMI (at 10.5% p.a.)
              </span>
              <strong style={{ fontSize: '15px', color: '#071F4E' }}>
                ₹{calculatedEmi.toLocaleString('en-IN')} / mo
              </strong>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(2);
                showToast('Eligibility calculated across 30+ lenders');
              }}
            >
              <span>Check eligibility</span>
              <ArrowRight size={18} />
            </button>

            <div className="drill-footnote">
              <ShieldCheck size={16} />
              <span>Checking eligibility will not affect your credit score.</span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="drill-eyebrow">STEP 2 OF 6 · ELIGIBILITY</p>
            <h1 className="drill-heading">Check your eligibility</h1>
            <p className="drill-subtext">
              Soft bureau inquiry with 30+ RBI-regulated lenders without credit score impact.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Monthly take-home salary</label>
              <div className="drill-box">
                <input
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(e.target.value)}
                />
                <ChevronRight className="drill-chevron" size={18} />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Employment type</label>
              <button
                type="button"
                className="drill-box"
                onClick={() => setActivePicker('employment')}
              >
                <span className="val">{employmentType}</span>
                <ChevronRight className="drill-chevron" size={18} />
              </button>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Employer / Company name</label>
              <div className="drill-box">
                <input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Existing monthly loan obligations</label>
              <div className="drill-box">
                <input
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(e.target.value)}
                />
              </div>
            </div>

            <div
              style={{
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                borderRadius: '14px',
                padding: '14px',
                margin: '18px 0',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CircleCheck size={18} color="#059669" />
                <strong style={{ color: '#065F46', fontSize: '13px' }}>
                  High Approval Probability (96%)
                </strong>
              </div>
              <p style={{ color: '#047857', fontSize: '11px', margin: '4px 0 0 26px' }}>
                Pre-qualified for up to ₹5,00,000 at competitive partner rates.
              </p>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(3);
                showToast('Pre-qualification confirmed');
              }}
            >
              <span>Proceed to application</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="drill-eyebrow">STEP 3 OF 6 · APPLICATION</p>
            <h1 className="drill-heading">Personal & financial details</h1>
            <p className="drill-subtext">
              Verify your information for instant lender underwriting.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Full Name (as per PAN)</label>
              <div className="drill-box">
                <strong>Arjun Sharma</strong>
                <CircleCheck size={18} color="#16A34A" />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Permanent Account Number (PAN)</label>
              <div className="drill-box">
                <input
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value)}
                />
                <CircleCheck size={18} color="#16A34A" />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Date of Birth</label>
              <div className="drill-box">
                <input value={dob} onChange={(e) => setDob(e.target.value)} />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Current Residential Address</label>
              <div className="drill-box">
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Disbursement Bank Account</label>
              <div className="drill-box">
                <input value={bank} onChange={(e) => setBank(e.target.value)} />
                <Landmark size={18} color="#0B2E6D" />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(4);
                showToast('Application verified');
              }}
            >
              <span>Continue to KYC & documents</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="drill-eyebrow">STEP 4 OF 6 · KYC/DOCS</p>
            <h1 className="drill-heading">Identity & income verification</h1>
            <p className="drill-subtext">
              Regulated partners verify compliance via government databases.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <strong style={{ fontSize: '13px', display: 'block' }}>PAN Card Verification</strong>
                  <small style={{ color: '#16A34A', fontSize: '11px', fontWeight: 600 }}>
                    ✓ Verified via NSDL database
                  </small>
                </div>
                <CircleCheck size={20} color="#16A34A" />
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <strong style={{ fontSize: '13px', display: 'block' }}>Aadhaar / DigiLocker</strong>
                  <small style={{ color: '#16A34A', fontSize: '11px', fontWeight: 600 }}>
                    ✓ UIDAI e-KYC linked
                  </small>
                </div>
                <CircleCheck size={20} color="#16A34A" />
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <strong style={{ fontSize: '13px', display: 'block' }}>Salary Account Statement</strong>
                  <small style={{ color: '#16A34A', fontSize: '11px', fontWeight: 600 }}>
                    ✓ 3-month e-statement linked (HDFC)
                  </small>
                </div>
                <CircleCheck size={20} color="#16A34A" />
              </div>
            </div>

            <div
              style={{
                margin: '20px 0',
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
              }}
            >
              <ShieldCheck size={20} color="#0B2E6D" />
              <p style={{ fontSize: '11px', color: '#475569', margin: 0, lineHeight: 1.4 }}>
                Your data is strictly tokenized with AES-256 field encryption. No partner secrets live in the app.
              </p>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(5);
                showToast('Sanction proposal generated');
              }}
            >
              <span>Fetch approved loan offer</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 5 && (
          <div>
            <p className="drill-eyebrow">STEP 5 OF 6 · OFFER</p>
            <h1 className="drill-heading">Sanctioned loan offer</h1>
            <p className="drill-subtext">
              Approved by Partner Bank A. Review key parameters below.
            </p>

            <div className="offer-summary-card">
              <div className="offer-partner-strip">
                <div>
                  <strong>Partner Bank A</strong>
                  <small style={{ display: 'block', color: '#64748B', fontSize: '10.5px' }}>
                    RBI-Authorised Lending Institution
                  </small>
                </div>
                <span
                  style={{
                    background: '#DCFCE7',
                    color: '#15803D',
                    padding: '3px 8px',
                    borderRadius: '20px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                  }}
                >
                  Sanctioned
                </span>
              </div>

              <div className="offer-metrics-grid">
                <div className="offer-metric-item">
                  <small>Approved amount</small>
                  <strong>₹ {loanAmount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Monthly EMI</small>
                  <strong>₹ {calculatedEmi.toLocaleString('en-IN')}</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Interest rate</small>
                  <strong>10.50% p.a.</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Tenure</small>
                  <strong>{tenure} months</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Processing fee</small>
                  <strong style={{ color: '#16A34A' }}>₹ 0 (100% off)</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Net disbursal</small>
                  <strong>₹ {loanAmount.toLocaleString('en-IN')}</strong>
                </div>
              </div>
            </div>

            <div
              style={{
                border: '1px dashed #CBD5E1',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={18} color="#0B2E6D" />
                <span style={{ fontSize: '12px', color: '#0F172A', fontWeight: 600 }}>
                  Key Fact Statement (KFS.pdf)
                </span>
              </div>
              <button
                type="button"
                onClick={() => showToast('KFS document opened for review')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563EB',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                View KFS
              </button>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(6);
                showToast('Loan offer accepted & confirmed!');
              }}
            >
              <span>Accept offer & confirm disbursal</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 6 && (
          <div>
            <p className="drill-eyebrow">STEP 6 OF 6 · STATUS</p>
            <h1 className="drill-heading">Application submitted</h1>
            <p className="drill-subtext">
              Disbursal instructions sent to Partner Bank A. Reference:{' '}
              <strong style={{ color: '#0B2E6D' }}>LN-284019</strong>.
            </p>

            <div className="status-timeline">
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Application Submitted</strong>
                  <small>Received and timestamped with partner</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Partner Review & Sanction</strong>
                  <small>Credit underwriting completed with 0 exceptions</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>E-Mandate Setup</strong>
                  <small>Auto-debit activated on HDFC Bank (•••• 4891)</small>
                </div>
              </div>
              <div className="status-timeline-item active">
                <span className="status-timeline-dot">⏳</span>
                <div className="status-timeline-content">
                  <strong>Funds Disbursal</strong>
                  <small>Expected in your account within 4 hours</small>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={onBack}
            >
              <span>Back to home dashboard</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      {activePicker && (
        <div className="drill-modal-overlay" onClick={() => setActivePicker(null)}>
          <div className="drill-modal-sheet" onClick={(e) => e.stopPropagation()}>
            {activePicker === 'purpose' && (
              <>
                <h3>Select Loan Purpose</h3>
                {[
                  'Home renovation',
                  'Debt consolidation',
                  'Medical emergency',
                  'Wedding / Family event',
                  'Business expansion',
                  'Higher education',
                ].map((item) => (
                  <button
                    key={item}
                    className={`drill-modal-option ${loanPurpose === item ? 'selected' : ''}`}
                    onClick={() => {
                      setLoanPurpose(item);
                      setActivePicker(null);
                    }}
                  >
                    <span>{item}</span>
                    {loanPurpose === item && <Check size={18} />}
                  </button>
                ))}
              </>
            )}

            {activePicker === 'tenure' && (
              <>
                <h3>Select Loan Tenure</h3>
                {[12, 24, 36, 48, 60].map((m) => (
                  <button
                    key={m}
                    className={`drill-modal-option ${tenure === m ? 'selected' : ''}`}
                    onClick={() => {
                      setTenure(m);
                      setActivePicker(null);
                    }}
                  >
                    <span>{m} months</span>
                    {tenure === m && <Check size={18} />}
                  </button>
                ))}
              </>
            )}

            {activePicker === 'employment' && (
              <>
                <h3>Employment Type</h3>
                {['Salaried', 'Self-Employed Professional', 'Business Owner'].map((item) => (
                  <button
                    key={item}
                    className={`drill-modal-option ${employmentType === item ? 'selected' : ''}`}
                    onClick={() => {
                      setEmploymentType(item);
                      setActivePicker(null);
                    }}
                  >
                    <span>{item}</span>
                    {employmentType === item && <Check size={18} />}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

/* ==========================================================================
   2. FIXED DEPOSITS DRILL DOWN (6 STEPS)
   Rates -> KYC -> Nominee -> Booking -> Payment -> Certificate
   ========================================================================== */
export function FixedDepositDrillDown({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [selectedPartner, setSelectedPartner] = useState<'A' | 'B' | 'C'>('A');
  const [amount, setAmount] = useState<number>(200000);
  const [payoutFreq, setPayoutFreq] = useState<string>('Cumulative at maturity');
  const [nomineeName, setNomineeName] = useState<string>('Pooja Sharma');
  const [relationship, setRelationship] = useState<string>('Spouse');
  const [nomineeDob, setNomineeDob] = useState<string>('22 Dec 1994');
  const [activePicker, setActivePicker] = useState<boolean>(false);

  const partners = {
    A: { name: 'Partner Bank A', rate: '7.40%', tenure: '18 months', maturityRateNum: 0.074, years: 1.5 },
    B: { name: 'Partner Bank B', rate: '7.25%', tenure: '12 months', maturityRateNum: 0.0725, years: 1.0 },
    C: { name: 'Partner Bank C', rate: '7.10%', tenure: '24 months', maturityRateNum: 0.071, years: 2.0 },
  };

  const current = partners[selectedPartner];
  const maturityVal = Math.round(amount * Math.pow(1 + current.maturityRateNum / 4, 4 * current.years));
  const interestEarned = maturityVal - amount;

  const stepsList = [
    { num: 1, label: 'Rates' },
    { num: 2, label: 'KYC' },
    { num: 3, label: 'Nominee' },
    { num: 4, label: 'Booking' },
    { num: 5, label: 'Payment' },
    { num: 6, label: 'Certificate' },
  ];

  const stepperProgressWidth = ((step - 1) / (stepsList.length - 1)) * 100;
  const sliderPercent = ((amount - 10000) / (1000000 - 10000)) * 100;

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <main className="entry entry--light drill-screen">
      <div className="drill-top-nav">
        <button className="drill-icon-btn" onClick={handleBack} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <button className="drill-icon-btn" onClick={() => showToast('All bank deposits DICGC insured up to ₹5 Lakh')} aria-label="Help">
          <CircleHelp size={21} />
        </button>
      </div>

      <div className="drill-stepper">
        <div className="drill-stepper-progress">
          <div
            className="drill-stepper-progress-fill"
            style={{ width: `${stepperProgressWidth}%` }}
          />
        </div>
        {stepsList.map((s) => {
          const isDone = s.num < step;
          const isActive = s.num === step;
          return (
            <button
              key={s.num}
              className="drill-step-item"
              onClick={() => setStep(s.num)}
            >
              <span
                className={`drill-step-circle ${
                  isActive ? 'active' : isDone ? 'completed' : ''
                }`}
              >
                {isDone ? <Check size={13} strokeWidth={2.8} /> : s.num}
              </span>
              <span className={`drill-step-label ${isActive ? 'active' : ''}`}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* STEP 1: RATES */}
        {step === 1 && (
          <div>
            <p className="drill-eyebrow">STEP 1 OF 6 · RATES</p>
            <h1 className="drill-heading">Compare deposit options</h1>
            <p className="drill-subtext">
              Lock in high interest rates with DICGC-insured scheduled banks.
            </p>

            <div className="drill-hero" style={{ background: '#F0FDF4' }}>
              <div className="drill-hero-badge" style={{ color: '#16A34A', borderColor: '#BBF7D0' }}>
                <Landmark size={28} />
              </div>
              <div>
                <span className="drill-hero-tag" style={{ color: '#16A34A' }}>High-Yield Fixed Deposits</span>
                <strong className="drill-hero-val">Up to 7.40% p.a.</strong>
                <span className="drill-hero-desc">DICGC insured up to ₹5,00,000 per depositor</span>
              </div>
            </div>

            <p className="form-section-title">Select a deposit option</p>
            <div className="partner-list">
              {(['A', 'B', 'C'] as const).map((key) => {
                const p = partners[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`partner-option ${selectedPartner === key ? 'selected' : ''}`}
                    onClick={() => setSelectedPartner(key)}
                  >
                    <span className="radio">{selectedPartner === key && <i />}</span>
                    <div>
                      <strong>{p.name}</strong>
                      <small>Verified deposit provider</small>
                    </div>
                    <div>
                      <b>{p.rate}</b>
                      <small>{p.tenure}</small>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="drill-field-group" style={{ marginTop: '16px' }}>
              <label className="drill-label">Deposit amount</label>
              <div className="drill-box">
                <strong>₹ {amount.toLocaleString('en-IN')}</strong>
                <ChevronRight className="drill-chevron" size={18} />
              </div>
              <div className="drill-slider-wrap">
                <input
                  type="range"
                  min={10000}
                  max={1000000}
                  step={5000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="drill-slider"
                  style={{
                    background: `linear-gradient(to right, #16A34A ${sliderPercent}%, #E2E8F0 ${sliderPercent}%)`,
                  }}
                />
                <div className="drill-slider-labels">
                  <span>₹10,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '12px 16px',
                margin: '16px 0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', color: '#64748B' }}>Interest Earned</span>
                <strong style={{ fontSize: '13px', color: '#16A34A' }}>+ ₹{interestEarned.toLocaleString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: '#64748B' }}>Estimated Maturity Value</span>
                <strong style={{ fontSize: '15px', color: '#071F4E' }}>₹{maturityVal.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(2);
                showToast(`Selected ${current.name} at ${current.rate}`);
              }}
            >
              <span>Continue with selected FD</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 2: KYC */}
        {step === 2 && (
          <div>
            <p className="drill-eyebrow">STEP 2 OF 6 · KYC</p>
            <h1 className="drill-heading">Provider KYC & payout</h1>
            <p className="drill-subtext">
              Banking regulations require verified CKYC and destination account.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Interest payout frequency</label>
              <button
                type="button"
                className="drill-box"
                onClick={() => setActivePicker(true)}
              >
                <span className="val">{payoutFreq}</span>
                <ChevronRight className="drill-chevron" size={18} />
              </button>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Permanent Account Number (PAN)</label>
              <div className="drill-box">
                <strong>ABCPS1234F (Arjun Sharma)</strong>
                <CircleCheck size={18} color="#16A34A" />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Settlement Bank Account</label>
              <div className="drill-box">
                <span>HDFC Bank (•••• 4891)</span>
                <CircleCheck size={18} color="#16A34A" />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(3);
                showToast('KYC records linked');
              }}
            >
              <span>Proceed to nominee details</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 3: NOMINEE */}
        {step === 3 && (
          <div>
            <p className="drill-eyebrow">STEP 3 OF 6 · NOMINEE</p>
            <h1 className="drill-heading">Add deposit nominee</h1>
            <p className="drill-subtext">
              Ensure immediate transfer of funds in unforeseen circumstances.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Nominee full name</label>
              <div className="drill-box">
                <input value={nomineeName} onChange={(e) => setNomineeName(e.target.value)} />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Relationship with depositor</label>
              <div className="drill-box">
                <input value={relationship} onChange={(e) => setRelationship(e.target.value)} />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Nominee Date of Birth</label>
              <div className="drill-box">
                <input value={nomineeDob} onChange={(e) => setNomineeDob(e.target.value)} />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(4);
                showToast('Nominee registered');
              }}
            >
              <span>Review deposit booking</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 4: BOOKING */}
        {step === 4 && (
          <div>
            <p className="drill-eyebrow">STEP 4 OF 6 · BOOKING</p>
            <h1 className="drill-heading">Confirm booking summary</h1>
            <p className="drill-subtext">
              Verify your terms with {current.name} before authorization.
            </p>

            <div className="offer-summary-card">
              <div className="offer-partner-strip">
                <div>
                  <strong>{current.name}</strong>
                  <small style={{ display: 'block', color: '#64748B', fontSize: '10.5px' }}>
                    Scheduled Commercial Bank
                  </small>
                </div>
                <span style={{ background: '#DCFCE7', color: '#15803D', padding: '3px 8px', borderRadius: '20px', fontSize: '10.5px', fontWeight: 700 }}>
                  Ready to Book
                </span>
              </div>

              <div className="offer-metrics-grid">
                <div className="offer-metric-item">
                  <small>Principal Amount</small>
                  <strong>₹ {amount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Interest Rate</small>
                  <strong style={{ color: '#16A34A' }}>{current.rate} p.a.</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Tenure</small>
                  <strong>{current.tenure}</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Maturity Value</small>
                  <strong style={{ color: '#071F4E' }}>₹ {maturityVal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Nominee</small>
                  <strong>{nomineeName} ({relationship})</strong>
                </div>
                <div className="offer-metric-item">
                  <small>Payout</small>
                  <strong>{payoutFreq}</strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(5);
                showToast('Initiating payment gateway');
              }}
            >
              <span>Proceed to secure payment</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 5: PAYMENT */}
        {step === 5 && (
          <div>
            <p className="drill-eyebrow">STEP 5 OF 6 · PAYMENT</p>
            <h1 className="drill-heading">Authorize deposit funding</h1>
            <p className="drill-subtext">
              Transfer funds securely using authenticated Net Banking or UPI.
            </p>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '16px', marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#64748B', fontSize: '13px' }}>Debit Account</span>
                <strong style={{ color: '#0F172A', fontSize: '13px' }}>HDFC Bank (•••• 4891)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#64748B', fontSize: '13px' }}>Beneficiary</span>
                <strong style={{ color: '#0F172A', fontSize: '13px' }}>{current.name} FD Core</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '10px' }}>
                <span style={{ color: '#071F4E', fontWeight: 700, fontSize: '14px' }}>Total Amount</span>
                <strong style={{ color: '#16A34A', fontSize: '18px' }}>₹ {amount.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div className="secure-callout">
              <ShieldCheck size={19} />
              <p>
                <strong>Client & Server Idempotency Active</strong>
                <br />
                Your funds are protected from duplicate tap and timeout debits.
              </p>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(6);
                showToast('Payment successful! Deposit booked.');
              }}
            >
              <span>Pay ₹{amount.toLocaleString('en-IN')} securely</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 6: CERTIFICATE */}
        {step === 6 && (
          <div>
            <p className="drill-eyebrow">STEP 6 OF 6 · CERTIFICATE</p>
            <h1 className="drill-heading">Deposit booked successfully!</h1>
            <p className="drill-subtext">
              Your fixed deposit advice has been generated by {current.name}.
            </p>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #BBF7D0',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '20px',
                boxShadow: '0 8px 24px rgba(22, 163, 74, 0.08)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CircleCheck size={22} color="#16A34A" />
                  <strong style={{ color: '#071F4E', fontSize: '15px' }}>FD Certificate</strong>
                </div>
                <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Ref: FD-728194</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12px' }}>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Depositor</span>
                  <strong>Arjun Sharma</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Institution</span>
                  <strong>{current.name}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Deposit Principal</span>
                  <strong style={{ fontSize: '14px' }}>₹ {amount.toLocaleString('en-IN')}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Confirmed Rate</span>
                  <strong style={{ color: '#16A34A', fontSize: '14px' }}>{current.rate} p.a.</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Matures on</span>
                  <strong>03 Apr 2028</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Maturity Payout</span>
                  <strong style={{ color: '#071F4E', fontSize: '14px' }}>₹ {maturityVal.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => showToast('Certificate FD-728194.pdf downloaded')}
                style={{
                  width: '100%',
                  marginTop: '16px',
                  background: '#F0FDF4',
                  border: '1px solid #BBF7D0',
                  borderRadius: '10px',
                  padding: '10px',
                  color: '#15803D',
                  fontWeight: 700,
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <Download size={16} />
                <span>Download Official Certificate</span>
              </button>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={onBack}
            >
              <span>Back to home dashboard</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      {activePicker && (
        <div className="drill-modal-overlay" onClick={() => setActivePicker(false)}>
          <div className="drill-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h3>Select Interest Payout Frequency</h3>
            {['Cumulative at maturity', 'Quarterly payout', 'Monthly payout'].map((freq) => (
              <button
                key={freq}
                className={`drill-modal-option ${payoutFreq === freq ? 'selected' : ''}`}
                onClick={() => {
                  setPayoutFreq(freq);
                  setActivePicker(false);
                }}
              >
                <span>{freq}</span>
                {payoutFreq === freq && <Check size={18} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

/* ==========================================================================
   3. INSURANCE DRILL DOWN (6 STEPS)
   Discovery -> Quote -> Proposal -> Payment -> Underwriting -> Policy
   ========================================================================== */
export function InsuranceDrillDown({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [category, setCategory] = useState<'Health' | 'Life' | 'Motor'>('Health');
  const [coverAmount, setCoverAmount] = useState<string>('₹ 10,00,000');
  const [selectedPlan, setSelectedPlan] = useState<'A' | 'B'>('A');
  const [whoNeedsCover, setWhoNeedsCover] = useState<string>('Self + Spouse');
  const [nomineeName, setNomineeName] = useState<string>('Pooja Sharma');

  const plans = {
    A: { name: 'Care Premier Plan', insurer: 'Star Health / Care Insurer', premium: 8450, cover: '₹ 10,00,000', hospitals: '10,500+ Cashless' },
    B: { name: 'Health Super Platinum', insurer: 'HDFC ERGO General', premium: 11200, cover: '₹ 25,00,000', hospitals: '12,000+ Cashless' },
  };

  const currentPlan = plans[selectedPlan];
  const gst = Math.round(currentPlan.premium * 0.18);
  const totalPayable = currentPlan.premium + gst;

  const stepsList = [
    { num: 1, label: 'Discovery' },
    { num: 2, label: 'Quote' },
    { num: 3, label: 'Proposal' },
    { num: 4, label: 'Payment' },
    { num: 5, label: 'Underwrite' },
    { num: 6, label: 'Policy' },
  ];

  const stepperProgressWidth = ((step - 1) / (stepsList.length - 1)) * 100;

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <main className="entry entry--light drill-screen">
      <div className="drill-top-nav">
        <button className="drill-icon-btn" onClick={handleBack} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <button className="drill-icon-btn" onClick={() => showToast('IRDAI authorised insurance partner products')} aria-label="Help">
          <CircleHelp size={21} />
        </button>
      </div>

      <div className="drill-stepper">
        <div className="drill-stepper-progress">
          <div
            className="drill-stepper-progress-fill"
            style={{ width: `${stepperProgressWidth}%` }}
          />
        </div>
        {stepsList.map((s) => {
          const isDone = s.num < step;
          const isActive = s.num === step;
          return (
            <button
              key={s.num}
              className="drill-step-item"
              onClick={() => setStep(s.num)}
            >
              <span
                className={`drill-step-circle ${
                  isActive ? 'active' : isDone ? 'completed' : ''
                }`}
              >
                {isDone ? <Check size={13} strokeWidth={2.8} /> : s.num}
              </span>
              <span className={`drill-step-label ${isActive ? 'active' : ''}`}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* STEP 1: DISCOVERY */}
        {step === 1 && (
          <div>
            <p className="drill-eyebrow">STEP 1 OF 6 · DISCOVERY</p>
            <h1 className="drill-heading">What would you like to protect?</h1>
            <p className="drill-subtext">
              Comprehensive protection from IRDAI-registered general and life insurers.
            </p>

            <div className="choice-grid">
              {[
                ['Health', HeartPulse, 'Medical & hospitalization'],
                ['Life', Users, 'Family financial security'],
                ['Motor', WalletCards, 'Car / two-wheeler cover'],
              ].map(([type, IconComp, sub]) => {
                const Comp = IconComp as React.ElementType;
                return (
                  <button
                    key={type as string}
                    type="button"
                    className={`choice-card ${category === type ? 'selected' : ''}`}
                    onClick={() => setCategory(type as any)}
                  >
                    <Comp size={22} />
                    <strong>{type as string}</strong>
                    <small>{sub as string}</small>
                  </button>
                );
              })}
            </div>

            <div className="drill-field-group" style={{ marginTop: '16px' }}>
              <label className="drill-label">Desired Cover Amount</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['₹ 5,00,000', '₹ 10,00,000', '₹ 25,00,000'].map((cov) => (
                  <button
                    key={cov}
                    type="button"
                    onClick={() => setCoverAmount(cov)}
                    style={{
                      padding: '10px 4px',
                      borderRadius: '10px',
                      border: coverAmount === cov ? '2px solid #7C3AED' : '1px solid #E2E8F0',
                      background: coverAmount === cov ? '#F5F3FF' : '#FFFFFF',
                      color: coverAmount === cov ? '#7C3AED' : '#0F172A',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    {cov}
                  </button>
                ))}
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Who needs cover?</label>
              <div className="drill-box">
                <input value={whoNeedsCover} onChange={(e) => setWhoNeedsCover(e.target.value)} />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(2);
                showToast('Comparing partner health quotes');
              }}
            >
              <span>View instant quotes</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 2: QUOTE */}
        {step === 2 && (
          <div>
            <p className="drill-eyebrow">STEP 2 OF 6 · QUOTE</p>
            <h1 className="drill-heading">Compare verified insurer plans</h1>
            <p className="drill-subtext">
              100% cashless hospitalization at leading network hospitals.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
              {(['A', 'B'] as const).map((key) => {
                const p = plans[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedPlan(key)}
                    style={{
                      textAlign: 'left',
                      padding: '14px',
                      borderRadius: '14px',
                      border: selectedPlan === key ? '2px solid #7C3AED' : '1px solid #E2E8F0',
                      background: selectedPlan === key ? '#FAF5FF' : '#FFFFFF',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ color: '#071F4E', fontSize: '14px' }}>{p.name}</strong>
                      <span style={{ color: '#7C3AED', fontWeight: 800, fontSize: '15px' }}>₹{p.premium.toLocaleString('en-IN')} / yr</span>
                    </div>
                    <small style={{ color: '#64748B', display: 'block', margin: '4px 0 8px' }}>{p.insurer}</small>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#475569' }}>
                      <span>🛡️ Cover: <strong>{p.cover}</strong></span>
                      <span>🏥 {p.hospitals}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(3);
                showToast(`Selected ${currentPlan.name}`);
              }}
            >
              <span>Proceed with selected plan</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 3: PROPOSAL */}
        {step === 3 && (
          <div>
            <p className="drill-eyebrow">STEP 3 OF 6 · PROPOSAL</p>
            <h1 className="drill-heading">Proposer & health declarations</h1>
            <p className="drill-subtext">
              Complete mandatory health declarations for underwriting.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Primary Proposer</label>
              <div className="drill-box">
                <strong>Arjun Sharma (Age 34, Non-Smoker)</strong>
                <CircleCheck size={18} color="#16A34A" />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Nominee Name</label>
              <div className="drill-box">
                <input value={nomineeName} onChange={(e) => setNomineeName(e.target.value)} />
              </div>
            </div>

            <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Check size={16} color="#16A34A" />
                <strong style={{ fontSize: '12.5px', color: '#0F172A' }}>Health Disclosures (All Clear)</strong>
              </div>
              <p style={{ fontSize: '11px', color: '#64748B', margin: 0, lineHeight: 1.4 }}>
                No existing diabetes, hypertension, or past surgical procedures in the last 48 months.
              </p>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(4);
                showToast('Proposal details saved');
              }}
            >
              <span>Review & proceed to payment</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 4: PAYMENT */}
        {step === 4 && (
          <div>
            <p className="drill-eyebrow">STEP 4 OF 6 · PAYMENT</p>
            <h1 className="drill-heading">Premium payment</h1>
            <p className="drill-subtext">
              Pay insurance premium directly to {currentPlan.insurer}.
            </p>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '16px', marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#64748B', fontSize: '13px' }}>Base Annual Premium</span>
                <strong style={{ color: '#0F172A', fontSize: '13px' }}>₹ {currentPlan.premium.toLocaleString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#64748B', fontSize: '13px' }}>Goods & Services Tax (GST 18%)</span>
                <strong style={{ color: '#0F172A', fontSize: '13px' }}>₹ {gst.toLocaleString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '10px' }}>
                <span style={{ color: '#071F4E', fontWeight: 700, fontSize: '14px' }}>Total Amount Due</span>
                <strong style={{ color: '#7C3AED', fontSize: '18px' }}>₹ {totalPayable.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(5);
                showToast('Payment confirmed! Underwriting in progress...');
              }}
            >
              <span>Pay ₹{totalPayable.toLocaleString('en-IN')} securely</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 5: UNDERWRITING */}
        {step === 5 && (
          <div>
            <p className="drill-eyebrow">STEP 5 OF 6 · UNDERWRITING</p>
            <h1 className="drill-heading">Automated underwriting</h1>
            <p className="drill-subtext">
              Partner automated risk engine is approving your policy schedule.
            </p>

            <div className="status-timeline">
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Proposal Received</strong>
                  <small>Timestamped with insurer underwriting gateway</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Medical Tele-consultation Waived</strong>
                  <small>Clean declaration record verified</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Risk Underwritten</strong>
                  <small>Standard mortality rate applied with zero exclusions</small>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(6);
                showToast('Policy issued successfully!');
              }}
            >
              <span>View issued policy bond</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 6: POLICY */}
        {step === 6 && (
          <div>
            <p className="drill-eyebrow">STEP 6 OF 6 · POLICY</p>
            <h1 className="drill-heading">Policy active & issued!</h1>
            <p className="drill-subtext">
              Policy schedule confirmed. Reference: <strong style={{ color: '#0B2E6D' }}>POL-992140</strong>.
            </p>

            <div
              style={{
                background: 'linear-gradient(135deg, #4C1D95 0%, #6D28D9 100%)',
                color: '#FFFFFF',
                borderRadius: '16px',
                padding: '18px',
                marginBottom: '20px',
                boxShadow: '0 8px 24px rgba(109, 40, 217, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em' }}>BHARATFINCRED HEALTH</span>
                <span style={{ background: '#16A34A', color: '#FFFFFF', padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: 700 }}>
                  Active ✓
                </span>
              </div>
              <strong style={{ display: 'block', fontSize: '16px', margin: '14px 0 6px' }}>
                POL-992140 · {currentPlan.cover} Cover
              </strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', opacity: 0.85 }}>
                <span>Insured: Arjun Sharma</span>
                <span>Valid: Oct 2026 – Oct 2027</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => showToast('Policy document POL-992140.pdf downloaded')}
              style={{
                width: '100%',
                marginBottom: '16px',
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '12px',
                color: '#071F4E',
                fontWeight: 700,
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
              }}
            >
              <Download size={18} />
              <span>Download Policy Schedule Bond</span>
            </button>

            <button
              type="button"
              className="drill-btn"
              onClick={onBack}
            >
              <span>Back to home dashboard</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

/* ==========================================================================
   4. CREDIT CARDS DRILL DOWN (5 STEPS)
   Variants -> Eligibility -> Application -> KYC/docs -> Status
   ========================================================================== */
export function CreditCardDrillDown({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [selectedCard, setSelectedCard] = useState<'everyday' | 'travel'>('everyday');
  const [monthlyIncome, setMonthlyIncome] = useState<string>('₹ 65,000');
  const [embossedName, setEmbossedName] = useState<string>('ARJUN SHARMA');
  const [address, setAddress] = useState<string>(
    '402, Green Glen Layout, Bellandur, Bengaluru - 560103'
  );

  const stepsList = [
    { num: 1, label: 'Variants' },
    { num: 2, label: 'Eligibility' },
    { num: 3, label: 'Application' },
    { num: 4, label: 'KYC/docs' },
    { num: 5, label: 'Status' },
  ];

  const stepperProgressWidth = ((step - 1) / (stepsList.length - 1)) * 100;

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <main className="entry entry--light drill-screen">
      <div className="drill-top-nav">
        <button className="drill-icon-btn" onClick={handleBack} aria-label="Back">
          <ArrowLeft size={22} />
        </button>
        <button className="drill-icon-btn" onClick={() => showToast('Co-branded cards issued by partner banks')} aria-label="Help">
          <CircleHelp size={21} />
        </button>
      </div>

      <div className="drill-stepper">
        <div className="drill-stepper-progress">
          <div
            className="drill-stepper-progress-fill"
            style={{ width: `${stepperProgressWidth}%` }}
          />
        </div>
        {stepsList.map((s) => {
          const isDone = s.num < step;
          const isActive = s.num === step;
          return (
            <button
              key={s.num}
              className="drill-step-item"
              onClick={() => setStep(s.num)}
            >
              <span
                className={`drill-step-circle ${
                  isActive ? 'active' : isDone ? 'completed' : ''
                }`}
              >
                {isDone ? <Check size={13} strokeWidth={2.8} /> : s.num}
              </span>
              <span className={`drill-step-label ${isActive ? 'active' : ''}`}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '0 20px' }}>
        {step === 1 && (
          <div>
            <p className="drill-eyebrow">STEP 1 OF 5 · VARIANTS</p>
            <h1 className="drill-heading">Choose a card that fits you</h1>
            <p className="drill-subtext">
              Compare benefits and fee structures from verified bank issuers.
            </p>

            <div className="card-variant-selector">
              <button
                type="button"
                className={`card-variant-btn ${selectedCard === 'everyday' ? 'selected' : ''}`}
                onClick={() => setSelectedCard('everyday')}
              >
                <strong>Everyday Card</strong>
                <small style={{ color: '#16A34A', fontWeight: 700 }}>₹0 Joining Fee</small>
                <small>5% cashback on daily spends</small>
              </button>

              <button
                type="button"
                className={`card-variant-btn ${selectedCard === 'travel' ? 'selected' : ''}`}
                onClick={() => setSelectedCard('travel')}
              >
                <strong>Travel Card</strong>
                <small style={{ color: '#0B2E6D', fontWeight: 700 }}>₹999 / year</small>
                <small>Airport lounge + 4x miles</small>
              </button>
            </div>

            <div className="card-showcase" style={{ margin: '0 0 18px 0' }}>
              <div
                className="credit-card-art"
                style={{
                  background:
                    selectedCard === 'everyday'
                      ? 'linear-gradient(135deg, #0B2E6D 0%, #1E40AF 100%)'
                      : 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
                }}
              >
                <span>BHARATFINCRED</span>
                <CreditCard size={26} />
                <strong>{selectedCard === 'everyday' ? 'EVERYDAY' : 'TRAVEL PRIVILEGE'}</strong>
                <small>•••• 4281</small>
              </div>
              <div>
                <span className="best-fit">
                  {selectedCard === 'everyday' ? 'RECOMMENDED' : 'PREMIUM'}
                </span>
                <h3>{selectedCard === 'everyday' ? 'Everyday Card' : 'Travel Privilege Card'}</h3>
                <p>
                  {selectedCard === 'everyday'
                    ? '₹0 Joining Fee • Lifetime Free'
                    : '₹999 Annual Fee (Waived on ₹1L spend)'}
                </p>
                <ul>
                  {selectedCard === 'everyday' ? (
                    <>
                      <li>5% cashback on groceries & utility bills</li>
                      <li>1% fuel surcharge waiver across India</li>
                      <li>Contactless Tap & Pay enabled</li>
                    </>
                  ) : (
                    <>
                      <li>8 complimentary domestic lounge visits/yr</li>
                      <li>4x air miles on flight and hotel bookings</li>
                      <li>Zero foreign exchange markup</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(2);
                showToast('Checking card eligibility');
              }}
            >
              <span>Check eligibility</span>
              <ArrowRight size={18} />
            </button>

            <div className="drill-footnote">
              <ShieldCheck size={16} />
              <span>Checking eligibility will not affect your credit score.</span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="drill-eyebrow">STEP 2 OF 5 · ELIGIBILITY</p>
            <h1 className="drill-heading">Card eligibility assessment</h1>
            <p className="drill-subtext">
              Instant soft inquiry with issuer credit criteria.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Monthly take-home salary</label>
              <div className="drill-box">
                <input
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(e.target.value)}
                />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Employment type</label>
              <div className="drill-box">
                <span className="val">Salaried (Permanent)</span>
                <ChevronRight className="drill-chevron" size={18} />
              </div>
            </div>

            <div
              style={{
                background: '#F0FDF4',
                border: '1px solid #BBF7D0',
                borderRadius: '14px',
                padding: '16px',
                margin: '18px 0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: '#166534', fontWeight: 600 }}>Credit Bureau Health</span>
                <strong style={{ color: '#15803D' }}>742 · Good</strong>
              </div>
              <div style={{ marginTop: '8px' }}>
                <small style={{ color: '#166534', display: 'block' }}>Pre-approved Credit Limit</small>
                <strong style={{ fontSize: '20px', color: '#14532D' }}>₹ 1,50,000</strong>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(3);
                showToast('Pre-approved for ₹1,50,000 limit');
              }}
            >
              <span>Proceed to application</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="drill-eyebrow">STEP 3 OF 5 · APPLICATION</p>
            <h1 className="drill-heading">Personalize your card</h1>
            <p className="drill-subtext">
              Review embossing and delivery address for physical card dispatch.
            </p>

            <div className="drill-field-group">
              <label className="drill-label">Name to be embossed on card</label>
              <div className="drill-box">
                <input
                  value={embossedName}
                  onChange={(e) => setEmbossedName(e.target.value.toUpperCase())}
                />
              </div>
            </div>

            <div className="drill-field-group">
              <label className="drill-label">Card delivery address</label>
              <div className="drill-box">
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(4);
                showToast('Card personalization saved');
              }}
            >
              <span>Proceed to KYC verification</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="drill-eyebrow">STEP 4 OF 5 · KYC/DOCS</p>
            <h1 className="drill-heading">Digital identity verification</h1>
            <p className="drill-subtext">
              Zero paperwork. Verified directly via bank-approved DigiLocker.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <strong style={{ fontSize: '13px', display: 'block' }}>NSDL PAN Validation</strong>
                  <small style={{ color: '#16A34A', fontSize: '11px', fontWeight: 600 }}>✓ ABCPS1234F verified</small>
                </div>
                <CircleCheck size={20} color="#16A34A" />
              </div>

              <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <strong style={{ fontSize: '13px', display: 'block' }}>Aadhaar Paperless e-KYC</strong>
                  <small style={{ color: '#16A34A', fontSize: '11px', fontWeight: 600 }}>✓ DigiLocker consent authenticated</small>
                </div>
                <CircleCheck size={20} color="#16A34A" />
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={() => {
                setStep(5);
                showToast('Card application approved!');
              }}
            >
              <span>Submit card application</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 5 && (
          <div>
            <p className="drill-eyebrow">STEP 5 OF 5 · STATUS</p>
            <h1 className="drill-heading">Application submitted!</h1>
            <p className="drill-subtext">
              Issuer reference: <strong style={{ color: '#0B2E6D' }}>CC-928410</strong>.
            </p>

            <div
              style={{
                background: 'linear-gradient(135deg, #071F4E 0%, #0B2E6D 100%)',
                color: '#FFFFFF',
                borderRadius: '16px',
                padding: '18px',
                marginBottom: '20px',
                boxShadow: '0 8px 24px rgba(11, 46, 109, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em' }}>BHARATFINCRED</span>
                <span style={{ background: '#16A34A', color: '#FFFFFF', padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: 700 }}>
                  Virtual Card Ready
                </span>
              </div>
              <strong style={{ display: 'block', fontSize: '16px', margin: '14px 0 6px', letterSpacing: '0.1em' }}>
                4281 •••• •••• 9012
              </strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', opacity: 0.85 }}>
                <span>{embossedName}</span>
                <span>EXP: 10/31</span>
              </div>
            </div>

            <div className="status-timeline">
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Application Received</strong>
                  <small>Reference assigned and logged in partner core</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Instant KYC Verified</strong>
                  <small>UIDAI OTP and CKYC check completed</small>
                </div>
              </div>
              <div className="status-timeline-item done">
                <span className="status-timeline-dot">✓</span>
                <div className="status-timeline-content">
                  <strong>Virtual Card Generated</strong>
                  <small>Immediate activation for online shopping</small>
                </div>
              </div>
              <div className="status-timeline-item active">
                <span className="status-timeline-dot">🚚</span>
                <div className="status-timeline-content">
                  <strong>Physical Card Dispatch</strong>
                  <small>Dispatched via BlueDart · Tracking BD-882194</small>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="drill-btn"
              onClick={onBack}
            >
              <span>Back to home dashboard</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

/* ==========================================================================
   5. BILL PAYMENT DRILL DOWN
   ========================================================================== */
export function BillPaymentDrillDown({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  const [billerType, setBillerType] = useState<string>('Electricity');
  const [billerName, setBillerName] = useState<string>('Maharashtra State Electricity');
  const [consumerNo, setConsumerNo] = useState<string>('1928 4100 7812');
  const [stage, setStage] = useState<'fetch' | 'review' | 'success'>('fetch');

  if (stage === 'success') {
    return (
      <main className="success-screen">
        <div className="success-mark">
          <Check size={34} />
        </div>
        <p className="eyebrow">PAYMENT SUCCESSFUL</p>
        <h1>Bill paid securely</h1>
        <p>₹2,840 paid to {billerName}.</p>
        <section className="success-details">
          <div>
            <span>Reference</span>
            <strong>TXN-772819</strong>
          </div>
          <div>
            <span>Status</span>
            <strong className="status-success">Confirmed</strong>
          </div>
          <div>
            <span>Idempotency Key</span>
            <strong style={{ fontSize: '11px', color: '#64748B' }}>IDEM-992184-772819</strong>
          </div>
        </section>
        <PrimaryButton onClick={onBack}>Back to home</PrimaryButton>
        <button className="text-button" onClick={() => showToast('Receipt TXN-772819.pdf downloaded')}>
          Download receipt
        </button>
      </main>
    );
  }

  if (stage === 'review') {
    return (
      <>
        <TopHeader title="Payment review" onBack={() => setStage('fetch')} />
        <main className="screen-content review-screen">
          <div className="review-hero tone-teal">
            <ReceiptIndianRupee size={25} />
            <div>
              <small>{billerType.toUpperCase()} BILL</small>
              <strong>{billerName}</strong>
            </div>
          </div>
          <section className="amount-panel">
            <span>Amount due</span>
            <strong>₹ 2,840</strong>
            <small>Due 12 Oct 2026 • Verified via BBPS</small>
          </section>
          <section className="summary-list">
            <div>
              <span>Consumer Number</span>
              <strong>{consumerNo}</strong>
            </div>
            <div>
              <span>Customer Name</span>
              <strong>Arjun Sharma</strong>
            </div>
            <div>
              <span>Convenience Fee</span>
              <strong style={{ color: '#16A34A' }}>₹ 0 (Free)</strong>
            </div>
          </section>
          <div className="secure-callout">
            <ShieldCheck size={19} />
            <p>
              <strong>Duplicate payment protection</strong>
              <br />
              You will not be charged twice for this bill fetch session.
            </p>
          </div>
          <PrimaryButton onClick={() => setStage('success')}>Pay ₹2,840 securely</PrimaryButton>
        </main>
      </>
    );
  }

  return (
    <>
      <TopHeader title="Bill Payment" onBack={onBack} />
      <main className="screen-content product-screen">
        <section className="product-hero tone-teal">
          <div className="product-hero-icon">
            <ReceiptIndianRupee size={27} />
          </div>
          <div>
            <p>FASTag • Electricity • Mobile • DTH</p>
            <h1>Instant Bill Payments</h1>
            <small>BBPS-authorised utility bill payments</small>
          </div>
        </section>

        <p className="form-section-title">Select bill category</p>
        <div className="choice-grid">
          {[
            ['FASTag', WalletCards],
            ['Electricity', Zap],
            ['Mobile / DTH', Smartphone],
          ].map(([label, IconComp]) => {
            const Comp = IconComp as React.ElementType;
            return (
              <button
                key={label as string}
                className={`choice-card ${billerType === label ? 'selected' : ''}`}
                onClick={() => setBillerType(label as string)}
              >
                <Comp size={22} />
                <strong>{label as string}</strong>
              </button>
            );
          })}
        </div>

        <label className="field-label">Search biller name</label>
        <div className="search-field">
          <Search size={18} />
          <input value={billerName} onChange={(e) => setBillerName(e.target.value)} />
          <CircleCheck size={18} color="#16A34A" />
        </div>

        <div className="drill-field-group">
          <label className="drill-label">Consumer number</label>
          <div className="drill-box">
            <input value={consumerNo} onChange={(e) => setConsumerNo(e.target.value)} />
          </div>
        </div>

        <PrimaryButton onClick={() => setStage('review')}>Fetch bill details</PrimaryButton>
      </main>
    </>
  );
}

/* ==========================================================================
   ENTRY SCREENS (WELCOME, SIGN IN, OTP, CONSENT)
   ========================================================================== */
export function WelcomeScreen({ onNext, openModal }: { onNext: () => void; openModal: (name: string) => void }) {
  return (
    <main className="entry welcome">
      <div className="welcome-glow welcome-glow--one" />
      <div className="welcome-glow welcome-glow--two" />
      <div className="welcome-brand">
        <Logo />
      </div>
      <section className="welcome-copy">
        <div className="secure-pill" onClick={() => openModal('security')} style={{ cursor: 'pointer' }}>
          <ShieldCheck size={15} /> Secure financial marketplace
        </div>
        <h1>
          One app.
          <br />
          <span>Five financial journeys.</span>
        </h1>
        <p>Discover, apply, track and service with trusted partners.</p>
        <div className="journey-row" aria-label="Available services">
          <span><BadgeIndianRupee /></span>
          <span><Landmark /></span>
          <span><HeartPulse /></span>
          <span><CreditCard /></span>
          <span><ReceiptIndianRupee /></span>
        </div>
      </section>
      <section className="entry-actions">
        <PrimaryButton onClick={onNext}>Get started</PrimaryButton>
        <p className="security-note" onClick={() => openModal('security')} style={{ cursor: 'pointer' }}>
          <LockKeyhole size={14} /> Secure OTP sign-in
        </p>
      </section>
    </main>
  );
}

export function SignInScreen({
  onBack,
  onNext,
  openModal,
}: {
  onBack: () => void;
  onNext: () => void;
  openModal: (m: string) => void;
}) {
  return (
    <main className="entry entry--light">
      <TopHeader title="Sign in" onBack={onBack} />
      <section className="entry-form">
        <div className="entry-illustration">
          <Smartphone size={32} />
        </div>
        <p className="eyebrow">Welcome to Bharatfincred</p>
        <h2>Use your mobile number to continue</h2>
        <label className="field-label" htmlFor="mobile">Mobile number</label>
        <div className="input-shell">
          <span className="prefix">+91</span>
          <input
            id="mobile"
            inputMode="numeric"
            defaultValue="98765 43210"
            aria-label="Mobile number"
          />
          <CircleCheck className="input-check" size={19} color="#16A34A" />
        </div>
        <PrimaryButton onClick={onNext}>Send OTP</PrimaryButton>
        <p className="legal">
          By continuing, you agree to the{' '}
          <button
            type="button"
            onClick={() => openModal('terms')}
            style={{ background: 'none', border: 'none', color: '#2563EB', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
          >
            Terms
          </button>{' '}
          and acknowledge the{' '}
          <button
            type="button"
            onClick={() => openModal('privacy')}
            style={{ background: 'none', border: 'none', color: '#2563EB', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
          >
            Privacy Notice
          </button>.
        </p>
      </section>
      <div className="entry-trust" onClick={() => openModal('security')} style={{ cursor: 'pointer' }}>
        <LockKeyhole size={15} /> Secure login <span /> Session controls
      </div>
    </main>
  );
}

export function OtpScreen({
  onBack,
  onNext,
  showToast,
}: {
  onBack: () => void;
  onNext: () => void;
  showToast: (m: string) => void;
}) {
  const [digits, setDigits] = useState(['8', '2', '4', '1', '9', '6']);
  const [timer, setTimer] = useState<number>(24);

  const updateDigit = (index: number, val: string) => {
    setDigits(digits.map((d, i) => (i === index ? val.slice(-1) : d)));
  };

  const handleResend = () => {
    setTimer(24);
    showToast('New 6-digit OTP sent to +91 98••• ••210');
  };

  return (
    <main className="entry entry--light">
      <TopHeader title="Verify OTP" onBack={onBack} />
      <section className="entry-form">
        <div className="entry-illustration">
          <MessageCircleQuestion size={32} />
        </div>
        <p className="eyebrow">Enter the 6-digit code</p>
        <h2>Sent to +91 98••• ••210</h2>
        <div className="otp-row">
          {digits.map((digit, i) => (
            <input
              key={i}
              value={digit}
              onChange={(e) => updateDigit(i, e.target.value)}
              inputMode="numeric"
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>
        <PrimaryButton onClick={onNext} disabled={digits.some((d) => !d)}>
          Verify & continue
        </PrimaryButton>
        <button className="text-button" onClick={handleResend}>
          Resend code in <strong>00:{timer < 10 ? `0${timer}` : timer}</strong>
        </button>
      </section>
      <p className="safe-message">
        <ShieldCheck size={16} /> Your verification is encrypted and secure
      </p>
    </main>
  );
}

export function ConsentScreen({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [consents, setConsents] = useState([true, true, true]);
  const toggleConsent = (index: number) => {
    setConsents(consents.map((c, i) => (i === index ? !c : c)));
  };

  const items = [
    ['Privacy notice', 'Understand how we protect your data'],
    ['Partner data sharing', 'Share only with your selected provider'],
    ['KYC & bureau consent', 'Requested only when a product requires it'],
  ] as const;

  return (
    <main className="entry entry--light">
      <TopHeader title="Your consent" onBack={onBack} />
      <section className="entry-form consent-form">
        <div className="entry-illustration">
          <ShieldCheck size={32} />
        </div>
        <p className="eyebrow">You’re in control</p>
        <h2>Control how your data is used</h2>
        <div className="consent-list">
          {items.map(([title, subtitle], idx) => (
            <button
              key={title}
              className="consent-row"
              onClick={() => toggleConsent(idx)}
            >
              <span className={`checkbox ${consents[idx] ? 'checked' : ''}`}>
                {consents[idx] && <Check size={14} />}
              </span>
              <span>
                <strong>{title}</strong>
                <small>{subtitle}</small>
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
        </div>
        <PrimaryButton onClick={onNext} disabled={consents.some((c) => !c)}>
          Agree & continue
        </PrimaryButton>
        <p className="legal centered">
          You can review or withdraw optional consent anytime in Profile.
        </p>
      </section>
    </main>
  );
}

/* ==========================================================================
   APP HEADER & HOME SCREEN
   ========================================================================== */
export function AppHeader({
  onNotifications,
  onProfile,
}: {
  onNotifications: () => void;
  onProfile: () => void;
}) {
  return (
    <header className="app-header">
      <Logo compact />
      <div className="app-header-actions">
        <button
          className="icon-button has-dot"
          onClick={onNotifications}
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>
        <button className="avatar" onClick={onProfile} aria-label="Profile">
          AS
        </button>
      </div>
    </header>
  );
}

export function HomeScreen({
  openProduct,
  setTab,
  onNotifications,
  onProfile,
  openModal,
}: {
  openProduct: (productKey: ProductKey) => void;
  setTab: (tabKey: string) => void;
  onNotifications: () => void;
  onProfile: () => void;
  openModal: (m: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [hideBalances, setHideBalances] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const quickActions: { key: ProductKey; label: string; keywords: string }[] = [
    { key: 'loan', label: 'Personal Loan', keywords: 'loan emi credit cash borrow' },
    { key: 'card', label: 'Credit Cards', keywords: 'card cashback rewards limit' },
    { key: 'fd', label: 'Fixed Deposit', keywords: 'fd deposit interest savings' },
    { key: 'insurance', label: 'Insurance', keywords: 'health life motor cover policy' },
    { key: 'bill', label: 'Bill Pay', keywords: 'bill fastag electricity mobile bbps' },
  ];

  const searchableItems = [
    ...(Object.keys(PRODUCTS) as ProductKey[]).map((key) => ({
      id: key,
      title: PRODUCTS[key].title,
      subtitle: `${PRODUCTS[key].subtitle} • ${PRODUCTS[key].range}`,
      icon: PRODUCTS[key].icon,
      tone: PRODUCTS[key].tone,
      keywords: `${PRODUCTS[key].title} ${PRODUCTS[key].subtitle} ${PRODUCTS[key].description} ${
        quickActions.find((q) => q.key === key)?.keywords ?? ''
      }`.toLowerCase(),
      onSelect: () => {
        setSearchQuery('');
        openProduct(key);
      },
    })),
    {
      id: 'applications',
      title: 'My Applications',
      subtitle: 'Track 2 active journeys & KYC status',
      icon: FileText,
      tone: 'blue',
      keywords: 'applications status track kyc resume',
      onSelect: () => {
        setSearchQuery('');
        setTab('applications');
      },
    },
    {
      id: 'support',
      title: 'Help & Support',
      subtitle: 'FAQs, helpline & service requests',
      icon: Headphones,
      tone: 'teal',
      keywords: 'help support faq call ticket',
      onSelect: () => {
        setSearchQuery('');
        setTab('support');
      },
    },
  ];

  const searchResults = normalizedQuery
    ? searchableItems.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.subtitle.toLowerCase().includes(normalizedQuery) ||
          item.keywords.includes(normalizedQuery)
      )
    : [];

  const visibleProductKeys = (Object.keys(PRODUCTS) as ProductKey[]).filter((key) => {
    if (!normalizedQuery) return true;
    const item = PRODUCTS[key];
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.subtitle.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const maskAmount = (amount: string) => (hideBalances ? '₹ ••••••' : amount);

  return (
    <>
      <AppHeader onNotifications={onNotifications} onProfile={onProfile} />
      <main className="screen-content home-screen with-nav">
        <section className="greeting">
          <div>
            <p onClick={onProfile} style={{ cursor: 'pointer' }}>
              Good morning, Arjun ·{' '}
              <span style={{ fontSize: '11.5px', color: 'var(--navy)', fontWeight: 650 }}>
                Profile
              </span>
            </p>
            <h1>Your financial hub</h1>
          </div>
          <span className="date-chip">Tue, 6 Oct</span>
        </section>

        {/* Universal Search Bar */}
        <section className="idfc-search-wrap" aria-label="Search products and actions">
          <div className="idfc-search-bar">
            <Search size={17} className="idfc-search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search loans, FD rates, cards, bills..."
              aria-label="Search products and quick actions"
            />
            {searchQuery && (
              <button
                type="button"
                className="idfc-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {normalizedQuery && (
            <div className="idfc-search-results">
              {searchResults.length > 0 ? (
                searchResults.map((res) => {
                  const ResIcon = res.icon;
                  return (
                    <button
                      key={res.id}
                      type="button"
                      className="idfc-search-result-row"
                      onClick={res.onSelect}
                    >
                      <span className={`idfc-search-result-icon tone-${res.tone}`}>
                        <ResIcon size={17} />
                      </span>
                      <div className="idfc-search-result-meta">
                        <strong>{res.title}</strong>
                        <small>{res.subtitle}</small>
                      </div>
                      <ChevronRight size={16} color="#9aa7b8" />
                    </button>
                  );
                })
              ) : (
                <div className="idfc-search-empty">
                  No matching products or actions for “{searchQuery}”
                </div>
              )}
            </div>
          )}
        </section>

        {/* One-Swipe Portfolio Carousel + Privacy Toggle */}
        <div className="idfc-section-bar">
          <span className="idfc-section-label">One-Swipe Portfolio</span>
          <button
            type="button"
            className="idfc-privacy-btn"
            onClick={() => setHideBalances((prev) => !prev)}
            aria-label={hideBalances ? 'Show balances' : 'Hide balances'}
          >
            {hideBalances ? <Eye size={14} /> : <EyeOff size={14} />}
            <span>{hideBalances ? 'Show ₹' : 'Hide ₹'}</span>
          </button>
        </div>

        <section className="idfc-carousel" aria-label="Account and portfolio carousel">
          <button
            type="button"
            className="idfc-portfolio-card idfc-portfolio-card--primary"
            onClick={() => openProduct('loan')}
          >
            <div>
              <div className="idfc-portfolio-top">
                <span className="idfc-portfolio-tag">Pre-Approved Credit Line</span>
                <span className="idfc-portfolio-icon">
                  <BadgeIndianRupee size={17} />
                </span>
              </div>
              <div className="idfc-portfolio-amount">{maskAmount('₹5,00,000')}</div>
              <div className="idfc-portfolio-sub">Personal Loan • From 10.5% p.a.</div>
            </div>
            <div className="idfc-portfolio-foot">
              <span>Check instant eligibility</span>
              <ArrowRight size={14} />
            </div>
          </button>

          <button
            type="button"
            className="idfc-portfolio-card"
            onClick={() => openProduct('fd')}
          >
            <div>
              <div className="idfc-portfolio-top">
                <span className="idfc-portfolio-tag">Active Fixed Deposit</span>
                <span className="idfc-portfolio-icon tone-green">
                  <Landmark size={17} />
                </span>
              </div>
              <div className="idfc-portfolio-amount">{maskAmount('₹2,50,000')}</div>
              <div className="idfc-portfolio-sub">7.40% p.a. • Maturing Oct 2027</div>
            </div>
            <div className="idfc-portfolio-foot">
              <span>Compare partner FD rates</span>
              <ArrowRight size={14} />
            </div>
          </button>

          <button
            type="button"
            className="idfc-portfolio-card"
            onClick={() => openProduct('insurance')}
          >
            <div>
              <div className="idfc-portfolio-top">
                <span className="idfc-portfolio-tag">Active Insurance Cover</span>
                <span className="idfc-portfolio-icon tone-violet">
                  <HeartPulse size={17} />
                </span>
              </div>
              <div className="idfc-portfolio-amount">{maskAmount('₹50,00,000')}</div>
              <div className="idfc-portfolio-sub">Health & Term Protection • Active</div>
            </div>
            <div className="idfc-portfolio-foot">
              <span>View & upgrade plans</span>
              <ArrowRight size={14} />
            </div>
          </button>

          <button
            type="button"
            className="idfc-portfolio-card"
            onClick={() => setTab('applications')}
          >
            <div>
              <div className="idfc-portfolio-top">
                <span className="idfc-portfolio-tag">Active Applications</span>
                <span className="idfc-portfolio-icon tone-orange">
                  <RefreshCw size={16} />
                </span>
              </div>
              <div className="idfc-portfolio-amount">2 Active</div>
              <div className="idfc-portfolio-sub">1 card KYC reminder needs attention</div>
            </div>
            <div className="idfc-portfolio-foot">
              <span>Track & resume journeys</span>
              <ArrowRight size={14} />
            </div>
          </button>
        </section>

        {/* Thumb-Zone Quick Actions Row */}
        <section className="idfc-quick-actions" aria-label="Quick actions">
          {quickActions.map((qa) => {
            const item = PRODUCTS[qa.key];
            const Icon = item.icon;
            return (
              <button
                key={qa.key}
                type="button"
                className="idfc-quick-action"
                onClick={() => openProduct(qa.key)}
              >
                <span className={`idfc-quick-icon tone-${item.tone}`}>
                  <Icon size={20} />
                </span>
                <span>{qa.label}</span>
              </button>
            );
          })}
        </section>

        {/* Minimalist Insights: Monthly Cashflow & EMI Snapshot */}
        <section className="idfc-insights-card" aria-label="Monthly Cashflow and EMI Snapshot">
          <div className="idfc-insights-head">
            <h3>Monthly Cashflow & EMI Snapshot</h3>
            <span className="idfc-insights-pill">
              <TrendingUp size={12} /> Healthy
            </span>
          </div>
          <div className="idfc-insights-grid">
            <div className="idfc-insight-metric">
              <small>Monthly Outflow</small>
              <strong>{hideBalances ? '₹ •••••' : '₹34,200'}</strong>
            </div>
            <div className="idfc-insight-metric">
              <small>Active EMI</small>
              <strong>{hideBalances ? '₹ •••••' : '₹12,000'}</strong>
            </div>
            <div className="idfc-insight-metric">
              <small>FD Yield / mo</small>
              <strong className="positive">{hideBalances ? '+₹ ••••' : '+₹1,540'}</strong>
            </div>
          </div>
          <div className="idfc-insights-bar-wrap">
            <div className="idfc-insights-bar">
              <span className="idfc-insights-bar-fill--navy" style={{ width: '52%' }} />
              <span className="idfc-insights-bar-fill--green" style={{ width: '34%' }} />
            </div>
            <div className="idfc-insights-legend">
              <span>Bills & EMIs (52%)</span>
              <span>Savings & FD Allocation (34%)</span>
            </div>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE PRODUCTS</p>
            <h2>What can we help with?</h2>
          </div>
          {normalizedQuery && (
            <button type="button" onClick={() => setSearchQuery('')}>
              Show all
            </button>
          )}
        </div>

        <section className="product-grid">
          {visibleProductKeys.map((key) => {
            const item = PRODUCTS[key];
            const Icon = item.icon;
            return (
              <button
                key={key}
                className={`product-card ${key === 'bill' ? 'product-card--wide' : ''}`}
                onClick={() => openProduct(key)}
              >
                <span className={`product-icon tone-${item.tone}`}>
                  <Icon size={22} />
                </span>
                <strong>{item.title}</strong>
                <small>{item.subtitle}</small>
                <span className="card-link">
                  {key === 'loan'
                    ? 'Check eligibility'
                    : key === 'fd'
                    ? 'Compare rates'
                    : key === 'card'
                    ? 'Explore cards'
                    : key === 'bill'
                    ? 'Pay now'
                    : 'View plans'}{' '}
                  <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </section>

        <section className="reminder-card" onClick={() => openProduct('card')} style={{ cursor: 'pointer' }}>
          <span className="reminder-icon">
            <FileCheck size={22} />
          </span>
          <div>
            <small>REMINDER</small>
            <strong>Complete your card KYC</strong>
            <p>Tap to finish verification in minutes</p>
          </div>
          <ChevronRight size={19} />
        </section>

        <section className="trust-strip" onClick={() => openModal('security')} style={{ cursor: 'pointer' }}>
          <ShieldCheck size={18} />
          <div>
            <strong>Your data stays protected</strong>
            <small>Encrypted • Consent-led • Partner verified (Tap for details)</small>
          </div>
        </section>
      </main>
    </>
  );
}

/* ==========================================================================
   APPLICATIONS SCREEN
   ========================================================================== */
export function ApplicationsScreen({
  openDetails,
}: {
  openDetails: (item: any) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'action' | 'completed'>('all');

  const apps = [
    { icon: BadgeIndianRupee, name: 'Personal Loan', ref: 'LN-284019', status: 'Partner review', tone: 'blue', progress: 52, partner: 'Partner Bank A', date: '6 Oct 2026' },
    { icon: Landmark, name: 'Fixed Deposit', ref: 'FD-728194', status: 'Booked', tone: 'green', progress: 100, partner: 'Partner Bank B', date: '4 Oct 2026' },
    { icon: CreditCard, name: 'Everyday Card', ref: 'CC-928410', status: 'KYC in progress', tone: 'orange', progress: 34, partner: 'Partner Bank C', date: '2 Oct 2026' },
    { icon: HeartPulse, name: 'Health Insurance', ref: 'Quote saved', status: 'Resume quote', tone: 'violet', progress: 22, partner: 'Care Health', date: '28 Sep 2026' },
  ];

  const filteredApps = apps.filter((a) => {
    if (filter === 'action') return a.progress < 100;
    if (filter === 'completed') return a.progress === 100;
    return true;
  });

  return (
    <main className="screen-content standard-screen">
      <div className="page-title">
        <p className="eyebrow">YOUR JOURNEYS</p>
        <h1>My applications</h1>
        <p>Track progress and take the next step.</p>
      </div>

      <div className="filter-tabs">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
          All <span>{apps.length}</span>
        </button>
        <button className={filter === 'action' ? 'active' : ''} onClick={() => setFilter('action')}>
          Action needed <span>2</span>
        </button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
          Completed <span>1</span>
        </button>
      </div>

      <section className="application-list">
        {filteredApps.map((app) => {
          const Icon = app.icon;
          return (
            <button
              key={app.ref}
              className="application-card"
              onClick={() => openDetails(app)}
            >
              <div className={`product-icon tone-${app.tone}`}>
                <Icon size={21} />
              </div>
              <div className="application-main">
                <div>
                  <strong>{app.name}</strong>
                  <small>{app.ref}</small>
                </div>
                <span className={`status-chip ${app.progress === 100 ? 'complete' : ''}`}>
                  {app.status}
                </span>
                <div className="progress-track">
                  <i style={{ width: `${app.progress}%` }} />
                </div>
                {app.progress < 100 ? (
                  <p>
                    {app.status.includes('KYC')
                      ? 'Continue verification'
                      : app.status.includes('Quote')
                      ? 'Complete your quote'
                      : 'Waiting for partner update'}{' '}
                    <ChevronRight size={14} />
                  </p>
                ) : (
                  <p style={{ color: '#16A34A' }}>
                    Fulfilment complete · View certificate <ChevronRight size={14} />
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </section>
    </main>
  );
}

/* ==========================================================================
   PAYMENTS SCREEN
   ========================================================================== */
export function PaymentsScreen({
  openBill,
  openReceipt,
}: {
  openBill: () => void;
  openReceipt: (tx: any) => void;
}) {
  const transactions = [
    { title: 'Electricity bill', subtitle: '6 Oct • TXN-772819', amount: '₹2,840', status: 'Successful', idem: 'IDEM-772819-BOM', biller: 'Maharashtra State Electricity' },
    { title: 'FASTag recharge', subtitle: '28 Sep • TXN-760214', amount: '₹1,000', status: 'Successful', idem: 'IDEM-760214-NETC', biller: 'ICICI FASTag' },
    { title: 'Mobile recharge', subtitle: '14 Sep • TXN-748120', amount: '₹599', status: 'Reversed', idem: 'IDEM-748120-JIO', biller: 'Jio Prepaid' },
  ];

  return (
    <main className="screen-content standard-screen">
      <div className="page-title">
        <p className="eyebrow">PAYMENTS</p>
        <h1>Pay & track bills</h1>
        <p>Secure payments with clear status.</p>
      </div>

      <button className="pay-hero" onClick={openBill}>
        <span>
          <ReceiptIndianRupee size={24} />
        </span>
        <div>
          <small>QUICK ACTION</small>
          <strong>Pay a new bill</strong>
          <p>FASTag, electricity, mobile & more</p>
        </div>
        <ArrowRight size={20} />
      </button>

      <div className="section-heading">
        <h2>Recent activity</h2>
        <button onClick={() => openReceipt(transactions[0])}>View all</button>
      </div>

      <section className="transaction-list">
        {transactions.map((tx) => (
          <button key={tx.subtitle} onClick={() => openReceipt(tx)}>
            <span className="transaction-icon">
              <ReceiptIndianRupee size={19} />
            </span>
            <div>
              <strong>{tx.title}</strong>
              <small>{tx.subtitle}</small>
            </div>
            <div>
              <strong>{tx.amount}</strong>
              <small className={tx.status === 'Reversed' ? 'reversed' : 'paid'}>{tx.status}</small>
            </div>
          </button>
        ))}
      </section>

      <div className="secure-callout">
        <ShieldCheck size={19} />
        <p>
          <strong>Duplicate payment protection</strong>
          <br />
          Pending payments are reconciled before you can retry.
        </p>
      </div>
    </main>
  );
}

/* ==========================================================================
   SUPPORT SCREEN
   ========================================================================== */
export function SupportScreen({
  openModal,
  showToast,
}: {
  openModal: (m: string) => void;
  showToast: (m: string) => void;
}) {
  const [created, setCreated] = useState(false);
  const [desc, setDesc] = useState('Payment is showing as pending. Please help me check the current status.');

  return (
    <main className="screen-content standard-screen">
      <div className="page-title">
        <p className="eyebrow">WE’RE HERE TO HELP</p>
        <h1>Help & support</h1>
        <p>Get answers or track a service request.</p>
      </div>

      <div className="support-actions">
        <button onClick={() => openModal('faqs')}>
          <MessageCircleQuestion size={22} />
          <span>
            <strong>Browse FAQs</strong>
            <small>Quick answers to common questions</small>
          </span>
          <ChevronRight size={18} />
        </button>
        <button onClick={() => openModal('call')}>
          <Phone size={22} />
          <span>
            <strong>Call support</strong>
            <small>Mon–Sat, 9 AM to 7 PM</small>
          </span>
          <ChevronRight size={18} />
        </button>
      </div>

      <section className="support-form">
        <h2>Create service request</h2>
        {created ? (
          <div className="ticket-success">
            <CircleCheck size={30} />
            <strong>Request created</strong>
            <p>Reference SR-102841</p>
            <small>We’ll track this against partner transaction TXN-772819.</small>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setCreated(false);
                showToast('Ready for new request');
              }}
              style={{ marginTop: '10px' }}
            >
              Create another request
            </button>
          </div>
        ) : (
          <>
            <FormField label="Select issue" value="Payment pending" />
            <FormField label="Reference" value="TXN-772819" />
            <label className="field-label">Describe issue</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} />
            <PrimaryButton
              onClick={() => {
                setCreated(true);
                showToast('Ticket SR-102841 generated');
              }}
            >
              Create service request
            </PrimaryButton>
          </>
        )}
      </section>
    </main>
  );
}

/* ==========================================================================
   PROFILE SCREEN
   ========================================================================== */
export function ProfileScreen({
  signOut,
  openSubModal,
  readiness,
}: {
  signOut: () => void;
  openSubModal: (sub: string) => void;
  readiness: number;
}) {
  return (
    <main className="screen-content standard-screen">
      <section className="profile-header">
        <div className="profile-avatar">AS</div>
        <div>
          <h1>Arjun Sharma</h1>
          <p>+91 98••• ••210</p>
          <span>
            <CircleCheck size={13} color="#16A34A" /> Mobile verified
          </span>
        </div>
      </section>

      <section className="profile-card" onClick={() => openSubModal('documents')} style={{ cursor: 'pointer' }}>
        <div>
          <span>Profile readiness</span>
          <strong>{readiness}%</strong>
        </div>
        <div className="progress-track">
          <i style={{ width: `${readiness}%` }} />
        </div>
        <p>
          {readiness === 100
            ? '✓ Profile 100% complete! Instant approvals enabled.'
            : 'Add income proof document to reach 100% readiness.'}
        </p>
      </section>

      <section className="menu-list">
        {[
          [User, 'Personal details', 'Your profile and preferences', 'personal'],
          [FileText, 'Documents & KYC', 'PAN, address and income proof', 'documents'],
          [ShieldCheck, 'Consent & privacy', 'Manage how your data is used', 'consent'],
          [Fingerprint, 'Security & devices', 'Biometric and active sessions', 'security'],
          [Bell, 'Notifications settings', 'Alerts, reminders and updates', 'notifications'],
        ].map(([IconComp, title, subtitle, key]) => {
          const Comp = IconComp as React.ElementType;
          return (
            <button key={title as string} onClick={() => openSubModal(key as string)}>
              <span>
                <Comp size={20} />
              </span>
              <div>
                <strong>{title as string}</strong>
                <small>{subtitle as string}</small>
              </div>
              <ChevronRight size={18} />
            </button>
          );
        })}
      </section>

      <button className="sign-out" onClick={signOut}>
        <LogOut size={19} /> Sign out
      </button>
      <p className="app-version">Bharatfincred app • Version 1.0 (Production Mock)</p>
    </main>
  );
}

/* ==========================================================================
   NOTIFICATIONS SCREEN
   ========================================================================== */
export function NotificationsScreen({
  onBack,
  showToast,
}: {
  onBack: () => void;
  showToast: (m: string) => void;
}) {
  const [items, setItems] = useState([
    { id: 1, icon: RefreshCw, title: 'Application update', desc: 'Your loan is under partner review.', time: 'Just now', unread: true },
    { id: 2, icon: CircleCheck, title: 'Payment received', desc: 'Electricity bill payment confirmed.', time: '2h ago', unread: true },
    { id: 3, icon: Bell, title: 'Renewal reminder', desc: 'Your health policy renews in 15 days.', time: 'Yesterday', unread: false },
  ]);

  const markAllRead = () => {
    setItems(items.map((i) => ({ ...i, unread: false })));
    showToast('All notifications marked as read');
  };

  return (
    <>
      <TopHeader
        title="Notifications"
        onBack={onBack}
        action={
          <button className="text-link" onClick={markAllRead}>
            Mark all read
          </button>
        }
      />
      <main className="screen-content standard-screen">
        <section className="notification-list">
          {items.map((item) => {
            const Comp = item.icon as React.ElementType;
            return (
              <div key={item.id} className={item.unread ? 'unread' : ''}>
                <span>
                  <Comp size={20} />
                </span>
                <section>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                  <small>{item.time}</small>
                </section>
                {item.unread && <i />}
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
}

/* ==========================================================================
   BOTTOM NAV BAR
   ========================================================================== */
export function BottomNavBar({
  tab,
  setTab,
}: {
  tab: string;
  setTab: (t: string) => void;
}) {
  const tabs = [
    ['home', House, 'Home'],
    ['applications', FileText, 'Applications'],
    ['payments', WalletCards, 'Payments'],
    ['support', Headphones, 'Support'],
    ['profile', User, 'Profile'],
  ] as const;

  return (
    <nav className="bottom-nav">
      {tabs.map(([key, IconComp, label]) => {
        const Comp = IconComp as React.ElementType;
        return (
          <button
            key={key}
            className={tab === key ? 'active' : ''}
            onClick={() => setTab(key)}
          >
            <Comp size={20} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ==========================================================================
   ROOT APPLICATION COMPONENT
   Stitches all screens, drill downs, modals, and working buttons together
   ========================================================================== */
export default function App() {
  const [screen, setScreen] = useState<string | null>('welcome');
  const [tab, setTab] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductKey | null>(null);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  // Profile readiness state
  const [readiness, setReadiness] = useState<number>(80);
  const [incomeUploaded, setIncomeUploaded] = useState<boolean>(false);

  // Sub modals
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [selectedAppModal, setSelectedAppModal] = useState<any>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const openProduct = (prod: ProductKey) => {
    setSelectedProduct(prod);
  };

  const handleUploadIncome = () => {
    setIncomeUploaded(true);
    setReadiness(100);
    showToast('Income proof verified! Profile is now 100% ready.');
  };

  /* Navigation Guards */
  if (screen === 'welcome') {
    return (
      <div className="app-shell">
        <WelcomeScreen onNext={() => setScreen('signin')} openModal={(m) => setActiveModal(m)} />
        {renderModals()}
      </div>
    );
  }

  if (screen === 'signin') {
    return (
      <div className="app-shell">
        <SignInScreen
          onBack={() => setScreen('welcome')}
          onNext={() => {
            setScreen('otp');
            showToast('OTP sent to +91 98765 43210');
          }}
          openModal={(m) => setActiveModal(m)}
        />
        {renderModals()}
      </div>
    );
  }

  if (screen === 'otp') {
    return (
      <div className="app-shell">
        <OtpScreen
          onBack={() => setScreen('signin')}
          onNext={() => {
            setScreen('consent');
            showToast('Mobile verified successfully');
          }}
          showToast={showToast}
        />
        {renderModals()}
      </div>
    );
  }

  if (screen === 'consent') {
    return (
      <div className="app-shell">
        <ConsentScreen
          onBack={() => setScreen('otp')}
          onNext={() => {
            setScreen(null);
            showToast('Welcome to Bharatfincred, Arjun!');
          }}
        />
        {renderModals()}
      </div>
    );
  }

  if (showNotifications) {
    return (
      <div className="app-shell">
        <NotificationsScreen onBack={() => setShowNotifications(false)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  /* Specific Product Drill Downs */
  if (selectedProduct === 'loan') {
    return (
      <div className="app-shell">
        <PersonalLoanDrillDown onBack={() => setSelectedProduct(null)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  if (selectedProduct === 'fd') {
    return (
      <div className="app-shell">
        <FixedDepositDrillDown onBack={() => setSelectedProduct(null)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  if (selectedProduct === 'insurance') {
    return (
      <div className="app-shell">
        <InsuranceDrillDown onBack={() => setSelectedProduct(null)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  if (selectedProduct === 'card') {
    return (
      <div className="app-shell">
        <CreditCardDrillDown onBack={() => setSelectedProduct(null)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  if (selectedProduct === 'bill') {
    return (
      <div className="app-shell">
        <BillPaymentDrillDown onBack={() => setSelectedProduct(null)} showToast={showToast} />
        {renderToast()}
      </div>
    );
  }

  /* Render Modal Helper */
  function renderModals() {
    if (!activeModal && !selectedReceipt && !selectedAppModal) return null;

    return (
      <div
        className="drill-modal-overlay"
        onClick={() => {
          setActiveModal(null);
          setSelectedReceipt(null);
          setSelectedAppModal(null);
        }}
      >
        <div className="drill-modal-sheet" onClick={(e) => e.stopPropagation()}>
          {/* Security & Zero Secrets Sheet */}
          {activeModal === 'security' && (
            <>
              <div className="modal-header-row">
                <h3>Security & Privacy Architecture</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12.5px', color: '#334155' }}>
                <p><strong>1. Zero Partner Secrets:</strong> All partner tokens and credentials are kept strictly in backend KMS vaults.</p>
                <p><strong>2. Client & Server Idempotency:</strong> Prevents duplicate debits and duplicate loan applications during network timeout.</p>
                <p><strong>3. Granular Consent Ledger:</strong> Explicit revocable consents for privacy and credit bureau soft pulls.</p>
                <p><strong>4. AES-256 Field Encryption:</strong> High-risk PII like PAN and Aadhaar are tokenized at edge.</p>
              </div>
              <button
                type="button"
                className="drill-btn"
                onClick={() => {
                  setActiveModal(null);
                  showToast('Security audit confirmed');
                }}
              >
                Understood
              </button>
            </>
          )}

          {/* Terms & Conditions Modal */}
          {activeModal === 'terms' && (
            <>
              <div className="modal-header-row">
                <h3>Terms of Service</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto', fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                <p>Bharatfincred is a white-label digital financial marketplace. All regulated financial lending, deposit acceptance, card issuance, and underwriting decisions remain solely with authorized bank and NBFC partners.</p>
                <p>By using the application, you agree to electronic communications, OTP-based session validations, and sharing required application data with selected partners.</p>
              </div>
              <button type="button" className="drill-btn" onClick={() => setActiveModal(null)}>Close</button>
            </>
          )}

          {/* Privacy Notice Modal */}
          {activeModal === 'privacy' && (
            <>
              <div className="modal-header-row">
                <h3>Privacy Notice</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto', fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                <p>We respect your financial privacy. Your personal information (mobile number, PAN, address, income details) is never sold or used for third-party advertising.</p>
                <p>Data sharing only occurs with financial institutions explicitly selected by you during a loan, deposit, card, or insurance application.</p>
              </div>
              <button type="button" className="drill-btn" onClick={() => setActiveModal(null)}>Close</button>
            </>
          )}

          {/* Call Support Modal */}
          {activeModal === 'call' && (
            <>
              <div className="modal-header-row">
                <h3>Bharatfincred Helpline</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <Phone size={36} color="#0B2E6D" style={{ margin: '0 auto 10px' }} />
                <h2 style={{ fontSize: '22px', color: '#071F4E', margin: '0 0 6px' }}>1800-200-8421</h2>
                <p style={{ color: '#64748B', fontSize: '12px', margin: 0 }}>Toll-Free Helpline • Mon–Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
              <button
                type="button"
                className="drill-btn"
                onClick={() => {
                  setActiveModal(null);
                  showToast('Connecting call to 1800-200-8421...');
                }}
              >
                Call Now
              </button>
            </>
          )}

          {/* FAQs Accordion Modal */}
          {activeModal === 'faqs' && (
            <>
              <div className="modal-header-row">
                <h3>Frequently Asked Questions</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                {[
                  ['Does checking loan eligibility affect CIBIL?', 'No, Bharatfincred performs a soft bureau pull which has 0 impact on your credit score.'],
                  ['How safe are bank fixed deposits?', 'All partner bank FDs are insured up to ₹5,00,000 per depositor under RBI’s DICGC scheme.'],
                  ['How quickly is the loan disbursed?', 'Once approved and e-mandate is confirmed, funds are transferred to your verified bank within 4 hours.'],
                  ['What happens if a bill payment fails?', 'Our idempotency engine reconciles pending BBPS transactions within 15 minutes, or reverses funds automatically.'],
                ].map(([q, a]) => (
                  <div key={q} className="faq-item">
                    <div className="faq-q">{q}</div>
                    <div className="faq-a">{a}</div>
                  </div>
                ))}
              </div>
              <button type="button" className="drill-btn" onClick={() => setActiveModal(null)}>Done</button>
            </>
          )}

          {/* Personal Details Modal */}
          {activeModal === 'personal' && (
            <>
              <div className="modal-header-row">
                <h3>Personal Details</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <FormField label="Full Name" value="Arjun Sharma" />
                <FormField label="Mobile Number" value="+91 98765 43210" />
                <FormField label="Email" value="arjun.sharma@example.com" />
                <FormField label="Date of Birth" value="14 Aug 1992" />
                <FormField label="Address" value="Bellandur, Bengaluru" />
              </div>
              <button type="button" className="drill-btn" onClick={() => { setActiveModal(null); showToast('Profile details updated'); }}>Save</button>
            </>
          )}

          {/* Documents & KYC Modal */}
          {activeModal === 'documents' && (
            <>
              <div className="modal-header-row">
                <h3>Documents & KYC Vault</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>PAN Card</strong>
                    <small style={{ color: '#16A34A', display: 'block', fontSize: '11px' }}>✓ ABCPS1234F Verified</small>
                  </div>
                  <CircleCheck size={20} color="#16A34A" />
                </div>

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>Aadhaar Card</strong>
                    <small style={{ color: '#16A34A', display: 'block', fontSize: '11px' }}>✓ UIDAI DigiLocker Linked</small>
                  </div>
                  <CircleCheck size={20} color="#16A34A" />
                </div>

                <div style={{ background: incomeUploaded ? '#F0FDF4' : '#FFF7ED', border: incomeUploaded ? '1px solid #BBF7D0' : '1px solid #FED7AA', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>Income Proof (Salary Slips)</strong>
                    <small style={{ color: incomeUploaded ? '#16A34A' : '#C2410C', display: 'block', fontSize: '11px' }}>
                      {incomeUploaded ? '✓ 3 Months Salary Slips Verified' : 'Action needed for 100% readiness'}
                    </small>
                  </div>
                  {incomeUploaded ? (
                    <CircleCheck size={20} color="#16A34A" />
                  ) : (
                    <button
                      type="button"
                      onClick={handleUploadIncome}
                      style={{ background: '#FF6B00', color: '#FFF', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Upload Now
                    </button>
                  )}
                </div>
              </div>
              <button type="button" className="drill-btn" onClick={() => setActiveModal(null)}>Close</button>
            </>
          )}

          {/* Consent Management Modal */}
          {activeModal === 'consent' && (
            <>
              <div className="modal-header-row">
                <h3>Consent & Data Sharing</h3>
                <button className="modal-close-btn" onClick={() => setActiveModal(null)}>✕</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Privacy Policy Notice', 'Partner Lending Data Sharing', 'Credit Bureau Inquiries', 'Marketing & Promotional SMS'].map((c, i) => (
                  <div key={c} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#F8FAFC', borderRadius: '10px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{c}</span>
                    <span style={{ color: '#16A34A', fontSize: '12px', fontWeight: 700 }}>{i < 3 ? 'Active (Revocable)' : 'Disabled'}</span>
                  </div>
                ))}
              </div>
              <button type="button" className="drill-btn" onClick={() => { setActiveModal(null); showToast('Consent preferences saved'); }}>Save Preferences</button>
            </>
          )}

          {/* Transaction Receipt Modal */}
          {selectedReceipt && (
            <>
              <div className="modal-header-row">
                <h3>Payment Receipt</h3>
                <button className="modal-close-btn" onClick={() => setSelectedReceipt(null)}>✕</button>
              </div>
              <div style={{ textAlign: 'center', margin: '10px 0 16px' }}>
                <CircleCheck size={36} color="#16A34A" style={{ margin: '0 auto 6px' }} />
                <h2 style={{ fontSize: '20px', color: '#071F4E', margin: 0 }}>{selectedReceipt.amount}</h2>
                <small style={{ color: '#16A34A', fontWeight: 700 }}>{selectedReceipt.status}</small>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid #F1F5F9', paddingTop: '10px' }}>
                <div className="receipt-row"><span>Biller</span><strong>{selectedReceipt.biller}</strong></div>
                <div className="receipt-row"><span>Reference</span><strong>{selectedReceipt.subtitle}</strong></div>
                <div className="receipt-row"><span>Idempotency Key</span><strong>{selectedReceipt.idem}</strong></div>
                <div className="receipt-row"><span>Convenience Fee</span><strong style={{ color: '#16A34A' }}>₹0</strong></div>
              </div>
              <button
                type="button"
                className="drill-btn"
                onClick={() => {
                  setSelectedReceipt(null);
                  showToast('Receipt PDF downloaded');
                }}
              >
                <Download size={16} /> Download Receipt PDF
              </button>
            </>
          )}

          {/* Application Details Modal */}
          {selectedAppModal && (
            <>
              <div className="modal-header-row">
                <h3>{selectedAppModal.name}</h3>
                <button className="modal-close-btn" onClick={() => setSelectedAppModal(null)}>✕</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <div className="receipt-row"><span>Application ID</span><strong>{selectedAppModal.ref}</strong></div>
                <div className="receipt-row"><span>Partner Entity</span><strong>{selectedAppModal.partner}</strong></div>
                <div className="receipt-row"><span>Status</span><strong style={{ color: selectedAppModal.progress === 100 ? '#16A34A' : '#D97706' }}>{selectedAppModal.status}</strong></div>
                <div className="receipt-row"><span>Progress</span><strong>{selectedAppModal.progress}%</strong></div>
              </div>
              <button
                type="button"
                className="drill-btn"
                onClick={() => {
                  setSelectedAppModal(null);
                  if (selectedAppModal.name.includes('Loan')) setSelectedProduct('loan');
                  else if (selectedAppModal.name.includes('Deposit')) setSelectedProduct('fd');
                  else if (selectedAppModal.name.includes('Card')) setSelectedProduct('card');
                  else if (selectedAppModal.name.includes('Insurance')) setSelectedProduct('insurance');
                }}
              >
                Resume Journey
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  function renderToast() {
    if (!toast) return null;
    return <div className="app-toast"><CircleCheck size={16} color="#4ADE80" /> {toast}</div>;
  }

  return (
    <div className="app-shell">
      {tab === 'home' && (
        <HomeScreen
          openProduct={openProduct}
          setTab={setTab}
          onNotifications={() => setShowNotifications(true)}
          onProfile={() => setTab('profile')}
          openModal={(m) => setActiveModal(m)}
        />
      )}
      {tab === 'applications' && (
        <ApplicationsScreen openDetails={(app) => setSelectedAppModal(app)} />
      )}
      {tab === 'payments' && (
        <PaymentsScreen
          openBill={() => openProduct('bill')}
          openReceipt={(tx) => setSelectedReceipt(tx)}
        />
      )}
      {tab === 'support' && (
        <SupportScreen
          openModal={(m) => setActiveModal(m)}
          showToast={showToast}
        />
      )}
      {tab === 'profile' && (
        <ProfileScreen
          signOut={() => {
            setScreen('welcome');
            setTab('home');
            showToast('Signed out safely');
          }}
          openSubModal={(sub) => {
            if (sub === 'notifications') setShowNotifications(true);
            else setActiveModal(sub);
          }}
          readiness={readiness}
        />
      )}
      <BottomNavBar tab={tab} setTab={setTab} />
      {renderModals()}
      {renderToast()}
    </div>
  );
}
