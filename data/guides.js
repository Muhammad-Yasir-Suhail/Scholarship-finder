// Preparation profiles. Every scholarship links to one profile; the scholarship's own
// fields override or extend the profile. This keeps advice complete for every entry.
window.PROFILES = {
  leadership: {
    label: "Leadership & professional (government)",
    docs: ["Valid passport", "Degree certificates and transcripts", "CV showing work experience (often 2+ years)", "Leadership, networking and career-plan essays", "2 references (one professional, one academic or professional)", "Unconditional university offer(s) by the stated date", "English test (IELTS/TOEFL/PTE) if required"],
    process: ["Check country eligibility and work-experience requirement", "Shortlist 3 eligible courses and apply to universities", "Submit online application with essays and references", "Eligibility and essay screening by assessors", "Shortlisted for interview (usually at embassy/high commission or online)", "Conditional award, then secure unconditional university offer and English score", "Final award, medical/visa process, pre-departure briefing"],
    prep: ["12 months before: map your leadership stories (projects you led, people you influenced, problems you solved) with measurable results", "10 months: pick 3 courses that clearly link to your career plan and the development of your home country", "8 months: write essays using STAR (Situation, Task, Action, Result); show impact, not duties", "6 months: take IELTS/TOEFL early so a score is ready if you are shortlisted", "After submission: research the host country's ties to your country, the scholarship's alumni network and current policy issues in your sector", "Practice interviews out loud with a timer; record and refine"],
    tests: "No written exam. An English test (usually IELTS Academic 6.5 overall or equivalent) is needed by the conditional deadline.",
    interview: {
      format: "15–30 minute panel interview (2–4 people: embassy staff, alumni, sector experts). Mostly behavioural questions that probe your essays.",
      questions: ["Tell us about yourself and why you deserve this scholarship.", "Describe a time you led a team through a difficult situation. What was the result?", "Give an example of a time you influenced someone senior to you.", "How have you built and used professional networks? Who in the host country do you want to connect with?", "Why these three courses? Why not study at home?", "What will you do in the first 2 years after returning? What about in 10 years?", "What is the biggest challenge facing your sector/country, and how will you contribute?", "How will you be an ambassador for the scholarship and the host country?", "What do you know about the relationship between your country and the host country?", "Tell us about a failure and what you learned from it."],
      tips: ["Answer with STAR and end each answer with a measurable result", "Be consistent with your essays; panels test whether you wrote them", "Have one clear, realistic post-study plan with names of organisations and roles", "Show you will return and create impact; this is the core of government scholarships", "Prepare 2 thoughtful questions to ask the panel", "Dress formally and test your camera, microphone and lighting for online interviews"]
    },
    crack: ["Leadership is not a job title: show initiative, influence and results", "Quantify everything (people trained, money saved, policies changed)", "Tie course → skills → career plan → impact on your country in one clear chain", "Get references who know your work well and can give specific examples", "Apply on the opening day of the next cycle if you miss this one; reapplicants with better essays often win"]
  },
  fulbright: {
    label: "Fulbright-style (US binational)",
    docs: ["Online application form", "Study objective / statement of purpose", "Personal statement", "3 recommendation letters", "Transcripts and degree certificates", "English test (TOEFL iBT preferred) and sometimes GRE/GMAT", "CV"],
    process: ["Check your country's Fulbright commission or US embassy page for that year's deadline and fields", "Submit the application (usually 12–18 months before start)", "Shortlisting by the commission", "Interview with a binational panel", "Nomination to the US and placement by IIE in US universities (or apply directly)", "Standardised tests if not yet taken", "Final award and J-1 visa"],
    prep: ["15–18 months before: read the commission's annual call; deadlines differ by country", "Draft the study objective around a specific problem in your country and what you'll study to solve it", "Prepare for TOEFL (aim 90–100+) and GRE (if required) early", "Pick recommenders who can speak about academic ability and leadership", "Show cultural ambassadorship: community service, intercultural experience"],
    tests: "TOEFL iBT (usually 80–100+) is common. GRE/GMAT is required in some countries and fields. Some commissions run their own screening tests.",
    interview: {
      format: "20–30 minute panel with commission members, US embassy officers and alumni.",
      questions: ["Why do you want to study in the United States?", "Explain your study objective in simple terms.", "How will your degree benefit your country?", "How will you act as a cultural ambassador?", "What do you know about American society and culture?", "What will you do if you are not placed in your top university?", "Describe your community involvement.", "Why should Fulbright choose you over other strong candidates?"],
      tips: ["Know your study objective deeply; panels ask follow-up questions", "Show mutual understanding: what you'll share about your country in the US", "Commit clearly to returning home (J-1 two-year home residency rule)", "Be humble, specific and calm"]
    },
    crack: ["The study objective matters most: one focused problem, one realistic plan", "Show both academic excellence and community leadership", "Apply in the exact year's window; late applications are never accepted", "Program funding and availability can change with US policy; always check the commission's current announcement"]
  },
  research: {
    label: "Research degree / PhD / fellowship",
    docs: ["Research proposal (often 2–5 pages)", "Academic CV with publications/conferences", "Transcripts and degree certificates", "2–3 academic references", "Letter of support/acceptance from a supervisor (for many programs)", "English test if required", "Writing sample or master's thesis abstract"],
    process: ["Identify research groups and supervisors whose work matches yours", "Email potential supervisors with a short proposal and CV", "Apply to the university/program (sometimes the scholarship is the same application)", "Shortlisting based on research potential", "Interview with supervisor or committee (often online)", "Offer of admission with funding"],
    prep: ["12–15 months before: read 10–20 recent papers from target labs", "Write a focused proposal: research gap, questions, methods, expected contribution, timeline", "Email supervisors with a specific subject line and 150–200 word message, attaching CV and a 1-page proposal", "Publish or present any work you can (conference posters count)", "Prepare a 5–10 minute presentation of your past research"],
    tests: "Usually no written exam; IELTS/TOEFL for non-native speakers; GRE for some US programs. Some programs ask for a short research presentation.",
    interview: {
      format: "30–60 minutes with the supervisor or a panel; may include a short presentation of your past research.",
      questions: ["Summarise your research proposal in 2 minutes.", "Why is this research question important?", "Which methods will you use and why? What are their limitations?", "What will you do if your main method fails?", "Walk us through your master's/bachelor's thesis.", "Which papers influenced your proposal?", "Why this lab/supervisor/university?", "Where do you see yourself after the PhD?", "Tell us about a technical challenge you solved on your own."],
      tips: ["Know every word of your proposal and your thesis", "Admit what you don't know, then explain how you would find out", "Mention the supervisor's specific papers and how your work extends them", "Show independence and resilience: a PhD is 3–5 years of problem solving"]
    },
    crack: ["A supervisor who wants you is often the decisive factor", "Fit beats prestige: align your proposal with the group's current projects", "Publications, research experience and strong academic references matter most", "Apply to several funded programs in parallel; funded PhD offers are numbers games"]
  },
  asiagov: {
    label: "Asian / Eurasian government scholarship",
    docs: ["Application form (often in the host country's format)", "Study or research plan", "Transcripts and degree certificates (often attested)", "Recommendation letters (2)", "Medical certificate (host country format)", "Passport copy and photos", "Language certificates (English and/or host language if available)", "Acceptance or pre-acceptance letter from a university (for some tracks)"],
    process: ["Choose the track: embassy recommendation or university recommendation", "Submit the application with documents by the embassy/portal deadline", "Document screening", "Written tests (some programs, e.g. MEXT) and/or interview", "Recommendation to the government's ministry", "University placement and final selection", "Language preparation year (for many programs), then degree study"],
    prep: ["Start learning the host language basics; even beginner level shows commitment", "Write a study/research plan that connects to a specific university and supervisor", "Check age limits (often under 25 for bachelor's, 30–35 for master's/PhD)", "Get documents attested/apostilled early; it takes weeks", "For MEXT-type exams, practise past papers in English, math and science"],
    tests: "Some require written exams (e.g. MEXT undergraduate: English, math, science/Japanese). Others rely on documents and interview. The host language test (JLPT, TOPIK, HSK, YÖS) is a strong bonus but rarely required.",
    interview: {
      format: "15–30 minutes at the embassy or online, sometimes in English and partly in the host language.",
      questions: ["Why do you want to study in this country rather than the US or UK?", "What do you know about the country's culture and history?", "Explain your study/research plan.", "Why did you choose these universities?", "Will you learn the language? How?", "How will you contribute to relations between both countries?", "What will you do after graduation?", "How will you handle living far from home?"],
      tips: ["Learn a few sentences in the host language and use them politely", "Show genuine interest in the country, not just the funding", "Know the strengths of your chosen universities in your field", "Be respectful and formal; etiquette matters in these interviews"]
    },
    crack: ["A specific, well-structured study plan is the most important document", "Language commitment strongly influences selection", "Pre-acceptance from a professor (where allowed) greatly increases your chances", "Respect age limits and document formats exactly; missing documents cause rejection"]
  },
  elite: {
    label: "Elite / highly selective fellowship",
    docs: ["Personal statement", "Academic statement or statement of purpose", "4–8 recommendation letters", "Transcripts", "CV/resume", "University endorsement (for some, e.g. Rhodes, Marshall)", "Short-answer essays and video essays (some programs)"],
    process: ["Check endorsement requirements; many need your university or national committee", "Online application with essays and many letters", "Regional/national shortlisting", "Interview (often a cocktail reception plus panel)", "Final selection, often announced the same day", "Admission to the host university (separate in some cases)"],
    prep: ["2+ years before: build a record of exceptional achievement and service", "Find mentors who can write detailed, comparative letters ('the best student in 10 years')", "Draft the personal statement 10+ times; show who you are, not just what you did", "Read widely on current affairs, ethics and your field", "Do mock interviews with past winners or faculty"],
    tests: "No standard test; some host universities require GRE/IELTS for admission.",
    interview: {
      format: "Panel interviews of 20–45 minutes, often fast and intellectually challenging, sometimes with a social event to observe how you interact.",
      questions: ["What is a belief you hold that most people disagree with?", "Defend a claim from your personal statement.", "What's the most important problem in the world, and why?", "Tell us about a book that changed your thinking.", "How would you solve [a current problem in your field] with limited resources?", "What did you learn from your biggest failure?", "Why this university and this degree specifically?", "Where will you be in 20 years?"],
      tips: ["Think out loud and be willing to change your mind when given good arguments", "Read the news daily for 2 months before the interview", "Know every line of your application", "Be curious and authentic; panels select people, not CVs"]
    },
    crack: ["Exceptional academic results are the minimum, not the differentiator", "A clear purpose (what you will do for the world) separates finalists from winners", "Letters must be specific and comparative", "Many winners applied after rejection once: reapply if eligible"]
  },
  merit: {
    label: "University merit scholarship",
    docs: ["University admission application", "Transcripts", "Statement of purpose", "CV", "References", "English test", "Short scholarship essay (sometimes)"],
    process: ["Apply for admission before the scholarship priority deadline", "Many awards are automatic; others need a separate scholarship form", "Selection based on grades, essays and profile", "Award letter with the admission offer or a few weeks later", "Keep the minimum GPA to renew for later years"],
    prep: ["Apply early: most merit funds are given in the first admission round", "Raise your GPA and test scores; merit awards are ranked", "Tailor your statement to the program and its faculty", "Check for nationality- or region-specific awards at each university"],
    tests: "Usually no test beyond admission requirements (IELTS/TOEFL, sometimes SAT/GRE/GMAT). Higher scores improve your chances.",
    interview: {
      format: "Usually no interview. Top awards (full-ride) may have a 20–30 minute online interview.",
      questions: ["Why this program?", "What are your career goals?", "What will you contribute to our campus community?", "Tell us about an achievement you are proud of."],
      tips: ["Match your answers to the university's mission and values", "Mention specific courses, labs or professors"]
    },
    crack: ["Apply in the earliest round", "Strong grades and test scores matter most", "Apply to several universities to compare scholarship offers, and politely ask for a review if you have a better competing offer"]
  },
  need: {
    label: "Need-based financial aid",
    docs: ["Admission application", "Financial aid forms (CSS Profile, ISFAA, or the university's own)", "Parents' income proofs, tax returns or salary slips", "Bank statements", "Statement of family assets", "For Italy: ISEE-parificato / income certificates translated and legalised"],
    process: ["Apply for admission", "Submit financial aid forms by the aid deadline (often the same as admission)", "The university calculates your family's expected contribution", "Aid package offered with the admission decision", "Renew each year with updated financial documents"],
    prep: ["Gather official income documents 3–6 months early", "Get translations and legalisations done in advance (Italy DSU needs them)", "Be honest and complete; inconsistencies delay or cancel aid", "Understand need-blind vs need-aware admissions before you apply"],
    tests: "No financial test. The admission requirements (SAT/IELTS/etc.) still apply.",
    interview: {
      format: "No interview for aid. Some universities have optional alumni admission interviews.",
      questions: ["Tell me about yourself and your family.", "What would you study and why?", "How have you contributed to your community?"],
      tips: ["Be authentic about your circumstances", "Show what you did with the opportunities you had"]
    },
    crack: ["Meet the aid deadline exactly", "Submit accurate documents so your need is fully recognised", "Need-blind universities meet 100% of need; they are the best option for low-income international students", "In Italy, the regional DSU scholarship can cover nearly everything if your family income is low"]
  },
  development: {
    label: "Development / multilateral bank scholarship",
    docs: ["Application form", "Admission letter or proof of application to an eligible program", "Employer endorsement or proof of employment (often 2–3 years)", "Essays on development impact", "References", "Transcripts", "Proof of nationality and residence"],
    process: ["Check country and program eligibility (often a list of designated universities)", "Get admitted to an eligible program", "Submit the scholarship application with essays", "Screening for development relevance and work experience", "Selection committee review; some include interviews", "Award and commitment to return home"],
    prep: ["Build 2–3 years of development-related work experience", "Pick a program on the bank's eligible list", "Write about a specific development problem in your country and your role in solving it", "Prepare to show you will return to work in your country"],
    tests: "No exam; admission requirements of the university apply (IELTS/TOEFL, GRE for some).",
    interview: {
      format: "Often no interview; some programs (e.g. Aga Khan) interview shortlisted candidates.",
      questions: ["What development challenge will you work on after you return?", "How does your work experience prepare you for this program?", "How will you share the benefits of your education?", "Why this program and university?"],
      tips: ["Use data on your country's development indicators", "Show concrete prior impact in your job"]
    },
    crack: ["Development impact and a commitment to return are scored highest", "Work experience in public service, NGOs or development fields is a strong advantage", "Apply to eligible programs early so you have admission in time"]
  },
  erasmus: {
    label: "Erasmus Mundus / European joint program",
    docs: ["Online application to the specific joint master's", "Motivation letter", "Europass or academic CV", "2 recommendation letters", "Transcripts and degree", "English test", "Proof of residence (for the 12-month residence rule)"],
    process: ["Choose up to 3 Erasmus Mundus Joint Master's (EMJM) from the catalogue", "Apply directly to each consortium by its deadline (mostly Oct–Feb)", "Academic evaluation and ranking by the consortium", "Online interview for some programs", "Scholarship ranking list; main and reserve lists announced around March–May", "Accept, then apply for visas for each study country"],
    prep: ["Read each program's academic requirements carefully; they differ widely", "Write a separate motivation letter for each program, citing its mobility track and partners", "Get a strong English score (often IELTS 6.5+)", "Show academic excellence and relevant projects or experience"],
    tests: "No common exam; English test required. Some programs have online tests or interviews.",
    interview: {
      format: "Some consortia hold 15–30 minute online interviews about your motivation and background.",
      questions: ["Why this joint program?", "Which mobility track would you choose and why?", "How does your background prepare you?", "What will you do after the program?", "How will you adapt to living in several countries?"],
      tips: ["Know the partner universities and their specialisations", "Show adaptability and intercultural experience"]
    },
    crack: ["Apply to 3 programs (the maximum) to maximise chances", "Tailor each motivation letter; generic letters lose", "Your academic GPA and relevant background are ranked numerically in most programs"]
  },
  undergrad: {
    label: "Undergraduate international scholarship",
    docs: ["High school transcripts (grades 9–12)", "Predicted or final exam results (A-levels, IB, national exams)", "SAT/ACT (if required)", "English test", "Essays", "School nomination (for some, e.g. Lester B. Pearson)", "Teacher recommendations and counsellor report"],
    process: ["Shortlist universities and check if a nomination or separate application is needed", "Apply for admission (early round for scholarships)", "Submit the scholarship application/essays", "Shortlisting and interviews (for top awards)", "Award with the admission offer", "Maintain grades for renewal"],
    prep: ["Grade 10–11: build academic record, leadership and community service", "Grade 11: prepare SAT and IELTS/TOEFL", "Summer before grade 12: write essays, request recommendations", "Grade 12: apply in early rounds"],
    tests: "SAT/ACT for the US (some test-optional), IELTS/TOEFL/Duolingo for English. Some countries have entrance exams.",
    interview: {
      format: "20–30 minutes online with admissions officers or alumni for top awards.",
      questions: ["Tell us about yourself.", "Why do you want to study abroad and why this university?", "Describe a leadership experience at school or in your community.", "What problem in the world do you want to solve?", "What do you do outside of class?"],
      tips: ["Be genuine and enthusiastic", "Give concrete examples from your school and community"]
    },
    crack: ["Leadership and community impact are as important as grades", "Apply early and to several universities", "Get your school counsellor to support nominations"]
  }
};

