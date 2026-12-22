import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@lindenmarkgroup.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Lindenmark!2026Admin";
  const adminName = process.env.ADMIN_NAME || "Rizwan Ahmad Malik";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName, passwordHash, role: "ADMIN" },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "ADMIN",
    },
  });

  const practices = [
    {
      slug: "cfo-financial-advisory",
      title: "CFO Advisory & Financial Transformation",
      shortTitle: "CFO & Finance",
      subtitle:
        "Institutional treasury, IFRS reporting, target costing, and ERP-enabled finance leadership for complex enterprises.",
      credentialAnchor: "16+ yrs Group CFO · FCMA · EY",
      summary:
        "We deploy boardroom-grade financial leadership—bridging strategic budgeting, cash-conversion discipline, IFRS compliance, and IT/ERP systems modernization for public-listed, family conglomerate, and greenfield enterprises.",
      heroImage: "/practices/cfo-advisory.webp",
      orderIndex: 1,
      deliverables: [
        "Interim & Fractional Group CFO Mandates",
        "IFRS Financial Reporting & Audit Readiness Architecture",
        "13-Week Rolling Cash Flow & Treasury Controls",
        "Zero-Based Budgeting, Target Costing & Variance Governance",
        "Finance ERP Selection, Chart-of-Accounts & MIS Design",
      ],
      outcomes: [
        "Real-time unit-economics visibility across plants and SKUs",
        "Bankable monthly financial closes aligned with lender covenants",
        "Institutionalized internal controls and segregation of duties",
      ],
      faqs: [
        {
          q: "When should an organization engage an external CFO Advisory partner?",
          a: "Typically ahead of capital raises, ERP migrations, rapid multi-plant expansion, lender covenant renegotiations, or when reporting lags compromise board decision-making.",
        },
        {
          q: "Do you work alongside incumbent finance teams and external auditors?",
          a: "Yes. Drawing on Big Four audit management and 16+ years of Group CFO leadership, we strengthen internal capability and prepare clean audit trails without disrupting statutory relationships.",
        },
      ],
    },
    {
      slug: "turnaround-restructuring",
      title: "Corporate Turnaround & Restructuring",
      shortTitle: "Turnaround",
      subtitle:
        "Rapid liquidity triage, supply-chain redesign, debt restructuring, and operational margin recovery.",
      credentialAnchor: "16+ yrs COO / Supply Chain",
      summary:
        "When margins compress or liquidity tightens, speed and sequencing determine enterprise survival. We combine C-suite operational command (COO & Supply Chain) with hard-nosed financial restructuring to stabilize cash and rebuild profitability.",
      heroImage: "/practices/turnaround.webp",
      orderIndex: 2,
      deliverables: [
        "Liquidity Triage & Working-Capital Liberation (DSO/DIO/DPO)",
        "Operational & Supply-Chain Footprint Optimization",
        "Creditor & Syndicated Debt Restructuring Advisory",
        "SKU Rationalization, Target Costing & Plant Throughput Recovery",
        "Chief Restructuring Officer (CRO) / Turnaround PMO Execution",
      ],
      outcomes: [
        "Immediate cash-burn arrest within the first 30–60 days",
        "Aligned lender, supplier, and board recovery milestones",
        "Durable cost-structure reset rather than temporary cuts",
      ],
      faqs: [
        {
          q: "How is Lindenmark's turnaround approach different from pure financial advisors?",
          a: "Our principal background spans both Group CFO and Head of Supply Chain / COO inside capital-intensive FMCG and manufacturing operations—allowing us to fix shop-floor and procurement leaks alongside balance-sheet restructuring.",
        },
        {
          q: "Can engagements remain strictly confidential?",
          a: "Yes. All turnaround diagnostics and creditor negotiations operate under strict NDA protocols and off-market governance frameworks.",
        },
      ],
    },
    {
      slug: "ma-deal-advisory",
      title: "M&A & Deal Advisory",
      shortTitle: "M&A & Deals",
      subtitle:
        "Buy-side and sell-side due diligence, financial modeling, valuation discipline, and post-merger integration.",
      credentialAnchor: "M&A Advisory · CFI (A) · Wharton",
      summary:
        "From initial target screening to day-100 post-merger integration, we protect capital allocation through rigorous financial, legal-regulatory, and operational due diligence.",
      heroImage: "/practices/ma-deals.webp",
      orderIndex: 3,
      deliverables: [
        "Quality of Earnings (QoE) & Financial Due Diligence",
        "Three-Statement Valuation & Sensitivity Modeling",
        "Commercial, Operational & ESG Deal Diligence",
        "Transaction Structuring & Capital Raise Readiness",
        "Day-100 Post-Merger Integration (PMI) Blueprint",
      ],
      outcomes: [
        "Defensible valuation ranges grounded in normalized cash flows",
        "Early detection of off-balance-sheet, tax, or regulatory exposures",
        "Seamless finance, supply-chain, and governance integration post-close",
      ],
      faqs: [
        {
          q: "Do you advise both strategic acquirers and private sponsors?",
          a: "Yes. We support corporate groups, family conglomerates, and institutional/DFI investors across acquisitions, divestitures, and joint-venture structuring.",
        },
        {
          q: "How do you integrate ESG into M&A diligence?",
          a: "We screen targets for transition risk, regulatory exposure, and green-financing eligibility so acquirers price climate liabilities and decarbonization CAPEX accurately.",
        },
      ],
    },
    {
      slug: "esg-climate-finance",
      title: "ESG, Sustainability & Climate Finance",
      shortTitle: "ESG & Climate",
      subtitle:
        "IFRS S1/S2 readiness, net-zero transition roadmaps, blended climate capital, and bankable green structuring.",
      credentialAnchor: "Frankfurt School (A) · EDHEC",
      summary:
        "Grounded in Frankfurt School Climate Finance specialization and EDHEC climate economics, we help corporates and infrastructure sponsors turn ESG mandates into lower-cost green capital and auditable IFRS S1/S2 disclosures.",
      heroImage: "/practices/esg-climate.webp",
      orderIndex: 4,
      deliverables: [
        "ISSB / IFRS S1 & S2 Gap Assessment & Disclosure Architecture",
        "Corporate Decarbonization & Net-Zero Transition Roadmaps",
        "Green Bond, Sustainability-Linked Loan & Blended Finance Structuring",
        "Climate Risk Governance & Board Oversight Frameworks",
        "Scope 1, 2 & Material Scope 3 Baseline Governance",
      ],
      outcomes: [
        "Audit-ready sustainability reporting integrated with financial statements",
        "Access to DFI, multilateral, and sustainability-linked debt pools",
        "Quantified climate resilience across energy and supply-chain assets",
      ],
      faqs: [
        {
          q: "Why does IFRS S1/S2 matter to non-EU or emerging-market corporates?",
          a: "Global supply chains, export buyers, and DFIs increasingly require ISSB-aligned disclosures as a prerequisite for trade finance, export contracts, and concessional capital.",
        },
        {
          q: "Can ESG initiatives generate measurable financial returns?",
          a: "Yes—when tied to energy-efficiency CAPEX, waste reduction, and green debt margin step-downs rather than purely cosmetic reporting.",
        },
      ],
    },
    {
      slug: "ppp-public-sector",
      title: "PPP & Infrastructure Advisory",
      shortTitle: "PPP & Infra",
      subtitle:
        "Public-Private Partnership frameworks, concession structuring, fiscal risk governance, and bankability engineering.",
      credentialAnchor: "DG P4A · APMG PPP · World Bank",
      summary:
        "Informed by four years leading a public-sector PPP regulatory authority (P4A) and APMG PPP certification, we align public authorities, sponsors, and DFIs around fiscally sound, bankable infrastructure concessions.",
      heroImage: "/practices/ppp-infra.webp",
      orderIndex: 5,
      deliverables: [
        "PPP Policy, Institutional & Regulatory Framework Design",
        "Pre-Feasibility & Commercial Bankability Assessments",
        "Risk Allocation Matrices, Concession Term Sheets & VfM Analysis",
        "Fiscal Commitment & Contingent Liability (FCCL) Modeling",
        "Bid Evaluation Governance & Transaction Advisory Support",
      ],
      outcomes: [
        "Reduced procurement delays through structured regulatory readiness",
        "Balanced public-private risk allocation that attracts institutional debt",
        "Transparent fiscal safeguards protecting public balance sheets",
      ],
      faqs: [
        {
          q: "Do you advise public authorities, private sponsors, or both?",
          a: "We advise both contracting authorities (on institutional frameworks and bid governance) and private consortiums (on bankability and bid structuring), strictly maintaining conflict-of-interest walls.",
        },
        {
          q: "What causes most PPP pipelines to stall before financial close?",
          a: "Unclear risk allocation, incomplete feasibility data, unaddressed land/regulatory clearances, and unhedged FX or demand exposures.",
        },
      ],
    },
    {
      slug: "governance-risk-compliance",
      title: "Governance, Risk, Audit & Law",
      shortTitle: "Governance & Law",
      subtitle:
        "Board governance, internal audit architecture, forensic fraud controls, and corporate regulatory compliance.",
      credentialAnchor: "SECP · LL.B. · ACFE USA · ICA",
      summary:
        "Combining apex corporate regulator experience (SECP Corporate Law Division), legal training (LL.B.), Big Four audit rigor, and ACFE/ICA financial crime credentials, we fortify boardrooms against regulatory, fiduciary, and forensic exposure.",
      heroImage: "/practices/governance-law.webp",
      orderIndex: 6,
      deliverables: [
        "Board Charter, Audit Committee & Risk Governance Design",
        "Enterprise Risk Management (ERM) & Internal Control Frameworks",
        "Forensic Accounting & Fraud Risk Assessments",
        "Trade-Based Financial Crime & AML/CFT Control Reviews",
        "Corporate Law & Regulatory Readiness Audits",
      ],
      outcomes: [
        "Defensible board oversight aligned with listing and statutory standards",
        "Proactive detection of procurement, treasury, and trade anomalies",
        "Higher institutional trust with regulators, auditors, and co-investors",
      ],
      faqs: [
        {
          q: "Do you replace external statutory auditors or legal counsel?",
          a: "No. We operate as independent governance, risk, and internal-control advisors—working constructively alongside statutory auditors and retained external counsel.",
        },
        {
          q: "Can you establish an internal audit function from scratch?",
          a: "Yes. We design risk-based internal audit charters, annual audit plans, control matrices, and board reporting packs.",
        },
      ],
    },
  ];

  for (const p of practices) {
    await prisma.practiceArea.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        shortTitle: p.shortTitle,
        subtitle: p.subtitle,
        credentialAnchor: p.credentialAnchor,
        summary: p.summary,
        heroImage: p.heroImage,
        deliverablesJson: JSON.stringify(p.deliverables),
        outcomesJson: JSON.stringify(p.outcomes),
        faqsJson: JSON.stringify(p.faqs),
        orderIndex: p.orderIndex,
      },
      create: {
        slug: p.slug,
        title: p.title,
        shortTitle: p.shortTitle,
        subtitle: p.subtitle,
        credentialAnchor: p.credentialAnchor,
        summary: p.summary,
        heroImage: p.heroImage,
        deliverablesJson: JSON.stringify(p.deliverables),
        outcomesJson: JSON.stringify(p.outcomes),
        faqsJson: JSON.stringify(p.faqs),
        orderIndex: p.orderIndex,
      },
    });
  }

  const industries = [
    {
      slug: "fmcg-food-beverages",
      title: "FMCG, Food & Beverages (Confectionery & Dairy)",
      shortTitle: "FMCG & Food",
      summary:
        "Deep operational, costing, and cold-chain finance execution across high-velocity consumer goods, confectionery, and dairy value chains.",
      heroImage: "/industries/fmcg-food.webp",
      orderIndex: 1,
      challenges: [
        "Commodity price volatility compressing gross margins across sugar, dairy, and packaging",
        "Working-capital tie-up across distributor receivables and perishable inventory",
        "SKU proliferation masking true plant-level contribution margin",
      ],
      solutions: [
        "Activity-based & target costing by SKU, line, and distribution channel",
        "Supply-chain S&OP alignment and working-capital velocity programs",
        "Distributor credit governance and ERP margin dashboards",
      ],
      practiceSlugs: ["cfo-financial-advisory", "turnaround-restructuring"],
    },
    {
      slug: "large-scale-manufacturing",
      title: "Large-Scale Manufacturing",
      shortTitle: "Manufacturing",
      summary:
        "Plant economics, energy cost mitigation, CAPEX governance, and turnaround discipline for heavy and continuous-process manufacturers.",
      heroImage: "/industries/manufacturing.webp",
      orderIndex: 2,
      challenges: [
        "Sub-optimal capacity utilization and rising energy/utility intensity",
        "Fragmented cost accounting between procurement, production, and finance",
        "Debt-service pressure from leveraged expansion cycles",
      ],
      solutions: [
        "Plant-floor cost diagnostics and throughput bottleneck resolution",
        "Energy transition & solar/captive-power CAPEX bankability modeling",
        "Debt reprofiling and working-capital liberation",
      ],
      practiceSlugs: ["turnaround-restructuring", "cfo-financial-advisory", "esg-climate-finance"],
    },
    {
      slug: "textiles-exports",
      title: "Textiles & Export Value Chains",
      shortTitle: "Textiles & Exports",
      summary:
        "Export competitiveness, trade-finance governance, and buyer-mandated ESG/decarbonization readiness for textile groups.",
      heroImage: "/industries/textiles.webp",
      orderIndex: 3,
      challenges: [
        "International retail buyers demanding Scope 1–3 emissions and traceability data",
        "FX volatility and export-refinance liquidity management",
        "Trade-based financial compliance and customs/LC documentation risk",
      ],
      solutions: [
        "IFRS S1/S2 and European buyer ESG compliance architecture",
        "Treasury FX hedging governance and export working-capital optimization",
        "Trade-based financial crime and internal control audits",
      ],
      practiceSlugs: ["esg-climate-finance", "governance-risk-compliance", "cfo-financial-advisory"],
    },
    {
      slug: "public-sector-regulators",
      title: "Public Sector & Regulatory Authorities",
      shortTitle: "Public Sector",
      summary:
        "Institutional design, regulatory governance, and fiscal accountability grounded in direct leadership at SECP and P4A.",
      heroImage: "/industries/public-sector.webp",
      orderIndex: 4,
      challenges: [
        "Balancing private capital mobilization with sovereign fiscal risk limits",
        "Regulatory enforcement capacity and transparent procurement governance",
        "Inter-agency coordination delays in public investment execution",
      ],
      solutions: [
        "PPP authority governance, SOPs, and regulatory oversight manuals",
        "Fiscal commitment & contingent liability (FCCL) assessment frameworks",
        "Corporate governance and statutory compliance modernization",
      ],
      practiceSlugs: ["ppp-public-sector", "governance-risk-compliance"],
    },
    {
      slug: "infrastructure-ppps",
      title: "Infrastructure & Public-Private Partnerships",
      shortTitle: "Infrastructure & PPPs",
      summary:
        "End-to-end structuring for transport, water, urban transit, social infrastructure, and clean-energy concessions.",
      heroImage: "/industries/infrastructure.webp",
      orderIndex: 5,
      challenges: [
        "Bankability gaps preventing projects from reaching financial close",
        "Misaligned demand, construction, or FX risk allocation in draft concessions",
        "Lack of climate-resilient design criteria required by DFIs",
      ],
      solutions: [
        "APMG-aligned feasibility structuring and Value-for-Money (VfM) modeling",
        "Bankable risk matrices and blended/DFI co-financing architecture",
        "Climate-resilient infrastructure and green concession structuring",
      ],
      practiceSlugs: ["ppp-public-sector", "esg-climate-finance"],
    },
    {
      slug: "greenfield-capital-projects",
      title: "Greenfield Capital Projects",
      shortTitle: "Greenfield Projects",
      summary:
        "From site-to-commissioning governance: project finance modeling, CAPEX controls, and pre-commercial ERP readiness.",
      heroImage: "/industries/greenfield.webp",
      orderIndex: 6,
      challenges: [
        "CAPEX overruns, commissioning delays, and contractor claim disputes",
        "Absence of operational finance and supply-chain controls prior to commercial launch",
        "Sponsor equity strain during extended construction windows",
      ],
      solutions: [
        "Stage-gate CAPEX governance and project cost-control offices",
        "Pre-COD supply-chain, procurement, and ERP architecture",
        "Lender technical/financial reporting and milestone drawdown verification",
      ],
      practiceSlugs: ["cfo-financial-advisory", "ppp-public-sector", "governance-risk-compliance"],
    },
    {
      slug: "public-listed-conglomerates",
      title: "Public Listed & Family Conglomerates",
      shortTitle: "Conglomerates",
      summary:
        "Institutionalizing governance, group treasury, and portfolio capital allocation across multi-entity listed and family-owned groups.",
      heroImage: "/industries/conglomerates.webp",
      orderIndex: 7,
      challenges: [
        "Cross-subsidization hiding underperforming subsidiaries",
        "Transitioning founder-led controls into board-governed audit & risk committees",
        "Complex related-party, statutory, and capital-market disclosure obligations",
      ],
      solutions: [
        "Group portfolio capital-allocation reviews and subsidiary turnaround plans",
        "Board governance, internal audit, and corporate-law compliance uplift",
        "Consolidated IFRS reporting and group cash-pooling architecture",
      ],
      practiceSlugs: ["governance-risk-compliance", "cfo-financial-advisory", "ma-deal-advisory"],
    },
    {
      slug: "private-equity-dfis",
      title: "Private Equity, Family Offices & DFIs",
      shortTitle: "PE & DFIs",
      summary:
        "Transaction diligence, portfolio-company turnaround execution, and impact/ESG assurance for institutional capital deployers.",
      heroImage: "/industries/pe-investors.webp",
      orderIndex: 8,
      challenges: [
        "Post-acquisition value creation stalling due to weak portfolio CFO/COO capacity",
        "Incomplete financial and ESG baselines in emerging-market targets",
        "Exit readiness gaps in governance and audited reporting",
      ],
      solutions: [
        "Pre-deal QoE, commercial, and climate due diligence",
        "100-day portfolio stabilization and interim CFO/CRO deployment",
        "DFI-aligned ESG performance monitoring and exit readiness",
      ],
      practiceSlugs: ["ma-deal-advisory", "turnaround-restructuring", "esg-climate-finance"],
    },
    {
      slug: "agriculture-energy-transition",
      title: "Agriculture & Energy Transition",
      shortTitle: "Agri & Energy",
      summary:
        "Climate-smart agribusiness financing, solar/wind transition economics, and blended finance mobilization.",
      heroImage: "/industries/agri-energy.webp",
      orderIndex: 9,
      challenges: [
        "High upfront renewable/agri-processing CAPEX against seasonal cash flows",
        "Fragmented carbon and climate-adaptation metrics across rural supply chains",
        "Connecting domestic transition projects with international green capital",
      ],
      solutions: [
        "Blended-finance and concessional-debt structuring models",
        "Supply-chain climate risk and decarbonization roadmaps",
        "Project bankability packages tailored for multilateral and green funds",
      ],
      practiceSlugs: ["esg-climate-finance", "ppp-public-sector", "cfo-financial-advisory"],
    },
  ];

  for (const ind of industries) {
    await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: {
        title: ind.title,
        shortTitle: ind.shortTitle,
        summary: ind.summary,
        heroImage: ind.heroImage,
        challengesJson: JSON.stringify(ind.challenges),
        solutionsJson: JSON.stringify(ind.solutions),
        practiceSlugsJson: JSON.stringify(ind.practiceSlugs),
        orderIndex: ind.orderIndex,
      },
      create: {
        slug: ind.slug,
        title: ind.title,
        shortTitle: ind.shortTitle,
        summary: ind.summary,
        heroImage: ind.heroImage,
        challengesJson: JSON.stringify(ind.challenges),
        solutionsJson: JSON.stringify(ind.solutions),
        practiceSlugsJson: JSON.stringify(ind.practiceSlugs),
        orderIndex: ind.orderIndex,
      },
    });
  }

  // Exact Verified Principal Profile — Zero Hallucination
  const certifications = [
    {
      title: "Certified PPP Professional (CP3P)",
      issuer: "APMG International",
      note: "Infrastructure & Public-Private Partnership Certification",
    },
    {
      title: "Fellow Member — FCMA",
      issuer: "ICMA Pakistan (ICMA International)",
      note: "Chartered Management Accountant",
    },
    {
      title: "Certified Expert in Climate Finance, ESG & Sustainability",
      issuer: "Frankfurt School of Finance & Management (Germany)",
      note: "Core · Grade A (2022–2023)",
    },
    {
      title: "Certified Director",
      issuer: "Issuing Body Confirmation Pending",
      note: "Confirm issuing body before publishing badge",
    },
    {
      title: "CFE: Risk Management, Internal Controls & Fraud Investigations",
      issuer: "ACFE USA",
      note: "2008 Credential",
    },
  ];

  const roles = [
    {
      id: 1,
      roleTitle: "Group CFO | Head – Supply Chain | COO | Board Member | Director",
      organization:
        "Manufacturing | FMCG – Confectionery & Dairy | Greenfield | Public Listed | Public Sector",
      period: "Feb 2010 – Present (16 yrs 11 mos)",
      badge: "Confidential Employer",
      confidential: true,
      highlights: [
        "Enterprise-wide financial stewardship, treasury governance, ERP/IT finance architecture, and board-level strategy across manufacturing and FMCG (confectionery & dairy).",
        "Dual operational command leading Supply Chain and Chief Operating Officer mandates alongside Group CFO responsibilities.",
      ],
    },
    {
      id: 2,
      roleTitle: "ESG | Climate Finance | Sustainability | M&A | Financial Advisory | Consulting",
      organization: "Confidential Independent Advisory Practice (Freelance)",
      period: "May 2023 – Dec 2025 (2 yrs 8 mos)",
      badge: "Confidential Clients",
      confidential: true,
      highlights: [
        "Independent C-suite advisory on climate finance mobilization, ESG & sustainability standards, M&A due diligence, and corporate financial restructuring.",
      ],
    },
    {
      id: 3,
      roleTitle: "Director General",
      organization:
        "Public Private Partnership Authority (P4A) — Public Sector Regulatory Body, Lahore",
      period: "May 2021 – May 2025 (4 yrs 1 mo)",
      badge: "Public Regulator",
      confidential: false,
      highlights: [
        "Led regulatory oversight, PPP institutional governance, and bankability review frameworks for public-private infrastructure initiatives.",
      ],
    },
    {
      id: 4,
      roleTitle: "Manager — Audit & Assurance",
      organization: "Ernst & Young – Ford Rhodes Sidat Hyder & Co., Lahore",
      period: "Oct 2007 – Feb 2010 (2 yrs 5 mos)",
      badge: "Big Four — EY",
      confidential: false,
      highlights: [
        "Managed statutory audit, IFRS assurance, internal controls testing, and multi-sector financial reporting engagements.",
      ],
    },
    {
      id: 5,
      roleTitle: "Deputy Director — Corporate Law Division",
      organization:
        "Securities and Exchange Commission of Pakistan (SECP), Islamabad–Lahore",
      period: "Apr 2005 – Oct 2007 (2 yrs 7 mos)",
      badge: "Apex Regulator",
      confidential: false,
      highlights: [
        "Served inside the Apex Corporate Regulator administering corporate law compliance, statutory governance, and market oversight.",
      ],
    },
    {
      id: 6,
      roleTitle: "Trainee / Deputy Manager",
      organization: "Ford Rhodes Robson Morrow CA (EY Member Firm) / Textile Sector",
      period: "1998 – 2005 (7 yrs)",
      badge: "EY Member Firm",
      confidential: false,
      highlights: [
        "Foundational Big Four member-firm assurance training and early financial management leadership within the textile manufacturing sector.",
      ],
    },
  ];

  const education = [
    {
      id: 1,
      institution: "Frankfurt School of Finance & Management",
      program: "Certified Expert in Climate Finance, ESG & Sustainability",
      period: "2022–2023",
      tier: "Core · Grade A",
      category: "Climate & ESG",
    },
    {
      id: 2,
      institution: "Lahore University of Management Sciences (LUMS)",
      program: "Master of Business Administration (M.B.A.)",
      period: "2013–2015",
      tier: "Degree",
      category: "Degrees & Prof. Qual.",
    },
    {
      id: 3,
      institution: "ICMA Pakistan (ICMA International)",
      program: "Chartered Management Accountant, Accounting & Finance",
      period: "1996–2000",
      tier: "Prof. Qual.",
      category: "Degrees & Prof. Qual.",
    },
    {
      id: 4,
      institution: "University of the Punjab, Lahore",
      program: "Bachelor of Laws (LL.B.)",
      period: "1998–2002",
      tier: "Degree",
      category: "Degrees & Prof. Qual.",
    },
    {
      id: 5,
      institution: "ACFE USA",
      program: "CFE: Risk Management, Internal Controls & Fraud Investigations",
      period: "2008",
      tier: "Credential",
      category: "Governance, Law & Risk",
    },
    {
      id: 6,
      institution: "EDHEC Business School",
      program: "The Finance of Climate Change",
      period: "2022",
      tier: "Exec. Ed.",
      category: "Climate & ESG",
    },
    {
      id: 7,
      institution: "World Bank Group",
      program: "Infrastructure, PPPs & Fiscal Management",
      period: "2021–Present",
      tier: "Exec. Ed.",
      category: "PPP & Infrastructure",
    },
    {
      id: 8,
      institution: "UN ESCAP",
      program: "Public Private Partnership Awareness Certificate",
      period: "2021–Present",
      tier: "Exec. Ed.",
      category: "PPP & Infrastructure",
    },
    {
      id: 9,
      institution: "International Compliance Association (ICA)",
      program: "Trade Based Financial Crime",
      period: "2021–Present",
      tier: "Exec. Ed.",
      category: "Governance, Law & Risk",
    },
    {
      id: 10,
      institution: "West Virginia University",
      program: "Forensic Accounting & Fraud Examination",
      period: "2021–Present",
      tier: "Audit Track",
      category: "Governance, Law & Risk",
    },
    {
      id: 11,
      institution: "Corporate Finance Institute (CFI)",
      program: "Introduction to Corporate Finance",
      period: "2019",
      tier: "Exec. · Grade A",
      category: "Strategy & Finance",
    },
    {
      id: 12,
      institution: "edX / Wharton",
      program: "StrategyX: Business Strategy – Competitive Advantage",
      period: "2019",
      tier: "Audit Track",
      category: "Strategy & Finance",
    },
    {
      id: 13,
      institution: "Stanford University",
      program: "Entrepreneurship & Corporate Innovation",
      period: "2014–Present",
      tier: "Exec. Ed.",
      category: "Strategy & Finance",
    },
    {
      id: 14,
      institution: "UC Berkeley, Haas School of Business",
      program: "Entrepreneurship & Corporate Innovation",
      period: "2014–Present",
      tier: "Exec. Ed.",
      category: "Strategy & Finance",
    },
    {
      id: 15,
      institution: "Lahore University of Management Sciences (LUMS)",
      program: "Building Brands",
      period: "Unspecified",
      tier: "Exec. Ed.",
      category: "Strategy & Finance",
    },
  ];

  const skills = [
    { name: "Financial Reporting", total: 99, displayTotal: "99+", eyCount: 17 },
    { name: "Auditing", total: 65, displayTotal: "65", eyCount: 11 },
    { name: "Accounting", total: 61, displayTotal: "61", eyCount: 12 },
    { name: "Managerial Finance", total: 54, displayTotal: "54", eyCount: 9 },
    { name: "Finance", total: 48, displayTotal: "48", eyCount: 10 },
    { name: "Financial Accounting", total: 44, displayTotal: "44", eyCount: 6 },
    { name: "Internal Audit", total: 41, displayTotal: "41", eyCount: 10 },
    { name: "Financial Analysis", total: 40, displayTotal: "40", eyCount: 7 },
    { name: "Internal Controls", total: 34, displayTotal: "34", eyCount: 9 },
    { name: "IFRS", total: 25, displayTotal: "25", eyCount: 7 },
    { name: "Forecasting", total: 21, displayTotal: "21", eyCount: 3 },
    { name: "Financial Audits", total: 20, displayTotal: "20", eyCount: 2 },
    { name: "Project Planning", total: 18, displayTotal: "18", eyCount: 4 },
    { name: "Budgets", total: 18, displayTotal: "18", eyCount: 3 },
    { name: "Cost Accounting", total: 15, displayTotal: "15", eyCount: 0 },
    { name: "Target Costing", total: 13, displayTotal: "13", eyCount: 0 },
    { name: "External Audit", total: 11, displayTotal: "11", eyCount: 2 },
    { name: "Financial Modeling", total: 11, displayTotal: "11", eyCount: 0 },
    { name: "Operations Management", total: 8, displayTotal: "8", eyCount: 0 },
    { name: "Supply Chain", total: 7, displayTotal: "7", eyCount: 0 },
  ];

  await prisma.leadershipMember.upsert({
    where: { slug: "rizwan-ahmad-malik" },
    update: {
      name: "Rizwan Ahmad Malik",
      roleTitle: "Founding Managing Partner & Principal Advisor",
      headline:
        "MBA-LUMS | Fellow Member (FCMA) | Professional Accountant | C-Level Executive | Board Member | Business Strategist | CFO | COO | Big 4 Ernst & Young | FMCG | Manufacturing | Public Sector | Climate Finance Expert (Germany)",
      executiveSummary:
        "MBA (LUMS), Climate Finance Specialist (Frankfurt School, Germany), Fellow Chartered Management Accountant (ICMA), Certified Director, Qualified Lawyer (LL.B.), Certified PPP Professional (APMG International). 20+ years across Big Four (EY), Apex Corporate Regulator (SECP), Public Sector Regulatory Authority (P4A), large-scale manufacturing, and FMCG / Food & Beverages. Focus: Business Management, Corporate Turnaround, Finance, Treasury, Budgeting, Financial Analysis, IT Systems, Auditing, Costing, Sustainability Practices, ESG, Sustainability Standards, and Global Net-Zero ambitions.",
      baseLocation: "Lahore, Punjab, Pakistan",
      email: "malik.rizwan.ehmad@gmail.com",
      phone: "+923334332004",
      linkedinUrl: "https://www.linkedin.com/in/rizwanahmadcfo",
      certificationsJson: JSON.stringify(certifications),
      rolesJson: JSON.stringify(roles),
      educationJson: JSON.stringify(education),
      skillsJson: JSON.stringify(skills),
    },
    create: {
      slug: "rizwan-ahmad-malik",
      name: "Rizwan Ahmad Malik",
      roleTitle: "Founding Managing Partner & Principal Advisor",
      headline:
        "MBA-LUMS | Fellow Member (FCMA) | Professional Accountant | C-Level Executive | Board Member | Business Strategist | CFO | COO | Big 4 Ernst & Young | FMCG | Manufacturing | Public Sector | Climate Finance Expert (Germany)",
      executiveSummary:
        "MBA (LUMS), Climate Finance Specialist (Frankfurt School, Germany), Fellow Chartered Management Accountant (ICMA), Certified Director, Qualified Lawyer (LL.B.), Certified PPP Professional (APMG International). 20+ years across Big Four (EY), Apex Corporate Regulator (SECP), Public Sector Regulatory Authority (P4A), large-scale manufacturing, and FMCG / Food & Beverages. Focus: Business Management, Corporate Turnaround, Finance, Treasury, Budgeting, Financial Analysis, IT Systems, Auditing, Costing, Sustainability Practices, ESG, Sustainability Standards, and Global Net-Zero ambitions.",
      baseLocation: "Lahore, Punjab, Pakistan",
      email: "malik.rizwan.ehmad@gmail.com",
      phone: "+923334332004",
      linkedinUrl: "https://www.linkedin.com/in/rizwanahmadcfo",
      certificationsJson: JSON.stringify(certifications),
      rolesJson: JSON.stringify(roles),
      educationJson: JSON.stringify(education),
      skillsJson: JSON.stringify(skills),
    },
  });

  const insights = [
    {
      slug: "cash-conversion-turnaround-governance",
      title: "The 90-Day Cash Conversion Blueprint for Capital-Intensive Turnarounds",
      excerpt:
        "How boards and CFOs can arrest liquidity burn by linking shop-floor target costing, DSO/DIO compression, and covenant-grade 13-week treasury governance.",
      category: "Turnaround & Treasury",
      practiceSlug: "turnaround-restructuring",
      coverImage: "/insights/cash-governance.webp",
      readTimeMin: 7,
      trendingRank: 1,
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-08T09:00:00Z"),
      contentMd: `## Why Liquidity Triage Fails Without Operational Command

Most distressed situations are diagnosed too late—not because revenue disappears overnight, but because working capital silently absorbs operating cash across unmonitored inventory buffers and extended receivable cycles.

### 1. Establish a 13-Week Direct Cash Forecast
A reliable turnaround begins with weekly direct cash visibility rather than accrual accounting projections. Every treasury outflow must be ranked across:
- **Critical Operating Continuity** (utilities, raw inputs, payroll)
- **Statutory & Debt Service** (covenants, taxes, LC maturities)
- **Discretionary or Deferrable CAPEX**

### 2. Attack the Cash Conversion Cycle (CCC)
Using \`CCC = DSO + DIO - DPO\`, management teams must simultaneously audit customer credit terms, slow-moving SKU stock, and supplier payment cadences. In FMCG and manufacturing operations, SKU rationalization frequently frees 12–18 days of trapped working capital before external refinancing is even required.

### 3. Align Target Costing with Plant Reality
Cutting overhead alone rarely restores structural margins. Integrating ERP unit-cost telemetry with procurement and production scheduling ensures every surviving product line generates positive cash contribution.

> *Educational governance briefing only — not tailored financial or legal advice.*`,
    },
    {
      slug: "ifrs-s1-s2-board-readiness-guide",
      title: "IFRS S1 & S2 Readiness: Turning Climate Disclosures into Lower-Cost Capital",
      excerpt:
        "A pragmatic governance roadmap for linking ISSB sustainability disclosures to DFI financing, export competitiveness, and energy-transition ROI.",
      category: "ESG & Climate Finance",
      practiceSlug: "esg-climate-finance",
      coverImage: "/insights/ifrs-climate.webp",
      readTimeMin: 8,
      trendingRank: 2,
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-02T09:00:00Z"),
      contentMd: `## Moving Beyond Compliance Tick-Boxes

International lenders, export buyers, and Development Finance Institutions (DFIs) increasingly evaluate corporate borrowers through the lens of **IFRS S1 (General Sustainability)** and **IFRS S2 (Climate-Related Disclosures)**.

### Four Pillars of Audit-Ready Transition
1. **Board Governance & Risk Integration** — Assign explicit Audit & Risk Committee oversight over climate transition metrics.
2. **Materiality & Strategy** — Quantify physical and transition risks against actual plant locations, energy intensity, and export corridors.
3. **Emissions & Energy Data Architecture** — Establish verifiable Scope 1 and Scope 2 utility baselines tied to ERP general ledger invoices.
4. **Capital Structuring** — Pair verified decarbonization targets with sustainability-linked loans or green CAPEX facilities.

### Why Finance Leaders Should Lead ESG
When managed by the CFO's office alongside engineering and supply chain, ESG shifts from a reporting burden to a concrete tool for lowering cost of capital and securing long-term buyer contracts.`,
    },
    {
      slug: "ppp-concession-bankability-checklist",
      title: "De-Risking Public-Private Partnerships Before Financial Close",
      excerpt:
        "Institutional lessons from public-sector PPP regulation on risk allocation, fiscal commitments, and commercial feasibility.",
      category: "PPP & Infrastructure",
      practiceSlug: "ppp-public-sector",
      coverImage: "/insights/ppp-bankability.webp",
      readTimeMin: 6,
      trendingRank: 3,
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-24T09:00:00Z"),
      contentMd: `## Why Promising Infrastructure Pipelines Stall

Across emerging and growth markets, the bottleneck in infrastructure delivery is rarely engineering design—it is **commercial and regulatory bankability**.

### Three Pre-Bid Gates That Protect Public & Private Value
- **Balanced Risk Allocation**: Never transfer exogenous risks (such as sovereign regulatory changes or unhedged macro shocks) wholly onto private contractors without pricing distortion.
- **Fiscal Commitment & Contingent Liability (FCCL) Clarity**: Contracting authorities must quantify viability gap funding, minimum revenue guarantees, and termination exposures early.
- **Land, Permits & Stakeholder Readiness**: Taking projects to tender before right-of-way and environmental clearances are secured invites protracted delays and lender reluctance.

### Aligning Public Interest with Institutional Debt
Applying APMG PPP structuring standards alongside rigorous legal and fiscal modeling builds durable concessions capable of attracting long-tenor private capital.`,
    },
    {
      slug: "ma-diligence-beyond-ebitda",
      title: "M&A Due Diligence Beyond Adjusted EBITDA: Cash, Controls & Climate Risk",
      excerpt:
        "Why quality-of-earnings reviews must test working-capital normalization, internal control maturity, and hidden transition liabilities.",
      category: "M&A & Deal Advisory",
      practiceSlug: "ma-deal-advisory",
      coverImage: "/insights/ma-diligence.webp",
      readTimeMin: 7,
      trendingRank: 4,
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-15T09:00:00Z"),
      contentMd: `## The Illusion of Headline EBITDA

In mid-market and cross-border transactions, headline EBITDA adjustments frequently obscure cash-conversion fragility, deferred maintenance CAPEX, and related-party dependencies.

### Essential Diligence Stress Tests
1. **Working-Capital Peg Integrity**: Test seasonal inventory spikes and overdue receivables rather than relying on a simple 12-month average.
2. **Internal Control & Fraud Forensics**: Verify segregation of duties, manual journal-entry overrides, and trade-finance documentation.
3. **Regulatory & Corporate Law Exposure**: Confirm statutory filings, licensing renewals, and tax assessments are clean prior to SPA signing.
4. **Day-100 Integration Plan**: Lock in ERP consolidation, treasury centralization, and supply-chain synergies before close.`,
    },
    {
      slug: "board-audit-committee-forensic-red-flags",
      title: "Internal Controls & Trade-Based Financial Crime: An Audit Committee Briefing",
      excerpt:
        "Practical control checkpoints for boards overseeing cross-border procurement, treasury disbursements, and multi-plant inventories.",
      category: "Governance & Risk",
      practiceSlug: "governance-risk-compliance",
      coverImage: "/practices/governance-law.webp",
      readTimeMin: 6,
      trendingRank: null,
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-01T09:00:00Z"),
      contentMd: `## Strengthening the Second & Third Lines of Defense

Boards face escalating fiduciary scrutiny over supply-chain integrity, treasury fraud, and cross-border trade compliance.

### Five High-Impact Audit Committee Checks
- **Vendor Master Governance**: Independent verification of bank-account changes and beneficial ownership.
- **Three-Way Match Discipline**: Enforcing automated PO, GRN, and invoice reconciliation in ERP.
- **Trade-Based Financial Crime Screening**: Monitoring over/under-invoicing anomalies in cross-border shipments.
- **Whistleblower & Forensic Readiness**: Maintaining clear escalation protocols independent of operational management.
- **Quarterly Control Self-Assessments**: Tracking remediation closure rates rather than merely listing audit observations.`,
    },
    {
      slug: "erp-finance-transformation-fmcg",
      title: "ERP & Costing Architecture for High-Velocity Manufacturing & FMCG",
      excerpt:
        "Designing chart-of-accounts, BOM variance tracking, and real-time plant KPIs that empower CFOs and COOs alike.",
      category: "CFO & Finance",
      practiceSlug: "cfo-financial-advisory",
      coverImage: "/practices/cfo-advisory.webp",
      readTimeMin: 5,
      trendingRank: null,
      status: "PUBLISHED",
      publishedAt: new Date("2026-10-20T09:00:00Z"),
      contentMd: `## Bridging Finance and the Factory Floor

An ERP implementation fails when it merely digitizes slow accounting habits. True financial transformation connects production telemetry, procurement pricing, and margin analytics.

### Core Design Principles
- Standardize cost centers by line, shift, and distribution region.
- Separate raw-material price variance from manufacturing yield variance.
- Automate daily flash reporting on cash collections, dispatch volume, and gross contribution.`,
    },
  ];

  for (const post of insights) {
    await prisma.insightPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        contentMd: post.contentMd,
        category: post.category,
        practiceSlug: post.practiceSlug,
        coverImage: post.coverImage,
        readTimeMin: post.readTimeMin,
        trendingRank: post.trendingRank,
        status: post.status,
        publishedAt: post.publishedAt,
      },
      create: post,
    });
  }

  // 3 Anonymized DRAFT Case Study Placeholders (Zero Hallucination — awaiting client sign-off)
  const caseStudies = [
    {
      slug: "confidential-fmcg-turnaround-governance",
      title: "Multi-Plant FMCG Working-Capital & Supply-Chain Governance Reset",
      sector: "FMCG, Food & Beverages (Confectionery & Dairy)",
      practiceSlug: "turnaround-restructuring",
      confidentialFlag: true,
      challenge:
        "High-volume manufacturing group experiencing working-capital strain, SKU margin opacity, and fragmented procurement controls across plants.",
      intervention:
        "Deployed integrated CFO/COO governance combining target costing, SKU rationalization, ERP financial controls, and 13-week rolling treasury discipline.",
      metricsJson: JSON.stringify([
        "Confidential engagement — specific financial figures withheld under NDA",
        "Client-approved quantitative metrics to be inserted prior to publishing",
      ]),
      status: "DRAFT",
    },
    {
      slug: "public-sector-ppp-regulatory-framework",
      title: "Public-Sector PPP Regulatory Governance & Bankability Screening Architecture",
      sector: "Public Sector & Infrastructure PPPs",
      practiceSlug: "ppp-public-sector",
      confidentialFlag: true,
      challenge:
        "Need for structured institutional review of infrastructure concession proposals, fiscal risk exposure, and procurement readiness.",
      intervention:
        "Established standardized PPP screening workflows, risk-allocation review benchmarks, and cross-agency governance protocols.",
      metricsJson: JSON.stringify([
        "Public-sector regulatory mandate — approved summary metrics pending formal clearance",
      ]),
      status: "DRAFT",
    },
    {
      slug: "industrial-esg-ifrs-climate-readiness",
      title: "Industrial Group IFRS S1/S2 Baseline & Blended Climate Finance Structuring",
      sector: "Large-Scale Manufacturing & Energy Transition",
      practiceSlug: "esg-climate-finance",
      confidentialFlag: true,
      challenge:
        "Export-oriented manufacturer requiring auditable climate disclosures and green CAPEX structuring for international buyers and lenders.",
      intervention:
        "Designed board-level ESG governance, Scope 1–2 energy baselines, and sustainability-linked financing readiness documentation.",
      metricsJson: JSON.stringify([
        "Confidential advisory mandate — quantitative outcomes subject to client release",
      ]),
      status: "DRAFT",
    },
  ];

  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: cs,
      create: cs,
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
