// Scholarships part 2: Americas, Asia-Pacific, Middle East, Africa, and national (outbound) programs.
window.SCHOLARSHIPS = (window.SCHOLARSHIPS || []).concat([
{
  id: "fulbright", name: "Fulbright Foreign Student Program", host: "US", provider: "US Department of State (via Fulbright commissions/embassies)", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, airfare, living stipend and health insurance for master's or PhD study in the US.",
  elig: { except: "US" }, eligNote: "Run in about 160 countries. Each commission sets its own deadline (often Feb–Oct). Program availability may be affected by US policy changes; check your commission's current notice.",
  cycles: [{ open: "02-01", close: "05-31" }], url: "https://foreign.fulbrightonline.org/", profile: "fulbright",
  summary: "The US government's flagship international exchange: graduate study in the US for future leaders.",
  eligibility: ["Citizen of a participating country (not a US citizen)", "Bachelor's degree (4 years / 16 years of education)", "Strong English", "Return home for 2 years after the program (J-1 rule)"],
  crack: ["In Pakistan the program is run by USEFP; in India by USIEF; in Bangladesh by the US Embassy", "Apply in the exact window your commission announces"]
},
{
  id: "humphrey", name: "Hubert H. Humphrey Fellowship Program", host: "US", provider: "US Department of State", type: "Government",
  levels: ["Short"], funding: "Full", value: "10-month non-degree professional program: tuition, stipend, travel and professional development.",
  elig: "dev", eligNote: "Mid-career professionals (5+ years' experience) from designated countries.",
  cycles: [{ open: "05-01", close: "09-30" }], url: "https://www.humphreyfellowship.org/", profile: "leadership",
  summary: "A year of non-degree study, leadership development and professional affiliation at US universities for mid-career professionals.",
  eligibility: ["5+ years of full-time professional experience", "Leadership and public service record", "Bachelor's degree", "No prior US study for more than 1 year in the last 5 years"]
},
{
  id: "knight-hennessy", name: "Knight-Hennessy Scholars", host: "US", provider: "Stanford University", type: "University", uni: "stanford",
  levels: ["Master", "PhD"], funding: "Full", value: "Full tuition, living stipend, travel and academic expenses for any Stanford graduate degree (up to 3 years).",
  elig: "all", cycles: [{ open: "06-01", close: "10-08" }], url: "https://knight-hennessy.stanford.edu/", profile: "elite",
  summary: "Up to 100 fully funded scholars per year pursuing any graduate degree at Stanford, with leadership training.",
  eligibility: ["Bachelor's degree earned within the last 7 years (exceptions for military)", "Apply separately to the Stanford graduate program", "Independence of thought, purposeful leadership and a civic mindset"],
  process: ["Submit the KHS application (essays, video statement, 2 recommendations) by early October", "Apply to your Stanford graduate program by its own deadline", "Finalists invited to Immersion Weekend (Feb)", "Offers in March"],
  iq: ["What's something you believe that most people don't?", "How have you shown independence of thought?"]
},
{
  id: "mastercard-scholars", name: "Mastercard Foundation Scholars Program", host: "MULTI", provider: "Mastercard Foundation & partner universities", type: "Foundation",
  levels: ["Bachelor", "Master"], funding: "Full", value: "Tuition, housing, travel, living expenses, books and leadership training.",
  elig: { region: "Africa" }, eligNote: "Young Africans with financial need. Apply through partner universities (UBC, Toronto, McGill, Edinburgh, Sciences Po, Cape Town, Pretoria, Ashesi, KNUST and more).",
  cycles: [], url: "https://mastercardfdn.org/en/what-we-do/our-programs/mastercard-foundation-scholars-program/", profile: "need",
  summary: "Comprehensive scholarships for academically talented, economically disadvantaged young Africans who are committed to giving back.",
  eligibility: ["Citizen of an African country", "Demonstrated financial need", "Academic talent and leadership", "Commitment to giving back to Africa"]
},
{
  id: "vanier", name: "Canada Graduate Research Scholarships (incl. former Vanier CGS)", host: "CA", provider: "Government of Canada (NSERC, SSHRC, CIHR)", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Doctoral awards up to about CAD 40,000/year (top tier ~CAD 50,000); master's awards about CAD 27,000.",
  elig: "all", eligNote: "Canada is consolidating Vanier and CGS into the Canada Graduate Research Scholarships; international eligibility depends on the stream. Check the current call.",
  cycles: [{ open: "07-01", close: "11-01" }], url: "https://www.nserc-crsng.gc.ca/students-etudiants/pg-cs/index_eng.asp", profile: "research",
  summary: "Canada's federal graduate research scholarships for top doctoral and master's students.",
  eligibility: ["Nominated by a Canadian university (for doctoral streams)", "Excellent academic record", "Research potential and leadership"]
},
{
  id: "banting", name: "Banting Postdoctoral Fellowships", host: "CA", provider: "Government of Canada", type: "Government",
  levels: ["Postdoc"], funding: "Full", value: "CAD 70,000 per year for 2 years (taxable).",
  elig: "all", cycles: [{ open: "07-01", close: "09-20" }], url: "https://banting.fellowships-bourses.gc.ca/", profile: "research",
  summary: "70 prestigious postdoctoral fellowships per year at Canadian institutions.",
  eligibility: ["PhD within the last 3 years", "Institutional endorsement from the host university"]
},
{
  id: "lester-pearson", name: "Lester B. Pearson International Scholarship", host: "CA", provider: "University of Toronto", type: "University", uni: "toronto",
  levels: ["Bachelor"], funding: "Full", value: "Tuition, books, incidental fees and full residence for 4 years.",
  elig: { except: "CA" }, eligNote: "Must be nominated by your school.",
  cycles: [{ open: "07-06", close: "10-09" }], url: "https://future.utoronto.ca/pearson/", profile: "undergrad",
  summary: "About 37 full undergraduate scholarships per year at U of T for exceptional international students.",
  eligibility: ["International student in final year of secondary school", "School nomination", "Exceptional academic achievement and creativity", "Leadership in school and community"],
  process: ["Your school nominates you (deadline early November)", "Apply to U of T by early November", "Submit the scholarship application by mid-January", "Results in March"]
},
{
  id: "mccall-macbain", name: "McCall MacBain Scholarships", host: "CA", provider: "McGill University", type: "Foundation", uni: "mcgill",
  levels: ["Master"], funding: "Full", value: "Full tuition and fees plus living stipend (about CAD 2,000/month) for a master's or professional degree at McGill.",
  elig: "all", eligNote: "International applicants are welcome (most awards go to Canadians).",
  cycles: [{ open: "06-01", close: "08-20" }], url: "https://mccallmacbainscholars.org/", profile: "elite",
  summary: "Canada's first comprehensive leadership scholarship for master's or professional studies at McGill.",
  eligibility: ["Bachelor's degree by summer of entry", "Under 28 (international stream)", "Leadership and community impact"]
},
{
  id: "australia-awards", name: "Australia Awards Scholarships", host: "AU", provider: "Australian Department of Foreign Affairs and Trade (DFAT)", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Full tuition, return airfare, establishment allowance, living expenses (Contribution to Living Expenses), health cover and pre-course English.",
  elig: { only: "BD BT KH FJ ID KI LA MV MN MM NP PK PG PH WS SB LK TL TO TV VU VN KE GH NG ZA ET TZ UG MZ ZM ZW EG JO PS" }, eligNote: "Partner countries in the Indo-Pacific, Africa and Middle East (list varies yearly).",
  cycles: [{ open: "02-01", close: "04-30" }], url: "https://www.dfat.gov.au/people-to-people/australia-awards/australia-awards-scholarships", profile: "leadership",
  summary: "Long-term development awards for master's and PhD study at Australian universities in priority fields.",
  eligibility: ["Citizen and resident of a participating country", "Not married/engaged to an Australian or NZ citizen", "Meet the country's priority fields and work-experience rules", "Return home for 2 years after the award"],
  process: ["Apply online via OASIS (Feb–Apr)", "Shortlisting (Jun–Jul)", "IELTS test and interview (Jul–Sep)", "Results (Oct–Nov)", "Pre-course English and departure (Jan–Jul)"],
  iq: ["How does your study link to Australia's development priorities for your country?", "What is your reintegration plan?"],
  crack: ["Choose a course from the priority development areas", "A clear reintegration plan with your employer's support is decisive"]
},
{
  id: "rtp", name: "Australian Research Training Program (RTP) Scholarships", host: "AU", provider: "Australian Government via universities", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition offset plus a living stipend of about AUD 35,000–41,000 per year and health cover.",
  elig: "all", cycles: [{ open: "07-01", close: "10-31" }], url: "https://www.education.gov.au/research-block-grants/research-training-program", profile: "research",
  summary: "Research degree scholarships (PhD and research master's) at all Australian universities.",
  eligibility: ["Admission to a Higher Degree by Research", "First-class honours or research master's (or equivalent)", "Supervisor support"]
},
{
  id: "manaaki", name: "Manaaki New Zealand Scholarships", host: "NZ", provider: "New Zealand Ministry of Foreign Affairs and Trade", type: "Government",
  levels: ["Bachelor", "Master", "PhD", "Short"], funding: "Full", value: "Tuition, living allowance, travel, establishment allowance, insurance and research support.",
  elig: { only: "BD BT KH FJ ID KI LA MV MN MM NP PK PG PH WS SB LK TL TO TV VU VN KE GH NG ZA ET TZ UG MZ ZM ZW EG RW CL CO MX PE" }, eligNote: "Eligible countries in the Pacific, Asia, Africa, Latin America and the Caribbean.",
  cycles: [{ open: "02-01", close: "03-28" }], url: "https://www.nzscholarships.govt.nz/", profile: "leadership",
  summary: "Development-focused scholarships for study in New Zealand.",
  eligibility: ["Citizen of an eligible country", "2 years' work experience (for most)", "Return home for 2 years"]
},
{
  id: "mext-embassy", name: "MEXT Japanese Government Scholarship (Embassy Recommendation)", host: "JP", provider: "Japanese Ministry of Education (MEXT)", type: "Government",
  levels: ["Bachelor", "Master", "PhD", "Short"], funding: "Full", value: "Tuition and admission waived, monthly stipend (about ¥117,000 for undergrads, ¥144,000–145,000 for graduate students), return airfare and a Japanese language course.",
  elig: { except: "JP" }, eligNote: "Age limits: under 25 (undergraduate), under 35 (research students).",
  cycles: [{ open: "04-01", close: "06-15" }], url: "https://www.mext.go.jp/en/policy/education/highered/title02/detail02/sdetail02/1373897.htm", profile: "asiagov",
  summary: "Japan's most generous scholarship: full funding for degrees and research at Japanese universities, selected through the Japanese embassy in your country.",
  eligibility: ["Citizen of a country with diplomatic relations with Japan", "Age limits by category", "Excellent grades", "Willing to learn Japanese", "Healthy (medical certificate)"],
  extraDocs: ["Field of study and research program plan (research students)", "Abstract of thesis", "Placement preference form (3 universities)"],
  process: ["Embassy announces call (Apr–May)", "Submit documents to the embassy", "Document screening", "Written exams: Japanese and English (research students); Japanese, English, math and science (undergraduates)", "Embassy interview (Jun–Aug)", "Recommendation to MEXT; contact professors for Letter of Provisional Acceptance (Aug–Oct)", "MEXT final selection (Jan–Feb)", "Arrive in April or October"],
  tests: "Research students: English and Japanese tests (Japanese is for placement, not pass/fail). Undergraduates: English, math and Japanese, plus science subjects for science tracks. Past papers are on the Study in Japan website.",
  iq: ["Why Japan and not another country?", "Explain your research plan and which Japanese professors work on it.", "Have you contacted any Japanese professors?", "How much Japanese do you know?", "What will you do after returning?"],
  crack: ["The research plan is the core: specific, feasible, linked to Japanese professors' work", "Practise MEXT past exam papers (available free online)", "Getting Letters of Provisional Acceptance from professors quickly is crucial after the embassy stage", "Learn basic Japanese (hiragana/katakana and self-introduction) before the interview"]
},
{
  id: "mext-university", name: "MEXT Scholarship (University Recommendation)", host: "JP", provider: "MEXT via Japanese universities", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Same as embassy MEXT: tuition, stipend and airfare.",
  elig: { except: "JP" }, eligNote: "Often for applicants to English-taught graduate programs, or students from partner universities.",
  cycles: [{ open: "11-01", close: "03-01" }], url: "https://www.mext.go.jp/en/policy/education/highered/title02/detail02/sdetail02/1373897.htm", profile: "asiagov",
  summary: "MEXT scholarships allocated directly by Japanese universities to graduate applicants they select.",
  eligibility: ["Apply to a university's MEXT-priority program", "Strong academic record", "Supervisor support"]
},
{
  id: "jds", name: "JDS (Japan's Human Resource Development Scholarship)", host: "JP", provider: "JICA / Government of Japan", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, travel, living allowance and housing for a master's in Japan.",
  elig: { only: "AF BD BT KH GH KG LA LK MN MM NP PK PH TJ TL UZ VN KE TZ SN CI MZ" }, eligNote: "Mainly government officials in partner countries.",
  cycles: [{ open: "09-01", close: "11-15" }], url: "https://www.jds-scholarship.org/", profile: "development",
  summary: "Master's degrees in Japan for young government officials who will shape policy in their home countries.",
  eligibility: ["Government employee in an eligible country (mostly)", "Age 22–39", "2+ years' work experience", "Return to your government post after study"]
},
{
  id: "adb-jsp", name: "ADB–Japan Scholarship Program", host: "MULTI", provider: "Asian Development Bank & Government of Japan", type: "Multilateral",
  levels: ["Master"], funding: "Full", value: "Tuition, monthly subsistence and housing, books, insurance and travel.",
  elig: { only: "AF AM AZ BD BT KH CN FJ GE IN ID KZ KI KG LA MY MV MH FM MN MM NR NP PK PW PG PH WS SB LK TJ TH TL TO TM TV UZ VU VN" }, eligNote: "ADB developing member countries; apply to designated institutions in Asia-Pacific.",
  cycles: [], url: "https://www.adb.org/work-with-us/careers/japan-scholarship-program", profile: "development",
  summary: "Master's study in development fields at designated institutions in Asia and the Pacific.",
  eligibility: ["Citizen of an ADB developing member country", "Bachelor's with excellent record", "2+ years' professional experience", "Under 35"]
},
{
  id: "gks-graduate", name: "Global Korea Scholarship (GKS) – Graduate", host: "KR", provider: "National Institute for International Education (NIIED)", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Airfare, monthly stipend of KRW 1,000,000 (master's/PhD), tuition, 1-year Korean language training, research support and medical insurance.",
  elig: { except: "KR" }, eligNote: "Two tracks: Embassy and University. Under 40, with a CGPA of 80% or higher.",
  cycles: [{ open: "02-01", close: "03-20" }], url: "https://www.studyinkorea.go.kr/", profile: "asiagov",
  summary: "Korea's government scholarship for international graduate students, including a year of Korean language training.",
  eligibility: ["Not a Korean citizen", "Under 40", "CGPA 80% or above (or top 20%)", "Bachelor's for master's applicants; master's for PhD applicants"],
  process: ["Choose a track (Embassy or University) and up to 3 universities", "Apply to the embassy or university by Feb–Mar", "First selection by embassy/university", "Second selection: universities review and interview (Apr–May)", "Final selection by NIIED (June)", "1 year of Korean language, then degree"],
  tests: "No written exam. TOPIK level 3–6 gives bonus points; English scores (TOEFL/IELTS) also add points.",
  crack: ["TOPIK scores add points; even level 3 helps", "Track choice matters: embassy track has country quotas, university track has more slots", "Write a very specific study plan connected to Korean labs"]
},
{
  id: "gks-undergrad", name: "Global Korea Scholarship (GKS) – Undergraduate", host: "KR", provider: "NIIED", type: "Government",
  levels: ["Bachelor"], funding: "Full", value: "Tuition, stipend (KRW 1,000,000/month), airfare, language training, settlement allowance and insurance.",
  elig: { except: "KR" }, eligNote: "Under 25, high school GPA 80% or higher.",
  cycles: [{ open: "09-01", close: "10-15" }], url: "https://www.studyinkorea.go.kr/", profile: "undergrad",
  summary: "Full undergraduate degree in Korea with a year of Korean language training.",
  eligibility: ["Under 25", "High school graduate (or graduating by Feb)", "CGPA 80% or top 20%"]
},
{
  id: "csc-china", name: "Chinese Government Scholarship (CSC)", host: "CN", provider: "China Scholarship Council", type: "Government",
  levels: ["Bachelor", "Master", "PhD", "Short"], funding: "Full", value: "Tuition, free on-campus housing, medical insurance and a monthly stipend (CNY 2,500 bachelor's, 3,000 master's, 3,500 PhD).",
  elig: { except: "CN" }, eligNote: "Type A via Chinese embassies; Type B via designated universities. Age limits: under 25 (bachelor's), 35 (master's), 40 (PhD).",
  cycles: [{ open: "01-01", close: "04-15" }], url: "https://www.campuschina.org/", profile: "asiagov",
  summary: "China's main government scholarship for international students at 280+ Chinese universities.",
  eligibility: ["Non-Chinese citizen in good health", "Age limits by level", "Completed previous degree", "Pre-admission letter (strongly recommended)"],
  extraDocs: ["Foreigner Physical Examination Form", "Non-criminal record certificate", "Study plan or research proposal (800+ words)", "Two recommendation letters from professors"],
  process: ["Choose Type A (embassy) or Type B (university) channel", "Contact a supervisor and get a pre-admission/acceptance letter", "Apply on campuschina.org with the right agency number", "Submit documents to the embassy or university", "University/CSC review (Apr–Jun)", "Results (Jul–Aug); arrive in September"],
  crack: ["A professor's acceptance letter greatly increases your chances", "Use the correct agency number for your chosen channel", "Apply to 2–3 universities via Type B in parallel with Type A"]
},
{
  id: "schwarzman", name: "Schwarzman Scholars", host: "CN", provider: "Schwarzman College, Tsinghua University", type: "Foundation", uni: "tsinghua",
  levels: ["Master"], funding: "Full", value: "Tuition, room and board, travel, study tour, books, health insurance and a personal stipend for a one-year master's in Beijing.",
  elig: "all", eligNote: "Age 18–28, bachelor's degree by August of entry.",
  cycles: [{ open: "04-01", close: "09-20" }], url: "https://www.schwarzmanscholars.org/", profile: "elite",
  summary: "One-year master's in Global Affairs at Tsinghua University for future global leaders.",
  eligibility: ["Age 18–28", "Bachelor's degree by August of entry", "Leadership potential", "English proficiency"],
  process: ["Online application with essays, video and 3 recommendations (by September)", "Virtual interviews (Oct–Nov)", "Results (Nov–Dec)"]
},
{
  id: "yenching", name: "Yenching Academy Scholarship", host: "CN", provider: "Peking University", type: "University", uni: "peking",
  levels: ["Master"], funding: "Full", value: "Tuition, accommodation, monthly stipend, round-trip airfare and field-study funding for a 2-year master's in China Studies.",
  elig: "all", eligNote: "Under 28.", cycles: [{ open: "09-01", close: "11-30" }], url: "https://yenchingacademy.pku.edu.cn/", profile: "elite",
  summary: "Fully funded interdisciplinary master's in China Studies at Peking University.",
  eligibility: ["Under 28", "Bachelor's degree by August", "Strong academics and leadership"]
},
{
  id: "taiwan-scholarship", name: "Taiwan Scholarship (MOE/MOFA)", host: "TW", provider: "Taiwan Ministry of Education & Foreign Affairs", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition (up to TWD 40,000/semester) and a monthly stipend of TWD 15,000–20,000.",
  elig: { except: "TW CN" }, cycles: [{ open: "02-01", close: "03-31" }], url: "https://www.studyintaiwan.org/scholarship", profile: "asiagov",
  summary: "Taiwanese government scholarship for degree study at Taiwanese universities.",
  eligibility: ["Non-Taiwanese citizen", "Good academic record", "Apply to a Taiwanese university"]
},
{
  id: "icdf", name: "TaiwanICDF International Higher Education Scholarship", host: "TW", provider: "Taiwan International Cooperation and Development Fund", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Airfare, tuition, accommodation, monthly stipend (TWD 12,000–15,000) and insurance.",
  elig: { only: "BZ GT HT MH PW KN LC VC SZ TV PY ID IN TH VN PH MN SB FJ PG" }, eligNote: "Taiwan's partner and allied countries.",
  cycles: [{ open: "02-01", close: "03-31" }], url: "https://www.icdf.org.tw/", profile: "development",
  summary: "Full scholarships for English-taught programs at Taiwanese universities.",
  eligibility: ["Citizen of an eligible partner country", "Good health and academic record"]
},
{
  id: "singa", name: "Singapore International Graduate Award (SINGA)", host: "SG", provider: "A*STAR, NUS, NTU, SUTD", type: "Government",
  levels: ["PhD"], funding: "Full", value: "Full tuition, monthly stipend of SGD 2,700 (rising after the qualifying exam), one-time airfare and settling-in allowance.",
  elig: { except: "SG" }, cycles: [{ open: "01-01", close: "06-01" }, { open: "06-02", close: "12-01" }], url: "https://www.a-star.edu.sg/Scholarships", profile: "research",
  summary: "Four-year PhD scholarships in science and engineering at A*STAR, NUS, NTU and SUTD.",
  eligibility: ["Non-Singaporean", "Excellent bachelor's/master's in a science/engineering field", "Good English", "Strong references"],
  crack: ["Choose up to 3 supervisors from the SINGA list and explain fit for each"]
},
{
  id: "asean-ug", name: "ASEAN Undergraduate Scholarship", host: "SG", provider: "Singapore Ministry of Education", type: "Government",
  levels: ["Bachelor"], funding: "Full", value: "Tuition (after Tuition Grant), living allowance (SGD 5,800/yr), accommodation and travel.",
  elig: { only: "BN KH ID LA MY MM PH TH VN" }, cycles: [{ open: "10-01", close: "03-31" }], url: "https://www.moe.gov.sg/financial-matters/awards-scholarships", profile: "undergrad",
  summary: "Full undergraduate scholarships at NUS, NTU, SMU, SUTD and SIT for ASEAN nationals.",
  eligibility: ["ASEAN national (non-Singaporean)", "Admitted to an eligible university", "Excellent results"]
},
{
  id: "hkpfs", name: "Hong Kong PhD Fellowship Scheme (HKPFS)", host: "HK", provider: "Research Grants Council of Hong Kong", type: "Government",
  levels: ["PhD"], funding: "Full", value: "About HK$347,000 per year stipend plus HK$17,000 conference/travel allowance for up to 3 years; many universities also waive tuition.",
  elig: "all", cycles: [{ open: "09-01", close: "12-01" }], url: "https://cerg1.ugc.edu.hk/hkpfs/", profile: "research",
  summary: "Prestigious PhD fellowships at Hong Kong's universities (HKU, CUHK, HKUST, PolyU, CityU and more).",
  eligibility: ["Any nationality", "Outstanding academic record, research ability and communication skills", "Apply to a PhD program at an HK university"],
  process: ["Register on the RGC HKPFS portal (Sept–Dec 1) to get a reference number", "Apply to up to 2 universities' PhD programs with that number", "University shortlisting and interviews (Dec–Feb)", "RGC final selection; results around April"]
},
{
  id: "mis", name: "Malaysia International Scholarship (MIS)", host: "MY", provider: "Malaysian Ministry of Higher Education", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, monthly allowance, airfare, medical insurance and thesis allowance.",
  elig: { except: "MY" }, cycles: [], url: "https://biasiswa.mohe.gov.my/INTER/", profile: "merit",
  summary: "Malaysian government scholarships for international postgraduate students at Malaysian public universities (calls are irregular).",
  eligibility: ["Non-Malaysian citizen", "Under 40", "Excellent academic results", "Admission to a Malaysian public university"]
},
{
  id: "knb", name: "KNB Scholarship (Indonesia)", host: "ID", provider: "Indonesian Ministry of Education", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, monthly living allowance, housing, airfare, insurance and a 1-year Indonesian language course.",
  elig: "dev", eligNote: "Developing countries.", cycles: [{ open: "01-01", close: "03-31" }], url: "https://knb.kemdikbud.go.id/", profile: "asiagov",
  summary: "Indonesian government scholarships for students from developing countries at Indonesian universities.",
  eligibility: ["Citizen of a developing country", "Under 35 (master's) or 40 (PhD)", "Good academic record and English"]
},
{
  id: "iccr", name: "ICCR Scholarships (India)", host: "IN", provider: "Indian Council for Cultural Relations", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition, monthly stipend and housing allowance at Indian universities.",
  elig: { except: "IN" }, eligNote: "Partner countries; apply on the A2A portal.", cycles: [{ open: "02-15", close: "04-30" }], url: "https://a2ascholarships.iccr.gov.in/", profile: "asiagov",
  summary: "Indian government scholarships for international students under bilateral and general schemes.",
  eligibility: ["Citizen of an eligible country", "Age 18–30 (UG/PG), up to 45 (PhD)", "English proficiency"]
},
{
  id: "brunei-gov", name: "Brunei Darussalam Government Scholarship", host: "BN", provider: "Government of Brunei", type: "Government",
  levels: ["Bachelor", "Master"], funding: "Full", value: "Tuition, accommodation, living allowance, book allowance and flights.",
  elig: { only: "BD KH ID LA MY MM PH SG TH VN PK IN LK MV AF CN JP KR OM" }, eligNote: "ASEAN, OIC and other selected countries.",
  cycles: [{ open: "01-01", close: "02-28" }], url: "https://www.mofa.gov.bn/", profile: "asiagov",
  summary: "Full scholarships at Universiti Brunei Darussalam and other Brunei institutions.",
  eligibility: ["Citizen of an eligible country", "Age 18–25 (UG), up to 30–35 (PG)", "Good academic record"]
},
{
  id: "kaust-fellowship", name: "KAUST Fellowship", host: "SA", provider: "King Abdullah University of Science and Technology", type: "University", uni: "kaust",
  levels: ["Master", "PhD"], funding: "Full", value: "Full tuition, monthly living stipend, free on-campus housing, medical and dental coverage, and relocation support.",
  elig: "all", cycles: [{ open: "09-01", close: "01-15" }], url: "https://admissions.kaust.edu.sa/", profile: "research",
  summary: "Every admitted KAUST graduate student receives the full KAUST Fellowship.",
  eligibility: ["Admission to a KAUST master's or PhD program", "Strong STEM record", "English (TOEFL/IELTS) unless exempt"]
},
{
  id: "study-in-saudi", name: "Saudi Government Scholarships (Study in Saudi)", host: "SA", provider: "Saudi Ministry of Education via universities", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition, accommodation, monthly stipend, health care and annual return flights.",
  elig: { except: "SA" }, eligNote: "Apply via the Study in Saudi portal or directly to KSU, KAU, Islamic University of Madinah, KFUPM, Umm Al-Qura and others.",
  cycles: [{ open: "01-01", close: "05-31" }], url: "https://studyinsaudi.moe.gov.sa/", profile: "asiagov",
  summary: "Fully funded study at Saudi universities, including Islamic studies, Arabic, engineering and medicine.",
  eligibility: ["Non-Saudi citizen", "Age limits (often under 25 UG, 30–35 PG)", "Good academic record", "Not expelled from another Saudi university"]
},
{
  id: "mbzuai", name: "MBZUAI Full Scholarship", host: "AE", provider: "Mohamed bin Zayed University of Artificial Intelligence", type: "University", uni: "mbzuai",
  levels: ["Master", "PhD"], funding: "Full", value: "Full tuition, monthly stipend, housing, health insurance and travel.",
  elig: "all", cycles: [{ open: "09-01", close: "12-15" }], url: "https://mbzuai.ac.ae/study/admission-process/", profile: "research",
  summary: "All admitted MBZUAI graduate students in AI fields receive a full scholarship.",
  eligibility: ["Bachelor's/master's in CS, engineering, math or related field", "Strong GPA", "English test", "GRE optional for some programs"]
},
{
  id: "hbku", name: "Hamad Bin Khalifa University Scholarships", host: "QA", provider: "HBKU (Qatar Foundation)", type: "University",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition waiver plus stipend for selected graduate programs.",
  elig: "all", cycles: [{ open: "09-01", close: "02-01" }], url: "https://www.hbku.edu.qa/en/admissions", profile: "merit",
  summary: "Full and partial scholarships for HBKU master's and PhD programs.",
  eligibility: ["Admission to an HBKU program", "Strong academics"]
},
{
  id: "mandela-rhodes", name: "Mandela Rhodes Scholarship", host: "ZA", provider: "Mandela Rhodes Foundation", type: "Foundation",
  levels: ["Master"], funding: "Full", value: "Tuition, accommodation, living stipend, medical insurance and leadership development for a master's (or honours) at a South African university.",
  elig: { region: "Africa" }, eligNote: "Africans aged 19–29.", cycles: [{ open: "02-01", close: "04-15" }], url: "https://www.mandelarhodes.org/", profile: "elite",
  summary: "Leadership scholarship for young Africans to study at South African universities.",
  eligibility: ["African citizen", "Age 19–29", "Bachelor's degree with good grades", "Leadership, entrepreneurship, reconciliation and education values"]
},
{
  id: "amci", name: "Moroccan Government Scholarships (AMCI)", host: "MA", provider: "Moroccan Agency for International Cooperation", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Partial", value: "Tuition-free study at Moroccan public universities and a monthly allowance.",
  elig: { region: "Africa" }, eligNote: "Mostly African partner countries, plus others with bilateral agreements. Apply via your Ministry of Education.",
  cycles: [{ open: "05-01", close: "07-15" }], url: "https://www.amci.ma/", profile: "asiagov",
  summary: "Moroccan government scholarships for students from partner countries.",
  eligibility: ["Citizen of a partner country", "Nominated by your government", "French or Arabic for most programs"]
},
{
  id: "mexico-amexcid", name: "Mexican Government Scholarships (AMEXCID)", host: "MX", provider: "Mexican Agency for International Development Cooperation", type: "Government",
  levels: ["Master", "PhD", "Postdoc", "Short"], funding: "Full", value: "Monthly stipend, tuition exemption at participating institutions, health insurance and travel (some cases).",
  elig: { except: "MX" }, cycles: [], url: "https://www.gob.mx/amexcid/acciones-y-programas/becas-para-extranjeros", profile: "asiagov",
  summary: "Graduate and research scholarships at Mexican institutions for international students.",
  eligibility: ["Foreign national", "Admission to an eligible Mexican program", "Spanish proficiency for Spanish-taught programs"]
},
{
  id: "pec-g", name: "PEC-G / PEC-PG (Brazil)", host: "BR", provider: "Brazilian Ministries of Education and Foreign Affairs", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Partial", value: "Tuition-free at Brazilian public universities; PEC-PG includes a monthly stipend.",
  elig: "dev", eligNote: "Developing countries with educational agreements with Brazil (Africa, Latin America, Asia). Requires Celpe-Bras Portuguese certificate.",
  cycles: [], url: "https://www.gov.br/mre/pt-br", profile: "asiagov",
  summary: "Free undergraduate (PEC-G) and graduate (PEC-PG) study in Brazil for students from partner developing countries.",
  eligibility: ["Citizen of a partner country", "Celpe-Bras Portuguese certificate", "Financial means for living costs (PEC-G)"]
},
// ---- National / outbound programs (for citizens studying abroad or at home) ----
{
  id: "hec-overseas", name: "HEC Overseas Scholarships (Pakistan)", host: "PK", provider: "Higher Education Commission of Pakistan", type: "Government", outbound: true,
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, living allowance, airfare and health insurance for study abroad (in exchange for a service bond in Pakistan).",
  elig: { only: "PK" }, eligNote: "Pakistani citizens; calls are announced under different phases and country-specific programs (e.g. China, Hungary, France, UK partnerships).",
  cycles: [], url: "https://www.hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx", profile: "research",
  summary: "Pakistani government scholarships for MS/MPhil and PhD at foreign universities.",
  eligibility: ["Pakistani/AJK national", "Age limits (usually 35 for MS, 40 for PhD)", "HAT/GAT or HEC-specified test", "Bond to serve in Pakistan after study"],
  tests: "HEC usually requires the HAT (Higher Education Aptitude Test) or GRE/GAT General, with a minimum score (often 50–60%). A subject test may apply for PhD.",
  crack: ["Check the HEC website weekly; calls are short", "Prepare for HAT/GAT in advance", "Apply for admission abroad in parallel to strengthen your file"]
},
{
  id: "hec-needbased", name: "HEC Need-Based Scholarship (Pakistan)", host: "PK", provider: "HEC with USAID/Japan funding", type: "Government", outbound: true,
  levels: ["Bachelor", "Master"], funding: "Full", value: "Tuition and a stipend for students at participating Pakistani universities.",
  elig: { only: "PK" }, cycles: [], url: "https://www.hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx", profile: "need",
  summary: "Need-based support for talented low-income students at Pakistani universities. Apply through your university's financial aid office.",
  eligibility: ["Pakistani national", "Enrolled in a participating university", "Demonstrated financial need"]
},
{
  id: "peef", name: "PEEF Scholarships (Punjab Educational Endowment Fund)", host: "PK", provider: "Government of Punjab", type: "Government", outbound: true,
  levels: ["Bachelor", "Master"], funding: "Full", value: "Tuition and stipend for intermediate, bachelor's and master's students.",
  elig: { only: "PK" }, cycles: [], url: "https://www.peef.org.pk/", profile: "need",
  summary: "Merit-cum-need scholarships for talented students from low-income families in Punjab and other provinces' quotas.",
  eligibility: ["Domicile requirements", "Family income below threshold", "High marks in the previous exam"]
},
{
  id: "allama-iqbal", name: "Allama Muhammad Iqbal Scholarships for Afghan Students", host: "PK", provider: "HEC Pakistan", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition, accommodation and stipend at Pakistani universities.",
  elig: { only: "AF" }, cycles: [], url: "https://www.hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx", profile: "asiagov",
  summary: "Thousands of scholarships for Afghan students at Pakistani universities.",
  eligibility: ["Afghan national", "Completed previous level", "Passes HEC selection"]
},
{
  id: "inlaks", name: "Inlaks Shivdasani Foundation Scholarships", host: "IN", provider: "Inlaks Shivdasani Foundation", type: "Foundation", outbound: true,
  levels: ["Master", "PhD"], funding: "Full", value: "Up to $100,000 for tuition, living and travel at top universities in the US, UK and Europe.",
  elig: { only: "IN" }, eligNote: "Indian citizens under 30 living in India.", cycles: [{ open: "01-01", close: "04-15" }], url: "https://www.inlaksfoundation.org/scholarships/", profile: "elite",
  summary: "Scholarships for talented young Indians admitted to top foreign universities.",
  eligibility: ["Indian citizen resident in India", "Under 30", "Admission to a top-ranked foreign institution"]
},
{
  id: "tata", name: "J.N. Tata Endowment Loan Scholarship", host: "IN", provider: "J.N. Tata Endowment", type: "Foundation", outbound: true,
  levels: ["Master", "PhD"], funding: "Partial", value: "Loan scholarship of ₹1–10 lakh plus possible travel grant and gift scholarship.",
  elig: { only: "IN" }, cycles: [{ open: "01-01", close: "03-15" }], url: "https://www.jntataendowment.org/", profile: "merit",
  summary: "Long-standing loan scholarship for Indian graduates going abroad for higher studies.",
  eligibility: ["Indian national", "Graduate with good academic record", "Admission or application abroad"]
},
{
  id: "ptdf", name: "PTDF Overseas Scholarship Scheme (Nigeria)", host: "NG", provider: "Petroleum Technology Development Fund", type: "Government", outbound: true,
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, stipend, travel and insurance for study in the UK, Germany, France, Malaysia, China and others.",
  elig: { only: "NG" }, cycles: [], url: "https://ptdf.gov.ng/", profile: "research",
  summary: "Nigerian government scholarships for oil and gas related fields abroad.",
  eligibility: ["Nigerian citizen", "First-class or 2:1 degree in a relevant field", "Pass the PTDF test and interview"]
},
{
  id: "lpdp", name: "LPDP Scholarship (Indonesia)", host: "ID", provider: "Indonesia Endowment Fund for Education", type: "Government", outbound: true,
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, living allowance, travel, settlement, books and thesis costs at top universities in Indonesia and abroad.",
  elig: { only: "ID" }, cycles: [{ open: "01-01", close: "02-28" }, { open: "06-01", close: "07-31" }], url: "https://lpdp.kemenkeu.go.id/", profile: "leadership",
  summary: "Indonesia's flagship scholarship for its citizens to study at top universities worldwide.",
  eligibility: ["Indonesian citizen", "Age limits (35 master's / 40 PhD)", "English test and LoA from target university (or conditional)"]
},
{
  id: "bolashak", name: "Bolashak International Scholarship (Kazakhstan)", host: "KZ", provider: "Government of Kazakhstan", type: "Government", outbound: true,
  levels: ["Master", "PhD", "Short"], funding: "Full", value: "Tuition, living, travel and insurance at leading foreign universities; work obligation in Kazakhstan.",
  elig: { only: "KZ" }, cycles: [], url: "https://bolashak.gov.kz/", profile: "leadership",
  summary: "Kazakhstan's government program for study at top global universities.",
  eligibility: ["Kazakh citizen", "Admission to a university on the Bolashak list", "Work obligation after return"]
},
{
  id: "chile-anid", name: "ANID Becas Chile", host: "CL", provider: "National Agency for Research and Development (Chile)", type: "Government", outbound: true,
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, living allowance, travel and insurance for study abroad.",
  elig: { only: "CL" }, cycles: [], url: "https://anid.cl/", profile: "research",
  summary: "Chilean government scholarships for master's and doctoral study abroad.",
  eligibility: ["Chilean citizen or permanent resident", "Admission to a top-ranked foreign program", "Return obligation"]
},
{
  id: "saudi-kasp", name: "Custodian of the Two Holy Mosques Scholarship (Saudi Arabia)", host: "SA", provider: "Saudi Ministry of Education", type: "Government", outbound: true,
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition, stipend, travel and insurance for Saudi students at top universities abroad.",
  elig: { only: "SA" }, cycles: [], url: "https://www.moe.gov.sa/en/Pages/default.aspx", profile: "merit",
  summary: "Saudi Arabia's flagship outbound program for its citizens (Pathways to scholarships).",
  eligibility: ["Saudi citizen", "Admission to a university on the approved list", "Field in a priority area"]
}
]);
