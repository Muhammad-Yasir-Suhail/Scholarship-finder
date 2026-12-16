// Scholarships part 1: Europe, UK, multi-country.
// elig: "all" | "dev" (developing countries) | "cw-dev" (Commonwealth developing) |
//       {only:"CODES"} | {except:"CODES"} | {region:"Africa"}
// cycles: typical yearly windows [{open:"MM-DD", close:"MM-DD"}]; empty = varies/rolling.
window.SCHOLARSHIPS = (window.SCHOLARSHIPS || []).concat([
{
  id: "chevening", name: "Chevening Scholarships", host: "GB", provider: "UK Foreign, Commonwealth & Development Office", type: "Government",
  levels: ["Master"], funding: "Full", value: "Full tuition, monthly living stipend, return flights, visa costs and arrival/departure allowances for a one-year master's.",
  elig: { except: "US CA AU NZ IE AT BE BG HR CY CZ DK EE FI FR DE GR HU IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH JP KR SG" }, eligNote: "Open to citizens of about 160 Chevening-eligible countries. Check the official list.",
  cycles: [{ open: "08-05", close: "10-07" }], url: "https://www.chevening.org/scholarships/", profile: "leadership",
  summary: "The UK government's flagship global scholarship for future leaders: a fully funded one-year master's at any UK university.",
  eligibility: ["Citizen of a Chevening-eligible country", "Return to your home country for at least 2 years after the award", "Undergraduate degree that enables entry to a UK postgraduate course", "At least 2 years (2,800 hours) of work experience", "Apply to 3 different eligible UK master's courses and hold an unconditional offer by the July deadline"],
  extraDocs: ["Four essays (max 500 words each): Leadership & Influence, Networking, Studying in the UK, Career Plan"],
  process: ["Applications open early August on the Chevening portal", "Choose 3 UK courses and write 4 essays", "Submit before the deadline (now early October)", "Eligibility and reader screening (Oct–Jan)", "Interviews at the British embassy/high commission (Feb–Apr)", "Conditional offers in June; secure unconditional university offer and English (if needed) by mid-July", "Study begins September/October"],
  iq: ["Why did you choose these three courses?", "How will you use the Chevening network?", "What policy change would you make in your country?"],
  crack: ["Essays are scored separately; every essay must show a different strength", "Your career plan must be specific: name the job, the organisation, and the change you'll make", "The 2-year return condition is serious: show your future is at home"]
},
{
  id: "csc-masters", name: "Commonwealth Master's Scholarships", host: "GB", provider: "Commonwealth Scholarship Commission (CSC)", type: "Government",
  levels: ["Master"], funding: "Full", value: "Tuition, airfare, monthly stipend, thesis grant, warm clothing allowance and other allowances.",
  elig: "cw-dev", eligNote: "For citizens of low and middle income Commonwealth countries. You must apply through your national nominating agency (e.g. HEC in Pakistan).",
  cycles: [{ open: "09-01", close: "10-15" }], url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/", profile: "leadership",
  summary: "Fully funded master's study in the UK for talented people from developing Commonwealth countries, focused on development impact.",
  eligibility: ["Citizen/permanent resident of an eligible Commonwealth country", "First-class or upper second-class (2:1) honours, or second-class plus a relevant postgraduate qualification", "Unable to afford UK study without the scholarship", "Nominated by your national nominating agency"],
  process: ["Apply first to your national nominating agency (each has its own deadline)", "Agency shortlists and nominates candidates to the CSC", "Complete the CSC online application with development-impact statements", "CSC selection panel review", "Results announced around spring–summer", "Arrange university admission and visa"],
  crack: ["The 'development impact' statement is central; link your study to the UN SDGs and your country's priorities", "Check your nominating agency's earlier internal deadline"]
},
{
  id: "csc-phd", name: "Commonwealth PhD Scholarships", host: "GB", provider: "Commonwealth Scholarship Commission (CSC)", type: "Government",
  levels: ["PhD"], funding: "Full", value: "Tuition, airfare, stipend, fieldwork and thesis allowances for up to 3.5 years.",
  elig: "cw-dev", eligNote: "Low and middle income Commonwealth countries, via national nominating agencies or selected universities.",
  cycles: [{ open: "09-01", close: "10-15" }], url: "https://cscuk.fcdo.gov.uk/scholarships/", profile: "research",
  summary: "Fully funded PhD study at a UK university for researchers from developing Commonwealth countries.",
  eligibility: ["Citizen of an eligible Commonwealth country", "Master's degree (or first-class bachelor's)", "Research proposal aligned with development themes", "Nominated by an eligible agency"],
  crack: ["Get a UK supervisor's support before applying", "Frame your research around a development theme (health, governance, climate, etc.)"]
},
{
  id: "csc-shared", name: "Commonwealth Shared Scholarships", host: "GB", provider: "CSC with UK universities", type: "Government",
  levels: ["Master"], funding: "Full", value: "Tuition, airfare, living stipend and allowances for selected one-year master's courses.",
  elig: "cw-dev", eligNote: "Least developed and lower-middle-income Commonwealth countries; candidates apply through the participating UK university.",
  cycles: [{ open: "10-01", close: "12-08" }], url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships/", profile: "leadership",
  summary: "Co-funded by the UK government and UK universities for students from developing Commonwealth countries who cannot afford UK study.",
  eligibility: ["Citizen of an eligible developing Commonwealth country", "Living in a developing Commonwealth country at application", "Upper second-class honours (2:1) or equivalent", "Not studied or worked for 1+ year in a high-income country"]
},
{
  id: "marshall", name: "Marshall Scholarships", host: "GB", provider: "Marshall Aid Commemoration Commission", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "Tuition, living stipend, fares and thesis/research grants for 1–3 years at any UK university.",
  elig: { only: "US" }, cycles: [{ open: "05-01", close: "09-24" }], url: "https://www.marshallscholarship.org/", profile: "elite",
  summary: "Up to 50 American graduates per year study at any UK institution.",
  eligibility: ["US citizen", "Bachelor's degree within the last 3 years", "GPA 3.7+", "University endorsement"]
},
{
  id: "rhodes", name: "Rhodes Scholarship", host: "GB", provider: "Rhodes Trust (University of Oxford)", type: "Foundation", uni: "oxford",
  levels: ["Master", "PhD"], funding: "Full", value: "All university fees, an annual stipend, health insurance and flights for 2–3 years at Oxford.",
  elig: "all", eligNote: "Over 20 country constituencies (including Pakistan, India, Bangladesh, Nigeria, Kenya, US, Canada) plus a Global Scholarship for all other countries.",
  cycles: [{ open: "06-01", close: "10-01" }], url: "https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/", profile: "elite",
  summary: "The world's oldest international graduate scholarship, for exceptional young leaders to study at Oxford.",
  eligibility: ["Age roughly 18–24/27 depending on constituency", "Outstanding academic record (first-class or equivalent)", "Proven character, leadership and commitment to service", "Meets Oxford course entry requirements"],
  iq: ["What would you change about your country's education system?", "Is there a moral duty to help strangers?"],
  crack: ["Constituency deadlines differ (some in July, some in October); check yours", "The Global Rhodes Scholarship covers countries without their own constituency"]
},
{
  id: "gates-cambridge", name: "Gates Cambridge Scholarship", host: "GB", provider: "Gates Cambridge Trust (University of Cambridge)", type: "Foundation", uni: "cambridge",
  levels: ["Master", "PhD"], funding: "Full", value: "University composition fee, maintenance allowance (about £21,000/year), one economy airfare, inbound visa costs and discretionary funds.",
  elig: { except: "GB" }, cycles: [{ open: "09-01", close: "12-03" }], url: "https://www.gatescambridge.org/", profile: "elite",
  summary: "Around 80 full-cost scholarships a year for outstanding non-UK applicants to any full-time postgraduate degree at Cambridge.",
  eligibility: ["Not a UK citizen", "Applying for a full-time postgraduate degree at Cambridge", "Outstanding intellectual ability, leadership potential and commitment to improving others' lives", "Good fit between your qualifications and the course"],
  process: ["Apply for a Cambridge course and tick the Gates box in the same application", "US applicants: October deadline; others: early December or January depending on course", "Department ranking and shortlisting", "Interviews (Feb–Mar)", "Awards announced Feb–Apr"],
  crack: ["Your Gates statement must show 'commitment to improving the lives of others' with concrete examples", "Departmental support matters; apply by the early course deadline"]
},
{
  id: "clarendon", name: "Clarendon Scholarships", host: "GB", provider: "University of Oxford", type: "University", uni: "oxford",
  levels: ["Master", "PhD"], funding: "Full", value: "Course fees and a generous living grant (at least the UKRI rate, about £20,780/year) for the full course.",
  elig: "all", cycles: [{ open: "09-01", close: "01-10" }], url: "https://www.ox.ac.uk/clarendon", profile: "merit",
  summary: "About 140 new fully funded scholarships per year for graduate study at Oxford. No separate application needed.",
  eligibility: ["Any nationality", "Apply for a graduate course by the December or January deadline", "Academic excellence and potential"],
  crack: ["Apply by the course's December deadline if possible; it is considered first", "Write an outstanding research statement; selection is purely academic"]
},
{
  id: "reach-oxford", name: "Reach Oxford Scholarship", host: "GB", provider: "University of Oxford", type: "University", uni: "oxford",
  levels: ["Bachelor"], funding: "Full", value: "Course fees, annual grant for living costs, and one return airfare per year.",
  elig: "dev", eligNote: "Students from low-income countries who cannot study in their own country for political or financial reasons.",
  cycles: [{ open: "11-01", close: "02-10" }], url: "https://www.ox.ac.uk/admissions/undergraduate/fees-and-funding/oxford-support/reach-oxford-scholarship", profile: "undergrad",
  summary: "Full undergraduate scholarships at Oxford for students from low-income countries.",
  eligibility: ["Citizen of an eligible low-income country", "Offer of an undergraduate place at Oxford", "Unable to study in your home country", "Intend to return home after graduation"]
},
{
  id: "felix", name: "Felix Scholarships", host: "GB", provider: "Felix Trust", type: "Foundation",
  levels: ["Master", "PhD"], funding: "Full", value: "Full fees and living costs at Oxford, SOAS or Reading.",
  elig: "dev", eligNote: "Mainly Indian nationals and nationals of other developing countries; no prior UK degree.",
  cycles: [{ open: "11-01", close: "01-31" }], url: "https://www.felixscholarship.org/", profile: "merit",
  summary: "Full scholarships for outstanding students from developing countries at the universities of Oxford, Reading and SOAS.",
  eligibility: ["Citizen of an eligible developing country (especially India)", "First-class bachelor's degree", "Offer of admission", "Financial need; usually under 30"]
},
{
  id: "great", name: "GREAT Scholarships", host: "GB", provider: "British Council & UK universities", type: "Government",
  levels: ["Master"], funding: "Partial", value: "At least £10,000 toward tuition fees for a one-year taught master's.",
  elig: { only: "BD CN EG GH IN ID KE MY MX NG PK TH TR VN" }, eligNote: "Specific countries each year; offers depend on participating universities.",
  cycles: [{ open: "10-01", close: "05-31" }], url: "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships", profile: "merit",
  summary: "Tuition scholarships for one-year master's study in the UK, co-funded by the British Council and UK universities.",
  eligibility: ["Citizen of an eligible country", "Undergraduate degree", "Meets English requirement", "Applies through the participating university"]
},
{
  id: "daad-epos", name: "DAAD Development-Related Postgraduate Courses (EPOS)", host: "DE", provider: "DAAD", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "About €992 per month (master's) or €1,300 (PhD), health insurance, travel allowance, and study and research subsidies.",
  elig: "dev", eligNote: "Professionals from developing countries with 2+ years of relevant work experience.",
  cycles: [{ open: "07-01", close: "10-31" }], url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/", profile: "development",
  summary: "Fully funded master's/PhD in German development-related programs (engineering, economics, health, environment, public policy).",
  eligibility: ["Citizen of a developing country (DAC list)", "Bachelor's degree (usually 4 years) with above-average grades", "At least 2 years of professional experience", "Degree completed no more than 6 years ago"],
  extraDocs: ["DAAD application form", "Motivation letter signed with date", "Employer's certificate of employment"],
  process: ["Choose up to 3 programs from the EPOS list", "Apply directly to the universities by each program's deadline (Aug–Oct)", "Universities preselect and forward candidates to DAAD", "DAAD selection committee", "Results around March–April", "Language course in Germany (for some) and study from October"],
  iq: ["How does your work experience relate to this program?", "How will you apply the knowledge back home?"],
  crack: ["Work experience must clearly relate to the program", "Write a motivation letter for each program, focused on the development impact"]
},
{
  id: "daad-research", name: "DAAD Research Grants (Doctoral Programmes)", host: "DE", provider: "DAAD", type: "Government",
  levels: ["PhD"], funding: "Full", value: "€1,300 per month, health insurance, travel allowance and research allowance for up to 4 years.",
  elig: { except: "DE" }, eligNote: "Deadlines vary by country (often Oct–Nov).",
  cycles: [{ open: "07-01", close: "10-31" }], url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/", profile: "research",
  summary: "Funding for a full doctorate or a research stay in Germany.",
  eligibility: ["Master's degree completed within the last 6 years", "Letter of supervision from a German professor", "Detailed research proposal"]
},
{
  id: "helmut-schmidt", name: "DAAD Helmut-Schmidt-Programme (Public Policy & Good Governance)", host: "DE", provider: "DAAD", type: "Government",
  levels: ["Master"], funding: "Full", value: "€992 per month, tuition, travel, health insurance and a 6-month German course.",
  elig: "dev", eligNote: "Selected developing countries (including Pakistan, Bangladesh, India, Nigeria, Kenya and more).",
  cycles: [{ open: "06-01", close: "07-31" }], url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/", profile: "leadership",
  summary: "Master's scholarships in public policy, law, economics and governance for future leaders from developing countries.",
  eligibility: ["Citizen of an eligible country", "Bachelor's degree in law, economics, political science or related field", "Leadership potential and social engagement"]
},
{
  id: "deutschlandstipendium", name: "Deutschlandstipendium", host: "DE", provider: "Federal government & private sponsors via universities", type: "Government",
  levels: ["Bachelor", "Master"], funding: "Partial", value: "€300 per month for at least two semesters.",
  elig: "all", cycles: [{ open: "05-01", close: "08-31" }], url: "https://www.deutschlandstipendium.de/", profile: "merit",
  summary: "Merit-based monthly stipend at almost every German university, open to international students.",
  eligibility: ["Enrolled or admitted at a participating German university", "Excellent academic record", "Social engagement or overcoming personal obstacles is valued"]
},
{
  id: "boell", name: "Heinrich Böll Foundation Scholarships", host: "DE", provider: "Heinrich Böll Stiftung", type: "Foundation",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "€992 per month (bachelor's/master's), €1,450 per month (PhD), plus allowances.",
  elig: "all", eligNote: "International students already enrolled or admitted at a German university.",
  cycles: [{ open: "01-15", close: "03-01" }, { open: "07-15", close: "09-01" }], url: "https://www.boell.de/en/scholarships", profile: "leadership",
  summary: "Scholarships for students with strong grades and engagement in green politics, ecology, democracy or human rights.",
  eligibility: ["Enrolled at a German university", "Very good academic results", "Political and social engagement aligned with the foundation's values"]
},
{
  id: "kas", name: "Konrad-Adenauer-Stiftung Scholarships", host: "DE", provider: "Konrad-Adenauer-Stiftung", type: "Foundation",
  levels: ["Master", "PhD"], funding: "Full", value: "€992–€1,450 per month plus allowances.",
  elig: "all", cycles: [{ open: "06-01", close: "07-15" }, { open: "12-01", close: "01-15" }], url: "https://www.kas.de/en/web/begabtenfoerderung-und-kultur", profile: "leadership",
  summary: "For international graduate students with strong grades and social or political engagement.",
  eligibility: ["Admission to a German university", "Above-average grades", "Social and political commitment", "German language knowledge preferred"]
},
{
  id: "eiffel", name: "Eiffel Excellence Scholarship", host: "FR", provider: "French Ministry for Europe & Foreign Affairs / Campus France", type: "Government",
  levels: ["Master", "PhD"], funding: "Full", value: "About €1,181 per month (master's) or €1,800 (PhD co-supervision), plus travel, insurance and cultural activities. Tuition is not covered.",
  elig: { except: "FR" }, eligNote: "Under 30 (master's) or 35 (PhD). Applications are submitted by the French institution, not the student.",
  cycles: [{ open: "10-01", close: "01-08" }], url: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence", profile: "merit",
  summary: "France's flagship government scholarship for top international master's and PhD students.",
  eligibility: ["Foreign national", "Applying to an eligible French higher education institution", "Master's: under 30; PhD: under 35", "Fields: engineering, science, law, economics, management, political science"],
  process: ["Apply to a French master's/PhD program", "Ask the institution to nominate you for Eiffel (internal deadline Nov–Dec)", "Institution submits the dossier to Campus France by early January", "Results in late March"],
  crack: ["Contact the international office early; each institution nominates only its best candidates", "Excellent grades and a clear career project are decisive"]
},
{
  id: "holland", name: "Holland Scholarship", host: "NL", provider: "Dutch Ministry of Education & Dutch universities", type: "Government",
  levels: ["Bachelor", "Master"], funding: "Partial", value: "€5,000 one-time in the first year.",
  elig: { except: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH" }, eligNote: "Non-EEA students who have not previously studied in the Netherlands.",
  cycles: [{ open: "11-01", close: "02-01" }, { open: "02-02", close: "05-01" }], url: "https://www.studyinnl.org/finances/holland-scholarship", profile: "merit",
  summary: "One-off €5,000 grant for international students at participating Dutch universities.",
  eligibility: ["Non-EEA nationality", "First-time student in the Netherlands", "Meets the university's admission requirements"]
},
{
  id: "erasmus-mundus", name: "Erasmus Mundus Joint Master's Scholarships", host: "EU", provider: "European Union (Erasmus+)", type: "Government",
  levels: ["Master"], funding: "Full", value: "Full participation costs (tuition), travel and installation, and about €1,400 per month for 1–2 years.",
  elig: "all", cycles: [{ open: "10-01", close: "02-15" }], url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en", profile: "erasmus",
  summary: "Over 200 joint master's programs run by university consortia in 2–4 European countries. Each program awards its own scholarships.",
  eligibility: ["Bachelor's degree (or final year)", "Any nationality", "Meets the specific program's academic and English requirements", "Not previously held an Erasmus Mundus scholarship"],
  crack: ["Use the official catalogue to filter by field", "Many programs close in January; some as early as October"]
},
{
  id: "msca-dn", name: "Marie Skłodowska-Curie Doctoral Networks", host: "EU", provider: "European Commission (Horizon Europe)", type: "Government",
  levels: ["PhD"], funding: "Full", value: "Salaried PhD position (gross ~€3,400/month adjusted by country, plus mobility and family allowances).",
  elig: "all", eligNote: "Mobility rule: you must not have lived in the host country for more than 12 of the last 36 months.",
  cycles: [], url: "https://marie-sklodowska-curie-actions.ec.europa.eu/jobs", profile: "research",
  summary: "Thousands of paid doctoral positions across Europe, advertised year-round on the MSCA and EURAXESS job portals.",
  eligibility: ["Master's degree (or equivalent)", "No PhD already", "Meets the mobility rule"],
  crack: ["Check EURAXESS weekly; positions open throughout the year", "Tailor your cover letter to the specific network's project"]
},
{
  id: "sisgp", name: "Swedish Institute Scholarships for Global Professionals (SISGP)", host: "SE", provider: "Swedish Institute", type: "Government",
  levels: ["Master"], funding: "Full", value: "Tuition, SEK 12,000 per month living allowance, travel grant and insurance.",
  elig: "dev", eligNote: "About 40 eligible countries (list updated yearly). Requires 3,000 hours of work experience and leadership experience.",
  cycles: [{ open: "02-10", close: "02-26" }], url: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/", profile: "leadership",
  summary: "Full master's scholarships in Sweden for professionals from selected countries who will contribute to sustainable development.",
  eligibility: ["Citizen of an SISGP-eligible country", "At least 3,000 hours of work experience", "Demonstrated leadership", "Apply for a master's via universityadmissions.se by mid-January", "Not previously lived in Sweden for more than 6 months"],
  process: ["Apply for up to 4 master's programs on universityadmissions.se (Oct–Jan 15)", "Submit the SI scholarship application in February", "Upload CV, motivation letter, 2 reference letters (work and leadership)", "Results announced in April after admission results"],
  crack: ["The two references must specifically speak about leadership and work", "Connect your goals to the UN 2030 Agenda"]
},
{
  id: "swiss-gov", name: "Swiss Government Excellence Scholarships", host: "CH", provider: "Swiss Confederation (FCS)", type: "Government",
  levels: ["PhD", "Postdoc"], funding: "Full", value: "CHF 1,920 per month, tuition exemption, health insurance, housing allowance and travel.",
  elig: { except: "CH" }, eligNote: "Over 180 countries. Deadlines are set by each country's Swiss embassy (Aug–Dec).",
  cycles: [{ open: "08-01", close: "12-01" }], url: "https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html", profile: "research",
  summary: "Research scholarships for doctoral and postdoctoral researchers at Swiss universities and ETH domain institutions.",
  eligibility: ["Master's degree (for PhD) or PhD (for postdoc)", "Supervisor at a Swiss university who agrees to supervise", "Research proposal", "Born after a certain date (age limit about 35)"]
},
{
  id: "maeci", name: "Italian Government Scholarships (MAECI – Study in Italy)", host: "IT", provider: "Italian Ministry of Foreign Affairs", type: "Government",
  levels: ["Master", "PhD", "Short"], funding: "Partial", value: "€900 per month for 6, 9 or 12 months (renewable). Tuition exemption at many universities, plus health insurance.",
  elig: { except: "IT" }, eligNote: "Foreign citizens and Italians living abroad. Under 28 for master's, 30 for PhD.",
  cycles: [{ open: "02-15", close: "05-09" }], url: "https://studyinitaly.esteri.it/", profile: "merit",
  summary: "Italian government grants for master's, PhD, research and Italian language programs.",
  eligibility: ["Foreign citizen", "Enrolled or applying to an Italian program", "Age limits by level"]
},
{
  id: "italy-dsu", name: "Italy Regional DSU Scholarships (DiSCo, ER.GO, EDiSU, DSU Toscana…)", host: "IT", provider: "Italian regional right-to-study agencies", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition waiver, €5,000–€8,000 per year in cash, free or discounted meals and often free accommodation.",
  elig: "all", eligNote: "Need-based: your family income and assets must be below set thresholds (ISEE/ISPE). International students qualify with translated/legalised income documents.",
  cycles: [{ open: "07-01", close: "09-01" }], url: "https://studyinitaly.esteri.it/", profile: "need",
  summary: "Italy's most important scholarship for international students: need-based regional aid that can cover nearly all costs at public universities.",
  eligibility: ["Admitted/enrolled at a public university in that region", "Family income and assets below the threshold", "For renewals: earn the minimum ECTS credits each year"],
  extraDocs: ["Family income certificate for the previous year, translated and legalised by the Italian embassy", "Family composition certificate", "Property/asset certificate", "Codice fiscale (Italian tax code)"],
  process: ["Get admission to an Italian public university (Jan–May)", "Collect family income and property documents and legalise them (Apr–Jul)", "Apply on the regional agency portal (DiSCo for Lazio, ER.GO for Emilia-Romagna, EDiSU for Piedmont, etc.)", "Provisional rankings (Sep–Oct)", "Final rankings, accommodation offer and first instalment (Dec–Jan)"],
  crack: ["Start document legalisation early; it is the main reason students miss out", "Each region has its own deadline and rules; read the 'bando' carefully", "Pass the minimum credits to receive the second instalment and renew"]
},
{
  id: "stipendium-hungaricum", name: "Stipendium Hungaricum", host: "HU", provider: "Tempus Public Foundation (Hungarian Government)", type: "Government",
  levels: ["Bachelor", "Master", "PhD", "Short"], funding: "Full", value: "Tuition waiver, monthly stipend (HUF 43,700 for bachelor's/master's; HUF 140,000–180,000 for PhD), housing contribution of HUF 40,000/month or a dormitory place, and health insurance.",
  elig: { only: "AF DZ AO AZ BA BR KH CL CN CO EC EG ET GE GH IN ID IR IQ IL JO KZ KE KG LA LB MN MA MZ MM NA NP NG PK PS PE PH RU RS SA ZA LK SY TJ TN TR TM UA UZ VN YE ZM AR BI BJ BO CV CU KR MX MK ME XK MD TH UG" }, eligNote: "Citizens of partner countries; you also need a nomination from your country's sending partner (e.g. HEC in Pakistan).",
  cycles: [{ open: "11-01", close: "01-15" }], url: "https://stipendiumhungaricum.hu/", profile: "asiagov",
  summary: "Hungary's main government scholarship for students from 90+ partner countries at Hungarian universities.",
  eligibility: ["Citizen of a partner country", "Nomination from the home country's sending partner", "Meets the university's academic and language requirements", "Not already a Hungarian citizen"],
  process: ["Choose up to 2 programs on the SH portal", "Submit the online application with documents by mid-January", "Also apply to your sending partner by its own deadline", "Universities hold entrance exams/interviews (Feb–Apr)", "Sending partner nominates; final results May–June"],
  tests: "Universities run their own entrance exams or interviews, often online (subject knowledge, English). Medical programs have biology/chemistry exams.",
  iq: ["Why Hungary?", "Explain a key concept from your bachelor's thesis.", "How will this program help your career at home?"],
  crack: ["Prepare for the university's entrance exam; it often decides ranking", "Choose a program that matches your previous degree closely"]
},
{
  id: "turkiye-burslari", name: "Türkiye Scholarships (Türkiye Bursları)", host: "TR", provider: "Presidency for Turks Abroad and Related Communities (YTB)", type: "Government",
  levels: ["Bachelor", "Master", "PhD", "Short"], funding: "Full", value: "Tuition, monthly stipend, accommodation, health insurance, one return flight and a 1-year Turkish language course.",
  elig: { except: "TR" }, eligNote: "Age limits: under 21 (bachelor's), under 30 (master's), under 35 (PhD). Minimum grades of 70–90% depending on level and field.",
  cycles: [{ open: "01-10", close: "02-20" }], url: "https://www.turkiyeburslari.gov.tr/", profile: "asiagov",
  summary: "Fully funded study in Türkiye at all levels, with Turkish language training and a strong cultural program.",
  eligibility: ["Non-Turkish citizen", "Age limits by level", "Minimum academic average (70% bachelor's/master's/PhD; 90% for medicine)", "Not currently enrolled at a Turkish university at the same level"],
  process: ["Apply online on the Türkiye Scholarships portal (Jan–Feb); choose up to 12 programs", "Document evaluation", "Interviews in your country or online (Mar–May)", "Placement at a university and announcement (Jul–Aug)", "Turkish language year (TÖMER), then degree"],
  iq: ["What do you know about Türkiye?", "Why did you choose these universities?", "How will you contribute to Türkiye–your country relations?", "Explain your research topic."],
  crack: ["The motivation letter and research proposal (graduate) are critical", "Choose programs where you strongly fit the requirements", "Show cultural interest in Türkiye in the interview"]
},
{
  id: "romania-gov", name: "Romanian Government Scholarships for Non-EU Citizens", host: "RO", provider: "Romanian Ministry of Foreign Affairs", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition waiver, free accommodation in dorms, and a monthly stipend (€65–€75).",
  elig: { except: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO" }, cycles: [{ open: "01-15", close: "03-15" }], url: "https://www.studyinromania.gov.ro/", profile: "asiagov",
  summary: "Free tuition, housing and a small stipend in Romania, with a preparatory year of Romanian language.",
  eligibility: ["Non-EU citizen", "Age limits (35 bachelor's/master's, 45 PhD)", "Completed previous level of education"]
},
{
  id: "czech-gov", name: "Czech Government Scholarships for Developing Countries", host: "CZ", provider: "Czech Ministry of Education", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "Tuition-free study in Czech, monthly stipend (CZK 14,000–15,000) and a Czech language year.",
  elig: { only: "AF AM BA ET GE KH MD MN PS RS ZM UA ZW" }, eligNote: "Selected developing countries (list changes yearly).",
  cycles: [{ open: "07-01", close: "09-30" }], url: "https://www.msmt.cz/", profile: "asiagov",
  summary: "Full scholarships for students from selected developing countries to study in Czech at Czech public universities.",
  eligibility: ["Citizen of an eligible country", "Completed previous level", "Willing to learn Czech for one year"]
},
{
  id: "goi-ies", name: "Government of Ireland International Education Scholarships (GOI-IES)", host: "IE", provider: "Higher Education Authority (Ireland)", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Full", value: "€10,000 stipend plus a full tuition waiver for one year.",
  elig: { except: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO" }, cycles: [{ open: "01-10", close: "03-20" }], url: "https://hea.ie/policy/internationalisation/goi-ies/", profile: "leadership",
  summary: "About 60 one-year scholarships for top non-EU students admitted to Irish universities.",
  eligibility: ["Non-EU/EEA citizen", "Offer from an eligible Irish institution", "Excellent academic record and leadership potential"]
},
{
  id: "ireland-fellows", name: "Ireland Fellows Programme", host: "IE", provider: "Irish Aid (Department of Foreign Affairs)", type: "Government",
  levels: ["Master"], funding: "Full", value: "Tuition, flights, accommodation and living allowance for a one-year master's.",
  elig: { only: "ET KE MW MZ RW SL TZ UG ZM ZW ZA VN PS LS GH NG SD" }, eligNote: "Selected countries in Africa, Asia and the Middle East. Applicants typically need 3 years of relevant work experience.",
  cycles: [{ open: "08-15", close: "10-31" }], url: "https://www.irishaidfellowships.ie/", profile: "leadership",
  summary: "Fully funded one-year master's in Ireland for professionals from partner countries.",
  eligibility: ["Citizen and resident of an eligible country", "At least 3 years of work experience", "Return home after study"]
},
{
  id: "vlir-uos", name: "VLIR-UOS Scholarships (International Master's)", host: "BE", provider: "VLIR-UOS (Flemish universities)", type: "Government",
  levels: ["Master", "Short"], funding: "Full", value: "Tuition, travel, accommodation, living allowance and insurance.",
  elig: "dev", eligNote: "Nationals of 31 VLIR-UOS eligible countries (Africa, Asia, Latin America), living in their home country.",
  cycles: [{ open: "10-01", close: "02-01" }], url: "https://www.vliruos.be/en/scholarships", profile: "development",
  summary: "Fully funded master's and training programs at Flemish universities (Ghent, KU Leuven, Antwerp, VUB, Hasselt) in development fields.",
  eligibility: ["Citizen of an eligible country", "Relevant bachelor's degree and work experience", "Applies to an eligible program"]
},
{
  id: "master-mind", name: "Master Mind Scholarships (Flanders)", host: "BE", provider: "Flemish Government", type: "Government",
  levels: ["Master"], funding: "Partial", value: "Up to €8,400 per year plus reduced tuition (about €1,000).",
  elig: "all", cycles: [{ open: "01-01", close: "03-01" }], url: "https://www.studyinflanders.be/scholarships/master-mind-scholarships", profile: "merit",
  summary: "Merit scholarships for outstanding international students at Flemish universities.",
  eligibility: ["Any nationality", "Applying to a master's at a Flemish university", "Excellent academic results"]
},
{
  id: "ernst-mach", name: "Ernst Mach Grants", host: "AT", provider: "OeAD (Austria)", type: "Government",
  levels: ["PhD", "Postdoc", "Short"], funding: "Partial", value: "€1,150–€1,300 per month for 1–9 months.",
  elig: "all", cycles: [{ open: "01-01", close: "03-01" }], url: "https://oead.at/en/to-austria/grants-and-scholarships", profile: "research",
  summary: "Research stays in Austria for doctoral and postdoctoral researchers.",
  eligibility: ["Supervisor confirmation from an Austrian institution", "Research proposal"]
},
{
  id: "danish-gov", name: "Danish Government Scholarships", host: "DK", provider: "Danish Ministry of Higher Education via universities", type: "Government",
  levels: ["Bachelor", "Master"], funding: "Full", value: "Full or partial tuition waiver and a living grant.",
  elig: { except: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH" }, cycles: [{ open: "12-01", close: "03-15" }], url: "https://studyindenmark.dk/", profile: "merit",
  summary: "Tuition waivers and grants for highly qualified non-EU students, awarded through each Danish university.",
  eligibility: ["Non-EU/EEA citizen", "Admitted to a full-time program", "Outstanding academic record"]
},
{
  id: "finland-gov", name: "Finland Scholarship (Government Pilot)", host: "FI", provider: "Finnish Ministry of Education via universities", type: "Government",
  levels: ["Bachelor", "Master"], funding: "Full", value: "100% tuition waiver plus a €5,000 relocation grant in the first year.",
  elig: { except: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH" }, cycles: [{ open: "12-01", close: "01-20" }], url: "https://www.studyinfinland.fi/scholarships", profile: "merit",
  summary: "Full tuition plus relocation support for top non-EU students, selected by Finnish universities at admission.",
  eligibility: ["Non-EU/EEA citizen", "Admitted to a degree program that charges tuition", "Top academic performance"]
},
{
  id: "fundacion-carolina", name: "Fundación Carolina Scholarships", host: "ES", provider: "Fundación Carolina", type: "Foundation",
  levels: ["Master", "PhD", "Short"], funding: "Full", value: "Tuition, travel, accommodation and maintenance for master's, doctoral and postdoctoral programs in Spain.",
  elig: { only: "AR BO BR CL CO CR CU DO EC SV GT HN MX NI PA PY PE UY VE PT" }, eligNote: "Mainly Ibero-American citizens.",
  cycles: [{ open: "01-15", close: "03-15" }], url: "https://www.fundacioncarolina.es/", profile: "merit",
  summary: "Spain's main scholarship for Latin Americans in graduate programs at Spanish institutions.",
  eligibility: ["Citizen of an eligible Latin American country", "Bachelor's degree", "Meets program requirements"]
},
{
  id: "russia-quota", name: "Russian Government Scholarship (State Quota)", host: "RU", provider: "Government of the Russian Federation", type: "Government",
  levels: ["Bachelor", "Master", "PhD"], funding: "Partial", value: "Tuition-free study, dormitory place and a small monthly stipend; preparatory Russian language year included.",
  elig: { except: "RU" }, cycles: [{ open: "11-01", close: "01-15" }], url: "https://education-in-russia.com/", profile: "asiagov",
  summary: "State-funded places at Russian universities for international students, with a preparatory language year.",
  eligibility: ["Foreign citizen", "Completed previous level", "Passes Russian Houses / embassy selection"],
  crack: ["Check your own government's travel advisories and sanctions-related banking issues before applying"]
},
{
  id: "jjwbgsp", name: "Joint Japan/World Bank Graduate Scholarship (JJ/WBGSP)", host: "MULTI", provider: "World Bank & Government of Japan", type: "Multilateral",
  levels: ["Master"], funding: "Full", value: "Tuition, round-trip airfare, monthly living stipend and health insurance.",
  elig: "dev", eligNote: "Nationals of World Bank developing member countries with 3+ years of development work experience.",
  cycles: [{ open: "03-01", close: "05-15" }], url: "https://www.worldbank.org/en/programs/scholarships", profile: "development",
  summary: "Full master's scholarships in development-related fields at preferred programs in the US, Europe, Japan and Africa.",
  eligibility: ["Citizen of a developing World Bank member country", "Bachelor's degree", "3+ years of paid development-related work experience after bachelor's", "Admitted to an eligible preferred or partner program", "Not an Executive Director/staff relative of the World Bank"],
  crack: ["Detailed, development-focused essays are scored heavily", "Work experience must be full-time, development related and recent"]
},
{
  id: "isdb", name: "IsDB Scholarship Programme", host: "MULTI", provider: "Islamic Development Bank", type: "Multilateral",
  levels: ["Bachelor", "Master", "PhD", "Postdoc"], funding: "Full", value: "Tuition, living allowance, travel and insurance.",
  elig: { only: "AF AL DZ AZ BH BD BJ BN BF CM TD KM CI DJ EG GA GM GN GW GY ID IR IQ JO KZ KW KG LB LY MY MV ML MR MA MZ NE NG OM PK PS QA SA SN SL SO SD SR SY TJ TG TN TR TM UG AE UZ YE" }, eligNote: "IsDB member countries, plus Muslim communities in non-member countries (bachelor's).",
  cycles: [{ open: "01-15", close: "03-31" }], url: "https://www.isdb.org/scholarships", profile: "development",
  summary: "Scholarships for students from IsDB member countries in science, technology and development fields.",
  eligibility: ["Citizen of a member country", "Strong academic record", "Admission to an eligible program"]
},
{
  id: "aga-khan", name: "Aga Khan Foundation International Scholarship Programme", host: "MULTI", provider: "Aga Khan Foundation", type: "Foundation",
  levels: ["Master", "PhD"], funding: "Full", value: "50% grant and 50% loan for tuition and living expenses.",
  elig: { only: "AF BD EG IN KE KG MG MZ PK SY TJ TZ UG" }, eligNote: "Selected developing countries; apply through the AKF office in your country.",
  cycles: [{ open: "01-01", close: "03-31" }], url: "https://the.akdn/en/how-we-work/our-agencies/aga-khan-foundation/international-scholarship-programme", profile: "development",
  summary: "Grant/loan scholarships for postgraduate study for outstanding students from selected developing countries with no other funding.",
  eligibility: ["Citizen of an eligible country", "Excellent academic record", "Genuine financial need", "Admission to a reputable institution (preferably applying in parallel)"],
  iq: ["Why haven't you found other funding?", "How will your education benefit your community?"]
},
{
  id: "opec-fund", name: "OPEC Fund Scholarship", host: "MULTI", provider: "OPEC Fund for International Development", type: "Multilateral",
  levels: ["Master"], funding: "Full", value: "Up to $50,000 for tuition, living, housing, insurance and travel.",
  elig: "dev", eligNote: "Developing countries excluding OPEC member states; age 32 or younger.",
  cycles: [{ open: "02-01", close: "04-30" }], url: "https://opecfund.org/", profile: "development",
  summary: "Master's scholarships in development-related fields at accredited universities worldwide.",
  eligibility: ["Citizen of an eligible developing country", "Age 32 or younger", "Admission to an accredited master's program"]
},
{
  id: "rotary-peace", name: "Rotary Peace Fellowships", host: "MULTI", provider: "Rotary International", type: "Foundation",
  levels: ["Master", "Short"], funding: "Full", value: "Tuition, room and board, travel and field-experience costs.",
  elig: "all", cycles: [{ open: "02-01", close: "05-15" }], url: "https://www.rotary.org/en/our-programs/peace-fellowships", profile: "leadership",
  summary: "Fully funded master's degrees or certificate programs in peace and development studies at Rotary Peace Centers worldwide.",
  eligibility: ["3+ years of peace/development work experience (master's)", "Strong English", "Commitment to peace"]
},
{
  id: "rotary-global", name: "Rotary Foundation Global Grant Scholarships", host: "MULTI", provider: "Rotary clubs & districts", type: "Foundation",
  levels: ["Master", "PhD"], funding: "Full", value: "At least $30,000 for 1–4 years of graduate study abroad.",
  elig: "all", cycles: [], url: "https://www.rotary.org/en/our-programs/scholarships", profile: "leadership",
  summary: "Graduate study abroad sponsored by your local Rotary club, in one of Rotary's areas of focus.",
  eligibility: ["Sponsorship from a local Rotary club/district", "Program aligned with a Rotary area of focus"]
},
{
  id: "aauw", name: "AAUW International Fellowships", host: "US", provider: "American Association of University Women", type: "Foundation",
  levels: ["Master", "PhD", "Postdoc"], funding: "Partial", value: "$20,000 (master's), $25,000 (doctoral), $50,000 (postdoctoral).",
  elig: { except: "US" }, eligNote: "Women who are not US citizens or permanent residents.",
  cycles: [{ open: "08-01", close: "11-15" }], url: "https://www.aauw.org/resources/programs/fellowships-grants/current-opportunities/international/", profile: "merit",
  summary: "Fellowships for women studying full time in the US.",
  eligibility: ["Woman, non-US citizen", "Full-time US graduate program", "Intend to return home after study"]
}
]);