// Long-form guides shown on the Guides page.
window.GUIDES = [
  { id: "timeline", title: "The 18-month scholarship timeline", body: [
    ["18–15 months before", "Decide your level, field and target countries. Research scholarships and save them to My List. Start language preparation."],
    ["15–12 months", "Take IELTS/TOEFL (and GRE/GMAT/SAT if needed). Shortlist universities. Contact PhD supervisors."],
    ["12–9 months", "Write your CV, statement of purpose and scholarship essays. Request recommendation letters with 6 weeks' notice."],
    ["9–6 months", "Submit applications (most deadlines are Oct–Feb for study starting the following Sept)."],
    ["6–3 months", "Interviews. Accept offers. Apply for the visa. Get medicals and police certificates."],
    ["3–0 months", "Pre-departure: accommodation, flights, insurance, document copies."] ] },
  { id: "sop", title: "How to write a winning statement / essay", body: [
    ["Hook", "Start with a specific moment or problem that explains your motivation, not a quote."],
    ["Evidence", "Show 2–3 achievements with measurable results using STAR."],
    ["Fit", "Explain why this program and scholarship match your goals; name courses, labs, professors."],
    ["Plan", "State your short-term (1–3 years) and long-term (10 years) goals clearly."],
    ["Impact", "Explain how you will benefit your community/country."],
    ["Polish", "Keep to the word limit, use plain English, get 2–3 people to review it, never copy templates."] ] },
  { id: "lor", title: "Getting strong recommendation letters", body: [
    ["Choose well", "Pick people who know your work closely over famous names who barely know you."],
    ["Brief them", "Send your CV, draft statement, the scholarship's selection criteria and 3–4 stories you'd like them to mention."],
    ["Give time", "Ask at least 6 weeks before the deadline and send polite reminders."],
    ["Comparative language", "The best letters rank you ('top 2% of students I've taught')."] ] },
  { id: "tests", title: "Tests: IELTS, TOEFL, Duolingo, PTE, GRE, GMAT, SAT", body: [
    ["IELTS Academic", "Most widely accepted. Target 6.5–7.0 overall with no band below 6.0. Practise writing Task 2 essays daily and speaking with a timer."],
    ["TOEFL iBT", "Preferred by many US programs. Target 90–100+. Practise integrated tasks (read + listen + write)."],
    ["Duolingo English Test", "Cheap and online, accepted by many US/Canadian universities but rarely by government scholarships. Target 115–125+."],
    ["PTE Academic", "Computer-scored and accepted in the UK, Australia and NZ. Target 58–65+."],
    ["GRE", "Required by some US/Canadian graduate programs. Target 155+ quant for STEM. Many programs are now GRE-optional."],
    ["GMAT", "For MBA/business programs. Target 645+ (Focus Edition) for top schools."],
    ["SAT", "For US undergraduate. Target 1400+ for competitive aid; many universities have returned to requiring it."],
    ["Language exams", "JLPT (Japan), TOPIK (Korea), HSK (China), TestDaF/Goethe (Germany), DELF/DALF (France), YÖS/TÖMER (Türkiye) are bonuses for government scholarships."] ] },
  { id: "interview", title: "Cracking any scholarship interview", body: [
    ["Know your file", "Re-read every essay; most questions come from what you wrote."],
    ["STAR answers", "Situation, Task, Action, Result. Keep answers to 1.5–2 minutes."],
    ["Core stories", "Prepare 6 stories: leadership, teamwork, failure, conflict, initiative and impact. They can answer 90% of questions."],
    ["Research", "Know the scholarship's mission, alumni, host country and current issues in your field."],
    ["Practise", "Do 5+ mock interviews out loud and record yourself."],
    ["On the day", "Dress formally, join 10 minutes early, smile, listen to the full question, and ask 1–2 good questions at the end."] ] },
  { id: "scams", title: "Avoiding scholarship scams", body: [
    ["Never pay to apply", "Genuine government scholarships never charge application or 'processing' fees."],
    ["Official sources only", "Apply on official .gov, .edu, .ac or the scholarship's own domain. Every scholarship page here links to the official site."],
    ["No guarantees", "Nobody can guarantee a scholarship. Agents who promise one are a red flag."],
    ["Protect documents", "Never send your passport or bank details by email to unknown people."] ] }
];
