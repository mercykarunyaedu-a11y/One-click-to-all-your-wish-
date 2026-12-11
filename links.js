const LINKS = [
  {
    "category": "Government",
    "icon": "🇮🇳",
    "name": "India.gov.in",
    "description": "National portal for government information, schemes and citizen resources.",
    "url": "https://www.india.gov.in/",
    "tag": "Official portal"
  },
  {
    "category": "Government",
    "icon": "🪪",
    "name": "DigiLocker",
    "description": "Access, store and verify your digital documents.",
    "url": "https://www.digilocker.gov.in/",
    "tag": "Digital documents"
  },
  {
    "category": "Government",
    "icon": "🆔",
    "name": "UIDAI – Aadhaar",
    "description": "Aadhaar services, updates and official information.",
    "url": "https://uidai.gov.in/",
    "tag": "Identity services"
  },
  {
    "category": "Government",
    "icon": "🛂",
    "name": "Passport Seva",
    "description": "Passport applications, appointments and application tracking.",
    "url": "https://www.passportindia.gov.in/",
    "tag": "Passport services"
  },
  {
    "category": "Government",
    "icon": "🧾",
    "name": "National Government Services",
    "description": "Discover central and state government services.",
    "url": "https://services.india.gov.in/",
    "tag": "Citizen services"
  },
  {
    "category": "Government",
    "icon": "💳",
    "name": "Income Tax e-Filing",
    "description": "Income tax returns, payments and taxpayer services.",
    "url": "https://www.incometax.gov.in/",
    "tag": "Tax services"
  },
  {
    "category": "Government",
    "icon": "📦",
    "name": "GST Portal",
    "description": "GST registration, returns and taxpayer services.",
    "url": "https://www.gst.gov.in/",
    "tag": "Tax services"
  },
  {
    "category": "Government",
    "icon": "🏢",
    "name": "MCA Services",
    "description": "Company registration and corporate affairs services.",
    "url": "https://www.mca.gov.in/",
    "tag": "Business compliance"
  },
  {
    "category": "Healthcare",
    "icon": "🏥",
    "name": "eSanjeevani",
    "description": "Government telemedicine service and online consultation.",
    "url": "https://esanjeevani.mohfw.gov.in/",
    "tag": "Online consultation"
  },
  {
    "category": "Healthcare",
    "icon": "🩺",
    "name": "Ministry of Health",
    "description": "Health policies, public programmes and official updates.",
    "url": "https://mohfw.gov.in/",
    "tag": "Health information"
  },
  {
    "category": "Healthcare",
    "icon": "🧬",
    "name": "Ayushman Bharat Digital Mission",
    "description": "Explore India's digital health ecosystem.",
    "url": "https://abdm.gov.in/",
    "tag": "Digital health"
  },
  {
    "category": "Healthcare",
    "icon": "🏨",
    "name": "ORS Patient Portal",
    "description": "Online registration at participating government hospitals.",
    "url": "https://ors.gov.in/",
    "tag": "Hospital services"
  },
  {
    "category": "Healthcare",
    "icon": "💊",
    "name": "National Health Mission",
    "description": "Public health programmes and resources.",
    "url": "https://nhm.gov.in/",
    "tag": "Public health"
  },
  {
    "category": "Education",
    "icon": "🎓",
    "name": "National Scholarship Portal",
    "description": "Scholarship information and application services.",
    "url": "https://scholarships.gov.in/",
    "tag": "Scholarships"
  },
  {
    "category": "Education",
    "icon": "📚",
    "name": "SWAYAM",
    "description": "Online courses from Indian institutions.",
    "url": "https://swayam.gov.in/",
    "tag": "Online learning"
  },
  {
    "category": "Education",
    "icon": "🧑‍💻",
    "name": "NPTEL",
    "description": "Technical courses and certification from IITs and IISc.",
    "url": "https://nptel.ac.in/",
    "tag": "Courses"
  },
  {
    "category": "Education",
    "icon": "📝",
    "name": "National Testing Agency",
    "description": "Entrance examination notices, applications and results.",
    "url": "https://nta.ac.in/",
    "tag": "Examinations"
  },
  {
    "category": "Education",
    "icon": "🏫",
    "name": "UGC",
    "description": "University and higher education information.",
    "url": "https://www.ugc.gov.in/",
    "tag": "Higher education"
  },
  {
    "category": "Education",
    "icon": "📖",
    "name": "National Digital Library",
    "description": "Digital academic and learning resources.",
    "url": "https://ndl.iitkgp.ac.in/",
    "tag": "Study resources"
  },
  {
    "category": "Jobs",
    "icon": "💼",
    "name": "National Career Service",
    "description": "Job search, career guidance and employment services.",
    "url": "https://www.ncs.gov.in/",
    "tag": "Job portal"
  },
  {
    "category": "Jobs",
    "icon": "🏛️",
    "name": "UPSC",
    "description": "Civil service examination notices and recruitment information.",
    "url": "https://upsc.gov.in/",
    "tag": "Government jobs"
  },
  {
    "category": "Jobs",
    "icon": "📋",
    "name": "Staff Selection Commission",
    "description": "Recruitment notices, applications and examination updates.",
    "url": "https://ssc.gov.in/",
    "tag": "Government jobs"
  },
  {
    "category": "Jobs",
    "icon": "🚆",
    "name": "Railway Recruitment Boards",
    "description": "Indian Railways recruitment information and applications.",
    "url": "https://www.rrbapply.gov.in/",
    "tag": "Railway jobs"
  },
  {
    "category": "Industry & Business",
    "icon": "🏭",
    "name": "Ministry of MSME",
    "description": "Schemes, policies and support for small businesses.",
    "url": "https://msme.gov.in/",
    "tag": "MSME support"
  },
  {
    "category": "Industry & Business",
    "icon": "🚀",
    "name": "Startup India",
    "description": "Startup recognition, resources and ecosystem support.",
    "url": "https://www.startupindia.gov.in/",
    "tag": "Startup ecosystem"
  },
  {
    "category": "Industry & Business",
    "icon": "🛒",
    "name": "Government e-Marketplace",
    "description": "Public procurement marketplace for government buyers and sellers.",
    "url": "https://gem.gov.in/",
    "tag": "Procurement"
  },
  {
    "category": "Industry & Business",
    "icon": "📦",
    "name": "DGFT",
    "description": "Import, export and foreign trade services.",
    "url": "https://www.dgft.gov.in/",
    "tag": "Trade services"
  },
  {
    "category": "Industry & Business",
    "icon": "🧾",
    "name": "Udyam Registration",
    "description": "Official MSME registration portal.",
    "url": "https://udyamregistration.gov.in/",
    "tag": "Business registration"
  },
  {
    "category": "Travel",
    "icon": "🚆",
    "name": "IRCTC",
    "description": "Official railway ticket booking and travel services.",
    "url": "https://www.irctc.co.in/",
    "tag": "Train booking"
  },
  {
    "category": "Travel",
    "icon": "✈️",
    "name": "Airports Authority of India",
    "description": "Airport information and aviation services.",
    "url": "https://www.aai.aero/",
    "tag": "Air travel"
  },
  {
    "category": "Travel",
    "icon": "🧭",
    "name": "Incredible India",
    "description": "Official tourism information, destinations and travel inspiration.",
    "url": "https://www.incredibleindia.gov.in/",
    "tag": "Tourism"
  },
  {
    "category": "Travel",
    "icon": "🛣️",
    "name": "NHAI",
    "description": "National highway information and road development resources.",
    "url": "https://nhai.gov.in/",
    "tag": "Road travel"
  },
  {
    "category": "Travel",
    "icon": "🛫",
    "name": "AirSewa",
    "description": "Air passenger grievance and support portal.",
    "url": "https://airsewa.gov.in/",
    "tag": "Passenger support"
  },
  {
    "category": "Hotels",
    "icon": "🏨",
    "name": "Taj Hotels",
    "description": "Official hotel information and reservations.",
    "url": "https://www.tajhotels.com/",
    "tag": "Hotel reservations"
  },
  {
    "category": "Hotels",
    "icon": "🛎️",
    "name": "ITC Hotels",
    "description": "Official hotel brand information and reservations.",
    "url": "https://www.itchotels.com/",
    "tag": "Hotel reservations"
  },
  {
    "category": "Hotels",
    "icon": "🌴",
    "name": "The Leela",
    "description": "Official luxury hotel information and reservations.",
    "url": "https://www.theleela.com/",
    "tag": "Hotel reservations"
  },
  {
    "category": "Hotels",
    "icon": "🏩",
    "name": "Oberoi Hotels",
    "description": "Official Oberoi Hotels & Resorts website.",
    "url": "https://www.oberoihotels.com/",
    "tag": "Hotel reservations"
  },
  {
    "category": "Hotels",
    "icon": "🛏️",
    "name": "Marriott",
    "description": "Official Marriott hotel website and reservations.",
    "url": "https://www.marriott.com/",
    "tag": "Hotel reservations"
  },
  {
    "category": "Finance",
    "icon": "🏦",
    "name": "Reserve Bank of India",
    "description": "Central bank information, regulations and consumer resources.",
    "url": "https://www.rbi.org.in/",
    "tag": "Banking information"
  },
  {
    "category": "Finance",
    "icon": "📈",
    "name": "SEBI",
    "description": "Securities market regulation and investor education.",
    "url": "https://www.sebi.gov.in/",
    "tag": "Investor resources"
  },
  {
    "category": "Finance",
    "icon": "💸",
    "name": "NPCI",
    "description": "UPI and retail payment ecosystem information.",
    "url": "https://www.npci.org.in/",
    "tag": "Digital payments"
  },
  {
    "category": "Finance",
    "icon": "📊",
    "name": "EPFO",
    "description": "Provident fund member and employer services.",
    "url": "https://www.epfindia.gov.in/",
    "tag": "Provident fund"
  },
  {
    "category": "Finance",
    "icon": "🛡️",
    "name": "IRDAI",
    "description": "Insurance regulation and policyholder information.",
    "url": "https://irdai.gov.in/",
    "tag": "Insurance"
  },
  {
    "category": "Utilities",
    "icon": "⚡",
    "name": "National Power Portal",
    "description": "Power sector information and data.",
    "url": "https://npp.gov.in/",
    "tag": "Electricity"
  },
  {
    "category": "Utilities",
    "icon": "💧",
    "name": "Jal Jeevan Mission",
    "description": "Rural drinking water mission information.",
    "url": "https://jaljeevanmission.gov.in/",
    "tag": "Water services"
  },
  {
    "category": "Utilities",
    "icon": "🌦️",
    "name": "India Meteorological Department",
    "description": "Weather forecasts, warnings and climate information.",
    "url": "https://mausam.imd.gov.in/",
    "tag": "Weather"
  },
  {
    "category": "Utilities",
    "icon": "🌍",
    "name": "Central Pollution Control Board",
    "description": "Pollution monitoring and environmental information.",
    "url": "https://cpcb.nic.in/",
    "tag": "Environment"
  },
  {
    "category": "Safety",
    "icon": "🚨",
    "name": "NDMA",
    "description": "Disaster preparedness, guidance and official alerts.",
    "url": "https://ndma.gov.in/",
    "tag": "Disaster support"
  },
  {
    "category": "Safety",
    "icon": "🚔",
    "name": "National Cyber Crime Portal",
    "description": "Report cybercrime and access cyber safety resources.",
    "url": "https://cybercrime.gov.in/",
    "tag": "Cyber safety"
  },
  {
    "category": "Safety",
    "icon": "🆘",
    "name": "Emergency Response Support System",
    "description": "India's emergency response information.",
    "url": "https://112.gov.in/",
    "tag": "Emergency"
  },
  {
    "category": "Legal",
    "icon": "⚖️",
    "name": "eCourts Services",
    "description": "Case status, court orders and cause lists.",
    "url": "https://ecourts.gov.in/",
    "tag": "Court services"
  },
  {
    "category": "Legal",
    "icon": "📜",
    "name": "India Code",
    "description": "Central and state legislation repository.",
    "url": "https://www.indiacode.nic.in/",
    "tag": "Legal information"
  },
  {
    "category": "Legal",
    "icon": "🤝",
    "name": "NALSA",
    "description": "Legal aid and access to justice information.",
    "url": "https://nalsa.gov.in/",
    "tag": "Legal assistance"
  },
  {
    "category": "Communication",
    "icon": "📮",
    "name": "India Post",
    "description": "Postal services, tracking and postal information.",
    "url": "https://www.indiapost.gov.in/",
    "tag": "Postal services"
  },
  {
    "category": "Communication",
    "icon": "📡",
    "name": "TRAI",
    "description": "Telecom regulatory information and consumer resources.",
    "url": "https://www.trai.gov.in/",
    "tag": "Telecom"
  },
  {
    "category": "Environment",
    "icon": "🌳",
    "name": "MoEFCC",
    "description": "Environment, forest and climate change information.",
    "url": "https://moef.gov.in/",
    "tag": "Environment"
  },
  {
    "category": "Environment",
    "icon": "🐅",
    "name": "Forest Survey of India",
    "description": "Forest cover reports and forest resource information.",
    "url": "https://fsi.nic.in/",
    "tag": "Forest information"
  }
];
