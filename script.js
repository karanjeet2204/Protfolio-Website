(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Hero Auto-Slider (Role Headline & Caption)
  // ---------------------------------------------------------------------------
  const HERO_SLIDES = [
    {
      role: "Brand & Data Analyst",
      caption:
        "Currently pursuing MBA (Class of 2028 · Term 1, Module 2) — launched REVA Kurtis & More (₹20,225 revenue across 45 UPI orders) alongside 28 verified Data Analytics, BI & AI credentials."
    },
    {
      role: "BI & SQL Specialist",
      caption:
        "Completed LinkedIn Learning's Become a Data Analyst path (40h 33m) plus Tableau, Microsoft Power BI, SQL, R, Python Data Cleaning, Predictive Analytics & Excel."
    },
    {
      role: "AI & Strategy Builder",
      caption:
        "22 hours of verified Ernst & Young Associates LLP (EY) eLearning in Agentic AI, Prompt Engineering & Responsible AI plus PROMPT-A-THON 2026 hackathon experience."
    }
  ];

  // ---------------------------------------------------------------------------
  // Projects & Certificates Store
  // ---------------------------------------------------------------------------
  const PROJECTS = {
    "reva-brand": {
      kicker: "MKTM503 · Marketing Management — I · Section Q1P2647",
      title: "Brand the Unbranded: REVA — Kurtis & More",
      kpis: [
        { value: "₹20,225", label: "Total Revenue (101.1% Target)" },
        { value: "45 / 56", label: "Paid UPI Orders / Kurtis Sold" },
        { value: "₹13,225 (65.4%)", label: "Net Profit (₹7,000 Expenses)" }
      ],
      overview:
        "Continuous Assessment project (Reg. No. 12610877, Peer Rating 9/10) transforming unbranded daily-wear printed and embroidered short kurtis into a trusted campus-native brand — REVA ('Simple. Stylish. You.') — across ~8 weeks with teammates Ojaswani Singh, Mayank Singh, and Bharti Banbotra.",
      deliverables: [
        "STP Strategy: Targeted 18–24 hostel and day-scholar university students on pocket-money budgets (₹300–₹500 UPI purchases) via face-to-face hostel outreach and peer influence.",
        "Competitor Benchmarking: Positioned REVA between low-trust local unbranded pieces (₹150–₹300), online marketplaces (₹500–₹900, slow returns), and premium ethnic brands (₹1,500+).",
        "Brand Identity & Packaging: Created a custom lotus-and-kurti emblem, warm palette (#4A2C2A Brown, #F2DCD2 Blush, #6E8B6B Sage, #C25B7A Rose), and individual poly-packaging ready for hand delivery or gifting.",
        "Digital Presence (@revaf.ashion): Published 2 feed posts (six-design catalogue & 'Effortless. Elegant. Everyday.' collage) + customer unboxing thank-you story, reaching 35 followers and 4 launch comments (including 2 direct price/colour buyer asks)."
      ],
      outcome:
        "Delivered 45 paid cashless UPI transactions (UTR-verified, zero cash sales) for 56 kurtis, averaging ₹361 per kurti (modal price ₹300 in 19 orders; 29/45 orders ≤ ₹350; largest bulk order ₹3,500 for 9 kurtis). Achieved ₹20,225 revenue (101.1% of the ₹20,000 target), ₹7,000 total expenses, and ₹13,225 net profit (65.4% net profit margin).",
      pdfUrl: "certificates/REVA%20CA%20Report.pdf"
    }
  };

  const CERTIFICATES_LIST = [
    {
      id: "become-data-analyst",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 523f19b1…43db",
      summary: "40h 33m Learning Path covering Tableau, Microsoft Power BI, and Microsoft Excel for end-to-end business data analysis.",
      kicker: "LinkedIn Learning Path · Dec 12, 2026",
      title: "Become a Data Analyst (Learning Path)",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "40h 33m", label: "Learning Path" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Learning Path completed by Akshit Rangra on Dec 12, 2026 at 06:20PM UTC (40 hours 33 minutes), signed by Shea Hanson, Head of Learning Content Strategy.",
      skills: ["Tableau", "Microsoft Power BI", "Microsoft Excel"],
      takeaway: "Certificate ID: 523f19b11670b1e9bac97fd6fc6b19e1e0f38adef04b16c852e7e514b9ef43db",
      pdfUrl: "certificates/CertificateOfCompletion_Become%20a%20Data%20Analyst.pdf"
    },
    {
      id: "tableau-2024",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 4e3dd5f3…add4",
      summary: "4h 41m course covering interactive Tableau dashboards, calculated fields, visual storytelling, and business data analysis.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "Tableau 2024.1: Essential Training",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "4h 41m", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 05:49PM UTC (4 hours 41 minutes).",
      skills: ["Tableau", "Data Analysis"],
      takeaway: "Certificate ID: 4e3dd5f3b8f23c3dc82ede4e932882a51a05a69c397e1865ee6f0c18d525add4",
      pdfUrl: "certificates/CertificateOfCompletion_Tableau%202024.1%20Essential%20Training.pdf"
    },
    {
      id: "power-bi",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: c820dbb5…c0d0",
      summary: "3h 34m course on Microsoft Power BI data modeling, Power Query transformations, DAX measures, and BI reporting.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "Power BI Essential Training",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "3h 34m", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 05:30PM UTC (3 hours 34 minutes).",
      skills: ["Business Intelligence (BI)", "Microsoft Power BI"],
      takeaway: "Certificate ID: c820dbb548d5d508690aae9a621e944c6c10245da59a133ac1a3c6a28cf0c0d0",
      pdfUrl: "certificates/CertificateOfCompletion_Power%20BI%20Essential%20Training.pdf"
    },
    {
      id: "sql-reporting",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 527a8032…3574",
      summary: "2h 35m course focused on writing analytical SQL queries, joins, aggregations, and business reporting pipelines.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "SQL: Data Reporting and Analysis",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "2h 35m", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 06:20PM UTC (2 hours 35 minutes).",
      skills: ["Data Analysis", "SQL"],
      takeaway: "Certificate ID: 527a8032649eb94dd32bed08983f3eb90e3f4b0644f9a12d1112b01ce3b03574",
      pdfUrl: "certificates/CertificateOfCompletion_SQL%20Data%20Reporting%20and%20Analysis.pdf"
    },
    {
      id: "r-wrangling",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 9a3db48d…5152",
      summary: "8h 15m deep dive into R programming for data wrangling, visualization, and statistical modeling.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "Complete Guide to R: Wrangling, Visualizing, and Modeling Data",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "8h 15m", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 05:50PM UTC (8 hours 15 minutes).",
      skills: ["R (Programming Language)", "Data Wrangling", "Data Modeling"],
      takeaway: "Certificate ID: 9a3db48d943eb2d55ad88d516dd6c3af3fd3728db12784acc62cdec054235152",
      pdfUrl: "certificates/CertificateOfCompletion_Complete_Guide_to_R_Wrangling_Visualizing.pdf"
    },
    {
      id: "python-data-cleaning",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 4b631db6…0395",
      summary: "1h essential training on handling missing values, deduplication, formatting, and preparing clean Python datasets.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "Data Cleaning in Python Essential Training",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "1 Hour", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 06:18PM UTC (1 hour).",
      skills: ["Python (Programming Language)", "Data Cleaning"],
      takeaway: "Certificate ID: 4b631db6517e863f9b37fb534c94a91855197190ba3a9498fbe6346a331e0395",
      pdfUrl: "certificates/CertificateOfCompletion_Data_Cleaning_in_Python_Essential_Training.pdf"
    },
    {
      id: "learning-data-viz",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 12, 2026",
      shortId: "ID: 74974429…bce7",
      summary: "1h 51m course on chart selection, visual hierarchy, color restraint, and communicating analytical insights clearly.",
      kicker: "LinkedIn Learning · Dec 12, 2026",
      title: "Learning Data Visualization",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "1h 51m", label: "Duration" },
        { value: "Dec 12, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 12, 2026 at 05:38PM UTC (1 hour 51 minutes).",
      skills: ["Data Visualization", "Data Science"],
      takeaway: "Certificate ID: 74974429851de59a0d7d76a2eab956335a93052a0ef67b205f7039da907dbce7",
      pdfUrl: "certificates/CertificateOfCompletion_Learning%20Data%20Visualization.pdf"
    },
    {
      id: "data-analytics-1",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 07, 2026",
      shortId: "ID: 900d499c…cca4",
      summary: "3h 29m foundational analytics course covering data ecosystems, business problem framing, and analytical thinking.",
      kicker: "LinkedIn Learning · Dec 07, 2026",
      title: "Learning Data Analytics: 1 Foundations",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "3h 29m", label: "Duration" },
        { value: "Dec 07, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 07, 2026 at 05:30PM UTC (3 hours 29 minutes).",
      skills: ["Data Analytics"],
      takeaway: "Certificate ID: 900d499cca56792fa3181f9262211375dc7da35b52208c0e96bd4b95f37bcca4",
      pdfUrl: "certificates/CertificateOfCompletion_Learning_Data_Analytics_1_Foundations.pdf"
    },
    {
      id: "data-analytics-2",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 06, 2026",
      shortId: "ID: 08327ed5…a7e0",
      summary: "3h 22m follow-on analytics course applying structured querying, cleaning, and analytical reporting to real scenarios.",
      kicker: "LinkedIn Learning · Dec 06, 2026",
      title: "Learning Data Analytics Part 2: Extending and Applying Core Knowledge",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "3h 22m", label: "Duration" },
        { value: "Dec 06, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 06, 2026 at 06:32PM UTC (3 hours 22 minutes).",
      skills: ["Data Analytics"],
      takeaway: "Certificate ID: 08327ed5f17c60070954c03769503e495ef6776bfae0f75023a6a0b7cef7a7e0",
      pdfUrl: "certificates/CertificateOfCompletion_Learning_Data_Analytics_Part_2_Extending.pdf"
    },
    {
      id: "predictive-analytics",
      category: "data",
      issuer: "LinkedIn Learning · IIBA®",
      issuerStyle: "linkedin",
      date: "Dec 06, 2026",
      shortId: "ID: 745c9c5d…b1a1",
      summary: "IIBA® endorsed course (2.00 CDUs) covering CRISP-DM methodology, data mining, and predictive modeling workflows.",
      kicker: "LinkedIn Learning · IIBA® Endorsed · Dec 06, 2026",
      title: "Predictive Analytics Essential Training: Data Mining",
      kpis: [
        { value: "IIBA®", label: "2.00 CDUs" },
        { value: "#189294", label: "Provider ID" },
        { value: "Dec 06, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 06, 2026 at 07:22PM UTC under International Institute of Business Analysis (IIBA®) Activity #2765 (2.00 Continuing Development Units).",
      skills: ["CRISP-DM", "Data Mining", "Predictive Analytics"],
      takeaway: "Certificate ID: 745c9c5dd809dad8c4bf66ff0ef74fa64703f06f4fa26055b8d7a2d1bc56b1a1",
      pdfUrl: "certificates/CertificateOfCompletion_Predictive_Analytics_Essential_Training.pdf"
    },
    {
      id: "excel-data-analysis",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 06, 2026",
      shortId: "ID: 320da65c…3b5c",
      summary: "3h 18m training on PivotTables, descriptive statistics, forecasting, and scenario analysis in Microsoft Excel.",
      kicker: "LinkedIn Learning · Dec 06, 2026",
      title: "Learning Excel: Data Analysis",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "3h 18m", label: "Duration" },
        { value: "Dec 06, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 06, 2026 at 04:49PM UTC (3 hours 18 minutes).",
      skills: ["Data Analysis", "Microsoft Excel"],
      takeaway: "Certificate ID: 320da65cd5bc0c846993b0d962a520e4be100b54c7929f5be9f170edb9293b5c",
      pdfUrl: "certificates/CertificateOfCompletion_Learning%20Excel%20Data%20Analysis.pdf"
    },
    {
      id: "data-literacy-ai",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 06, 2026",
      shortId: "ID: a1919a24…284e",
      summary: "5h 29m course exploring data distributions, descriptive statistics, and analytical workflows in an AI-enabled world.",
      kicker: "LinkedIn Learning · Dec 06, 2026",
      title: "Data Literacy: Exploring and Describing Data in an AI World",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "5h 29m", label: "Duration" },
        { value: "Dec 06, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 06, 2026 at 05:42AM UTC (5 hours 29 minutes).",
      skills: ["Data Analysis", "Data Science", "AI for Data Professionals"],
      takeaway: "Certificate ID: a1919a24931772a1ee8ea8d5b9a3ba2e7e54504dcedd5784ca48ba01b6a4284e",
      pdfUrl: "certificates/CertificateOfCompletion_Data_Literacy_Exploring_and_Describing_Data.pdf"
    },
    {
      id: "excel-to-sql",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 04, 2026",
      shortId: "ID: 4b4400b7…5a72",
      summary: "1h 24m bridge course translating spreadsheet lookups, filters, and pivots into relational SQL queries.",
      kicker: "LinkedIn Learning · Dec 04, 2026",
      title: "From Excel to SQL",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "1h 24m", label: "Duration" },
        { value: "Dec 04, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 04, 2026 at 04:45PM UTC (1 hour 24 minutes).",
      skills: ["SQL", "Microsoft Excel"],
      takeaway: "Certificate ID: 4b4400b741a3c1f563ca8eb47a0abc65a3e55284006ccee7ff0f186cf7435a72",
      pdfUrl: "certificates/CertificateOfCompletion_From%20Excel%20to%20SQL.pdf"
    },
    {
      id: "office-2024",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 04, 2026",
      shortId: "ID: 2861912b…9935",
      summary: "1h 52m productivity training across Word, Excel, PowerPoint, and Outlook in Microsoft Office 2024 / 365.",
      kicker: "LinkedIn Learning · Dec 04, 2026",
      title: "Learning Office 2024: Word, Excel, PowerPoint, and Outlook",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "1h 52m", label: "Duration" },
        { value: "Dec 04, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 04, 2026 at 06:08PM UTC (1 hour 52 minutes).",
      skills: ["Microsoft Office", "Office 365"],
      takeaway: "Certificate ID: 2861912b0cdd19d659c1584adb6c72c6f49e5472032b175a148002553a229935",
      pdfUrl: "certificates/CertificateOfCompletion_Learning_Office_2024_Word_Excel_PowerPoint.pdf"
    },
    {
      id: "nontech-data-scientists",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Dec 04, 2026",
      shortId: "ID: 157933b3…5cc1",
      summary: "50m course on stakeholder alignment, business translation, and communication for analytical roles.",
      kicker: "LinkedIn Learning · Dec 04, 2026",
      title: "The Non-Technical Skills of Effective Data Scientists",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "50 mins", label: "Duration" },
        { value: "Dec 04, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Dec 04, 2026 at 04:43PM UTC (50 minutes).",
      skills: ["Data Science", "Soft Skills"],
      takeaway: "Certificate ID: 157933b39ae4afe4e4975aa17f880f5b9c7820cb37261f642580f2158b0b5cc1",
      pdfUrl: "certificates/CertificateOfCompletion_The_NonTechnical_Skills_of_Effective_Data.pdf"
    },
    {
      id: "google-sheets",
      category: "data",
      issuer: "LinkedIn Learning",
      issuerStyle: "linkedin",
      date: "Sep 19, 2026",
      shortId: "ID: 5273f814…1668",
      summary: "2h 7m course covering collaborative spreadsheets, dynamic formulas, pivot tables, and chart automation in Google Sheets.",
      kicker: "LinkedIn Learning · Sep 19, 2026",
      title: "Google Sheets Essential Training",
      kpis: [
        { value: "LinkedIn", label: "Issuing Body" },
        { value: "2h 7m", label: "Duration" },
        { value: "Sep 19, 2026", label: "Completed" }
      ],
      overview:
        "Course completed by Akshit Rangra on Sep 19, 2026 at 10:13AM UTC (2 hours 7 minutes).",
      skills: ["Google Sheets"],
      takeaway: "Certificate ID: 5273f81486cd90bb01da99058abab9e0dec070c2106a42e63ebc3f4ef70d1668",
      pdfUrl: "certificates/CertificateOfCompletion_Google%20Sheets%20Essential%20Training.pdf"
    },
    {
      id: "agentic-ai",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 29, 2026",
      shortId: "No: QV5JRL9PE82TE",
      summary: "Completed 2-hour Ernst & Young Associates LLP program exploring autonomous AI agent workflows, reasoning loops, and enterprise deployment.",
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Agentic AI eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "QV5JRL9PE82TE", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Agentic AI eLearning program.",
      skills: [
        "Autonomous AI Agent Architectures & Tool-Use Loops",
        "Task Decomposition, Planning & Multi-Step Reasoning",
        "Human-in-the-Loop Governance for Enterprise Agents",
        "Business Workflow Automation & Operational Impact"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: QV5JRL9PE82TE).",
      pdfUrl: "certificates/Agentic%20AI-certificate.pdf"
    },
    {
      id: "prompt-a-thon",
      category: "ai",
      issuer: "GRIFFIN & ATLANTA",
      issuerStyle: "event",
      date: "Sep 25–26, 2026",
      shortId: "ID: 74951283-BCAC…",
      summary: "Certificate of Participation for competing in PROMPT-A-THON 2026, organised by Student Organisation GRIFFIN in collaboration with ATLANTA.",
      kicker: "Hackathon Certificate · Sep 25–26, 2026",
      title: "PROMPT-A-THON 2026 — Certificate of Participation",
      kpis: [
        { value: "GRIFFIN & ATLANTA", label: "Organised By" },
        { value: "74951283-BCAC…", label: "Verification ID" },
        { value: "Sep 25–26, 2026", label: "Event Dates" }
      ],
      overview:
        "Certificate of Participation presented to Akshit Rangra for participating in PROMPT-A-THON 2026 (25–26 September 2026), organised by Student Organisation GRIFFIN in collaboration with Student Organisation ATLANTA.",
      skills: [
        "Rapid AI Prompt Prototyping Under Hackathon Constraints",
        "Signed by Ayush Jha (Founder & CEO, ATLANTA) & Yashika Bhatia (CEO, Launch Crew)",
        "Collaborative Problem Solving & Solution Pitching",
        "Publicly Verifiable Credential via GiveMyCertificate"
      ],
      takeaway:
        "Official Verification ID: 74951283-BCAC-4615-B1E8-28132787510C.",
      pdfUrl: "certificates/74951283-bcac-4615-b1e8-28132787510c.pdf",
      verifyUrl: "https://verification.givemycertificate.com/v/74951283-bcac-4615-b1e8-28132787510c"
    },
    {
      id: "prompt-engineering",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 27, 2026",
      shortId: "No: ACE37NFOVTS7S",
      summary: "Completed 2-hour EY program mastering structured prompting, role framing, iterative refinement, and applied workplace workflows.",
      kicker: "EY eLearning Certificate · Nov 27, 2026",
      title: "Prompt Engineering for Study and Work eLearning",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "ACE37NFOVTS7S", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Friday, Nov 27, 2026 for successfully completing the Prompt Engineering for Study and Work eLearning program.",
      skills: [
        "Zero-Shot, Few-Shot & Chain-of-Thought Prompting",
        "Context Structuring & Output Format Constraints",
        "Research Synthesis & Executive Writing Workflows",
        "Iterative Prompt Evaluation & Hallucination Reduction"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: ACE37NFOVTS7S).",
      pdfUrl: "certificates/Prompt%20Engineering%20for%20Study%20and%20Work-certificate%20(1).pdf"
    },
    {
      id: "ai-cybersecurity",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 28, 2026",
      shortId: "No: PU99PCZE1YUU4",
      summary: "Completed 2-hour EY program on AI-driven threat detection, anomaly monitoring, defensive automation, and emerging security risks.",
      kicker: "EY eLearning Certificate · Nov 28, 2026",
      title: "AI Powered Cybersecurity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "PU99PCZE1YUU4", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Saturday, Nov 28, 2026 for successfully completing the AI Powered Cybersecurity eLearning program.",
      skills: [
        "AI-Driven Threat Detection & Behavioral Analytics",
        "Automated Incident Triage & Defense Workflows",
        "Adversarial AI, Phishing & Deepfake Risk Awareness",
        "Enterprise Cyber Resilience Posture"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: PU99PCZE1YUU4).",
      pdfUrl: "certificates/AI%20Powered%20Cybersecurity%20-certificate.pdf"
    },
    {
      id: "ai-creativity",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 28, 2026",
      shortId: "No: DL0N9BTP6MVGY",
      summary: "Completed 2-hour EY program exploring generative ideation, brand storytelling, visual concepting, and human-AI creative collaboration.",
      kicker: "EY eLearning Certificate · Nov 28, 2026",
      title: "AI In Creativity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "DL0N9BTP6MVGY", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Saturday, Nov 28, 2026 for successfully completing the AI In Creativity eLearning program.",
      skills: [
        "Generative Brainstorming & Concept Exploration",
        "Brand Narrative & Campaign Ideation with AI",
        "Multimodal Creative Direction & Curation",
        "Balancing Originality with AI Acceleration"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: DL0N9BTP6MVGY).",
      pdfUrl: "certificates/AI%20Creativity%20-certificate.pdf"
    },
    {
      id: "ai-literacy",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Oct 07, 2026",
      shortId: "No: FIMYAELVY52VS",
      summary: "Completed 2-hour EY foundational program covering core AI concepts, machine learning capabilities, limitations, and business applications.",
      kicker: "EY eLearning Certificate · Oct 07, 2026",
      title: "AI Literacy Essentials eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "FIMYAELVY52VS", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Wednesday, Oct 07, 2026 for successfully completing the AI Literacy Essentials eLearning program.",
      skills: [
        "Core Artificial Intelligence & Machine Learning Concepts",
        "Large Language Models: Capabilities & Boundaries",
        "Enterprise AI Use-Case Identification",
        "Foundational AI Fluency for Business Leaders"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: FIMYAELVY52VS).",
      pdfUrl: "certificates/AI%20Literacy%20Essentials-certificate%20(1).pdf"
    },
    {
      id: "entrepreneurship",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 30, 2026",
      shortId: "No: VO7BLT76UITLK",
      summary: "Completed 2-hour EY program covering venture ideation, business model innovation, value-proposition validation, and market execution.",
      kicker: "EY eLearning Certificate · Nov 30, 2026",
      title: "Entrepreneurship & Innovation eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "VO7BLT76UITLK", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 30, 2026 for successfully completing the Entrepreneurship & Innovation eLearning program.",
      skills: [
        "Opportunity Identification & Venture Framing",
        "Business Model Canvas & Value Proposition Design",
        "Customer Discovery & Go-to-Market Experimentation",
        "Innovation Strategy & Scalable Execution"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: VO7BLT76UITLK).",
      pdfUrl: "certificates/Entrepreneurship%20%26%20Innovation-certificate.pdf"
    },
    {
      id: "design-thinking",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 29, 2026",
      shortId: "No: 548TGCXOTFS38",
      summary: "Completed 2-hour EY program covering human-centered problem framing, rapid prototyping, user journey mapping, and interface usability.",
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Design Thinking & UX/UI Fundamentals eLearning",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "548TGCXOTFS38", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Design Thinking & UX/UI Fundamentals eLearning program.",
      skills: [
        "Empathize, Define, Ideate, Prototype & Test Framework",
        "User Journey Mapping & Friction Diagnostics",
        "Wireframing & Information Hierarchy Principles",
        "Usability Testing & Product Iteration"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: 548TGCXOTFS38).",
      pdfUrl: "certificates/Design%20Thinking%20%26%20UX_UI-certificate.pdf"
    },
    {
      id: "responsible-ai",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 30, 2026",
      shortId: "No: XIKWCCN5WYJTD",
      summary: "Completed 2-hour EY program examining AI governance, algorithmic fairness, transparency, accountability, and enterprise risk guardrails.",
      kicker: "EY eLearning Certificate · Nov 30, 2026",
      title: "Responsible AI and Ethics eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "XIKWCCN5WYJTD", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 30, 2026 for successfully completing the Responsible AI and Ethics eLearning program.",
      skills: [
        "AI Fairness, Bias Mitigation & Explainability",
        "Data Privacy, Consent & Regulatory Compliance",
        "Enterprise AI Governance & Accountability Frameworks",
        "Ethical Risk Assessment in Product Deployment"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: XIKWCCN5WYJTD).",
      pdfUrl: "certificates/Responsible%20AI%20%26%20Ethics-certificate.pdf"
    },
    {
      id: "ai-spreadsheets",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 27, 2026",
      shortId: "No: 9LD6VFSVSNWIM",
      summary: "Completed 2-hour EY program applying generative AI to spreadsheet modeling, formula automation, scenario analysis, and tabular workflows.",
      kicker: "EY eLearning Certificate · Nov 27, 2026",
      title: "AI In Spreadsheets eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "9LD6VFSVSNWIM", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Friday, Nov 27, 2026 for successfully completing the AI In Spreadsheets eLearning program.",
      skills: [
        "AI-Assisted Formula Generation & Data Cleaning",
        "Automated Financial & KPI Summary Tables",
        "Scenario Analysis & Sensitivity Modeling Support",
        "Auditability & Error Checking in AI Spreadsheets"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: 9LD6VFSVSNWIM).",
      pdfUrl: "certificates/AI%20in%20Spreadsheets%20-certificate%20(1).pdf"
    },
    {
      id: "ai-productivity",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 23, 2026",
      shortId: "No: GRYR0O0CMZIJ9",
      summary: "Completed 2-hour EY program focused on accelerating research synthesis, executive communication, and daily workflow automation.",
      kicker: "EY eLearning Certificate · Nov 23, 2026",
      title: "AI for Productivity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "GRYR0O0CMZIJ9", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 23, 2026 for successfully completing the AI for Productivity eLearning program.",
      skills: [
        "Workflow Acceleration Across Docs, Decks & Notes",
        "Meeting Summarization & Action-Item Extraction",
        "Structured Analytical Drafting with AI Copilots",
        "Time-Saving Operational Playbooks"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: GRYR0O0CMZIJ9).",
      pdfUrl: "certificates/AI%20for%20Productivity%20-certificate%20(2).pdf"
    },
    {
      id: "media-literacy",
      category: "strategy",
      issuer: "Ernst & Young Associates LLP",
      issuerStyle: "ey",
      date: "Nov 29, 2026",
      shortId: "No: UNFTC89BWE5KD",
      summary: "Completed 2-hour EY program strengthening source verification, critical media evaluation, bias detection, and evidence-based synthesis.",
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Information & Media Literacy eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "UNFTC89BWE5KD", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Information & Media Literacy eLearning program.",
      skills: [
        "Source Credibility & Fact-Checking Methodologies",
        "Evaluating Synthetic Media & Misinformation Signals",
        "Algorithmic Curation & Confirmation Bias Awareness",
        "Evidence-Based Decision Communication"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: UNFTC89BWE5KD).",
      pdfUrl: "certificates/Information%20%26%20Media%20Literacy-certificate.pdf"
    }
  ];

  const CERTIFICATES = Object.fromEntries(CERTIFICATES_LIST.map((c) => [c.id, c]));

  // ---------------------------------------------------------------------------
  // DOM Helpers
  // ---------------------------------------------------------------------------
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------------------
  // Header Scroll State & Mobile Menu
  // ---------------------------------------------------------------------------
  const headerEl = $(".site-header");
  const menuToggle = $("#menu-toggle");
  const primaryNav = $("#primary-nav");
  const navLinks = $$(".nav-link");

  const updateHeaderScroll = () => {
    headerEl?.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const closeMobileNav = () => {
    primaryNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = primaryNav?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMobileNav));

  const sections = $$("main section[id]");
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // ---------------------------------------------------------------------------
  // Hero Auto-Slider (Role Headline & Caption)
  // ---------------------------------------------------------------------------
  const heroSection = $(".hero");
  const heroRoleWord = $("#hero-role-word");
  const heroCaption = $("#hero-caption-text");
  const roleDots = $$(".role-dot");

  const AUTO_SLIDE_MS = 4000;
  let currentSlideIndex = 0;
  let autoSlideTimer = null;

  const renderHeroSlide = (index, animate = true) => {
    const normalizedIndex = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    currentSlideIndex = normalizedIndex;
    const slide = HERO_SLIDES[normalizedIndex];
    if (!slide) return;

    if (!animate) {
      if (heroRoleWord) heroRoleWord.textContent = slide.role;
      if (heroCaption) heroCaption.textContent = slide.caption;
    } else {
      heroRoleWord?.classList.add("is-fading");
      heroCaption?.classList.add("is-fading");
      setTimeout(() => {
        if (heroRoleWord) heroRoleWord.textContent = slide.role;
        if (heroCaption) heroCaption.textContent = slide.caption;
        heroRoleWord?.classList.remove("is-fading");
        heroCaption?.classList.remove("is-fading");
      }, 180);
    }

    roleDots.forEach((dot, idx) => {
      dot.classList.remove("active");
      if (idx === normalizedIndex) {
        void dot.offsetWidth;
        dot.classList.add("active");
      }
    });
  };

  const stopAutoSlide = () => {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
    heroSection?.classList.add("is-paused");
  };

  const startAutoSlide = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoSlide();
    heroSection?.classList.remove("is-paused");
    autoSlideTimer = setInterval(() => {
      renderHeroSlide(currentSlideIndex + 1, true);
    }, AUTO_SLIDE_MS);
  };

  renderHeroSlide(0, false);
  startAutoSlide();

  heroSection?.addEventListener("mouseenter", stopAutoSlide);
  heroSection?.addEventListener("mouseleave", startAutoSlide);
  heroSection?.addEventListener("focusin", stopAutoSlide);
  heroSection?.addEventListener("focusout", (e) => {
    if (!heroSection.contains(e.relatedTarget)) startAutoSlide();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });

  roleDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.slideIndex || "0", 10);
      renderHeroSlide(idx, true);
      startAutoSlide();
    });
  });

  // ---------------------------------------------------------------------------
  // Scroll Reveal & Metric Counters
  // ---------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const formatVal = (val) => {
      if (decimals === 0) return Math.round(val).toLocaleString("en-IN");
      return val.toFixed(decimals);
    };

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${prefix}${formatVal(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${prefix}${formatVal(target)}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  // ---------------------------------------------------------------------------
  // Dynamic Certificate Grid + Search & Category Filtering
  // ---------------------------------------------------------------------------
  const certsGridEl = $("#certs-grid");
  const certEmptyState = $("#cert-empty-state");
  const certSearchInput = $("#cert-search");
  const certFilterBtns = $$("[data-cert-filter]");
  let activeCertFilter = "all";
  let activeCertSearch = "";

  const openCertModalById = (id) => {
    const data = id ? CERTIFICATES[id] : null;
    if (!data || !modalKicker || !modalTitle || !modalBody) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <div class="modal-kpi-strip">
        ${data.kpis
          .map(
            (kpi) => `
          <div>
            <strong>${kpi.value}</strong>
            <span>${kpi.label}</span>
          </div>`
          )
          .join("")}
      </div>
      <h4>Credential Overview</h4>
      <p>${data.overview}</p>
      <h4>Core Competencies Covered</h4>
      <ul>
        ${data.skills.map((skill) => `<li>${skill}</li>`).join("")}
      </ul>
      <h4>Verification Record</h4>
      <p>${data.takeaway}</p>
      <div class="modal-cert-actions">
        ${data.pdfUrl ? `<a class="modal-action-btn" href="${data.pdfUrl}" target="_blank" rel="noopener noreferrer">View Certificate PDF ↗</a>` : ""}
        ${data.verifyUrl ? `<a class="modal-action-btn modal-action-btn-secondary" href="${data.verifyUrl}" target="_blank" rel="noopener noreferrer">Official Verification Link ↗</a>` : ""}
      </div>
    `;
    openModal(detailModal);
  };

  const renderCertificatesGrid = () => {
    if (!certsGridEl) return;
    const query = activeCertSearch.trim().toLowerCase();
    const filtered = CERTIFICATES_LIST.filter((cert) => {
      const matchesCat = activeCertFilter === "all" || cert.category === activeCertFilter;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${cert.title} ${cert.issuer} ${cert.summary} ${cert.skills.join(" ")} ${cert.shortId}`.toLowerCase();
      return haystack.includes(query);
    });

    certsGridEl.innerHTML = filtered
      .map((cert) => {
        const issuerCls =
          cert.issuerStyle === "linkedin"
            ? "cert-issuer-pill cert-issuer-linkedin"
            : cert.issuerStyle === "event"
              ? "cert-issuer-pill cert-issuer-event"
              : "cert-issuer-pill";
        return `
          <article class="cert-card revealed" data-cert-category="${cert.category}">
            <div class="cert-top">
              <span class="${issuerCls}">${cert.issuer}</span>
              <span class="cert-year">${cert.date}</span>
            </div>
            <h3>${cert.title}</h3>
            <p>${cert.summary}</p>
            <div class="cert-footer">
              <span class="cert-id">${cert.shortId}</span>
              <div class="cert-actions">
                <a class="cert-pdf-link" href="${cert.pdfUrl}" target="_blank" rel="noopener noreferrer">PDF ↗</a>
                <button type="button" class="cert-open-btn" data-open-cert="${cert.id}">Details →</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (certEmptyState) {
      certEmptyState.hidden = filtered.length > 0;
    }
  };

  renderCertificatesGrid();

  certsGridEl?.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("[data-open-cert]") : null;
    if (btn instanceof HTMLElement && btn.dataset.openCert) {
      openCertModalById(btn.dataset.openCert);
    }
  });

  certFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCertFilter = btn.dataset.certFilter || "all";
      certFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderCertificatesGrid();
    });
  });

  certSearchInput?.addEventListener("input", (e) => {
    activeCertSearch = e.target instanceof HTMLInputElement ? e.target.value : "";
    renderCertificatesGrid();
  });

  // ---------------------------------------------------------------------------
  // Modals (Project Details, Certificate Details & Resume)
  // ---------------------------------------------------------------------------
  const detailModal = $("#detail-modal");
  const modalKicker = $("#modal-kicker");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close");

  const resumeModal = $("#resume-modal");
  const openResumeBtns = [$("#open-resume-btn"), $("#footer-resume-btn")];
  const resumeCloseBtn = $("#resume-modal-close");
  const printResumeBtn = $("#print-resume-btn");

  let lastFocusedEl = null;

  const openModal = (modal) => {
    lastFocusedEl = document.activeElement;
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal?.querySelector(".modal-close")?.focus();
  };

  const closeModal = (modal) => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl instanceof HTMLElement) lastFocusedEl.focus();
  };

  $$("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openProject;
      const data = id ? PROJECTS[id] : null;
      if (!data || !modalKicker || !modalTitle || !modalBody) return;

      modalKicker.textContent = data.kicker;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `
        <div class="modal-kpi-strip">
          ${data.kpis
            .map(
              (kpi) => `
            <div>
              <strong>${kpi.value}</strong>
              <span>${kpi.label}</span>
            </div>`
            )
            .join("")}
        </div>
        <h4>Project Scope</h4>
        <p>${data.overview}</p>
        <h4>Methodology &amp; Deliverables</h4>
        <ul>
          ${data.deliverables.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <h4>Measured Outcome</h4>
        <p>${data.outcome}</p>
        ${data.pdfUrl ? `<div class="modal-cert-actions"><a class="modal-action-btn" href="${data.pdfUrl}" target="_blank" rel="noopener noreferrer">Open CA Report PDF ↗</a></div>` : ""}
      `;
      openModal(detailModal);
    });
  });

  modalCloseBtn?.addEventListener("click", () => closeModal(detailModal));
  detailModal?.addEventListener("click", (e) => {
    if (e.target === detailModal) closeModal(detailModal);
  });

  openResumeBtns.forEach((btn) => btn?.addEventListener("click", () => openModal(resumeModal)));
  resumeCloseBtn?.addEventListener("click", () => closeModal(resumeModal));
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });
  printResumeBtn?.addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (detailModal?.classList.contains("open")) closeModal(detailModal);
      if (resumeModal?.classList.contains("open")) closeModal(resumeModal);
      closeMobileNav();
    }
  });

  // ---------------------------------------------------------------------------
  // Toast & Copy Email
  // ---------------------------------------------------------------------------
  const toastEl = $("#toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  $$(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "akshitrangra62@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Contact Form Validation
  // ---------------------------------------------------------------------------
  const contactForm = $("#contact-form");
  const nameInput = $("#sender-name");
  const emailInput = $("#sender-email");
  const messageInput = $("#sender-message");
  const errorName = $("#error-name");
  const errorEmail = $("#error-email");
  const errorMessage = $("#error-message");
  const formStatus = $("#form-status");

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nameVal = nameInput?.value.trim() || "";
    const emailVal = emailInput?.value.trim() || "";
    const msgVal = messageInput?.value.trim() || "";

    if (errorName) errorName.textContent = "";
    if (errorEmail) errorEmail.textContent = "";
    if (errorMessage) errorMessage.textContent = "";
    if (formStatus) formStatus.textContent = "";

    if (nameVal.length < 2) {
      if (errorName) errorName.textContent = "Please enter your name.";
      valid = false;
    }
    if (!isValidEmail(emailVal)) {
      if (errorEmail) errorEmail.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (msgVal.length < 10) {
      if (errorMessage) errorMessage.textContent = "Please include a short note (10+ characters).";
      valid = false;
    }

    if (!valid) return;

    if (formStatus) {
      formStatus.textContent = `Thanks, ${nameVal}! Your note has been recorded for Akshit Rangra.`;
    }
    showToast("Message sent successfully");
    contactForm.reset();
  });
})();
