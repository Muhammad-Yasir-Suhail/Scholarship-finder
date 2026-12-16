// All countries (ISO 3166-1 alpha-2), region, and study-destination notes.
// Format per line: CODE|Name|Region
window.COUNTRIES_RAW = `
AF|Afghanistan|Asia
AL|Albania|Europe
DZ|Algeria|Africa
AD|Andorra|Europe
AO|Angola|Africa
AG|Antigua and Barbuda|Latin America & Caribbean
AR|Argentina|Latin America & Caribbean
AM|Armenia|Asia
AU|Australia|Oceania
AT|Austria|Europe
AZ|Azerbaijan|Asia
BS|Bahamas|Latin America & Caribbean
BH|Bahrain|Middle East
BD|Bangladesh|Asia
BB|Barbados|Latin America & Caribbean
BY|Belarus|Europe
BE|Belgium|Europe
BZ|Belize|Latin America & Caribbean
BJ|Benin|Africa
BT|Bhutan|Asia
BO|Bolivia|Latin America & Caribbean
BA|Bosnia and Herzegovina|Europe
BW|Botswana|Africa
BR|Brazil|Latin America & Caribbean
BN|Brunei|Asia
BG|Bulgaria|Europe
BF|Burkina Faso|Africa
BI|Burundi|Africa
CV|Cabo Verde|Africa
KH|Cambodia|Asia
CM|Cameroon|Africa
CA|Canada|North America
CF|Central African Republic|Africa
TD|Chad|Africa
CL|Chile|Latin America & Caribbean
CN|China|Asia
CO|Colombia|Latin America & Caribbean
KM|Comoros|Africa
CG|Congo (Republic)|Africa
CD|Congo (DR)|Africa
CR|Costa Rica|Latin America & Caribbean
CI|Côte d'Ivoire|Africa
HR|Croatia|Europe
CU|Cuba|Latin America & Caribbean
CY|Cyprus|Europe
CZ|Czechia|Europe
DK|Denmark|Europe
DJ|Djibouti|Africa
DM|Dominica|Latin America & Caribbean
DO|Dominican Republic|Latin America & Caribbean
EC|Ecuador|Latin America & Caribbean
EG|Egypt|Middle East
SV|El Salvador|Latin America & Caribbean
GQ|Equatorial Guinea|Africa
ER|Eritrea|Africa
EE|Estonia|Europe
SZ|Eswatini|Africa
ET|Ethiopia|Africa
FJ|Fiji|Oceania
FI|Finland|Europe
FR|France|Europe
GA|Gabon|Africa
GM|Gambia|Africa
GE|Georgia|Asia
DE|Germany|Europe
GH|Ghana|Africa
GR|Greece|Europe
GD|Grenada|Latin America & Caribbean
GT|Guatemala|Latin America & Caribbean
GN|Guinea|Africa
GW|Guinea-Bissau|Africa
GY|Guyana|Latin America & Caribbean
HT|Haiti|Latin America & Caribbean
HN|Honduras|Latin America & Caribbean
HK|Hong Kong (China)|Asia
HU|Hungary|Europe
IS|Iceland|Europe
IN|India|Asia
ID|Indonesia|Asia
IR|Iran|Middle East
IQ|Iraq|Middle East
IE|Ireland|Europe
IL|Israel|Middle East
IT|Italy|Europe
JM|Jamaica|Latin America & Caribbean
JP|Japan|Asia
JO|Jordan|Middle East
KZ|Kazakhstan|Asia
KE|Kenya|Africa
KI|Kiribati|Oceania
XK|Kosovo|Europe
KW|Kuwait|Middle East
KG|Kyrgyzstan|Asia
LA|Laos|Asia
LV|Latvia|Europe
LB|Lebanon|Middle East
LS|Lesotho|Africa
LR|Liberia|Africa
LY|Libya|Africa
LI|Liechtenstein|Europe
LT|Lithuania|Europe
LU|Luxembourg|Europe
MO|Macao (China)|Asia
MG|Madagascar|Africa
MW|Malawi|Africa
MY|Malaysia|Asia
MV|Maldives|Asia
ML|Mali|Africa
MT|Malta|Europe
MH|Marshall Islands|Oceania
MR|Mauritania|Africa
MU|Mauritius|Africa
MX|Mexico|Latin America & Caribbean
FM|Micronesia|Oceania
MD|Moldova|Europe
MC|Monaco|Europe
MN|Mongolia|Asia
ME|Montenegro|Europe
MA|Morocco|Africa
MZ|Mozambique|Africa
MM|Myanmar|Asia
NA|Namibia|Africa
NR|Nauru|Oceania
NP|Nepal|Asia
NL|Netherlands|Europe
NZ|New Zealand|Oceania
NI|Nicaragua|Latin America & Caribbean
NE|Niger|Africa
NG|Nigeria|Africa
KP|North Korea|Asia
MK|North Macedonia|Europe
NO|Norway|Europe
OM|Oman|Middle East
PK|Pakistan|Asia
PW|Palau|Oceania
PS|Palestine|Middle East
PA|Panama|Latin America & Caribbean
PG|Papua New Guinea|Oceania
PY|Paraguay|Latin America & Caribbean
PE|Peru|Latin America & Caribbean
PH|Philippines|Asia
PL|Poland|Europe
PT|Portugal|Europe
QA|Qatar|Middle East
RO|Romania|Europe
RU|Russia|Europe
RW|Rwanda|Africa
KN|Saint Kitts and Nevis|Latin America & Caribbean
LC|Saint Lucia|Latin America & Caribbean
VC|Saint Vincent and the Grenadines|Latin America & Caribbean
WS|Samoa|Oceania
SM|San Marino|Europe
ST|São Tomé and Príncipe|Africa
SA|Saudi Arabia|Middle East
SN|Senegal|Africa
RS|Serbia|Europe
SC|Seychelles|Africa
SL|Sierra Leone|Africa
SG|Singapore|Asia
SK|Slovakia|Europe
SI|Slovenia|Europe
SB|Solomon Islands|Oceania
SO|Somalia|Africa
ZA|South Africa|Africa
KR|South Korea|Asia
SS|South Sudan|Africa
ES|Spain|Europe
LK|Sri Lanka|Asia
SD|Sudan|Africa
SR|Suriname|Latin America & Caribbean
SE|Sweden|Europe
CH|Switzerland|Europe
SY|Syria|Middle East
TW|Taiwan|Asia
TJ|Tajikistan|Asia
TZ|Tanzania|Africa
TH|Thailand|Asia
TL|Timor-Leste|Asia
TG|Togo|Africa
TO|Tonga|Oceania
TT|Trinidad and Tobago|Latin America & Caribbean
TN|Tunisia|Africa
TR|Türkiye|Europe
TM|Turkmenistan|Asia
TV|Tuvalu|Oceania
UG|Uganda|Africa
UA|Ukraine|Europe
AE|United Arab Emirates|Middle East
GB|United Kingdom|Europe
US|United States|North America
UY|Uruguay|Latin America & Caribbean
UZ|Uzbekistan|Asia
VU|Vanuatu|Oceania
VA|Vatican City|Europe
VE|Venezuela|Latin America & Caribbean
VN|Vietnam|Asia
YE|Yemen|Middle East
ZM|Zambia|Africa
ZW|Zimbabwe|Africa
`;

