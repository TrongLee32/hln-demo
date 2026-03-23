// ============================================================
// Humiint Demo — Seed Data  (v7)
// ============================================================

const NOW = new Date().toISOString();
const D = (daysAgo) => new Date(Date.now() - daysAgo * 86400000).toISOString();
// Future date helper
const F = (daysAhead) => new Date(Date.now() + daysAhead * 86400000).toISOString();

async function seedDatabase() {
  const count = await dbCount('users');
  if (count > 0) {
    console.log('[Seed] Database already seeded — skipping');
    return;
  }
  console.log('[Seed] Seeding database…');

  await seedUsers();
  await seedExperts();
  await seedClients();
  await seedJobs();
  await seedApplications();
  await seedContracts();
  await seedAssignments();
  await seedListings();
  await seedBookings();
  await seedCourses();
  await seedNotifications();
  await seedWallets();
  await seedTransactions();
  await seedAdminConfig();
  await seedFeaturedSlots();
  await seedSettings();

  // Social layer
  await seedPosts();
  await seedComments();
  await seedReactions();
  await seedConnections();
  await seedFollows();
  await seedSubscriptions();

  // Messaging layer
  await seedConversations();

  // CRM layer
  await seedContacts();

  if (typeof computeAllScores === 'function') await computeAllScores();

  await seedCmsPages();

  console.log('[Seed] Done!');
}

// ── CMS Pages ─────────────────────────────────────────────────
async function seedCmsPages() {
  const existing = await dbCount('cmsPages').catch(() => 0);
  if (existing > 0) return;
  const pages = [
    { id: 'about', title: 'About Us', content: `<h2>Our Mission</h2>
<p>Humiint connects elite independent talent with world-class companies seeking specialised expertise. We believe the best work happens when exceptional people are matched with the right opportunities — free from the friction of traditional hiring.</p>
<h2>Our Story</h2>
<p>Founded in 2022, Humiint was built by a team of former consultants and talent leaders who experienced first-hand how difficult it was to find and engage senior independent experts. We set out to create a platform that makes those connections fast, trusted, and rewarding for everyone involved.</p>
<h2>Core Values</h2>
<ul>
  <li><strong>Integrity</strong> — We hold ourselves and our community to the highest ethical standards. Transparent pricing, honest profiles, and fair dispute resolution are non-negotiable.</li>
  <li><strong>Quality</strong> — Every expert on Humiint is vetted. We maintain a rigorous verification process so clients can engage with confidence.</li>
  <li><strong>Trust</strong> — Our escrow system, verified reviews, and 5A badge programme ensure that trust is earned and protected on both sides of every engagement.</li>
</ul>
<h2>Our Team</h2>
<p>The Humiint team brings together decades of experience across consulting, product, engineering, and talent operations. We are a fully remote team operating across Singapore, New York, London, and Bangalore — living the independent-work model we built for others.</p>` },
    { id: 'resources', title: 'Resources', content: `<h2>Getting Started</h2>
<p>New to Humiint? Our Getting Started guide walks you through creating your account, completing your profile, and making your first connection. Whether you are an expert or a client, you will be up and running in under 30 minutes.</p>
<p>Visit the onboarding checklist in your dashboard to track your progress and unlock full platform access.</p>
<h2>Expert Handbook</h2>
<p>Build a listing that wins. Our Expert Handbook covers how to write a compelling bio, set competitive rates, and structure your service offerings to attract the right clients. Learn how top earners on Humiint package their expertise for maximum impact.</p>
<p>The handbook also covers best practices for client communication, delivering on engagements, and growing your profile through reviews and the 5A verification programme.</p>
<h2>Client Guide</h2>
<p>Post a job, review applicants, and manage your hiring pipeline entirely within Humiint. The Client Guide explains how to write an effective job brief, use our AI-powered match scores, and move candidates through shortlisting, interviews, and contracting.</p>
<p>We also cover how to use direct bookings for advisory calls and how to manage ongoing retainer engagements through the workspace.</p>
<h2>Billing &amp; Payments</h2>
<p>Humiint uses a secure escrow system for all project-based work. Funds are held safely until milestones are approved, protecting both clients and experts. For hourly and retainer work, payments are processed automatically at agreed intervals.</p>
<p>We accept major credit cards, bank transfers, and selected digital payment methods. All transactions are subject to a transparent 10% platform fee, shown clearly before checkout.</p>
<h2>Trust &amp; Safety</h2>
<p>Our Trust &amp; Safety team reviews all profiles, investigates disputes, and maintains platform integrity. If you encounter any issue — from a billing dispute to a code-of-conduct concern — our team responds within one business day.</p>
<p>Review our full Community Guidelines and Dispute Resolution Policy in the Terms of Service section for detailed information on how we handle escalations.</p>` },
    { id: 'faq', title: 'FAQ', content: `<div class="faq-item"><h3>How does Humiint work?</h3><p>Humiint is a marketplace connecting independent experts with companies that need specialised skills. Clients post jobs or book experts directly; experts apply or list their services. All payments, contracts, and communications happen within the platform.</p></div>
<div class="faq-item"><h3>How are experts vetted?</h3><p>Every expert goes through an identity check and profile review before they can engage with clients. Experts who complete our full 5A verification process — covering identity, credentials, experience, skills assessment, and references — receive the 5A Verified badge, indicating the highest level of trust on the platform.</p></div>
<div class="faq-item"><h3>What payment methods are accepted?</h3><p>We accept Visa, Mastercard, American Express, and bank transfers (ACH/SEPA/SWIFT depending on your region). Payments are processed securely and held in escrow until work is approved. Digital wallets and additional payment methods are being added progressively.</p></div>
<div class="faq-item"><h3>What fees does Humiint charge?</h3><p>Humiint charges a 10% platform fee on all transactions. This fee covers payment processing, platform infrastructure, dispute resolution, and expert support programmes. The fee is clearly displayed before any payment is confirmed — there are no hidden charges.</p></div>
<div class="faq-item"><h3>Can I cancel a booking?</h3><p>Cancellations made more than 24 hours before a booked session are free of charge. Cancellations made between 24 and 72 hours before the session receive a 50% refund. Cancellations within 24 hours of the session are non-refundable. For project-based work, payments are pro-rated based on milestones completed at the time of cancellation.</p></div>
<div class="faq-item"><h3>How does the escrow system work?</h3><p>When a client funds a project, payment is held securely in escrow by Humiint. Funds are released to the expert only when the client approves a completed milestone. If a dispute arises, our Trust &amp; Safety team reviews the situation and mediates a resolution. This protects both parties throughout the engagement.</p></div>
<div class="faq-item"><h3>What is the 5A Verified badge?</h3><p>The 5A Verified badge is Humiint's highest trust designation for experts. It is awarded to experts who complete all five verification pillars: Identity, Credentials, Experience, Skills Assessment, and References. Clients can filter for 5A Verified experts when posting jobs to ensure they are engaging only the most thoroughly vetted talent.</p></div>
<div class="faq-item"><h3>How long does expert verification take?</h3><p>Basic profile verification is completed within 24 hours of submission. Full 5A verification, which involves credential checks and reference interviews, typically takes 3–5 business days. Experts are notified at each stage of the process and can continue building their profile while verification is in progress.</p></div>` },
    { id: 'tos', title: 'Terms of Service', content: `<h2>1. Acceptance of Terms</h2>
<p>By accessing or using the Humiint platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use the platform. Humiint reserves the right to update these terms at any time with reasonable notice to users.</p>
<h2>2. User Accounts</h2>
<p>You must provide accurate and complete information when creating your account. You are responsible for maintaining the security of your login credentials and for all activity that occurs under your account. Accounts may not be shared or transferred. Humiint reserves the right to suspend or terminate accounts that violate these terms.</p>
<h2>3. Expert Obligations</h2>
<p>Experts represent that all information in their profile — including credentials, experience, and skills — is accurate and up to date. Experts agree to deliver services with professional competence, meet agreed deadlines, and communicate proactively with clients. Misrepresentation of qualifications is grounds for immediate account termination.</p>
<h2>4. Client Obligations</h2>
<p>Clients agree to provide clear and accurate project briefs, respond to expert communications in a timely manner, and release escrowed funds promptly upon satisfactory delivery. Clients may not attempt to engage experts outside the platform to circumvent fees for a period of 12 months following an introduction made through Humiint.</p>
<h2>5. Payments and Fees</h2>
<p>Humiint charges a 10% platform fee on all transactions between clients and experts. This fee is deducted automatically and displayed transparently before payment confirmation. All payments are processed in USD unless otherwise agreed. Clients fund escrow before work begins; experts receive payment upon milestone approval. Taxes are the responsibility of each party in accordance with their local jurisdiction.</p>
<h2>6. Intellectual Property</h2>
<p>Unless otherwise agreed in a separate written contract, work product created by an expert for a client under a Humiint engagement is owned by the client upon full payment. Experts retain the right to reference the engagement in their portfolio subject to confidentiality obligations. Humiint platform content, trademarks, and technology remain the exclusive property of Humiint.</p>
<h2>7. Dispute Resolution</h2>
<p>In the event of a dispute between a client and an expert, both parties agree to first attempt resolution in good faith within 5 business days. If unresolved, either party may escalate to Humiint's Trust &amp; Safety team, whose decision will be binding. For disputes exceeding $10,000, parties may pursue arbitration under the rules of the Singapore International Arbitration Centre.</p>
<h2>8. Limitation of Liability</h2>
<p>To the maximum extent permitted by law, Humiint's total liability to any user for any claim arising from use of the platform shall not exceed the fees paid by or to that user in the 3 months preceding the claim. Humiint is not liable for indirect, incidental, or consequential damages. The platform is provided "as is" without warranties of any kind.</p>` },
    { id: 'privacy', title: 'Privacy Policy', content: `<h2>1. Information We Collect</h2>
<p>We collect information you provide directly, including profile data (name, email, location, professional history, credentials), payment data (processed securely via our payment partners; Humiint does not store full card numbers), and communications data (messages sent through the platform). We also collect usage data automatically, including pages visited, search queries, device type, and IP address, to improve platform performance and personalise your experience.</p>
<h2>2. How We Use Your Information</h2>
<p>Your information is used to operate and improve the platform, match experts with relevant opportunities, process payments, send transactional and product notifications, and comply with legal obligations. We use aggregated and anonymised data for analytics and product development. We do not use your data for automated decision-making that produces legal effects without human review.</p>
<h2>3. Data Sharing</h2>
<p>Humiint does not sell your personal data to third parties. We share data with trusted service providers (payment processors, identity verification services, cloud infrastructure) under strict data processing agreements. Profile information that you mark as public is visible to other platform users. We disclose data to law enforcement only when required by law or to protect the safety of our users.</p>
<h2>4. Cookies and Tracking</h2>
<p>We use essential cookies to keep you logged in and maintain your session. We use analytics cookies to understand how the platform is used and where we can improve. You can manage cookie preferences in your browser settings. Disabling non-essential cookies will not affect core platform functionality.</p>
<h2>5. Your Rights</h2>
<p>Depending on your jurisdiction, you may have rights under GDPR (EU/UK), CCPA (California), PDPA (Singapore), or similar frameworks. These rights may include access to your data, correction, deletion, portability, and the right to object to certain processing. To exercise your rights, contact privacy@humiint.com. We respond to all verifiable requests within 30 days.</p>
<h2>6. Data Retention</h2>
<p>We retain your personal data for as long as your account is active and for 3 years following account closure, to comply with legal and financial obligations. Anonymised usage data may be retained indefinitely for analytics purposes. You may request deletion of your account and associated personal data at any time, subject to our legal retention requirements.</p>
<h2>7. Contact Us</h2>
<p>For privacy-related questions or to exercise your data rights, contact our Privacy team at privacy@humiint.com. Our registered data protection officer can be reached at dpo@humiint.com. We are committed to resolving all privacy concerns promptly and transparently.</p>` },
    { id: 'cancellation', title: 'Policy', content: `<h2>Cancellation Policy</h2>
<p>Humiint is committed to fair and transparent cancellation terms for all parties.</p>
<ul>
  <li><strong>Free cancellation:</strong> Cancel any booking at no charge if you do so more than 24 hours before the scheduled session start time.</li>
  <li><strong>50% refund:</strong> Cancellations made between 24 and 72 hours before the session are eligible for a 50% refund of the booking amount.</li>
  <li><strong>No refund:</strong> Cancellations within 24 hours of the session start time are non-refundable. The expert's time has been reserved and cannot be reassigned at short notice.</li>
  <li><strong>Project-based work:</strong> For fixed-price or milestone-based engagements, payment is pro-rated based on the milestones completed and approved at the time of cancellation. Any escrowed funds for incomplete milestones are returned to the client within 5–7 business days.</li>
</ul>
<h2>Platform Fee Transparency</h2>
<p>Humiint charges a <strong>10% platform fee</strong> on all transactions. This fee is deducted from the total transaction value and is clearly displayed before any payment is confirmed. There are no hidden charges.</p>
<p>Fee breakdown:</p>
<ul>
  <li><strong>8%</strong> goes to platform operations — covering secure payment processing, platform security, infrastructure, and ongoing product development.</li>
  <li><strong>2%</strong> goes to expert support and community programmes — including the 5A verification programme, expert success resources, and trust &amp; safety operations.</li>
</ul>
<p>Fees are shown on the checkout screen before payment and are included in all invoice and transaction records available in your dashboard.</p>
<h2>Refund Process</h2>
<p>Approved refunds are processed within <strong>5–7 business days</strong> to the original payment method. Refund timelines may vary depending on your bank or card issuer. If you have not received your refund after 7 business days, contact support@humiint.com with your transaction reference number and we will investigate promptly.</p>` },
  ];
  for (const p of pages) {
    try { await dbAdd('cmsPages', { ...p, updatedAt: new Date().toISOString(), updatedBy: 'system' }); } catch(e) {}
  }
}