// Approximate World Bank high-income economies. Everything else is treated as
// "developing" for eligibility matching. Always confirm on the official list.
window.HIGH_INCOME = new Set("AD AE AG AT AU AW BB BE BG BH BN BS CA CH CL CY CZ DE DK EE ES FI FR GB GR GY HK HR HU IE IL IS IT JP KN KR KW LI LT LU LV MC MO MT NL NO NR NZ OM PA PL PT QA RO RU SA SC SE SG SI SK SM TT TW US UY VA".split(" "));

window.COMMONWEALTH = new Set("AG AU BS BD BB BZ BW BN CM CA CY DM SZ FJ GA GM GH GD GY IN JM KE KI LS MW MY MV MT MU MZ NA NR NZ NG PK PG RW KN LC VC WS SC SL SG SB ZA LK TZ TG TO TT TV UG GB VU ZM".split(" "));

window.EU_EEA = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO".split(" "));

// Notes for main study destinations: cost picture, what universities give on their
// own (tuition reductions, waivers), and the official study portal.
window.COUNTRY_NOTES = {
  US: { intro: "Highest number of scholarships in the world, but also the highest tuition. Funding is mostly given by universities themselves (financial aid, merit awards, PhD assistantships) rather than the government.", uniAid: "Most PhD programs are fully funded (tuition waiver + stipend via teaching/research assistantships). A small group of universities are need-blind for international undergraduates and meet 100% of demonstrated need. Many others give merit scholarships of $5,000–$30,000/year automatically at admission.", portal: "https://educationusa.state.gov/" },
  GB: { intro: "One-year master's degrees and world-ranked universities. Tuition for internationals is £15,000–£45,000/year, so full scholarships are competitive but plentiful.", uniAid: "Nearly every UK university offers international merit scholarships (usually £2,000–£10,000 off tuition) plus fully funded PhD studentships through doctoral training partnerships and university schemes.", portal: "https://study-uk.britishcouncil.org/scholarships-funding" },
  CA: { intro: "Affordable compared to the US with post-study work options. Undergraduate tuition for internationals is CAD 25,000–60,000/year.", uniAid: "Entrance scholarships are awarded automatically at many universities; research master's and PhDs are often funded through a guaranteed funding package (stipend + tuition) from the department.", portal: "https://www.educanada.ca/scholarships-bourses/index.aspx" },
  AU: { intro: "Strong government programs for developing countries and generous research-degree funding.", uniAid: "Universities offer 10–50% international tuition reductions for coursework degrees, and Research Training Program (RTP) scholarships covering tuition + living stipend for PhD/MPhil.", portal: "https://www.studyaustralia.gov.au/" },
  NZ: { intro: "Small, high-quality system with the government Manaaki scholarships for partner countries.", uniAid: "Doctoral students pay domestic fees in most cases, and universities offer doctoral scholarships with stipends plus partial tuition awards for master's students.", portal: "https://www.studywithnewzealand.govt.nz/" },
  DE: { intro: "Public universities charge no tuition (only a semester fee of about €100–€400) in most states, so living costs are the main expense. Baden-Württemberg charges non-EU students €1,500/semester and TU Munich charges non-EU tuition.", uniAid: "Deutschlandstipendium (€300/month) is available at almost every university. PhD candidates are usually paid employees (TV-L contracts), not scholarship holders.", portal: "https://www.daad.de/en/study-and-research-in-germany/scholarships/" },
  FR: { intro: "Public university tuition is low (about €2,895/yr bachelor and €3,941/yr master for most non-EU students; many universities waive the difference).", uniAid: "Many French public universities grant partial exemptions (exonération) from the higher non-EU fees. Grandes écoles offer their own excellence scholarships.", portal: "https://www.campusfrance.org/en/scholarships-international-students" },
  NL: { intro: "Many English-taught programs. Non-EU tuition is €10,000–€25,000/year.", uniAid: "Universities run excellence scholarships (Leiden, Amsterdam, Utrecht, Delft, Groningen, etc.) that cover partial to full tuition plus living costs.", portal: "https://www.studyinnl.org/finances/scholarships" },
  IT: { intro: "One of the cheapest places in Western Europe to study. Regional 'Diritto allo Studio' (DSU) scholarships are need-based and can cover tuition, a meal plan, housing, and a cash grant of €5,000–€8,000/year.", uniAid: "Almost every public university gives a full tuition waiver to DSU scholarship winners and charges tuition based on family income (ISEE-equivalent), so low-income students often pay very little. Many universities also have international merit scholarships.", portal: "https://studyinitaly.esteri.it/" },
  JP: { intro: "MEXT is one of the most generous government scholarships in the world. Japanese national university tuition is about ¥535,800/year.", uniAid: "Universities commonly give privately financed international students a 30%, 50% or 100% tuition reduction (授業料免除) each semester, plus JASSO and private foundation stipends.", portal: "https://www.studyinjapan.go.jp/en/" },
  KR: { intro: "Global Korea Scholarship (GKS) fully funds degree students and includes a year of Korean language training.", uniAid: "Most universities give international students 30–100% tuition scholarships based on GPA and TOPIK level, and research universities (KAIST, POSTECH, UNIST, GIST) fully fund graduate students.", portal: "https://www.studyinkorea.go.kr/" },
  CN: { intro: "The Chinese Government Scholarship (CSC) covers tuition, housing, medical insurance and a monthly stipend.", uniAid: "Universities also run their own scholarships, as well as provincial and municipal government scholarships (e.g. Beijing, Shanghai, Jiangsu) that cover full or partial tuition.", portal: "https://www.campuschina.org/" },
  TR: { intro: "Türkiye Scholarships (Türkiye Bursları) fund all degree levels and include a year of Turkish language study.", uniAid: "Private universities such as Koç, Sabancı and Bilkent give 25–100% merit tuition waivers, often with stipends for graduate students.", portal: "https://www.turkiyeburslari.gov.tr/" },
  HU: { intro: "Stipendium Hungaricum funds thousands of students from partner countries every year.", uniAid: "Universities may give tuition reductions to self-funded students with high grades; PhD students can receive state doctoral stipends.", portal: "https://stipendiumhungaricum.hu/" },
  SE: { intro: "Non-EU students pay tuition (SEK 80,000–310,000/year). The Swedish Institute funds professionals from selected countries.", uniAid: "Every Swedish university has its own tuition-fee waiver scholarships (25–100%) for non-EU students admitted to master's programs. PhD positions are paid employment.", portal: "https://studyinsweden.se/scholarships/" },
  FI: { intro: "Non-EU students pay €8,000–€18,000/year for English-taught degrees.", uniAid: "All universities offer tuition fee scholarships (typically 50%, 80% or 100%) at admission, and many give a first-year early-bird waiver.", portal: "https://www.studyinfinland.fi/scholarships" },
  CH: { intro: "Low tuition at public universities (about CHF 1,500–4,000/year) but very high living costs.", uniAid: "ETH Zurich and EPFL run excellence master's scholarships covering living costs and tuition; most PhDs are salaried.", portal: "https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants.html" },
  IE: { intro: "English-speaking EU country with a strong tech sector. Non-EU tuition is €10,000–€30,000/year.", uniAid: "Universities offer merit scholarships of €2,000–€5,000 or 25–50% tuition reductions for international students.", portal: "https://www.educationinireland.com/" },
  BE: { intro: "Flemish and francophone universities with moderate non-EU fees.", uniAid: "KU Leuven, Ghent and others have scholarships for students from developing countries; VLIR-UOS funds international courses.", portal: "https://www.studyinflanders.be/" },
  AT: { intro: "Low tuition (around €727/semester for non-EU students at public universities).", uniAid: "Students from least developed countries are often exempt from tuition fees.", portal: "https://oead.at/en/" },
  CZ: { intro: "Studies in Czech are free for all nationalities. English-taught programs charge tuition.", uniAid: "Universities offer merit scholarships, and the government funds students from developing countries.", portal: "https://www.studyin.cz/" },
  PL: { intro: "Affordable EU destination with low tuition and living costs.", uniAid: "Universities offer rector's scholarships for top students, including internationals.", portal: "https://nawa.gov.pl/en/" },
  RO: { intro: "Low cost of living, with a government scholarship program for non-EU students.", uniAid: "Universities may waive tuition for top-ranked applicants.", portal: "https://www.studyinromania.gov.ro/" },
  ES: { intro: "Public university fees are low; Fundación Carolina focuses on Latin Americans.", uniAid: "Private business schools (IE, ESADE, IESE) offer merit scholarships of 10–50%.", portal: "https://www.studyinspain.info/" },
  PT: { intro: "Affordable Western European destination.", uniAid: "Universities offer merit tuition reductions for international students.", portal: "https://www.study-research.pt/" },
  NO: { intro: "Norway introduced tuition fees for non-EU/EEA students in 2023, but PhD positions are salaried employment.", uniAid: "Few tuition scholarships exist; consider salaried PhD positions.", portal: "https://www.studyinnorway.no/" },
  DK: { intro: "Non-EU tuition is €6,000–€16,000/year.", uniAid: "Danish Government Scholarships are awarded through each university and cover full or partial tuition plus living grants.", portal: "https://studyindenmark.dk/" },
  SG: { intro: "Asian education hub with globally ranked NUS and NTU.", uniAid: "The Ministry of Education Tuition Grant reduces fees heavily in exchange for a 3-year work bond in Singapore. Research scholarships fully fund PhDs.", portal: "https://www.moe.gov.sg/" },
  HK: { intro: "World-class research universities with the generous Hong Kong PhD Fellowship Scheme.", uniAid: "Universities offer full-tuition entrance scholarships to top international undergraduates and postgraduate studentships for research degrees.", portal: "https://cerg1.ugc.edu.hk/hkpfs/" },
  TW: { intro: "Affordable, high-quality STEM education with the Taiwan Scholarship and ICDF programs.", uniAid: "Most universities waive tuition for top international students and offer monthly stipends to graduate students.", portal: "https://www.studyintaiwan.org/" },
  MY: { intro: "Low-cost English-medium education with branch campuses of UK and Australian universities.", uniAid: "Branch campuses (Monash, Nottingham, Heriot-Watt) and public universities offer 20–50% merit scholarships.", portal: "https://educationmalaysia.gov.my/" },
  ID: { intro: "The KNB scholarship funds students from developing countries.", uniAid: "Universities run partnership scholarships and tuition waivers for international students.", portal: "https://knb.kemdikbud.go.id/" },
  TH: { intro: "Low-cost destination with regional programs.", uniAid: "AIT, Chulalongkorn, Mahidol and others offer partial scholarships for international graduate students.", portal: "https://www.ait.ac.th/" },
  IN: { intro: "Government ICCR scholarships fund students from partner countries.", uniAid: "IITs, IISc and others fund PhD students through government fellowships.", portal: "https://a2ascholarships.iccr.gov.in/" },
  PK: { intro: "HEC manages scholarships for Pakistani students at home and abroad and the Allama Iqbal Scholarship for Afghan students.", uniAid: "LUMS, NUST, Habib, IBA and others have need-based financial aid; LUMS NOP covers full tuition and living costs for talented low-income students.", portal: "https://www.hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx" },
  SA: { intro: "Saudi government scholarships for internationals are offered through universities (KSU, KAU, IU Madinah, KFUPM) and cover tuition, housing, stipend and flights.", uniAid: "KAUST fully funds all admitted graduate students with a generous stipend.", portal: "https://studyinsaudi.moe.gov.sa/" },
  AE: { intro: "Fully funded graduate programs at Khalifa University and MBZUAI.", uniAid: "Universities give merit scholarships of 10–100% for undergraduates and full funding for most research degrees.", portal: "https://www.ku.ac.ae/" },
  QA: { intro: "Well-funded universities (HBKU, Qatar University) and Education City branch campuses.", uniAid: "HBKU gives full scholarships and stipends; Qatar University offers merit and need-based awards to internationals.", portal: "https://www.hbku.edu.qa/en/admissions/scholarships" },
  RU: { intro: "The Russian government offers a quota of state-funded places for international students.", uniAid: "Universities offer tuition-free government quota places and Open Doors olympiad scholarships.", portal: "https://education-in-russia.com/" },
  BR: { intro: "Public universities are tuition-free; PEC-G and PEC-PG fund students from partner countries.", uniAid: "Public universities do not charge tuition; CAPES and CNPq give graduate stipends.", portal: "https://www.gov.br/mre/pt-br" },
  MX: { intro: "Mexican Government Scholarships (AMEXCID) fund graduate study and research.", uniAid: "UNAM and other public universities charge very low fees.", portal: "https://www.gob.mx/amexcid" },
  ZA: { intro: "Africa's leading research universities and the Mandela Rhodes Scholarship.", uniAid: "UCT, Wits, Stellenbosch and others offer merit and need-based scholarships; Mastercard Foundation Scholars programs fund African students.", portal: "https://www.studysa.co.za/" },
  BN: { intro: "The Brunei Darussalam Government Scholarship funds students from selected countries.", uniAid: "Universiti Brunei Darussalam offers graduate research scholarships.", portal: "https://www.mofa.gov.bn/" },
  MA: { intro: "The Moroccan Agency for International Cooperation (AMCI) funds students from partner countries, especially in Africa.", uniAid: "Public universities charge very low fees.", portal: "https://www.amci.ma/" },
  EG: { intro: "Al-Azhar and the Egyptian government offer scholarships to students from many Muslim-majority and African countries.", uniAid: "Public universities have lower fees; AUC offers merit scholarships.", portal: "https://www.studyinegypt.gov.eg/" },
  KZ: { intro: "Nazarbayev University offers full scholarships to international students.", uniAid: "Nazarbayev University's scholarships cover tuition, housing and a stipend.", portal: "https://nu.edu.kz/" },
  RS: { intro: "The 'World in Serbia' program funds students from non-aligned and developing countries.", uniAid: "Public universities have low fees.", portal: "https://www.mfa.gov.rs/" },
  IL: { intro: "Research universities like Weizmann and Technion offer funded graduate positions.", uniAid: "Graduate research students are usually fully funded.", portal: "https://studyinisrael.org.il/" },
  GR: { intro: "Low-fee public universities with growing English-taught master's programs.", uniAid: "Some programs waive fees for low-income students.", portal: "https://www.studyingreece.edu.gr/" },
};