// ── Users ────────────────────────────────────────────────────
async function seedUsers() {
  const users = [
    // Experts u1–u16
    { id:'u1',  name:'Alex Chen',      email:'alex@example.com',    passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(180), updatedAt:D(2),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u2',  name:'Sara Meyer',     email:'sara@example.com',    passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(365), updatedAt:D(1),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u3',  name:'James Wang',     email:'james@example.com',   passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(300), updatedAt:D(5),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u4',  name:'Priya Sharma',   email:'priya@example.com',   passwordHash:'demo123', role:'expert', status:'pending',   createdAt:D(200), updatedAt:D(3),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u6',  name:'Marco Rossi',    email:'marco@example.com',   passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(150), updatedAt:D(7),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u7',  name:'Linda Chang',    email:'linda@example.com',   passwordHash:'demo123', role:'expert', status:'pending',   createdAt:D(90),  updatedAt:D(10), isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u8',  name:'Ben Thomas',     email:'ben@example.com',     passwordHash:'demo123', role:'expert', status:'suspended', createdAt:D(60),  updatedAt:D(4),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u9',  name:'Yuki Sato',      email:'yuki@example.com',    passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(120), updatedAt:D(6),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u10', name:'Carlos Gomez',   email:'carlos@example.com',  passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(240), updatedAt:D(2),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u11', name:'Sophie Brown',   email:'sophie@example.com',  passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(30),  updatedAt:D(1),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u12', name:'Raj Patel',      email:'raj@example.com',     passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(45),  updatedAt:D(3),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u13', name:'Elena Vasquez',  email:'elena@example.com',   passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(75),  updatedAt:D(8),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u14', name:'David Kim',      email:'david@example.com',   passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(100), updatedAt:D(5),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u15', name:'Ana Torres',     email:'ana@example.com',     passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(55),  updatedAt:D(2),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u16', name:'Tom Wilson',     email:'tom@example.com',     passwordHash:'demo123', role:'expert', status:'active',    createdAt:D(20),  updatedAt:D(1),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    // Clients u5, u17–u19
    { id:'u5',  name:'Aria Patel',     email:'aria@acme.com',       passwordHash:'demo123', role:'client', status:'active',    createdAt:D(250), updatedAt:D(1),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u17', name:'John Parker',    email:'john@techcorp.com',   passwordHash:'demo123', role:'client', status:'active',    createdAt:D(180), updatedAt:D(5),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u18', name:'Sarah Lee',      email:'sarah@healthco.com',  passwordHash:'demo123', role:'client', status:'active',    createdAt:D(90),  updatedAt:D(10), isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    { id:'u19', name:'Mike Torres',    email:'mike@saasco.com',     passwordHash:'demo123', role:'client', status:'active',    createdAt:D(60),  updatedAt:D(3),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
    // Admin
    { id:'u20', name:'Admin',          email:'admin@humiint.com',   passwordHash:'admin123', role:'admin',  status:'active',    createdAt:D(500), updatedAt:D(0),  isEmailVerified:true, isActive:true, avatarUrl:null, coverUrl:null },
  ];
  for (const u of users) await dbPut('users', u);
}

// ── Experts ──────────────────────────────────────────────────
async function seedExperts() {
  const experts = [
    {
      userId:'u1', username:'alexchen', publicUrl:'humiint.com/ii/alexchen',
      displayName:'Alex Chen', title:'Senior AI Consultant',
      bio:'Ex-McKinsey AI practice lead. I help financial institutions build LLM-powered products that actually go to production. Specialising in regulatory-compliant AI for banking and insurance. Previously led AI strategy for HSBC\'s innovation lab, deploying 4 production LLM systems handling $2B+ in transactions annually.',
      location:'Singapore',
      skills:['Python','LLM','Product Strategy','Data Science','Fintech','Machine Learning','RAG','OpenAI API','LangChain','TensorFlow','Financial Modeling','Cloud Architecture'],
      certifications:[{name:'AWS ML Specialty',issuer:'Amazon',year:2023,fileUrl:null}],
      yearsExperience:9, educationLevel:'master',
      experiences: [
        { title:'AI Practice Lead', company:'McKinsey & Company', start:'2019', end:'2023', description:'Led a team of 40+ data scientists serving global banking clients. Deployed 4 production LLM systems handling $2B+ in transactions.' },
        { title:'Senior Data Scientist', company:'HSBC Innovation Lab', start:'2015', end:'2019', description:'Developed core fraud detection algorithms reducing false positives by 30%. Built automated regulatory compliance pipelines.' }
      ],
      education: [
        { degree:'M.S. in Computer Science', school:'Stanford University', year:'2015' },
        { degree:'B.S. in Mathematics', school:'University of Cambridge', year:'2013' }
      ],
      portfolioFiles:[{name:'AI Banking Case Study',fileUrl:null,type:'pdf'}],
      profileTheme:'default', introVideoUrl:null,
      tier:'senior', isVerified:true, verifiedAt:D(90),
      pricingModel:['hourly','retainer'], hourlyRate:180,
      availability:'open_to_right', availableFrom:null,
      workTypes:['part_time','fractional','retainer'],
      remotePref:'remote_only', countries:['SG','US','GB','AU','GLOBAL'],
      interests:['AI','Fintech','Regulatory'],
      industries:['Fintech','AI/ML','Banking'],
      ratingAvg:4.9, jobsCompleted:23, responseTimeHrs:2,
      featuredTier:'gold', featuredUntil:D(-14),
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(2),
    },
    {
      userId:'u2', username:'sarameyer', publicUrl:'humiint.com/ii/sarameyer',
      displayName:'Sara Meyer', title:'Fractional CFO & Finance Strategist',
      bio:'Fractional CFO for Series A–C startups. Built financial infrastructure for 4 companies that went on to raise $200M+. I work in 3–6 month retainer engagements focused on fundraising readiness, SaaS metrics, and board reporting.',
      location:'New York, USA',
      skills:['Financial Modeling','M&A','Fundraising','SaaS Metrics','Board Reporting','Excel','Forecasting'],
      certifications:[{name:'CPA',issuer:'AICPA',year:2012,fileUrl:null},{name:'CFA Level 2',issuer:'CFA Institute',year:2015,fileUrl:null}],
      yearsExperience:14, educationLevel:'master',
      portfolioFiles:[{name:'Series B Pitch Deck Financial Model',fileUrl:null,type:'pdf'}],
      profileTheme:'minimal', introVideoUrl:null,
      tier:'guru', isVerified:true, verifiedAt:D(200),
      pricingModel:['retainer','fixed'], hourlyRate:250,
      availability:'actively_available', availableFrom:null,
      workTypes:['fractional','retainer'],
      remotePref:'remote_only', countries:['US','CA','GB','GLOBAL'],
      interests:['SaaS','VC','Finance'],
      industries:['SaaS','Fintech','HealthTech'],
      ratingAvg:5.0, jobsCompleted:41, responseTimeHrs:1,
      featuredTier:'platinum', featuredUntil:D(-7),
      openToRecruiters:false, recruiterMinLevel:'csuiteonly',
      updatedAt:D(1),
    },
    {
      userId:'u3', username:'jameshwang', publicUrl:'humiint.com/ii/jameshwang',
      displayName:'James H. Wang', title:'Blockchain & Web3 Architect',
      bio:'Protocol engineer and smart contract auditor. Led architecture at two DeFi protocols with $200M TVL. Available for audits and architecture reviews. Deep expertise in Solidity, Rust, and cross-chain bridge design.',
      location:'Hong Kong',
      skills:['Solidity','Ethereum','DeFi','Smart Contracts','Rust','Web3','Hardhat','Foundry'],
      certifications:[],
      yearsExperience:7, educationLevel:'bachelor',
      portfolioFiles:[{name:'DeFi Protocol Audit Report',fileUrl:null,type:'pdf'}],
      profileTheme:'bold', introVideoUrl:null,
      tier:'senior', isVerified:true, verifiedAt:D(150),
      pricingModel:['fixed','hourly'], hourlyRate:200,
      availability:'fully_booked', availableFrom:D(-30),
      workTypes:['project','adhoc'],
      remotePref:'remote_only', countries:['HK','SG','US','GLOBAL'],
      interests:['Web3','Blockchain','DeFi'],
      industries:['Web3','Fintech','Crypto'],
      ratingAvg:4.7, jobsCompleted:15, responseTimeHrs:6,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:false, recruiterMinLevel:'any',
      updatedAt:D(5),
    },
    {
      userId:'u4', username:'priyasharma', publicUrl:'humiint.com/ii/priyasharma',
      displayName:'Priya Sharma', title:'Product Strategy & UX Research Lead',
      bio:'Former Google PM turned independent consultant. I help teams find product-market fit faster through rigorous user research and strategic product frameworks. Worked with 30+ startups across US, EU, and SEA.',
      location:'Bangalore, India',
      skills:['Product Strategy','UX Research','User Interviews','Roadmapping','OKRs','Figma','Growth'],
      certifications:[{name:'Google Product Management',issuer:'Google',year:2020,fileUrl:null}],
      yearsExperience:8, educationLevel:'master',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'senior', isVerified:true, verifiedAt:D(60),
      pricingModel:['hourly','fixed'], hourlyRate:150,
      availability:'actively_available', availableFrom:null,
      workTypes:['part_time','project','adhoc'],
      remotePref:'remote_only', countries:['IN','US','SG','GLOBAL'],
      interests:['Product','AI','SaaS'],
      industries:['SaaS','Consumer Tech','EdTech'],
      ratingAvg:4.8, jobsCompleted:19, responseTimeHrs:4,
      featuredTier:'silver', featuredUntil:D(-7),
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(3),
    },
    {
      userId:'u6', username:'marcorossi', publicUrl:'humiint.com/ii/marcorossi',
      displayName:'Marco Rossi', title:'DevOps & Cloud Infrastructure Architect',
      bio:'Infrastructure specialist with 10+ years in AWS, GCP, and Kubernetes. Built and managed cloud infrastructure handling 50M+ daily users. Expert in cost optimization, security hardening, and CI/CD pipeline design.',
      location:'Milan, Italy',
      skills:['AWS','Kubernetes','Terraform','Docker','CI/CD','Python','GCP','Security'],
      certifications:[{name:'AWS Solutions Architect Pro',issuer:'Amazon',year:2022,fileUrl:null}],
      yearsExperience:11, educationLevel:'bachelor',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'guru', isVerified:true, verifiedAt:D(120),
      pricingModel:['hourly','retainer'], hourlyRate:180,
      availability:'open_to_right', availableFrom:null,
      workTypes:['fractional','retainer','part_time'],
      remotePref:'remote_only', countries:['IT','DE','GB','US','GLOBAL'],
      interests:['DevOps','Cloud','Security'],
      industries:['SaaS','FinTech','Enterprise'],
      ratingAvg:4.8, jobsCompleted:28, responseTimeHrs:3,
      featuredTier:'gold', featuredUntil:D(-14),
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(7),
    },
    {
      userId:'u7', username:'lindachang', publicUrl:'humiint.com/ii/lindachang',
      displayName:'Linda Chang', title:'Digital Marketing & Growth Strategist',
      bio:'Growth hacker and performance marketer. Scaled D2C brands from $1M to $50M ARR through paid acquisition, SEO, and conversion optimization. Former Head of Growth at two Y Combinator companies.',
      location:'Austin, TX',
      skills:['Growth Hacking','Paid Acquisition','SEO','Analytics','CRO','Email Marketing','Facebook Ads'],
      certifications:[],
      yearsExperience:6, educationLevel:'bachelor',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'professional', isVerified:false, verifiedAt:null,
      pricingModel:['retainer','fixed'], hourlyRate:120,
      availability:'actively_available', availableFrom:null,
      workTypes:['part_time','retainer'],
      remotePref:'remote_only', countries:['US','CA','GLOBAL'],
      interests:['Growth','Marketing','Ecommerce'],
      industries:['E-commerce','D2C','SaaS'],
      ratingAvg:4.6, jobsCompleted:12, responseTimeHrs:5,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:true, recruiterMinLevel:'any',
      updatedAt:D(10),
    },
    {
      userId:'u8', username:'benthomas', publicUrl:'humiint.com/ii/benthomas',
      displayName:'Ben Thomas', title:'Legal Counsel — Fintech & Regulatory',
      bio:'Fintech-focused lawyer with experience at Clifford Chance and a Big 4 consultancy. Advise on payment regulations, crypto licensing, AML/KYC frameworks, and cross-border financial services in UK, EU, and APAC.',
      location:'London, UK',
      skills:['Legal','Fintech Regulation','AML/KYC','GDPR','MAS','FCA','Payment Law'],
      certifications:[{name:'Solicitor of England & Wales',issuer:'SRA',year:2014,fileUrl:null}],
      yearsExperience:10, educationLevel:'master',
      portfolioFiles:[],
      profileTheme:'minimal', introVideoUrl:null,
      tier:'senior', isVerified:true, verifiedAt:D(45),
      pricingModel:['hourly','fixed'], hourlyRate:220,
      availability:'open_to_right', availableFrom:null,
      workTypes:['adhoc','project','part_time'],
      remotePref:'hybrid', countries:['GB','SG','HK','EU'],
      interests:['Fintech','Legal','Regulatory'],
      industries:['Fintech','Legal','Banking'],
      ratingAvg:4.9, jobsCompleted:9, responseTimeHrs:8,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:false, recruiterMinLevel:'director',
      updatedAt:D(4),
    },
    {
      userId:'u9', username:'yukisato', publicUrl:'humiint.com/ii/yukisato',
      displayName:'Yuki Sato', title:'UI/UX Designer — SaaS & Mobile',
      bio:'Product designer specializing in complex SaaS interfaces and mobile apps. Previous design lead at Grab and Shopee. I bring systems thinking to design — building scalable design systems, not one-off screens.',
      location:'Tokyo, Japan',
      skills:['Figma','UI Design','UX Design','Design Systems','Prototyping','User Testing','Accessibility'],
      certifications:[],
      yearsExperience:7, educationLevel:'bachelor',
      portfolioFiles:[{name:'Design System Portfolio',fileUrl:null,type:'pdf'}],
      profileTheme:'minimal', introVideoUrl:null,
      tier:'professional', isVerified:true, verifiedAt:D(30),
      pricingModel:['fixed','hourly'], hourlyRate:130,
      availability:'actively_available', availableFrom:null,
      workTypes:['project','part_time'],
      remotePref:'remote_only', countries:['JP','SG','AU','GLOBAL'],
      interests:['Design','Product','Mobile'],
      industries:['SaaS','E-commerce','Fintech'],
      ratingAvg:4.7, jobsCompleted:17, responseTimeHrs:3,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(6),
    },
    {
      userId:'u10', username:'carlosgomez', publicUrl:'humiint.com/ii/carlosgomez',
      displayName:'Carlos Gomez', title:'Data Engineer & Analytics Architect',
      bio:'Designing and building enterprise data pipelines for Fortune 500 companies for 12 years. Expert in Snowflake, dbt, Spark, and modern data stack implementation. From raw ingestion to board-ready analytics.',
      location:'Madrid, Spain',
      skills:['Snowflake','dbt','Apache Spark','Python','SQL','ETL','BigQuery','Airflow'],
      certifications:[{name:'dbt Analytics Engineer',issuer:'dbt Labs',year:2023,fileUrl:null}],
      yearsExperience:12, educationLevel:'master',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'guru', isVerified:true, verifiedAt:D(80),
      pricingModel:['fixed','retainer'], hourlyRate:195,
      availability:'open_to_right', availableFrom:null,
      workTypes:['project','fractional'],
      remotePref:'remote_only', countries:['ES','DE','FR','US','GLOBAL'],
      interests:['Data','AI','Analytics'],
      industries:['Enterprise','Retail','Finance'],
      ratingAvg:4.8, jobsCompleted:31, responseTimeHrs:4,
      featuredTier:'platinum', featuredUntil:D(-7),
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(2),
    },
    {
      userId:'u11', username:'sophiebrown', publicUrl:'humiint.com/ii/sophiebrown',
      displayName:'Sophie Brown', title:'HR Strategy & People Operations Consultant',
      bio:'Former CHRO turned independent advisor. I help fast-growing companies build HR infrastructure that scales — from compensation frameworks and performance systems to culture design and leadership development.',
      location:'Melbourne, Australia',
      skills:['HR Strategy','People Ops','Compensation Design','OKRs','L&D','Culture','Recruitment'],
      certifications:[{name:'SHRM-SCP',issuer:'SHRM',year:2018,fileUrl:null}],
      yearsExperience:15, educationLevel:'master',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'guru', isVerified:true, verifiedAt:D(25),
      pricingModel:['retainer','fixed'], hourlyRate:200,
      availability:'actively_available', availableFrom:null,
      workTypes:['fractional','retainer','part_time'],
      remotePref:'remote_only', countries:['AU','NZ','SG','US','GLOBAL'],
      interests:['HR','Culture','Leadership'],
      industries:['SaaS','Startup','Enterprise'],
      ratingAvg:4.9, jobsCompleted:8, responseTimeHrs:2,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:false, recruiterMinLevel:'csuiteonly',
      updatedAt:D(1),
    },
    {
      userId:'u12', username:'rajpatel', publicUrl:'humiint.com/ii/rajpatel',
      displayName:'Raj Patel', title:'Backend Engineer — Node.js & Microservices',
      bio:'Full-stack engineer specializing in scalable Node.js backends and microservices architecture. Built high-throughput APIs handling 10M+ requests/day at previous roles in fintech and e-commerce.',
      location:'Toronto, Canada',
      skills:['Node.js','TypeScript','PostgreSQL','Redis','Kafka','REST API','GraphQL','Docker'],
      certifications:[],
      yearsExperience:5, educationLevel:'bachelor',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'professional', isVerified:false, verifiedAt:null,
      pricingModel:['hourly','fixed'], hourlyRate:110,
      availability:'available_from', availableFrom:D(-14),
      workTypes:['full_time','project'],
      remotePref:'remote_only', countries:['CA','US','GLOBAL'],
      interests:['Engineering','Backend','Fintech'],
      industries:['SaaS','Fintech','E-commerce'],
      ratingAvg:4.5, jobsCompleted:6, responseTimeHrs:12,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:true, recruiterMinLevel:'any',
      updatedAt:D(3),
    },
    {
      userId:'u13', username:'elenav', publicUrl:'humiint.com/ii/elenav',
      displayName:'Elena Vasquez', title:'Content Strategy & Brand Storytelling',
      bio:'Brand strategist and content lead with 8 years creating narratives for B2B SaaS, fintech, and consulting firms. I turn complex products into clear, compelling stories that convert.',
      location:'Barcelona, Spain',
      skills:['Content Strategy','Copywriting','Brand Storytelling','SEO Content','Thought Leadership','B2B SaaS'],
      certifications:[],
      yearsExperience:8, educationLevel:'bachelor',
      portfolioFiles:[{name:'Brand Story Portfolio',fileUrl:null,type:'pdf'}],
      profileTheme:'bold', introVideoUrl:null,
      tier:'professional', isVerified:false, verifiedAt:null,
      pricingModel:['fixed','retainer'], hourlyRate:95,
      availability:'actively_available', availableFrom:null,
      workTypes:['part_time','project','retainer'],
      remotePref:'remote_only', countries:['ES','US','GB','GLOBAL'],
      interests:['Content','Branding','B2B'],
      industries:['SaaS','Agency','Marketing'],
      ratingAvg:4.6, jobsCompleted:22, responseTimeHrs:6,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:true, recruiterMinLevel:'any',
      updatedAt:D(8),
    },
    {
      userId:'u14', username:'davidkim', publicUrl:'humiint.com/ii/davidkim',
      displayName:'David Kim', title:'Machine Learning Engineer',
      bio:'ML engineer focused on production-grade model deployment. Built recommendation systems and fraud detection models serving millions of users at Kakao and Coupang. Python, PyTorch, MLflow, and Kubeflow expert.',
      location:'Seoul, South Korea',
      skills:['Python','PyTorch','MLOps','LLM','Recommendation Systems','Fraud Detection','Kubeflow','MLflow'],
      certifications:[],
      yearsExperience:6, educationLevel:'phd',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'professional', isVerified:true, verifiedAt:D(15),
      pricingModel:['fixed','hourly'], hourlyRate:160,
      availability:'open_to_right', availableFrom:null,
      workTypes:['project','part_time'],
      remotePref:'remote_only', countries:['KR','US','SG','GLOBAL'],
      interests:['AI','ML','Data'],
      industries:['AI/ML','E-commerce','Fintech'],
      ratingAvg:4.7, jobsCompleted:7, responseTimeHrs:8,
      featuredTier:'silver', featuredUntil:D(-7),
      openToRecruiters:true, recruiterMinLevel:'senior',
      updatedAt:D(5),
    },
    {
      userId:'u15', username:'anatorres', publicUrl:'humiint.com/ii/anatorres',
      displayName:'Ana Torres', title:'Cybersecurity Consultant & Penetration Tester',
      bio:'Certified ethical hacker and security architect. Helping companies in fintech and healthcare secure their infrastructure, comply with ISO 27001, SOC 2, and HIPAA, and prepare for penetration tests.',
      location:'Lisbon, Portugal',
      skills:['Cybersecurity','Penetration Testing','ISO 27001','SOC 2','HIPAA','Cloud Security','Zero Trust'],
      certifications:[{name:'OSCP',issuer:'Offensive Security',year:2021,fileUrl:null},{name:'CISSP',issuer:'ISC2',year:2020,fileUrl:null}],
      yearsExperience:9, educationLevel:'master',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'senior', isVerified:true, verifiedAt:D(40),
      pricingModel:['fixed','hourly'], hourlyRate:210,
      availability:'actively_available', availableFrom:null,
      workTypes:['project','adhoc'],
      remotePref:'remote_only', countries:['PT','ES','US','GB','GLOBAL'],
      interests:['Security','Compliance','Cloud'],
      industries:['Fintech','Healthcare','Enterprise'],
      ratingAvg:4.8, jobsCompleted:14, responseTimeHrs:3,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:false, recruiterMinLevel:'director',
      updatedAt:D(2),
    },
    {
      userId:'u16', username:'tomwilson', publicUrl:'humiint.com/ii/tomwilson',
      displayName:'Tom Wilson', title:'Junior React Developer',
      bio:'Recent bootcamp graduate building frontend skills. Passionate about React, accessible UI, and clean code. Looking for my first professional contract to grow.',
      location:'Dublin, Ireland',
      skills:['React','JavaScript','CSS','HTML','Git','Tailwind CSS'],
      certifications:[],
      yearsExperience:1, educationLevel:'other',
      portfolioFiles:[],
      profileTheme:'default', introVideoUrl:null,
      tier:'rising_star', isVerified:false, verifiedAt:null,
      pricingModel:['hourly','fixed'], hourlyRate:55,
      availability:'actively_available', availableFrom:null,
      workTypes:['full_time','project'],
      remotePref:'remote_only', countries:['IE','GB','GLOBAL'],
      interests:['Frontend','Design','Startup'],
      industries:['SaaS','Agency'],
      ratingAvg:0, jobsCompleted:0, responseTimeHrs:1,
      featuredTier:'none', featuredUntil:null,
      openToRecruiters:true, recruiterMinLevel:'any',
      updatedAt:D(1),
    },
  ];
  for (const e of experts) await dbPut('experts', e);
}

// ── Clients ──────────────────────────────────────────────────
async function seedClients() {
  const clients = [
    { userId:'u5',  companyName:'Acme Fintech',    companyLogoUrl:null, coverUrl:null, industry:'Fintech',   companySize:'51-200',   website:'acmefintech.io',  description:'Next-gen payments infrastructure for emerging markets.', isPaymentVerified:true,  totalHires:8,  ratingAvg:4.6, updatedAt:D(1)  },
    { userId:'u17', companyName:'TechCorp AI',     companyLogoUrl:null, coverUrl:null, industry:'AI/ML',     companySize:'11-50',    website:'techcorp.ai',     description:'Enterprise AI automation platform.', isPaymentVerified:true,  totalHires:5,  ratingAvg:4.4, updatedAt:D(5)  },
    { userId:'u18', companyName:'HealthCo Digital',companyLogoUrl:null, coverUrl:null, industry:'HealthTech',companySize:'201-1000', website:'healthco.com',     description:'Digital health platform connecting patients and providers.', isPaymentVerified:true,  totalHires:12, ratingAvg:4.8, updatedAt:D(10) },
    { userId:'u19', companyName:'SaaSCo',          companyLogoUrl:null, coverUrl:null, industry:'SaaS',      companySize:'11-50',    website:'saasco.io',        description:'B2B SaaS platform for operations teams.', isPaymentVerified:false, totalHires:2,  ratingAvg:4.0, updatedAt:D(3)  },
  ];
  for (const c of clients) await dbPut('clients', c);
}

// ── Jobs ─────────────────────────────────────────────────────
async function seedJobs() {
  const jobs = [
    {
      id:'j1', clientId:'u5',
      title:'AI Strategy Consultant — Regulatory Fintech',
      description:'We need an experienced AI consultant to design our LLM strategy for regulatory compliance automation. Scope includes audit trail generation, explainable AI outputs for regulators, and integration with our existing core banking system.\n\nMust-have: Production LLM experience, fintech background, regulatory knowledge (MAS/FCA).\nNice-to-have: Experience with RAG architectures, Python ML stack.',
      industry:'Fintech', subCategories:['AI','Compliance'],
      requiredSkills:['LLM','Fintech','Product Strategy','Python'],
      niceToHaveSkills:['RAG','OpenAI API'],
      budgetType:'fixed', budgetAmount:18000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'medium',
      candidateMinRating:4.5, requireVerified5A:true,
      requiredLanguage:'English', requiredExpertiseTier:'senior',
      preScreeningQuestions:['Describe your most recent LLM deployment in a regulated industry.','What is your approach to explainable AI for compliance purposes?'],
      briefingAssets:[], status:'published', applicantCount:7, viewCount:142,
      createdAt:D(14), updatedAt:D(2), publishedAt:D(14), closedAt:null,
    },
    {
      id:'j2', clientId:'u5',
      title:'Fractional CFO for Fintech Scale-up',
      description:'Acme Fintech is preparing for a Series B raise. We need a fractional CFO to build our financial model, prepare board-ready reporting, and lead investor relations prep. Estimated 3 days/week for 4 months.',
      industry:'Fintech', subCategories:['Finance','Strategy'],
      requiredSkills:['Financial Modeling','SaaS Metrics','Board Reporting','Fundraising'],
      niceToHaveSkills:['M&A'],
      budgetType:'hourly', budgetAmount:null, hourlyRateMin:200, hourlyRateMax:320,
      weeklyHourLimit:24, duration:'medium',
      candidateMinRating:4.5, requireVerified5A:true,
      requiredLanguage:'English', requiredExpertiseTier:'guru',
      preScreeningQuestions:['How many fundraising rounds have you supported as fractional CFO?'],
      briefingAssets:[], status:'published', applicantCount:4, viewCount:89,
      createdAt:D(10), updatedAt:D(1), publishedAt:D(10), closedAt:null,
    },
    {
      id:'j3', clientId:'u17',
      title:'Machine Learning Engineer — Recommendation Engine',
      description:'Build and optimize our content recommendation engine from scratch. Must handle 5M+ daily active users. Experience with collaborative filtering, matrix factorization, and production MLOps required.',
      industry:'AI/ML', subCategories:['Machine Learning','Data'],
      requiredSkills:['Python','LLM','Machine Learning','MLOps'],
      niceToHaveSkills:['PyTorch','Kubeflow'],
      budgetType:'fixed', budgetAmount:25000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'medium',
      candidateMinRating:4.0, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'professional',
      preScreeningQuestions:['Describe a recommendation system you have built at scale.'],
      briefingAssets:[], status:'published', applicantCount:11, viewCount:203,
      createdAt:D(7), updatedAt:D(1), publishedAt:D(7), closedAt:null,
    },
    {
      id:'j4', clientId:'u18',
      title:'HIPAA Compliance & Cybersecurity Audit',
      description:'We need a certified cybersecurity expert to conduct a full HIPAA compliance audit, penetration test our patient data systems, and deliver a remediation roadmap.',
      industry:'HealthTech', subCategories:['Security','Compliance'],
      requiredSkills:['Cybersecurity','HIPAA','Penetration Testing','ISO 27001'],
      niceToHaveSkills:['SOC 2','Cloud Security'],
      budgetType:'fixed', budgetAmount:15000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'short',
      candidateMinRating:4.5, requireVerified5A:true,
      requiredLanguage:'English', requiredExpertiseTier:'senior',
      preScreeningQuestions:['How many HIPAA audits have you led? Describe the most complex one.'],
      briefingAssets:[], status:'published', applicantCount:3, viewCount:67,
      createdAt:D(5), updatedAt:D(1), publishedAt:D(5), closedAt:null,
    },
    {
      id:'j5', clientId:'u19',
      title:'Product Designer for SaaS Dashboard Redesign',
      description:'Complete redesign of our operations dashboard. We need a senior UI/UX designer who has built complex data-dense SaaS interfaces. Deliverables: full Figma design system + 20 screens.',
      industry:'SaaS', subCategories:['Design','Product'],
      requiredSkills:['Figma','UI Design','UX Design','Design Systems'],
      niceToHaveSkills:['User Testing','Prototyping'],
      budgetType:'fixed', budgetAmount:12000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'short',
      candidateMinRating:4.0, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'professional',
      preScreeningQuestions:['Share 2–3 SaaS dashboard design examples from your portfolio.'],
      briefingAssets:[], status:'published', applicantCount:6, viewCount:118,
      createdAt:D(8), updatedAt:D(2), publishedAt:D(8), closedAt:null,
    },
    {
      id:'j6', clientId:'u5',
      title:'Blockchain Smart Contract Developer',
      description:'Develop smart contracts for our new on-chain settlement layer. Solidity + Hardhat + audit-ready code required.',
      industry:'Fintech', subCategories:['Web3','Development'],
      requiredSkills:['Solidity','Ethereum','Smart Contracts','Hardhat'],
      niceToHaveSkills:['Rust','DeFi'],
      budgetType:'fixed', budgetAmount:20000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'medium',
      candidateMinRating:4.5, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'senior',
      preScreeningQuestions:[],
      briefingAssets:[], status:'published', applicantCount:2, viewCount:44,
      createdAt:D(3), updatedAt:D(1), publishedAt:D(3), closedAt:null,
    },
    {
      id:'j7', clientId:'u17',
      title:'AWS Cloud Architecture Review & Cost Optimisation',
      description:'We\'re spending $80K/mo on AWS and know we\'re over-provisioned. Need an expert to review our architecture, identify savings opportunities, and implement changes.',
      industry:'SaaS', subCategories:['DevOps','Cloud'],
      requiredSkills:['AWS','Kubernetes','Terraform','Cost Optimization'],
      niceToHaveSkills:['GCP','Security'],
      budgetType:'fixed', budgetAmount:8000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'short',
      candidateMinRating:4.0, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'senior',
      preScreeningQuestions:[],
      briefingAssets:[], status:'published', applicantCount:5, viewCount:92,
      createdAt:D(6), updatedAt:D(2), publishedAt:D(6), closedAt:null,
    },
    {
      id:'j8', clientId:'u18',
      title:'HR Strategy Lead — Scaling from 80 to 200 People',
      description:'HealthCo is scaling fast and needs HR infrastructure that works. We need someone to design our performance review system, comp bands, and manager enablement program.',
      industry:'HealthTech', subCategories:['HR','Operations'],
      requiredSkills:['HR Strategy','Compensation Design','OKRs','People Ops'],
      niceToHaveSkills:['L&D','Culture'],
      budgetType:'hourly', budgetAmount:null, hourlyRateMin:150, hourlyRateMax:250,
      weeklyHourLimit:16, duration:'medium',
      candidateMinRating:4.5, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'guru',
      preScreeningQuestions:['Have you led org design from 80–200 headcount before?'],
      briefingAssets:[], status:'published', applicantCount:3, viewCount:55,
      createdAt:D(4), updatedAt:D(1), publishedAt:D(4), closedAt:null,
    },
    {
      id:'j9', clientId:'u19',
      title:'Content & SEO Strategy for B2B SaaS',
      description:'Build our content engine from scratch. We need a content strategist who understands B2B SaaS buyer journeys, SEO, and thought leadership to drive organic pipeline.',
      industry:'SaaS', subCategories:['Marketing','Content'],
      requiredSkills:['Content Strategy','SEO Content','B2B SaaS','Thought Leadership'],
      niceToHaveSkills:['Copywriting','Brand Storytelling'],
      budgetType:'fixed', budgetAmount:6000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'short',
      candidateMinRating:4.0, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'professional',
      preScreeningQuestions:[],
      briefingAssets:[], status:'published', applicantCount:8, viewCount:130,
      createdAt:D(9), updatedAt:D(2), publishedAt:D(9), closedAt:null,
    },
    {
      id:'j10', clientId:'u5',
      title:'Data Engineering — Modern Data Stack Setup',
      description:'Greenfield data stack implementation. Select, configure, and deploy our modern data stack (Snowflake, dbt, Fivetran, Metabase). Train internal team and document everything.',
      industry:'Fintech', subCategories:['Data','Engineering'],
      requiredSkills:['Snowflake','dbt','SQL','ETL','Python'],
      niceToHaveSkills:['Airflow','BigQuery'],
      budgetType:'fixed', budgetAmount:22000, hourlyRateMin:null, hourlyRateMax:null,
      weeklyHourLimit:null, duration:'medium',
      candidateMinRating:4.5, requireVerified5A:false,
      requiredLanguage:'English', requiredExpertiseTier:'senior',
      preScreeningQuestions:[],
      briefingAssets:[], status:'draft', applicantCount:0, viewCount:0,
      createdAt:D(1), updatedAt:D(1), publishedAt:null, closedAt:null,
    },
  ];
  for (const j of jobs) await dbPut('jobs', j);
}

// ── Applications ─────────────────────────────────────────────
async function seedApplications() {
  const apps = [
    { id:'a1', jobId:'j1', expertId:'u1', clientId:'u5',
      coverLetter:'Having led McKinsey\'s AI practice for 3 years specifically in banking and fintech regulatory space, I am uniquely positioned to deliver this engagement. I have deployed 4 production LLM systems in regulated environments including two that passed MAS regulatory review.',
      proposedPrice:18000,
      preScreeningAnswers:[
        {question:'Describe your most recent LLM deployment in a regulated industry.',answer:'Led LLM deployment at HSBC for automated regulatory reporting — processing 50,000 reports/day with full audit trail and explainability for regulators.'},
        {question:'What is your approach to explainable AI for compliance purposes?',answer:'I use SHAP values + custom audit logs that regulators can review, combined with human-in-the-loop review for edge cases.'}
      ],
      matchScore:87, matchSignals:{skillOverlap:0.9,experience:0.88,pricingFit:0.95,availability:0.8,rating:0.975,location:1.0,completeness:0.9},
      status:'shortlisted', clientNotes:'Top candidate — strong fintech LLM experience',
      interviewMeetLink:'https://meet.google.com/abc-defg-hij', interviewScheduledAt:D(-3),
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(12), updatedAt:D(3) },

    { id:'a2', jobId:'j1', expertId:'u14', clientId:'u5',
      coverLetter:'PhD in ML with 6 years production experience. Built fraud detection LLMs at Kakao Finance handling $500M in daily transactions.',
      proposedPrice:17500,
      preScreeningAnswers:[{question:'Describe your most recent LLM deployment in a regulated industry.',answer:'Fraud detection LLM at Kakao Finance — SHAP-based explainability for regulator reports.'}],
      matchScore:74, matchSignals:{skillOverlap:0.8,experience:0.75,pricingFit:0.9,availability:0.8,rating:0.875,location:1.0,completeness:0.7},
      status:'shortlisted', clientNotes:'',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(11), updatedAt:D(2) },

    { id:'a3', jobId:'j1', expertId:'u3', clientId:'u5',
      coverLetter:'Blockchain-focused but have done some LLM work for DeFi compliance.',
      proposedPrice:20000, preScreeningAnswers:[],
      matchScore:42, matchSignals:{skillOverlap:0.4,experience:0.7,pricingFit:0.7,availability:0.1,rating:0.925,location:1.0,completeness:0.75},
      status:'rejected', clientNotes:'Skill mismatch — primarily blockchain',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(10), updatedAt:D(5) },

    { id:'a4', jobId:'j2', expertId:'u2', clientId:'u5',
      coverLetter:'I have supported 6 Series B raises as fractional CFO, including one fintech company that raised $40M. I am currently available for a new engagement starting immediately.',
      proposedPrice:0,
      preScreeningAnswers:[{question:'How many fundraising rounds have you supported as fractional CFO?',answer:'6 rounds total — 4 Series A, 2 Series B. Total capital raised: $128M.'}],
      matchScore:95, matchSignals:{skillOverlap:1.0,experience:1.0,pricingFit:0.85,availability:1.0,rating:1.0,location:1.0,completeness:0.95},
      status:'offered', clientNotes:'Perfect match. Sending contract.',
      interviewMeetLink:'https://meet.google.com/xyz-123-abc', interviewScheduledAt:D(-7),
      contractFileUrl:null, contractOfferedAt:D(-2),
      submittedAt:D(9), updatedAt:D(2) },

    { id:'a5', jobId:'j3', expertId:'u14', clientId:'u17',
      coverLetter:'Recommendation systems are my speciality. Built the content ranking model at Coupang serving 5M DAU.',
      proposedPrice:24000,
      preScreeningAnswers:[{question:'Describe a recommendation system you have built at scale.',answer:'Coupang\'s product recommendation engine — collaborative filtering + deep learning, serving 5M DAU, 15% CTR improvement.'}],
      matchScore:82, matchSignals:{skillOverlap:0.85,experience:0.8,pricingFit:0.9,availability:0.8,rating:0.875,location:1.0,completeness:0.7},
      status:'interviewing', clientNotes:'',
      interviewMeetLink:'https://meet.google.com/rec-123', interviewScheduledAt:D(-1),
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(6), updatedAt:D(1) },

    { id:'a6', jobId:'j3', expertId:'u1', clientId:'u17',
      coverLetter:'My AI consulting work includes building recommendation engines for fintech content.',
      proposedPrice:25000, preScreeningAnswers:[],
      matchScore:71, matchSignals:{skillOverlap:0.75,experience:0.88,pricingFit:0.8,availability:0.8,rating:0.975,location:1.0,completeness:0.9},
      status:'viewed', clientNotes:'',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(5), updatedAt:D(3) },

    { id:'a7', jobId:'j4', expertId:'u15', clientId:'u18',
      coverLetter:'HIPAA is my primary specialization. I have conducted 7 HIPAA audits and hold both OSCP and CISSP certifications.',
      proposedPrice:14500,
      preScreeningAnswers:[{question:'How many HIPAA audits have you led?',answer:'7 HIPAA audits — the most complex involved a 300-server healthcare SaaS with 3 cloud providers.'}],
      matchScore:94, matchSignals:{skillOverlap:0.95,experience:0.9,pricingFit:0.95,availability:1.0,rating:0.95,location:1.0,completeness:0.85},
      status:'shortlisted', clientNotes:'Very strong — scheduling interview',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(4), updatedAt:D(1) },

    { id:'a8', jobId:'j5', expertId:'u9', clientId:'u19',
      coverLetter:'I have redesigned 4 SaaS dashboards including one for a data analytics platform with 200+ charts. Portfolio attached.',
      proposedPrice:11500, preScreeningAnswers:[],
      matchScore:88, matchSignals:{skillOverlap:0.95,experience:0.8,pricingFit:0.95,availability:1.0,rating:0.925,location:1.0,completeness:0.75},
      status:'submitted', clientNotes:'',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(3), updatedAt:D(3) },

    { id:'a9', jobId:'j1', expertId:'u2', clientId:'u5',
      coverLetter:'While CFO is my primary focus, I have advised fintech AI strategy at board level.',
      proposedPrice:22000, preScreeningAnswers:[],
      matchScore:62, matchSignals:{skillOverlap:0.55,experience:1.0,pricingFit:0.6,availability:1.0,rating:1.0,location:1.0,completeness:0.95},
      status:'rejected', clientNotes:'Out of scope for AI strategy',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(11), updatedAt:D(6) },

    { id:'a10', jobId:'j7', expertId:'u6', clientId:'u17',
      coverLetter:'AWS cost optimization is exactly my wheelhouse. I recently reduced a fintech client\'s AWS spend by 42% in 6 weeks.',
      proposedPrice:8000, preScreeningAnswers:[],
      matchScore:91, matchSignals:{skillOverlap:0.95,experience:0.92,pricingFit:1.0,availability:0.8,rating:0.96,location:1.0,completeness:0.85},
      status:'offered', clientNotes:'Best candidate by far.',
      interviewMeetLink:'https://meet.google.com/aws-456', interviewScheduledAt:D(-12),
      contractFileUrl:null, contractOfferedAt:D(-20),
      submittedAt:D(25), updatedAt:D(20) },

    { id:'a11', jobId:'j8', expertId:'u11', clientId:'u18',
      coverLetter:'I\'ve scaled HR functions from 80 to 400 employees at two high-growth SaaS companies. Happy to walk you through the frameworks I use.',
      proposedPrice:0, preScreeningAnswers:[{question:'Have you led org design from 80–200 headcount before?',answer:'Yes — at Canva (80→250) and Atlassian (120→380). I can walk you through the exact frameworks used.'}],
      matchScore:93, matchSignals:{skillOverlap:0.97,experience:1.0,pricingFit:0.9,availability:1.0,rating:0.98,location:1.0,completeness:0.95},
      status:'shortlisted', clientNotes:'Impressive background',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(3), updatedAt:D(1) },

    { id:'a12', jobId:'j9', expertId:'u13', clientId:'u19',
      coverLetter:'B2B SaaS content is my niche. I\'ve grown 3 SaaS companies\' organic pipeline by 200%+ through strategic content and SEO.',
      proposedPrice:6000, preScreeningAnswers:[],
      matchScore:89, matchSignals:{skillOverlap:0.95,experience:0.82,pricingFit:1.0,availability:1.0,rating:0.92,location:1.0,completeness:0.8},
      status:'submitted', clientNotes:'',
      interviewMeetLink:null, interviewScheduledAt:null,
      contractFileUrl:null, contractOfferedAt:null,
      submittedAt:D(2), updatedAt:D(2) },
  ];
  for (const a of apps) await dbPut('applications', a);
}

// ── Contracts ─────────────────────────────────────────────────
async function seedContracts() {
  const contracts = [
    {
      id:'c1', jobId:'j7', expertId:'u6', clientId:'u17',
      type:'fixed', totalValue:8000, platformFee:10,
      milestones:[
        {title:'Architecture Review Report',amount:3000,dueDate:D(-10),status:'completed'},
        {title:'Implementation & Optimization',amount:5000,dueDate:D(5),status:'in_progress'},
      ],
      weeklyHourLimit:null, contractFileUrl:null, signedAt:D(20),
      escrowAmount:5000, escrowReleased:3000,
      status:'active', disputedAt:null, completedAt:null,
      createdAt:D(22), updatedAt:D(1),
    },
    {
      id:'c2', jobId:'j9', expertId:'u13', clientId:'u19',
      type:'fixed', totalValue:6000, platformFee:10,
      milestones:[
        {title:'Strategy Document & Keyword Research',amount:2000,dueDate:D(-20),status:'completed'},
        {title:'First Month Content Calendar',amount:2000,dueDate:D(-5),status:'completed'},
        {title:'Q2 Content Package (12 articles)',amount:2000,dueDate:D(15),status:'pending'},
      ],
      weeklyHourLimit:null, contractFileUrl:null, signedAt:D(35),
      escrowAmount:2000, escrowReleased:4000,
      status:'active', disputedAt:null, completedAt:null,
      createdAt:D(36), updatedAt:D(5),
    },
    {
      id:'c3', jobId:null, expertId:'u10', clientId:'u5',
      type:'fixed', totalValue:15000, platformFee:10,
      milestones:[
        {title:'Data Stack Design & Setup',amount:8000,dueDate:D(-40),status:'completed'},
        {title:'Pipelines + Training',amount:7000,dueDate:D(-10),status:'completed'},
      ],
      weeklyHourLimit:null, contractFileUrl:null, signedAt:D(60),
      escrowAmount:0, escrowReleased:15000,
      status:'completed', disputedAt:null, completedAt:D(-10),
      createdAt:D(62), updatedAt:D(-10),
    },
    {
      id:'c4', jobId:'j2', expertId:'u2', clientId:'u5',
      type:'hourly', totalValue:30000, platformFee:10,
      milestones:[],
      weeklyHourLimit:24, contractFileUrl:null, signedAt:null,
      escrowAmount:0, escrowReleased:0,
      status:'offered', disputedAt:null, completedAt:null,
      createdAt:D(2), updatedAt:D(2),
    },
    {
      id:'c5', jobId:'j1', expertId:'u1', clientId:'u5',
      type:'fixed', totalValue:18000, platformFee:10,
      milestones:[
        {title:'AI Audit & Gap Analysis',amount:4500,dueDate:new Date(Date.now()-86400000*10).toISOString(),status:'completed'},
        {title:'LLM Strategy Document',amount:5500,dueDate:new Date(Date.now()+86400000*5).toISOString(),status:'in_progress'},
        {title:'Prototype & POC Build',amount:5000,dueDate:new Date(Date.now()+86400000*20).toISOString(),status:'pending'},
        {title:'Final Report & Handover',amount:3000,dueDate:new Date(Date.now()+86400000*35).toISOString(),status:'pending'},
      ],
      weeklyHourLimit:null, contractFileUrl:null, signedAt:new Date(Date.now()-86400000*18).toISOString(),
      escrowAmount:13500, escrowReleased:4500,
      status:'active', disputedAt:null, completedAt:null,
      createdAt:new Date(Date.now()-86400000*20).toISOString(), updatedAt:new Date(Date.now()-86400000*1).toISOString(),
    },
    {
      id:'c6', jobId:'j6', expertId:'u3', clientId:'u5',
      type:'fixed', totalValue:20000, platformFee:10,
      milestones:[
        {title:'Smart Contract Architecture',amount:6000,dueDate:new Date(Date.now()-86400000*5).toISOString(),status:'completed'},
        {title:'Core Contract Development',amount:8000,dueDate:new Date(Date.now()+86400000*10).toISOString(),status:'review'},
        {title:'Audit Prep & Documentation',amount:6000,dueDate:new Date(Date.now()+86400000*25).toISOString(),status:'pending'},
      ],
      weeklyHourLimit:null, contractFileUrl:null, signedAt:new Date(Date.now()-86400000*15).toISOString(),
      escrowAmount:14000, escrowReleased:6000,
      status:'active', disputedAt:null, completedAt:null,
      createdAt:new Date(Date.now()-86400000*16).toISOString(), updatedAt:new Date(Date.now()-86400000*2).toISOString(),
    },
  ];
  for (const c of contracts) await dbPut('contracts', c);
}

// ── Assignments ───────────────────────────────────────────────
async function seedAssignments() {
  const assignments = [
    {
      id:'as1', contractId:'c1', createdBy:'u17',
      title:'Architecture Review Report',
      description:'Document current AWS architecture, identify all over-provisioned resources, and produce a cost breakdown by service.',
      deadline:D(-10), assignedValue:3000,
      attachments:[{name:'Current Architecture Diagram.pdf',url:null,type:'pdf'}],
      submittedOutput:[{name:'Architecture Review Report v2.pdf',url:null,type:'pdf'}],
      submittedAt:D(-11),
      comments:[
        {authorId:'u17',content:'Great work Marco! Can you add the EKS costs breakdown?',createdAt:D(-10)},
        {authorId:'u6', content:'Updated with EKS breakdown. Total savings potential: $22K/mo.',createdAt:D(-9)},
      ],
      status:'completed', paymentStatus:'released',
      createdAt:D(22), updatedAt:D(-9),
    },
    {
      id:'as2', contractId:'c1', createdBy:'u17',
      title:'Implement Savings Recommendations',
      description:'Implement the top 5 cost optimisation recommendations from the review report. Target: reduce monthly AWS bill by 25%.',
      deadline:D(5), assignedValue:5000,
      attachments:[{name:'Recommendations Report.pdf',url:null,type:'pdf'}],
      submittedOutput:[],
      submittedAt:null,
      comments:[
        {authorId:'u6',content:'Started with EKS node right-sizing. Already seeing 18% reduction.',createdAt:D(0)},
      ],
      status:'in_progress', paymentStatus:'escrowed',
      createdAt:D(8), updatedAt:D(0),
    },
    {
      id:'as3', contractId:'c2', createdBy:'u19',
      title:'SEO Strategy Document',
      description:'Produce a comprehensive SEO strategy document including target keyword clusters, competitor gap analysis, and 6-month content calendar.',
      deadline:D(-20), assignedValue:2000,
      attachments:[],
      submittedOutput:[{name:'SEO Strategy Q1.pdf',url:null,type:'pdf'}],
      submittedAt:D(-22),
      comments:[],
      status:'completed', paymentStatus:'released',
      createdAt:D(36), updatedAt:D(-22),
    },
    {
      id:'as4', contractId:'c2', createdBy:'u19',
      title:'Q2 Content Package — 12 Articles',
      description:'Write 12 SEO-optimised long-form articles (1500–2500 words each) based on approved keyword targets.',
      deadline:D(15), assignedValue:2000,
      attachments:[{name:'Approved Topics List.xlsx',url:null,type:'xlsx'}],
      submittedOutput:[{name:'Articles 1-6.zip',url:null,type:'zip'}],
      submittedAt:D(2),
      comments:[
        {authorId:'u19',content:'Articles 1-3 look great! Please revise article 4 — the intro is too generic.',createdAt:D(1)},
        {authorId:'u13',content:'Revised article 4 and added the rest. All 12 are in the ZIP.',createdAt:D(2)},
      ],
      status:'review', paymentStatus:'escrowed',
      createdAt:D(20), updatedAt:D(2),
    },
    // c5: Alex Chen ↔ Acme Fintech (AI Strategy j1)
    {
      id:'as5', contractId:'c5', createdBy:'u5',
      title:'AI Audit & Gap Analysis',
      description:'Conduct a comprehensive audit of Acme Fintech\'s current AI/ML capabilities, identify gaps vs. best-in-class, and produce a prioritised recommendations report.',
      deadline:new Date(Date.now()-86400000*10).toISOString(), assignedValue:4500,
      attachments:[{name:'AI Audit Brief.pdf',url:null,type:'pdf'}],
      submittedOutput:[{name:'AI Gap Analysis Report v2.pdf',url:null,type:'pdf'}],
      submittedAt:new Date(Date.now()-86400000*12).toISOString(),
      comments:[
        {authorId:'u1',content:'Completed the audit. Key finding: 3 high-priority LLM use cases are production-ready within 90 days.',createdAt:new Date(Date.now()-86400000*11).toISOString()},
        {authorId:'u5',content:'Excellent work Alex! The board loved the prioritisation matrix. Approved.',createdAt:new Date(Date.now()-86400000*10).toISOString()},
      ],
      status:'completed', paymentStatus:'released',
      createdAt:new Date(Date.now()-86400000*18).toISOString(), updatedAt:new Date(Date.now()-86400000*10).toISOString(),
    },
    {
      id:'as6', contractId:'c5', createdBy:'u5',
      title:'LLM Strategy Document',
      description:'Draft the full LLM strategy document covering: model selection rationale, RAG architecture design, compliance considerations (MAS), integration points with core banking, and 12-month implementation roadmap.',
      deadline:new Date(Date.now()+86400000*5).toISOString(), assignedValue:5500,
      attachments:[{name:'LLM Strategy Template.docx',url:null,type:'docx'},{name:'MAS AI Guidelines.pdf',url:null,type:'pdf'}],
      submittedOutput:[],
      submittedAt:null,
      comments:[
        {authorId:'u5',content:'Alex can you confirm the RAG section will cover our Temenos core banking integration?',createdAt:new Date(Date.now()-86400000*3).toISOString()},
        {authorId:'u1',content:'Yes, dedicating a full section to Temenos API integration with RAG retrieval layer. Draft ready by Thursday.',createdAt:new Date(Date.now()-86400000*2).toISOString()},
      ],
      status:'in_progress', paymentStatus:'escrowed',
      createdAt:new Date(Date.now()-86400000*15).toISOString(), updatedAt:new Date(Date.now()-86400000*2).toISOString(),
    },
    {
      id:'as7', contractId:'c5', createdBy:'u5',
      title:'Prototype & POC Build',
      description:'Build a working prototype of the highest-priority LLM use case identified in the audit — automated regulatory report generation. Must include a basic RAG pipeline with audit trail logging.',
      deadline:new Date(Date.now()+86400000*20).toISOString(), assignedValue:5000,
      attachments:[],
      submittedOutput:[],
      submittedAt:null,
      comments:[],
      status:'todo', paymentStatus:'escrowed',
      createdAt:new Date(Date.now()-86400000*15).toISOString(), updatedAt:new Date(Date.now()-86400000*15).toISOString(),
    },
    {
      id:'as8', contractId:'c5', createdBy:'u5',
      title:'Final Report & Handover',
      description:'Compile final deliverables package: strategy doc, prototype source code, architecture diagrams, deployment guide, and team training materials.',
      deadline:new Date(Date.now()+86400000*35).toISOString(), assignedValue:3000,
      attachments:[],
      submittedOutput:[],
      submittedAt:null,
      comments:[],
      status:'todo', paymentStatus:'escrowed',
      createdAt:new Date(Date.now()-86400000*15).toISOString(), updatedAt:new Date(Date.now()-86400000*15).toISOString(),
    },
    // c6: James Wang ↔ Acme Fintech (Blockchain j6)
    {
      id:'as9', contractId:'c6', createdBy:'u5',
      title:'Smart Contract Architecture',
      description:'Design the smart contract architecture for the on-chain settlement layer including contract hierarchy, access control patterns, and upgrade strategy.',
      deadline:new Date(Date.now()-86400000*5).toISOString(), assignedValue:6000,
      attachments:[],
      submittedOutput:[{name:'Architecture Design Document.pdf',url:null,type:'pdf'}],
      submittedAt:new Date(Date.now()-86400000*7).toISOString(),
      comments:[{authorId:'u5',content:'Architecture looks solid. Approved for development.',createdAt:new Date(Date.now()-86400000*5).toISOString()}],
      status:'completed', paymentStatus:'released',
      createdAt:new Date(Date.now()-86400000*14).toISOString(), updatedAt:new Date(Date.now()-86400000*5).toISOString(),
    },
    {
      id:'as10', contractId:'c6', createdBy:'u5',
      title:'Core Contract Development',
      description:'Implement the settlement, escrow, and access control contracts in Solidity. Must include comprehensive Hardhat test suite with >95% coverage.',
      deadline:new Date(Date.now()+86400000*10).toISOString(), assignedValue:8000,
      attachments:[{name:'Architecture Design Document.pdf',url:null,type:'pdf'}],
      submittedOutput:[{name:'SmartContracts_v1.zip',url:null,type:'zip'}],
      submittedAt:new Date(Date.now()-86400000*1).toISOString(),
      comments:[
        {authorId:'u3',content:'All contracts implemented and tested. 97% coverage achieved. Submitted for review.',createdAt:new Date(Date.now()-86400000*1).toISOString()},
      ],
      status:'review', paymentStatus:'escrowed',
      createdAt:new Date(Date.now()-86400000*12).toISOString(), updatedAt:new Date(Date.now()-86400000*1).toISOString(),
    },
    {
      id:'as11', contractId:'c6', createdBy:'u5',
      title:'Audit Prep & Documentation',
      description:'Prepare all materials for third-party security audit: code comments, natspec documentation, threat model, and known limitations document.',
      deadline:new Date(Date.now()+86400000*25).toISOString(), assignedValue:6000,
      attachments:[],
      submittedOutput:[],
      submittedAt:null,
      comments:[],
      status:'todo', paymentStatus:'escrowed',
      createdAt:new Date(Date.now()-86400000*12).toISOString(), updatedAt:new Date(Date.now()-86400000*12).toISOString(),
    },
    // u1 (Alex Chen) assignments
    { id: 'asgn1', contractId: 'c5', expertId: 'u1', clientId: 'u5', title: 'Market Analysis Report', description: 'Comprehensive market analysis for APAC region expansion', status: 'in-progress', dueDate: F(14), createdAt: D(5) },
    { id: 'asgn2', contractId: 'c5', expertId: 'u1', clientId: 'u5', title: 'Competitive Landscape Deck', description: 'Slide deck comparing top 10 competitors', status: 'pending', dueDate: F(21), createdAt: D(3) },
    { id: 'asgn3', contractId: 'c5', expertId: 'u1', clientId: 'u5', title: 'Financial Model Review', description: 'Review and validate 3-year financial projections', status: 'completed', dueDate: D(2), createdAt: D(10) },
    { id: 'asgn4', contractId: 'c5', expertId: 'u1', clientId: 'u5', title: 'Due Diligence Checklist', description: 'Complete due diligence documentation for Series A', status: 'in-progress', dueDate: F(7), createdAt: D(8) },
    { id: 'asgn5', contractId: 'c5', expertId: 'u1', clientId: 'u5', title: 'Executive Summary', description: 'One-page executive summary of market entry strategy', status: 'pending', dueDate: F(30), createdAt: D(1) },
  ];
  for (const a of assignments) await dbPut('assignments', a);
}

// ── Listings ──────────────────────────────────────────────────
async function seedListings() {
  const listings = [
    {
      id:'l1', expertId:'u1',
      type:'intro_call', category:'AI & Machine Learning', subCategory:'Strategy',
      title:'AI Strategy Discovery Call',
      description:'A focused 30-minute call to understand your AI challenges and see if we\'re a good fit. I\'ll share 2-3 immediate quick wins you can act on regardless of whether we work together.',
      industry:'Any', yoe:9, educationLevel:'master',
      countries:['GLOBAL'], locationCountry:'SG', interests:['AI','Fintech'],
      priceVariations:[{name:'Discovery Call',priceUSD:150,sessionMins:30,interval:'half_hourly'}],
      availability:{
        timezone:'Asia/Singapore',
        weeklySlots:[{day:1,startTime:'10:00',endTime:'17:00'},{day:2,startTime:'10:00',endTime:'17:00'},{day:3,startTime:'10:00',endTime:'17:00'},{day:4,startTime:'10:00',endTime:'17:00'}],
        exceptions:[],
      },
      photos:[],
      status:'available', createdAt:D(60), updatedAt:D(7), publishedAt:D(55),
    },
    {
      id:'l2', expertId:'u1',
      type:'hourly_consultation', category:'AI & Machine Learning', subCategory:'LLM Implementation',
      title:'LLM Architecture Consultation',
      description:'Deep-dive technical consultation on LLM architecture, RAG implementation, prompt engineering, or production deployment. Come with a specific problem — leave with a clear roadmap.',
      industry:'Any', yoe:9, educationLevel:'master',
      countries:['GLOBAL'], locationCountry:'SG', interests:['AI','Engineering'],
      priceVariations:[
        {name:'1-hour Session',priceUSD:180,sessionMins:60,interval:'hourly'},
        {name:'90-min Deep Dive',priceUSD:250,sessionMins:90,interval:'hourly'},
      ],
      availability:{
        timezone:'Asia/Singapore',
        weeklySlots:[{day:1,startTime:'14:00',endTime:'18:00'},{day:3,startTime:'14:00',endTime:'18:00'},{day:5,startTime:'10:00',endTime:'14:00'}],
        exceptions:[],
      },
      photos:[],
      status:'available', createdAt:D(50), updatedAt:D(5), publishedAt:D(45),
    },
    {
      id:'l3', expertId:'u2',
      type:'hourly_consultation', category:'Finance & CFO', subCategory:'Fundraising',
      title:'Series A/B Readiness Assessment',
      description:'Two-hour structured assessment of your financial model, KPIs, and investor narrative. Walk away with a clear prioritised list of what to fix before your raise.',
      industry:'SaaS', yoe:14, educationLevel:'master',
      countries:['GLOBAL'], locationCountry:'US', interests:['Finance','SaaS'],
      priceVariations:[{name:'2-hour Assessment',priceUSD:500,sessionMins:120,interval:'hourly'}],
      availability:{
        timezone:'America/New_York',
        weeklySlots:[{day:1,startTime:'09:00',endTime:'17:00'},{day:2,startTime:'09:00',endTime:'17:00'},{day:4,startTime:'09:00',endTime:'17:00'}],
        exceptions:[],
      },
      photos:[],
      status:'available', createdAt:D(90), updatedAt:D(3), publishedAt:D(85),
    },
    {
      id:'l4', expertId:'u6',
      type:'hourly_consultation', category:'DevOps & Cloud', subCategory:'AWS Optimization',
      title:'AWS Cost & Architecture Review',
      description:'One-hour deep-dive into your AWS architecture. I\'ll identify the top 5 cost reduction opportunities and give you a prioritized action plan.',
      industry:'Any', yoe:11, educationLevel:'bachelor',
      countries:['GLOBAL'], locationCountry:'IT', interests:['Cloud','DevOps'],
      priceVariations:[{name:'1-hour Review',priceUSD:180,sessionMins:60,interval:'hourly'}],
      availability:{
        timezone:'Europe/Rome',
        weeklySlots:[{day:2,startTime:'09:00',endTime:'17:00'},{day:4,startTime:'09:00',endTime:'17:00'}],
        exceptions:[],
      },
      photos:[],
      status:'available', createdAt:D(40), updatedAt:D(2), publishedAt:D(38),
    },
    {
      id:'l5', expertId:'u15',
      type:'fixed_project', category:'Cybersecurity', subCategory:'Penetration Testing',
      title:'Web Application Pentest Package',
      description:'Full penetration test of your web application including OWASP Top 10, API security, and auth flows. Deliverable: detailed report with CVSS scores and remediation steps.',
      industry:'Any', yoe:9, educationLevel:'master',
      countries:['GLOBAL'], locationCountry:'PT', interests:['Security','Compliance'],
      priceVariations:[{name:'Standard Pentest',priceUSD:3500,sessionMins:null,interval:null}],
      availability:{
        timezone:'Europe/Lisbon',
        weeklySlots:[{day:1,startTime:'09:00',endTime:'18:00'},{day:3,startTime:'09:00',endTime:'18:00'},{day:5,startTime:'09:00',endTime:'18:00'}],
        exceptions:[],
      },
      photos:[],
      status:'available', createdAt:D(25), updatedAt:D(4), publishedAt:D(22),
    },
  ];
  for (const l of listings) await dbPut('listings', l);
}

// ── Bookings ──────────────────────────────────────────────────
async function seedBookings() {
  const bookings = [
    // u1 (Alex) bookings — from his listings
    { id:'bk1', expertId:'u1', clientId:'u5',  listingId:'l1', clientName:'Aria Patel',   clientInitials:'AP', listing:'AI Strategy Discovery Call',     date:F(2),   duration:'30 min', price:150, status:'confirmed', type:'intro_call',   meetLink:'https://meet.google.com/bk1', createdAt:D(3)  },
    { id:'bk2', expertId:'u1', clientId:'u17', listingId:'l2', clientName:'John Parker',  clientInitials:'JP', listing:'LLM Architecture Consultation',   date:F(5),   duration:'1 hour', price:180, status:'confirmed', type:'hourly',       meetLink:'https://meet.google.com/bk2', createdAt:D(5)  },
    { id:'bk3', expertId:'u1', clientId:'u18', listingId:'l2', clientName:'Sarah Lee',    clientInitials:'SL', listing:'LLM Architecture Deep Dive',      date:D(3),   duration:'90 min', price:250, status:'completed', type:'hourly',       meetLink:null,                         createdAt:D(10) },
    { id:'bk4', expertId:'u1', clientId:'u19', listingId:'l1', clientName:'Mike Torres',  clientInitials:'MT', listing:'AI Strategy Discovery Call',     date:F(10),  duration:'30 min', price:150, status:'pending',   type:'intro_call',   meetLink:null,                         createdAt:D(1)  },
    { id:'bk5', expertId:'u1', clientId:'u5',  listingId:'l2', clientName:'Aria Patel',   clientInitials:'AP', listing:'LLM Architecture Consultation',   date:D(10),  duration:'1 hour', price:180, status:'completed', type:'hourly',       meetLink:null,                         createdAt:D(15) },
    { id:'bk6', expertId:'u1', clientId:'u17', listingId:'l1', clientName:'John Parker',  clientInitials:'JP', listing:'AI Strategy Discovery Call',     date:new Date(Date.now() + 6 * 3600000).toISOString(), duration:'30 min', price:150, status:'confirmed', type:'intro_call', meetLink:'https://meet.google.com/bk6', createdAt:D(2) },
    { id:'bk7', expertId:'u1', clientId:'u18', listingId:'l2', clientName:'Sarah Lee',    clientInitials:'SL', listing:'LLM Architecture Consultation',   date:D(20),  duration:'1 hour', price:180, status:'cancelled', type:'hourly',       meetLink:null,                         createdAt:D(25) },
    // u2 (Sara) bookings
    { id:'bk8', expertId:'u2', clientId:'u5',  listingId:'l3', clientName:'Aria Patel',   clientInitials:'AP', listing:'Series A/B Readiness Assessment', date:F(3),   duration:'2 hours',price:500, status:'confirmed', type:'hourly',       meetLink:'https://meet.google.com/bk8', createdAt:D(4)  },
    { id:'bk9', expertId:'u2', clientId:'u19', listingId:'l3', clientName:'Mike Torres',  clientInitials:'MT', listing:'Series A/B Readiness Assessment', date:D(7),   duration:'2 hours',price:500, status:'completed', type:'hourly',       meetLink:null,                         createdAt:D(14) },
    // u6 (Marco) bookings
    { id:'bk10',expertId:'u6', clientId:'u17', listingId:'l4', clientName:'John Parker',  clientInitials:'JP', listing:'AWS Cost & Architecture Review',  date:F(7),   duration:'1 hour', price:180, status:'confirmed', type:'hourly',       meetLink:'https://meet.google.com/bk10',createdAt:D(6)  },
  ];
  for (const b of bookings) await dbPut('bookings', b);
}

// ── Courses ───────────────────────────────────────────────────
async function seedCourses() {
  const courses = [
    {
      id:'co1', expertId:'u1',
      title:'LLM in Production: From Prototype to Scale',
      subtitle:'Everything you need to deploy LLMs in regulated industries',
      category:'AI & Machine Learning', level:'advanced', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      sections:[
        { id:1, title:'Foundations of Production LLMs',
          lessons:[
            {id:1,title:'Why 90% of LLM Prototypes Fail in Production',type:'video',url:null,durationMins:18,isPreview:true,downloadables:[]},
            {id:2,title:'Architecture Patterns: RAG, Fine-tuning, Agents',type:'video',url:null,durationMins:32,isPreview:false,downloadables:[{name:'Architecture Cheatsheet.pdf',url:null}]},
            {id:3,title:'Production Checklist (PDF)',type:'pdf',url:null,durationMins:null,isPreview:false,downloadables:[]},
          ]},
        { id:2, title:'Compliance & Explainability',
          lessons:[
            {id:4,title:'Explainability for Regulators: SHAP & Beyond',type:'video',url:null,durationMins:25,isPreview:false,downloadables:[]},
            {id:5,title:'Building Audit Trails for AI Decisions',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[{name:'Audit Trail Template.xlsx',url:null}]},
          ]},
      ],
      enrolledCount:342, ratingAvg:4.8, ratingCount:87,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(90), updatedAt:D(14), publishedAt:D(80),
    },
    {
      id:'co2', expertId:'u2',
      title:'Financial Modelling for SaaS Startups',
      subtitle:'Build investor-grade models from scratch',
      category:'Finance', level:'intermediate', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      sections:[
        { id:1, title:'The SaaS Financial Model',
          lessons:[
            {id:1,title:'SaaS Metrics That Investors Actually Care About',type:'video',url:null,durationMins:22,isPreview:true,downloadables:[]},
            {id:2,title:'Building Your Revenue Model',type:'video',url:null,durationMins:35,isPreview:false,downloadables:[{name:'SaaS Model Template.xlsx',url:null}]},
          ]},
      ],
      enrolledCount:218, ratingAvg:4.9, ratingCount:54,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(60), updatedAt:D(7), publishedAt:D(55),
    },
    {
      id:'co3', expertId:'u9',
      title:'Designing Complex Data Dashboards',
      subtitle:'From chaos to clarity in SaaS product design',
      category:'Design', level:'intermediate', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      sections:[
        { id:1, title:'Dashboard Design Principles',
          lessons:[
            {id:1,title:'Why Most Dashboards Fail (and How to Fix Them)',type:'video',url:null,durationMins:20,isPreview:true,downloadables:[]},
          ]},
      ],
      enrolledCount:97, ratingAvg:4.7, ratingCount:23,
      isFree:true, status:'pending_approval',
      rejectNote:null, createdAt:D(7), updatedAt:D(2), publishedAt:null,
    },
    {
      id:'co4', expertId:'u10',
      title:'Modern Data Stack: Snowflake + dbt + Airflow',
      subtitle:'End-to-end guide to building enterprise-grade data pipelines',
      category:'Data Engineering', level:'advanced', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      sections:[
        { id:1, title:'Data Architecture Fundamentals',
          lessons:[
            {id:1,title:'Why the Modern Data Stack Won',type:'video',url:null,durationMins:24,isPreview:true,downloadables:[]},
            {id:2,title:'Snowflake Setup & Best Practices',type:'video',url:null,durationMins:38,isPreview:false,downloadables:[]},
          ]},
        { id:2, title:'dbt in Production',
          lessons:[
            {id:3,title:'dbt Models, Tests, and Documentation',type:'video',url:null,durationMins:45,isPreview:false,downloadables:[{name:'dbt Project Template',url:null}]},
          ]},
      ],
      enrolledCount:156, ratingAvg:4.8, ratingCount:31,
      isFree:false, status:'published',
      rejectNote:null, createdAt:D(45), updatedAt:D(5), publishedAt:D(40),
    },
    {
      id:'co5', expertId:'u1',
      title:'Applied NLP for Business Analysts',
      subtitle:'Practical NLP techniques without a PhD',
      description:'Use natural language processing to extract insights from text data — without a PhD. Practical Python examples, no deep math.',
      category:'AI & Machine Learning', level:'intermediate', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:7, durationHrs:5.5, price:249,
      sections:[
        { id:1, title:'NLP Fundamentals',
          lessons:[
            {id:1,title:'What is NLP and Why It Matters for Business',type:'video',url:null,durationMins:20,isPreview:true,downloadables:[]},
            {id:2,title:'Text Preprocessing in Python',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[{name:'NLP Starter Notebook.ipynb',url:null}]},
          ]},
        { id:2, title:'Extracting Insights from Text',
          lessons:[
            {id:3,title:'Sentiment Analysis for Customer Feedback',type:'video',url:null,durationMins:32,isPreview:false,downloadables:[]},
            {id:4,title:'Named Entity Recognition in Practice',type:'video',url:null,durationMins:25,isPreview:false,downloadables:[]},
          ]},
      ],
      enrolledCount:0, ratingAvg:0, ratingCount:0,
      isFree:true, status:'draft',
      rejectNote:null, createdAt:D(5), updatedAt:D(1), publishedAt:null,
    },
    {
      id:'co6', expertId:'u4',
      title:'Behavioural Economics for Product Teams',
      subtitle:'Apply behavioural science to product, pricing, and engagement',
      description:'Apply behavioural science to improve product decisions, pricing, and user engagement. Real-world case studies from top tech companies.',
      category:'Strategy & Management', level:'beginner', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:6, durationHrs:5, price:199,
      sections:[
        { id:1, title:'Foundations of Behavioural Economics',
          lessons:[
            {id:1,title:'Cognitive Biases That Shape User Behaviour',type:'video',url:null,durationMins:22,isPreview:true,downloadables:[]},
            {id:2,title:'Loss Aversion and Pricing Strategy',type:'video',url:null,durationMins:30,isPreview:false,downloadables:[]},
          ]},
        { id:2, title:'Applying Behavioural Science to Product',
          lessons:[
            {id:3,title:'Nudge Theory in Product Design',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[{name:'Behavioural Design Checklist.pdf',url:null}]},
          ]},
      ],
      enrolledCount:189, ratingAvg:4.6, ratingCount:42,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(45), updatedAt:D(5), publishedAt:D(40),
    },
    {
      id:'co7', expertId:'u6',
      title:'Go-to-Market Strategy for SaaS Startups',
      subtitle:'Build a repeatable GTM engine from ICP to launch',
      description:'Build a repeatable GTM engine. From ICP definition to sales motion, channel strategy, and launch playbooks used by Series A–C companies.',
      category:'Sales & Marketing', level:'intermediate', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:9, durationHrs:7, price:349,
      sections:[
        { id:1, title:'Defining Your ICP and Market Segmentation',
          lessons:[
            {id:1,title:'ICP Framework: Who Is Your Ideal Customer?',type:'video',url:null,durationMins:25,isPreview:true,downloadables:[]},
            {id:2,title:'Market Sizing and Segment Prioritisation',type:'video',url:null,durationMins:30,isPreview:false,downloadables:[{name:'ICP Template.xlsx',url:null}]},
          ]},
        { id:2, title:'Sales Motion and Channel Strategy',
          lessons:[
            {id:3,title:'Choosing the Right Sales Motion for SaaS',type:'video',url:null,durationMins:35,isPreview:false,downloadables:[]},
            {id:4,title:'Channel Strategy: PLG vs. SLG',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[]},
          ]},
      ],
      enrolledCount:241, ratingAvg:4.7, ratingCount:58,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(60), updatedAt:D(3), publishedAt:D(55),
    },
    {
      id:'co8', expertId:'u9',
      title:'Advanced SQL for Analytics Engineers',
      subtitle:'Master window functions, CTEs, and dbt patterns',
      description:'Master window functions, CTEs, query optimization, and dbt patterns. Go from writing queries to engineering analytics infrastructure.',
      category:'Data & Analytics', level:'advanced', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:11, durationHrs:9, price:449,
      sections:[
        { id:1, title:'Advanced Query Patterns',
          lessons:[
            {id:1,title:'Window Functions Demystified',type:'video',url:null,durationMins:35,isPreview:true,downloadables:[]},
            {id:2,title:'CTEs vs. Subqueries: Performance and Readability',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[{name:'SQL Advanced Exercises.sql',url:null}]},
          ]},
        { id:2, title:'Query Optimisation and Analytics Infrastructure',
          lessons:[
            {id:3,title:'Reading and Optimising Query Execution Plans',type:'video',url:null,durationMins:40,isPreview:false,downloadables:[]},
            {id:4,title:'dbt Patterns for Analytics Engineers',type:'video',url:null,durationMins:45,isPreview:false,downloadables:[{name:'dbt Best Practices Guide.pdf',url:null}]},
          ]},
      ],
      enrolledCount:312, ratingAvg:4.9, ratingCount:91,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(90), updatedAt:D(1), publishedAt:D(85),
    },
    {
      id:'co9', expertId:'u10',
      title:'ESG Reporting & Sustainability Strategy',
      subtitle:'Navigate GRI, SASB, and TCFD frameworks with confidence',
      description:'Navigate ESG frameworks (GRI, SASB, TCFD), build sustainability reports, and align corporate strategy with global climate commitments.',
      category:'Finance & Compliance', level:'beginner', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:7, durationHrs:6, price:279,
      sections:[
        { id:1, title:'ESG Frameworks Overview',
          lessons:[
            {id:1,title:'GRI, SASB, and TCFD: What You Need to Know',type:'video',url:null,durationMins:30,isPreview:true,downloadables:[]},
            {id:2,title:'Materiality Assessments in Practice',type:'video',url:null,durationMins:25,isPreview:false,downloadables:[{name:'Materiality Matrix Template.xlsx',url:null}]},
          ]},
        { id:2, title:'Building Your Sustainability Report',
          lessons:[
            {id:3,title:'Data Collection and KPI Measurement',type:'video',url:null,durationMins:35,isPreview:false,downloadables:[]},
            {id:4,title:'Aligning ESG with Corporate Strategy',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[]},
          ]},
      ],
      enrolledCount:98, ratingAvg:4.5, ratingCount:29,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(30), updatedAt:D(7), publishedAt:D(25),
    },
    {
      id:'co10', expertId:'u13',
      title:'UX Research Methods for Product Managers',
      subtitle:'Run research that actually changes product decisions',
      description:'Run user interviews, usability tests, and survey studies that actually change product decisions. Templates and frameworks included.',
      category:'Product & Design', level:'intermediate', language:'English',
      thumbnailUrl:null, promoVideoUrl:null,
      modules:8, durationHrs:6.5, price:319,
      sections:[
        { id:1, title:'Research Planning and Participant Recruitment',
          lessons:[
            {id:1,title:'Choosing the Right Research Method',type:'video',url:null,durationMins:22,isPreview:true,downloadables:[]},
            {id:2,title:'Recruiting the Right Participants',type:'video',url:null,durationMins:18,isPreview:false,downloadables:[{name:'Screener Survey Template.docx',url:null}]},
          ]},
        { id:2, title:'Running and Analysing Research',
          lessons:[
            {id:3,title:'User Interview Techniques That Surface Real Insights',type:'video',url:null,durationMins:35,isPreview:false,downloadables:[{name:'Interview Guide Template.docx',url:null}]},
            {id:4,title:'Usability Testing: Moderated vs. Unmoderated',type:'video',url:null,durationMins:30,isPreview:false,downloadables:[]},
            {id:5,title:'Synthesising Research into Product Decisions',type:'video',url:null,durationMins:28,isPreview:false,downloadables:[{name:'Affinity Mapping Framework.pdf',url:null}]},
          ]},
      ],
      enrolledCount:175, ratingAvg:4.8, ratingCount:47,
      isFree:true, status:'published',
      rejectNote:null, createdAt:D(50), updatedAt:D(4), publishedAt:D(45),
    },
  ];
  for (const c of courses) await dbPut('courses', c);
}

// ── Notifications ─────────────────────────────────────────────
async function seedNotifications() {
  const notifs = [
    {id:'n1',  userId:'u1', type:'application', title:'You\'ve been shortlisted',              body:'Acme Fintech shortlisted you for "AI Strategy Consultant"',                 link:'#/expert/proposals',   isRead:false, createdAt:D(3)  },
    {id:'n2',  userId:'u1', type:'message',     title:'New message from Aria Patel',           body:'Looking forward to our call Thursday.',                                    link:'#/messages',           isRead:false, createdAt:D(1)  },
    {id:'n3',  userId:'u1', type:'application', title:'New job matches your profile',          body:'"Machine Learning Engineer" at TechCorp AI — 74% match',                   link:'#/expert/job/j3',      isRead:true,  createdAt:D(7)  },
    {id:'n4',  userId:'u1', type:'booking',     title:'New booking confirmed',                 body:'John Parker booked "LLM Architecture Consultation" — in 5 days',           link:'#/expert/bookings',    isRead:false, createdAt:D(5)  },
    {id:'n5',  userId:'u1', type:'booking',     title:'Session today in 6 hours',              body:'Reminder: AI Strategy Discovery Call with John Parker at 3:00 PM',          link:'#/expert/bookings',    isRead:false, createdAt:D(0)  },

    {id:'n6',  userId:'u5', type:'application', title:'New applicant: Alex Chen',             body:'Alex Chen applied to "AI Strategy Consultant" — 87% match',                 link:'#/client/job/j1',      isRead:true,  createdAt:D(12) },
    {id:'n7',  userId:'u5', type:'application', title:'New applicant: Sara Meyer',            body:'Sara Meyer applied to "Fractional CFO" — 95% match',                        link:'#/client/job/j2',      isRead:true,  createdAt:D(9)  },
    {id:'n8',  userId:'u5', type:'message',     title:'Message from Sara Meyer',              body:'Thank you Aria! I\'ll review and come back within 24 hours.',               link:'#/messages',           isRead:false, createdAt:D(2)  },
    {id:'n9',  userId:'u5', type:'contract',    title:'Contract accepted',                    body:'Sara Meyer accepted the CFO contract offer',                                 link:'#/client/workspace',   isRead:false, createdAt:D(2)  },
    {id:'n10', userId:'u5', type:'booking',     title:'Booking confirmed',                    body:'Your AI Strategy Discovery Call with Alex Chen is confirmed for tomorrow',   link:'#/client/workspace',   isRead:true,  createdAt:D(3)  },

    {id:'n11', userId:'u20',type:'system',      title:'New course pending review',             body:'"Designing Complex Data Dashboards" by Yuki Sato needs approval',            link:'#/admin/courses',      isRead:false, createdAt:D(2)  },
    {id:'n12', userId:'u20',type:'system',      title:'New user registered',                  body:'Tom Wilson (Rising Star) completed onboarding',                              link:'#/admin/users',        isRead:true,  createdAt:D(1)  },
    {id:'n13', userId:'u20',type:'system',      title:'Revenue milestone',                    body:'Platform revenue crossed $50K this month',                                   link:'#/admin/dashboard',    isRead:false, createdAt:D(0)  },
  ];
  for (const n of notifs) await dbPut('notifications', n);
}

// ── Wallets ───────────────────────────────────────────────────
async function seedWallets() {
  const wallets = [
    {userId:'u1',  balanceTotal:12400, balanceAvailable:9200,  balanceEscrow:3200, callMinutes:200, currency:'USD', updatedAt:D(1)},
    {userId:'u2',  balanceTotal:38500, balanceAvailable:38500, balanceEscrow:0,    callMinutes:0,   currency:'USD', updatedAt:D(2)},
    {userId:'u6',  balanceTotal:8200,  balanceAvailable:3200,  balanceEscrow:5000, callMinutes:100, currency:'USD', updatedAt:D(1)},
    {userId:'u10', balanceTotal:13500, balanceAvailable:13500, balanceEscrow:0,    callMinutes:50,  currency:'USD', updatedAt:D(-10)},
    {userId:'u13', balanceTotal:5400,  balanceAvailable:3400,  balanceEscrow:2000, callMinutes:0,   currency:'USD', updatedAt:D(2)},
    {userId:'u5',  balanceTotal:5200,  balanceAvailable:200,   balanceEscrow:5000, callMinutes:350, currency:'USD', updatedAt:D(1)},
    {userId:'u17', balanceTotal:2800,  balanceAvailable:2800,  balanceEscrow:0,    callMinutes:100, currency:'USD', updatedAt:D(3)},
    {userId:'u20', balanceTotal:0,     balanceAvailable:0,     balanceEscrow:0,    callMinutes:0,   currency:'USD', updatedAt:D(0)},
  ];
  for (const w of wallets) await dbPut('wallet', w);
}

// ── Transactions ──────────────────────────────────────────────
async function seedTransactions() {
  const txns = [
    {id:'t1',  walletId:'u1',  type:'payout',      amount:5400,  source:'job',          referenceId:'c3',  description:'Payout — Data Stack Implementation',           createdAt:D(-10)},
    {id:'t2',  walletId:'u1',  type:'payout',      amount:3000,  source:'job',          referenceId:'as1', description:'Milestone: Architecture Review',                createdAt:D(-9) },
    {id:'t3',  walletId:'u1',  type:'fee',         amount:-300,  source:'job',          referenceId:'c1',  description:'Platform fee (10%) — Architecture Milestone',   createdAt:D(-9) },
    {id:'t4',  walletId:'u1',  type:'escrow_lock', amount:-3200, source:'job',          referenceId:'c1',  description:'Escrow locked — Implementation milestone',      createdAt:D(8)  },
    {id:'t5',  walletId:'u1',  type:'payout',      amount:150,   source:'booking',      referenceId:'bk3', description:'Booking: LLM Architecture Deep Dive',          createdAt:D(3)  },
    {id:'t6',  walletId:'u1',  type:'payout',      amount:180,   source:'booking',      referenceId:'bk5', description:'Booking: LLM Architecture Consultation',       createdAt:D(10) },
    {id:'t7',  walletId:'u2',  type:'payout',      amount:1000,  source:'booking',      referenceId:'bk9', description:'Booking: Series A/B Readiness Assessment',     createdAt:D(7)  },
    {id:'t8',  walletId:'u5',  type:'deposit',     amount:10000, source:'job',          referenceId:null,  description:'Wallet top-up',                                createdAt:D(20) },
    {id:'t9',  walletId:'u5',  type:'escrow_lock', amount:-5000, source:'job',          referenceId:'c1',  description:'Escrow for AWS project',                       createdAt:D(19) },
    {id:'t10', walletId:'u5',  type:'payment',     amount:-8000, source:'call_package', referenceId:null,  description:'Call package — 350 minutes',                   createdAt:D(15) },
    {id:'t11', walletId:'u6',  type:'payout',      amount:3000,  source:'job',          referenceId:'as1', description:'Milestone: Architecture Review Report',         createdAt:D(-9) },
    {id:'t12', walletId:'u6',  type:'escrow_lock', amount:-5000, source:'job',          referenceId:'c1',  description:'Escrow locked — Implementation milestone',      createdAt:D(8)  },
    {id:'t13', walletId:'u10', type:'payout',      amount:7200,  source:'job',          referenceId:'c3',  description:'Payout — Data Stack Implementation (Expert)',   createdAt:D(-10)},
    {id:'t14', walletId:'u13', type:'payout',      amount:1800,  source:'job',          referenceId:'as3', description:'Milestone: SEO Strategy Document',             createdAt:D(-20)},
    {id:'t15', walletId:'u13', type:'escrow_lock', amount:-2000, source:'job',          referenceId:'c2',  description:'Escrow locked — Q2 Content Package',           createdAt:D(20) },
  ];
  for (const t of txns) await dbPut('transactions', t);
}

// ── Admin Config ──────────────────────────────────────────────
async function seedAdminConfig() {
  await dbPut('adminConfig', {
    id:'global',
    fees:{
      standardExpertFeePct:10, standardClientFeePct:5, courseCommissionPct:15,
      featuredSilverPriceUSD:299, featuredGoldPriceUSD:599, featuredPlatinumPriceUSD:1199,
      platinumSlotsPerWeek:12,
    },
    onboarding:{ requireAdminApproval:false, minProfileCompletion:60, maxListingsPerExpert:10, mandatorySteps5A:['A1','A2'] },
    moderation:{ aiContentFlagThreshold:80, autoHideReportCount:3, moderatorSlaHours:24 },
    platform:{ maxPreScreeningQuestions:3, defaultEscrowReleaseDays:3, maxEscrowReleaseDays:14, draftReminderDays:7, disputeAutoEscalationDays:7 },
    updatedAt:D(0),
  });
}

// ── Featured Slots ─────────────────────────────────────────────
async function seedFeaturedSlots() {
  const slots = [
    {id:'fs1', expertId:'u1',  tier:'gold',     weekOf:D(-7),  paidAmount:599,  impressions:1240, clicks:87, createdAt:D(14)},
    {id:'fs2', expertId:'u2',  tier:'platinum', weekOf:D(-7),  paidAmount:1199, impressions:2850, clicks:194,createdAt:D(14)},
    {id:'fs3', expertId:'u6',  tier:'gold',     weekOf:D(-7),  paidAmount:599,  impressions:980,  clicks:65, createdAt:D(14)},
    {id:'fs4', expertId:'u10', tier:'platinum', weekOf:D(-7),  paidAmount:1199, impressions:2100, clicks:143,createdAt:D(14)},
    {id:'fs5', expertId:'u4',  tier:'silver',   weekOf:D(-7),  paidAmount:299,  impressions:540,  clicks:32, createdAt:D(14)},
    {id:'fs6', expertId:'u14', tier:'silver',   weekOf:D(-7),  paidAmount:299,  impressions:610,  clicks:41, createdAt:D(14)},
  ];
  for (const s of slots) await dbPut('featuredSlots', s);
}

// ── Settings ──────────────────────────────────────────────────
async function seedSettings() {
  const settings = [
    {userId:'u1',  notifications:{email:true,  push:true,  sms:false}, privacy:{showOnlineStatus:true,  profileVisibility:'public',  showEarnings:false}, theme:'dark', language:'en', updatedAt:D(10)},
    {userId:'u2',  notifications:{email:true,  push:false, sms:false}, privacy:{showOnlineStatus:false, profileVisibility:'public',  showEarnings:false}, theme:'dark', language:'en', updatedAt:D(5) },
    {userId:'u5',  notifications:{email:true,  push:true,  sms:true},  privacy:{showOnlineStatus:true,  profileVisibility:'public',  showEarnings:false}, theme:'dark', language:'en', updatedAt:D(3) },
    {userId:'u20', notifications:{email:true,  push:true,  sms:true},  privacy:{showOnlineStatus:true,  profileVisibility:'private', showEarnings:false}, theme:'dark', language:'en', updatedAt:D(0) },
  ];
  for (const s of settings) await dbPut('settings', s);
}

// ── Social Layer: Posts ───────────────────────────────────────
async function seedPosts() {
  const posts = [
    {id:'p1',  authorId:'u1',  type:'Milestone',     accessLevel:'public',  content:'Thrilled to announce that our latest LLM compliance model has officially passed MAS regulatory review! A huge milestone for the team. 4 production systems, $2B+ in transactions processed annually, and zero compliance violations. This is what happens when you treat explainability as a first-class concern from day one — not a bolt-on.',                                                                                                                  media:[], aiScore:92, likeCount:47, commentCount:3, createdAt:D(2)},
    {id:'p2',  authorId:'u2',  type:'Insight',       accessLevel:'public',  content:'Seeing a lot of Series B startups struggling with their SaaS metrics. Remember: LTV:CAC is only meaningful if your churn assumptions are realistic. Most boards I work with are benchmarking against industry averages without adjusting for their own go-to-market motion. Here\'s my framework: if your CAC payback period is over 18 months, you have a retention problem masquerading as a growth problem.',                                                   media:[], aiScore:88, likeCount:62, commentCount:5, createdAt:D(5)},
    {id:'p3',  authorId:'u6',  type:'Announcement',  accessLevel:'public',  content:'Just published a comprehensive guide on EKS cost optimization. We found that by properly configuring Karpenter alongside Spot instances, our clients are seeing a 40-60% reduction in compute spend within the first month.\n\nHere are my top 3 takeaways:\n1. Stop using default node groups for variable workloads.\n2. Set your PodDisruptionBudgets correctly before enabling spot nodes.\n3. Use Prometheus metrics to continuously monitor memory utilization vs requests.\n\nIf you are a startup scaling your Kubernetes footprint, don\'t wait until your AWS bill becomes your second biggest expense after payroll. Let\'s chat!', media:[], aiScore:85, likeCount:38, commentCount:4, createdAt:D(1)},
    {id:'p4',  authorId:'u15', type:'Insight',       accessLevel:'follow',  content:'Zero Trust architecture is no longer just for enterprises. Startups handling PHI must adopt it from day one. The top 3 mistakes I see in healthcare SaaS security audits:\n\n1. Implicit trust between internal microservices\n2. Over-permissive IAM roles attached to EC2 instances\n3. No secrets rotation policy\n\nFixing these three things alone would have prevented 60% of the breaches I\'ve investigated this year.',                                  media:[], aiScore:95, likeCount:29, commentCount:2, createdAt:D(10)},
    {id:'p5',  authorId:'u4',  type:'Milestone',     accessLevel:'public',  content:'Successfully launched the new product strategy for a Singapore-based FinTech today! After 6 weeks of user research and 40+ stakeholder interviews, we have a validated roadmap the whole team is excited about. The biggest insight: users didn\'t want more features — they wanted the existing ones to work better together. PMF is about depth, not breadth.',                                                                                                  media:[], aiScore:82, likeCount:21, commentCount:1, createdAt:D(0)},
    {id:'p6',  authorId:'u10', type:'Insight',       accessLevel:'public',  content:'Hot take: most companies don\'t need a data lake. They need a well-modelled dbt project on top of their existing warehouse.\n\nI\'ve helped 15+ companies "modernize their data stack" and in 80% of cases the biggest ROI came from:\n- Getting rid of spaghetti SQL in their BI tool\n- Adding dbt tests to catch data quality issues early\n- Building a semantic layer that everyone agrees on\n\nFancy infrastructure is a distraction if your data isn\'t trusted.',media:[], aiScore:88, likeCount:51, commentCount:6, createdAt:D(3)},
    {id:'p7',  authorId:'u8',  type:'Announcement',  accessLevel:'public',  content:'Important regulatory update for fintech founders operating in the EU: MiCA (Markets in Crypto-Assets) enters full application in December 2024. If you\'re handling crypto assets and haven\'t started your MiCA compliance project, you\'re already late. Key areas to address: whitepaper requirements, ART/EMT classification, and custody obligations. Happy to help you navigate this — DM me.',                                                           media:[], aiScore:91, likeCount:33, commentCount:2, createdAt:D(8)},
    {id:'p8',  authorId:'u11', type:'Question',      accessLevel:'public',  content:'Question for HR leaders: what\'s your approach to performance management in fully remote teams?\n\nI\'ve been advising 4 remote-first companies this quarter and the biggest pattern I see is that traditional annual reviews don\'t work. Continuous feedback loops + clear OKRs + manager calibration sessions work much better.\n\nBut I\'m curious — what\'s your experience? What tools and cadences have actually moved the needle for you?',               media:[], aiScore:78, likeCount:16, commentCount:8, createdAt:D(4)},
    {id:'p9',  authorId:'u14', type:'Milestone',     accessLevel:'public',  content:'Our recommendation model just crossed 95% accuracy on the held-out test set — up from 87% six months ago. The key improvements: switching from matrix factorization to a two-tower neural network, adding session-level context features, and implementing better negative sampling. The offline gains translated to a 23% lift in CTR in A/B testing. Shipping to 5M users next week.',                                                                          media:[], aiScore:86, likeCount:44, commentCount:3, createdAt:D(6)},
    {id:'p10', authorId:'u13', type:'Insight',       accessLevel:'public',  content:'B2B content that converts has one thing in common: it\'s written for the person with the problem, not the person with the budget.\n\nMost SaaS companies write content for the VP making the purchasing decision. But the VP relies on their team\'s recommendation. Write for the practitioner. Make them the hero. Let them bring you to their boss.\n\nThis shift alone increased organic demo requests by 3x for one of my clients last quarter.',             media:[], aiScore:84, likeCount:27, commentCount:1, createdAt:D(7)},
  ];
  for (const p of posts) await dbPut('posts', p);
}

// ── Comments ──────────────────────────────────────────────────
async function seedComments() {
  const comments = [
    {id:'cm1', postId:'p1', parentCommentId:null, authorId:'u5',  content:'Huge congrats Alex! Would love to chat about what this means for Acme Fintech\'s compliance roadmap.', createdAt:D(1.5)},
    {id:'cm2', postId:'p1', parentCommentId:'cm1',authorId:'u1',  content:'Thanks Aria! Happy to schedule a call — I think there\'s a great opportunity here given what you\'re building.', createdAt:D(1)},
    {id:'cm3', postId:'p1', parentCommentId:null, authorId:'u17', content:'Congrats Alex! This gives me confidence about the AI path for TechCorp AI.',                               createdAt:D(0.5)},

    {id:'cm4', postId:'p2', parentCommentId:null, authorId:'u19', content:'This is incredibly timely for us right now. Our CAC payback is 22 months and we\'ve been telling ourselves it\'s a marketing problem.', createdAt:D(4)},
    {id:'cm5', postId:'p2', parentCommentId:'cm4',authorId:'u2',  content:'Mike, that\'s exactly the pattern. Happy to do a quick diagnostic call — I suspect your onboarding funnel is the culprit.', createdAt:D(3.5)},
    {id:'cm6', postId:'p2', parentCommentId:null, authorId:'u5',  content:'Sara this is gold. Sharing with our board before our Series B prep kicks off.',                             createdAt:D(3)},

    {id:'cm7', postId:'p3', parentCommentId:null, authorId:'u17', content:'Marco — we\'re spending $85K/mo on AWS. Just booked a call with you for next week.',                        createdAt:D(0.5)},
    {id:'cm8', postId:'p3', parentCommentId:'cm7',authorId:'u6',  content:'Great John! I\'ll take a look at your architecture before we speak. Send over your AWS Cost Explorer screenshots.', createdAt:D(0.3)},

    {id:'cm9', postId:'p6', parentCommentId:null, authorId:'u5',  content:'Carlos — we just kicked off a Snowflake migration. Would love to get your take on our dbt setup.', createdAt:D(2.5)},
    {id:'cm10',postId:'p6', parentCommentId:null, authorId:'u17', content:'Completely agree. We wasted 6 months building a data lake that nobody used.',                                 createdAt:D(2)},

    {id:'cm11',postId:'p8', parentCommentId:null, authorId:'u5',  content:'We\'re fully remote and moved to weekly 1:1s + monthly team retrospectives. OKRs are set quarterly. It\'s working much better than annual reviews.', createdAt:D(3.5)},
    {id:'cm12',postId:'p8', parentCommentId:null, authorId:'u17', content:'We use Lattice for continuous feedback. The best change we made was removing ratings from reviews — just written qualitative feedback now.', createdAt:D(3)},
  ];
  for (const c of comments) await dbPut('comments', c);
}

// ── Reactions ─────────────────────────────────────────────────
async function seedReactions() {
  const reactions = [
    {id:'r1',  postId:'p1',  userId:'u5',  type:'like'},
    {id:'r2',  postId:'p1',  userId:'u8',  type:'support'},
    {id:'r3',  postId:'p1',  userId:'u17', type:'like'},
    {id:'r4',  postId:'p1',  userId:'u18', type:'like'},
    {id:'r5',  postId:'p2',  userId:'u17', type:'like'},
    {id:'r6',  postId:'p2',  userId:'u19', type:'insightful'},
    {id:'r7',  postId:'p2',  userId:'u5',  type:'insightful'},
    {id:'r8',  postId:'p3',  userId:'u17', type:'support'},
    {id:'r9',  postId:'p3',  userId:'u5',  type:'like'},
    {id:'r10', postId:'p4',  userId:'u18', type:'insightful'},
    {id:'r11', postId:'p4',  userId:'u5',  type:'insightful'},
    {id:'r12', postId:'p5',  userId:'u17', type:'like'},
    {id:'r13', postId:'p6',  userId:'u5',  type:'insightful'},
    {id:'r14', postId:'p6',  userId:'u17', type:'like'},
    {id:'r15', postId:'p7',  userId:'u5',  type:'like'},
    {id:'r16', postId:'p9',  userId:'u1',  type:'support'},
    {id:'r17', postId:'p9',  userId:'u17', type:'like'},
    {id:'r18', postId:'p10', userId:'u5',  type:'insightful'},
  ];
  for (const r of reactions) await dbPut('reactions', r);
}

// ── Connections ───────────────────────────────────────────────
async function seedConnections() {
  const connections = [
    {id:'conn1', userA:'u1',  userB:'u5',  status:'connected', createdAt:D(10)},
    {id:'conn2', userA:'u2',  userB:'u5',  status:'connected', createdAt:D(5) },
    {id:'conn3', userA:'u6',  userB:'u17', status:'connected', createdAt:D(20)},
    {id:'conn4', userA:'u15', userB:'u18', status:'pending',   createdAt:D(1) },
    {id:'conn5', userA:'u4',  userB:'u19', status:'connected', createdAt:D(15)},
    {id:'conn6', userA:'u10', userB:'u5',  status:'connected', createdAt:D(60)},
    {id:'conn7', userA:'u1',  userB:'u2',  status:'connected', createdAt:D(30)},
    {id:'conn8', userA:'u1',  userB:'u14', status:'connected', createdAt:D(25)},
    {id:'conn9', userA:'u13', userB:'u19', status:'connected', createdAt:D(35)},
    {id:'conn10',userA:'u8',  userB:'u5',  status:'connected', createdAt:D(12)},
    {id:'conn11',userA:'u11', userB:'u18', status:'connected', createdAt:D(7) },
    {id:'conn12',userA:'u9',  userB:'u19', status:'pending',   createdAt:D(2) },
  ];
  for (const c of connections) await dbPut('connections', c);
}

// ── Follows ───────────────────────────────────────────────────
async function seedFollows() {
  const follows = [
    {id:'f1',  followerId:'u17', followedId:'u1',  createdAt:D(12)},
    {id:'f2',  followerId:'u19', followedId:'u2',  createdAt:D(8) },
    {id:'f3',  followerId:'u18', followedId:'u15', createdAt:D(30)},
    {id:'f4',  followerId:'u5',  followedId:'u6',  createdAt:D(2) },
    {id:'f5',  followerId:'u16', followedId:'u1',  createdAt:D(5) },
    {id:'f6',  followerId:'u5',  followedId:'u1',  createdAt:D(10)},
    {id:'f7',  followerId:'u5',  followedId:'u10', createdAt:D(60)},
    {id:'f8',  followerId:'u17', followedId:'u6',  createdAt:D(20)},
    {id:'f9',  followerId:'u18', followedId:'u11', createdAt:D(7) },
    {id:'f10', followerId:'u19', followedId:'u13', createdAt:D(35)},
    {id:'f11', followerId:'u19', followedId:'u9',  createdAt:D(8) },
    {id:'f12', followerId:'u17', followedId:'u14', createdAt:D(15)},
  ];
  for (const f of follows) await dbPut('follows', f);
}

// ── Subscriptions ─────────────────────────────────────────────
async function seedSubscriptions() {
  const subs = [
    {id:'sub1', subscriberId:'u5',  creatorId:'u1',  tier:'premium', amount:49, billingCycle:'monthly', status:'active', startedAt:D(30),  renewsAt:F(0) },
    {id:'sub2', subscriberId:'u17', creatorId:'u6',  tier:'basic',   amount:19, billingCycle:'monthly', status:'active', startedAt:D(20),  renewsAt:F(10)},
    {id:'sub3', subscriberId:'u19', creatorId:'u2',  tier:'premium', amount:49, billingCycle:'monthly', status:'active', startedAt:D(15),  renewsAt:F(15)},
    {id:'sub4', subscriberId:'u18', creatorId:'u15', tier:'basic',   amount:19, billingCycle:'monthly', status:'active', startedAt:D(30),  renewsAt:F(0) },
    {id:'sub5', subscriberId:'u5',  creatorId:'u10', tier:'basic',   amount:19, billingCycle:'monthly', status:'active', startedAt:D(60),  renewsAt:F(-30)},
  ];
  for (const s of subs) await dbPut('subscriptions', s);
}

// ── Conversations & Messages ───────────────────────────────────
async function seedConversations() {
  // participantA/B must be valid user IDs
  const convs = [
    {id:'conv1', participantA:'u1', participantB:'u5',  updatedAt:D(1), lastMessage:'Looking forward to our kickoff call tomorrow!',     unreadCount_u1:0, unreadCount_u5:2,  hasContract:true,  contextJobId:'j1'},
    {id:'conv2', participantA:'u1', participantB:'u17', updatedAt:D(4), lastMessage:'Can you share the revised timeline?',                unreadCount_u1:1, unreadCount_u17:0, hasContract:false, contextJobId:'j3'},
    {id:'conv3', participantA:'u1', participantB:'u2',  updatedAt:D(15),lastMessage:'Thanks for the referral Sara!',                     unreadCount_u1:0, unreadCount_u2:0,  hasContract:false, contextJobId:null},
    {id:'conv4', participantA:'u2', participantB:'u5',  updatedAt:D(2), lastMessage:'When can we start on the CFO engagement?',          unreadCount_u2:1, unreadCount_u5:0,  hasContract:true,  contextJobId:'j2'},
    {id:'conv5', participantA:'u6', participantB:'u17', updatedAt:D(0), lastMessage:'I\'ll send over the architecture diagram tonight.', unreadCount_u6:0, unreadCount_u17:1, hasContract:true,  contextJobId:'j7'},
    {id:'conv6', participantA:'u13',participantB:'u19', updatedAt:D(2), lastMessage:'Articles 7-12 are done, uploading now.',            unreadCount_u13:0,unreadCount_u19:2, hasContract:true,  contextJobId:'j9'},
  ];

  const msgs = [
    // conv1: Alex ↔ Aria (about AI Strategy job j1)
    {id:'m1_1', conversationId:'conv1', senderId:'u5',  content:'Hi Alex, we\'ve reviewed your application for the AI Strategy role. Your background with HSBC and MAS is exactly what we need.', createdAt:D(5), isRead:true},
    {id:'m1_2', conversationId:'conv1', senderId:'u1',  content:'Thank you Aria! I\'m very excited about this opportunity. The regulatory compliance angle is where I spend most of my time.', createdAt:D(4.8), isRead:true},
    {id:'m1_3', conversationId:'conv1', senderId:'u5',  content:'We\'d like to move forward. Are you available for a 45-minute video call this week?', createdAt:D(4), isRead:true},
    {id:'m1_4', conversationId:'conv1', senderId:'u1',  content:'Absolutely. I\'m free Thursday 3-4pm SGT or Friday morning. Which works better for your team?', createdAt:D(3.8), isRead:true},
    {id:'m1_5', conversationId:'conv1', senderId:'u5',  content:'Thursday 3pm works perfectly. I\'ll send a calendar invite. Looking forward to it!', createdAt:D(3), isRead:true},
    {id:'m1_6', conversationId:'conv1', senderId:'u1',  content:'Great, confirmed. I\'ll prepare a brief overview of my proposed approach for the MAS compliance automation piece.', createdAt:D(2), isRead:true},
    {id:'m1_7', conversationId:'conv1', senderId:'u1',  content:'Looking forward to our kickoff call tomorrow!', createdAt:D(1), isRead:false},

    // conv2: Alex ↔ John Parker (TechCorp, about ML job j3)
    {id:'m2_1', conversationId:'conv2', senderId:'u1',  content:'Hi John, I saw TechCorp AI is building a recommendation engine. I\'ve done similar work in the fintech content space.', createdAt:D(6), isRead:true},
    {id:'m2_2', conversationId:'conv2', senderId:'u17', content:'Thanks Alex. We\'re looking for someone with deep MLOps experience. What\'s your tech stack preference?', createdAt:D(5.5), isRead:true},
    {id:'m2_3', conversationId:'conv2', senderId:'u1',  content:'PyTorch for modelling, MLflow for experiment tracking, Kubernetes for serving. I\'d suggest starting with a two-tower architecture for your scale.', createdAt:D(5), isRead:true},
    {id:'m2_4', conversationId:'conv2', senderId:'u17', content:'Interesting. Can you share the revised timeline for the proposal?', createdAt:D(4), isRead:false},

    // conv3: Alex ↔ Sara (peer)
    {id:'m3_1', conversationId:'conv3', senderId:'u2',  content:'Hey Alex — I referred a Series B fintech client to you. They need AI strategy help. Expect a call from Aria at Acme Fintech.', createdAt:D(16), isRead:true},
    {id:'m3_2', conversationId:'conv3', senderId:'u1',  content:'Thanks for the referral Sara! That was really thoughtful. Happy to return the favour if I come across any CFO opportunities.', createdAt:D(15), isRead:true},

    // conv4: Sara ↔ Aria (CFO contract j2)
    {id:'m4_1', conversationId:'conv4', senderId:'u5',  content:'Sara, we\'ve reviewed your proposal and the board is very impressed. We\'d like to proceed with the fractional CFO engagement.', createdAt:D(5), isRead:true},
    {id:'m4_2', conversationId:'conv4', senderId:'u2',  content:'Wonderful news Aria! I\'m ready to start as soon as the contract is signed. I\'ve set aside 3 days/week for the next 4 months.', createdAt:D(4.5), isRead:true},
    {id:'m4_3', conversationId:'conv4', senderId:'u5',  content:'Perfect. Our legal team is finalising the contract now. Should be with you by end of week.', createdAt:D(3), isRead:true},
    {id:'m4_4', conversationId:'conv4', senderId:'u2',  content:'When can we start on the CFO engagement?', createdAt:D(2), isRead:false},

    // conv5: Marco ↔ John (AWS project c1)
    {id:'m5_1', conversationId:'conv5', senderId:'u17', content:'Marco, we\'ve kicked off the architecture review. I\'ve granted you read access to our AWS Cost Explorer.', createdAt:D(3), isRead:true},
    {id:'m5_2', conversationId:'conv5', senderId:'u6',  content:'Thanks John. First look is concerning — you have 47 EC2 instances that are less than 10% utilised. I\'ll have a full breakdown by Friday.', createdAt:D(2.5), isRead:true},
    {id:'m5_3', conversationId:'conv5', senderId:'u17', content:'That\'s eye-opening. Our CTO suspected as much. What\'s the savings potential looking like?', createdAt:D(2), isRead:true},
    {id:'m5_4', conversationId:'conv5', senderId:'u6',  content:'I\'ll send over the architecture diagram tonight.', createdAt:D(0), isRead:false},

    // conv6: Elena ↔ Mike (content contract c2)
    {id:'m6_1', conversationId:'conv6', senderId:'u19', content:'Elena, the first 6 articles are really good. The keyword targeting is spot on. Can you push the remaining 6 by Friday?', createdAt:D(3), isRead:true},
    {id:'m6_2', conversationId:'conv6', senderId:'u13', content:'Yes, I\'m on track. Articles 7-9 are in final edit, 10-12 are drafted. Friday is very doable.', createdAt:D(2.5), isRead:true},
    {id:'m6_3', conversationId:'conv6', senderId:'u13', content:'Articles 7-12 are done, uploading now.', createdAt:D(2), isRead:false},
  ];

  for (const c of convs) await dbPut('conversations', c);
  for (const m of msgs) await dbPut('messages_data', m);
}

// ── CRM Contacts ───────────────────────────────────────────
async function seedContacts() {
  const lists = [
    { id: 'l1', ownerId: 'u1', name: 'High-Value Clients', createdAt: D(10) },
    { id: 'l2', ownerId: 'u1', name: 'Networking Leads', createdAt: D(5) }
  ];
  for (const l of lists) await dbPut('contact_lists', l);

  const contacts = [
    { id: 'ct1', ownerId: 'u1', contactId: 'u5', name: 'Acme Fintech', email: 'acme@example.com', type: 'business', listId: 'l1', addedAt: D(15) },
    { id: 'ct2', ownerId: 'u1', contactId: 'u4', name: 'Priya Sharma', email: 'priya@example.com', type: 'individual', listId: 'l2', addedAt: D(6) },
    { id: 'ct3', ownerId: 'u1', contactId: null, name: 'External Recruiter', email: 'recruiter@tech.com', type: 'individual', listId: null, addedAt: D(2) }
  ];
  for (const c of contacts) await dbPut('contacts', c);
}

window.seedDatabase = seedDatabase;
