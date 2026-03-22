
const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwflBbN7Wvv6LmN3CoFlWLH4uYqCt6DJbDRzzz_rbpxqf6GOTgomIRUFumI6BVwOEUJ/exec"; // Optional: paste your Google Apps Script Web App URL here
const SALES_NUMBER = "09604092947";
const CS_NUMBER = "09151682910";
const BARANGAYS = [
  "Barangay I",
  "Barangay II",
  "Barangay III",
  "Barangay IV",
  "Barangay V",
  "Buhangin",
  "Calabuanan",
  "Obligacion",
  "Pingit",
  "Reserva",
  "Sabang",
  "Suclayin",
  "Zabali"
];
const translations = {
  "en": {
    "top.sales": "Sales / Application: 0960 409 2947",
    "top.cs": "Customer Service (Fiber): 0915 168 2910",
    "nav.home": "Home",
    "nav.plans": "Plans",
    "nav.coverage": "Coverage",
    "nav.apply": "Application",
    "nav.support": "Support",
    "nav.faqs": "FAQs",
    "nav.contact": "Contact",
    "nav.partners": "Partners",
    "nav.partners": "Partners",
    "nav.lang": "Language",
    "cta.applyNow": "Apply Now",
    "cta.viewPlans": "View Plans",
    "cta.checkCoverage": "Check Coverage",
    "home.kicker": "Trusted local fiber provider in Baler, Aurora",
    "home.title1": "UNLI",
    "home.title2": "Fiber",
    "home.title3": "Internet",
    "home.ribbon": "Mas Mura • Mabilis • Maasahan",
    "home.copy": "Professional residential fiber internet with straightforward monthly plans, unlimited data, fast local support, and coverage inquiries across all barangays in Baler, Aurora.",
    "home.badge1": "Unlimited data",
    "home.badge2": "Postpaid • 30-day cycle",
    "home.badge3": "Up to 30 devices",
    "home.badge4": "Coverage subject to validation",
    "home.mini1Title": "Installation Fee",
    "home.mini1Text": "One-time installation fee of ₱500.",
    "home.mini2Title": "Plan Speeds",
    "home.mini2Text": "Residential plans from 35 Mbps up to 100 Mbps.",
    "home.mini3Title": "Coverage",
    "home.mini3Text": "Coverage inquiries accepted in all Baler barangays.",
    "home.mini4Title": "Support",
    "home.mini4Text": "Local customer service and maintenance support.",
    "home.card1Title": "Starting Monthly",
    "home.card1Text": "Simple monthly plans for homes and families.",
    "home.orbLabel": "Plan Speeds",
    "home.check1": "Unlimited fiber internet",
    "home.check2": "2–3 day installation after confirmation",
    "home.check3": "Fast local support within the area",
    "home.check4": "Call or text to apply quickly",
    "home.photoKicker": "Residential Fiber",
    "home.photoTitle": "Stable internet for work, streaming, and everyday home use.",
    "home.photoText": "Professional local support for homes in Baler, Aurora with plans designed for families and connected households.",
    "home.photoBadge1": "Whole-family ready",
    "home.photoBadge2": "Local support",
    "plans.bannerKicker": "Plans & Speeds",
    "plans.bannerTitle": "Choose the plan that matches your household usage.",
    "plans.bannerText": "All plans are unlimited, residential, and billed postpaid every 30 days. Installation fee is ₱500.",
    "plans.bannerPill1": "Unlimited",
    "plans.bannerPill2": "35–100 Mbps",
    "plans.bannerPill3": "Up to 30 devices",
    "plans.p600": "Plan 600",
    "plans.p700": "Plan 700",
    "plans.p800": "Plan 800",
    "plans.p1000": "Plan 1000",
    "plans.per": "/ month",
    "plans.desc600": "For everyday browsing, messaging, online classes, and light streaming.",
    "plans.desc700": "Balanced for streaming, remote work, and regular family use.",
    "plans.desc800": "Strong value for connected homes with multiple users and regular streaming.",
    "plans.desc1000": "Best for heavier household usage, more devices, and higher bandwidth needs.",
    "plans.feature1": "Unlimited fiber internet",
    "plans.feature2": "Postpaid • 30-day cycle",
    "plans.feature3": "Up to 30 connected devices*",
    "plans.choose": "Choose Plan",
    "plans.chooseNow": "Choose Plan",
    "plans.recommended": "Recommended",
    "plans.best": "Best",
    "plans.note": "*Actual performance may vary depending on router placement, usage, and line conditions.",
    "plans.reliability": "Approx. 90% service reliability.",
    "coverage.bannerKicker": "Coverage",
    "coverage.bannerTitle": "Check coverage in any barangay in Baler, Aurora.",
    "coverage.bannerText": "Submit your exact barangay and landmark. Final availability depends on line route, distance, and serviceability validation.",
    "coverage.bannerPill1": "13 barangays",
    "coverage.bannerPill2": "Location validation required",
    "coverage.formKicker": "Coverage Checker",
    "coverage.formTitle": "Send your location details.",
    "coverage.formText": "We’ll review your barangay, exact location, and contact number, then follow up for serviceability confirmation.",
    "coverage.barangay": "Barangay",
    "coverage.mobile": "Mobile number",
    "coverage.street": "Street / Landmark",
    "coverage.mobilePh": "09XXXXXXXXX",
    "coverage.streetPh": "Street name, purok, or nearby landmark",
    "coverage.submit": "Submit Coverage Check",
    "coverage.sms": "Text instead",
    "coverage.listKicker": "Baler Barangays",
    "coverage.listTitle": "Coverage inquiries accepted in all listed barangays.",
    "coverage.listText": "Final installation availability remains subject to exact location and line validation.",
    "coverage.noteTitle": "Usual installation timeline",
    "coverage.noteText": "Usually 2–3 days after confirmation and slot availability.",
    "coverage.msgSuccess": "Your coverage inquiry is ready. Please text it as well so our team can confirm your exact location.",
    "coverage.msgSaved": "Also saved to the lead sheet.",
    "coverage.msgSheetError": "Not saved to the lead sheet. Check the Apps Script URL in app.js.",
    "apply.bannerKicker": "Application",
    "apply.bannerTitle": "Start your fiber application online.",
    "apply.bannerText": "Fill out your details and preferred plan. Our team will manually review the application and contact you for coverage and installation scheduling.",
    "apply.bannerPill1": "₱500 installation fee",
    "apply.bannerPill2": "Postpaid • 30-day cycle",
    "apply.formKicker": "Application Form",
    "apply.formTitle": "Submit your details.",
    "apply.formText": "Please complete your name, contact number, barangay, exact address, and preferred plan.",
    "apply.name": "Full name",
    "apply.mobile": "Mobile number",
    "apply.barangay": "Barangay",
    "apply.plan": "Preferred plan",
    "apply.address": "Exact address",
    "apply.notes": "Notes",
    "apply.namePh": "Full name",
    "apply.mobilePh": "09XXXXXXXXX",
    "apply.addressPh": "House / street / purok / barangay / landmark",
    "apply.notesPh": "Preferred install schedule, landmark, or other helpful notes",
    "apply.planPlaceholder": "Choose a plan",
    "apply.submit": "Submit Application",
    "apply.sms": "Or text application",
    "apply.processKicker": "Process",
    "apply.processTitle": "What happens next?",
    "apply.processText": "Our team reviews each application, validates the location, and coordinates the schedule directly with you.",
    "apply.step1Title": "Review",
    "apply.step1Text": "We review your location and selected plan.",
    "apply.step2Title": "Validation",
    "apply.step2Text": "We confirm serviceability and installation requirements.",
    "apply.step3Title": "Scheduling",
    "apply.step3Text": "We coordinate the installation schedule with you.",
    "apply.step4Title": "Activation",
    "apply.step4Text": "Your connection is installed and activated.",
    "apply.summaryTitle": "Application summary",
    "apply.summaryText": "Installation fee: ₱500 • Unlimited plans • Customer service available",
    "apply.msgSaved": "✅ Submitted successfully.",
    "apply.msgSubmitting": "Submitting...",
    "apply.refLabel": "Reference No.",
    "apply.refHint": "Please save this reference number for follow-up.",
    "apply.msgFallback": "Application prepared. Please send it via text so the team can review it right away.",
    "apply.msgSheetError": "Could not save to the lead sheet. Text submission is ready below.",
    "support.bannerKicker": "Support",
    "support.bannerTitle": "Customer assistance before and after installation.",
    "support.bannerText": "For troubleshooting, installation follow-ups, and service concerns, our team is ready to assist.",
    "support.bannerPill1": "Local maintenance team",
    "support.bannerPill2": "Customer service available",
    "support.card1Title": "Installation scheduling",
    "support.card1Text": "Typical installation is 2–3 days after confirmation and slot availability.",
    "support.card1Btn": "Go to Application",
    "support.card2Title": "Repair and maintenance",
    "support.card2Text": "A maintenance team is within the area for faster support coordination when on-site checking is needed.",
    "support.card2Btn": "Contact Support",
    "support.card3Title": "If Wi‑Fi feels slow",
    "support.card3Text": "Reboot the router first. If the issue continues, text or call customer service for assistance.",
    "support.card3Btn": "Text Customer Service",
    "support.ctaTitle": "Need help right now?",
    "support.ctaText": "Customer Service (Fiber): 0915 168 2910",
    "support.callBtn": "Call Customer Service",
    "support.faqBtn": "Open FAQs",
    "faq.bannerKicker": "FAQs",
    "faq.bannerTitle": "Frequently asked questions.",
    "faq.bannerText": "Quick answers about plans, billing cycle, installation, coverage, and support.",
    "faq.bannerPill1": "12 common questions",
    "faq.bannerPill2": "Tap to expand",
    "faq.cardKicker": "Customer Information",
    "faq.cardTitle": "Need a quick answer?",
    "faq.cardText": "These answers summarize the current residential service details on the website.",
    "faq.q1": "How much is installation?",
    "faq.a1": "Installation fee is <b>₱500</b> (one-time).",
    "faq.q2": "How much is monthly?",
    "faq.a2": "Monthly fee depends on the plan: <b>₱600</b>, <b>₱700</b>, <b>₱800</b>, or <b>₱1000</b>.",
    "faq.q3": "Prepaid or postpaid? When do I pay?",
    "faq.a3": "This is <b>postpaid</b>. Billing is on a <b>30-day cycle</b>.",
    "faq.q4": "How many Mbps?",
    "faq.a4": "Plans range from <b>35 Mbps</b> up to <b>100 Mbps</b>.",
    "faq.q5": "How many devices can connect?",
    "faq.a5": "Up to <b>30 devices</b> can connect, depending on usage and signal conditions.",
    "faq.q6": "How do I pay?",
    "faq.a6": "Billing is postpaid. The team will guide you on billing and payment instructions during account setup.",
    "faq.q7": "Is this unlimited?",
    "faq.a7": "Yes — unlimited internet with no data capping.",
    "faq.q8": "What areas are covered?",
    "faq.a8": "Coverage inquiries are accepted for all barangays in Baler, Aurora. Final availability depends on exact location and line validation.",
    "faq.q9": "Fastest way to apply?",
    "faq.a9": "Submit the online application or text / call the sales number so the team can confirm coverage and schedule installation.",
    "faq.q10": "How long does installation take?",
    "faq.a10": "Usually <b>2–3 days</b> after confirmation and schedule availability.",
    "faq.q11": "Is the repair team fast?",
    "faq.a11": "Yes — a maintenance team is within the area for faster support coordination.",
    "faq.q12": "Wi‑Fi is slow — what should I do first?",
    "faq.a12": "Reboot the router first. If the issue continues, contact customer service for assistance.",
    "contact.bannerKicker": "Contact",
    "contact.bannerTitle": "Reach the right team quickly.",
    "contact.bannerText": "Use the sales number for applications and coverage checks, and the customer service number for service concerns and troubleshooting.",
    "contact.bannerPill1": "Sales / Application",
    "contact.bannerPill2": "Customer Service",
    "contact.salesKicker": "Sales",
    "contact.salesTitle": "Sales / Application",
    "contact.salesText": "For new applications, plan selection, and coverage inquiries.",
    "contact.phoneLabel": "Phone",
    "contact.emailLabel": "Email",
    "contact.callSalesBtn": "Call Sales",
    "contact.textSalesBtn": "Text Sales",
    "contact.supportKicker": "Support",
    "contact.supportTitle": "Customer Service (Fiber)",
    "contact.supportText": "For follow-up, troubleshooting, and repair coordination.",
    "contact.csLabel": "Customer Service",
    "contact.tipLabel": "Tip",
    "contact.tipValue": "Reboot router first before reporting slow Wi‑Fi.",
    "contact.callCsBtn": "Call Customer Service",
    "contact.textCsBtn": "Text Customer Service",
    "footer.line": "Residential fiber internet • Baler, Aurora • Coverage inquiries across all barangays in Baler",
    "meta.home.title": "Migz Network and Data Solutions | Home",
    "meta.home.desc": "Migz Network and Data Solutions offers residential fiber internet in Baler, Aurora with unlimited plans, coverage checks, and online applications.",
    "meta.plans.title": "Migz Network and Data Solutions | Plans",
    "meta.plans.desc": "View residential fiber internet plans from 35 Mbps to 100 Mbps in Baler, Aurora.",
    "meta.coverage.title": "Migz Network and Data Solutions | Coverage",
    "meta.coverage.desc": "Check fiber coverage by barangay in Baler, Aurora.",
    "meta.apply.title": "Migz Network and Data Solutions | Application",
    "meta.apply.desc": "Apply online for residential fiber internet from Migz Network and Data Solutions.",
    "meta.support.title": "Migz Network and Data Solutions | Support",
    "meta.support.desc": "Customer support and troubleshooting for Migz Network and Data Solutions fiber service.",
    "meta.faq.title": "Migz Network and Data Solutions | FAQs",
    "meta.faq.desc": "Frequently asked questions about Migz Network and Data Solutions fiber internet.",
    "meta.contact.title": "Migz Network and Data Solutions | Contact",
    "meta.contact.desc": "Contact Migz Network and Data Solutions for applications, coverage checks, and support."
  },
  "tl": {
    "top.sales": "Sales / Application: 0960 409 2947",
    "top.cs": "Customer Service (Fiber): 0915 168 2910",
    "nav.home": "Home",
    "nav.plans": "Plans",
    "nav.coverage": "Coverage",
    "nav.apply": "Application",
    "nav.support": "Support",
    "nav.faqs": "FAQs",
    "nav.contact": "Contact",
    "nav.partners": "Partners",
    "nav.lang": "Language",
    "cta.applyNow": "Apply Now",
    "cta.viewPlans": "View Plans",
    "cta.checkCoverage": "Check Coverage",
    "home.kicker": "Trusted local fiber provider sa Baler, Aurora",
    "home.title1": "UNLI",
    "home.title2": "Fiber",
    "home.title3": "Internet",
    "home.ribbon": "Mas Mura • Mabilis • Maasahan",
    "home.copy": "Professional residential fiber internet na may straightforward monthly plans, unlimited data, fast local support, at coverage inquiries sa lahat ng barangays ng Baler, Aurora.",
    "home.badge1": "Unlimited data",
    "home.badge2": "Postpaid • 30-day cycle",
    "home.badge3": "Up to 30 devices",
    "home.badge4": "Subject sa validation ang coverage",
    "home.mini1Title": "Installation Fee",
    "home.mini1Text": "One-time installation fee na ₱500.",
    "home.mini2Title": "Plan Speeds",
    "home.mini2Text": "Residential plans mula 35 Mbps hanggang 100 Mbps.",
    "home.mini3Title": "Coverage",
    "home.mini3Text": "Accepted ang coverage inquiries sa lahat ng Baler barangays.",
    "home.mini4Title": "Support",
    "home.mini4Text": "May local customer service at maintenance support.",
    "home.card1Title": "Starting Monthly",
    "home.card1Text": "Simple monthly plans para sa homes at families.",
    "home.orbLabel": "Plan Speeds",
    "home.check1": "Unlimited fiber internet",
    "home.check2": "2–3 day installation after confirmation",
    "home.check3": "Fast local support within the area",
    "home.check4": "Call or text para mabilis mag-apply",
    "home.photoKicker": "Residential Fiber",
    "home.photoTitle": "Stable internet para sa work, streaming, at everyday home use.",
    "home.photoText": "Professional local support for homes in Baler, Aurora, with plans para sa pamilya at connected households.",
    "home.photoBadge1": "Whole-family ready",
    "home.photoBadge2": "Local support",
    "plans.bannerKicker": "Plans & Speeds",
    "plans.bannerTitle": "Piliin ang plan na bagay sa household usage ninyo.",
    "plans.bannerText": "Lahat ng plans ay unlimited, residential, at billed postpaid every 30 days. Installation fee ay ₱500.",
    "plans.bannerPill1": "Unlimited",
    "plans.bannerPill2": "35–100 Mbps",
    "plans.bannerPill3": "Up to 30 devices",
    "plans.p600": "Plan 600",
    "plans.p700": "Plan 700",
    "plans.p800": "Plan 800",
    "plans.p1000": "Plan 1000",
    "plans.per": "/ month",
    "plans.desc600": "Para sa everyday browsing, messaging, online classes, at light streaming.",
    "plans.desc700": "Balanced para sa streaming, remote work, at regular family use.",
    "plans.desc800": "Sulit para sa connected homes na may maraming users at regular streaming.",
    "plans.desc1000": "Best para sa heavier household usage, more devices, at higher bandwidth needs.",
    "plans.feature1": "Unlimited fiber internet",
    "plans.feature2": "Postpaid • 30-day cycle",
    "plans.feature3": "Up to 30 connected devices*",
    "plans.choose": "Choose Plan",
    "plans.chooseNow": "Choose Plan",
    "plans.recommended": "Recommended",
    "plans.best": "Best",
    "plans.note": "*Actual performance puwedeng mag-vary depende sa router placement, usage, at line conditions.",
    "plans.reliability": "Approx. 90% service reliability.",
    "coverage.bannerKicker": "Coverage",
    "coverage.bannerTitle": "I-check ang coverage sa kahit anong barangay sa Baler, Aurora.",
    "coverage.bannerText": "I-submit ang exact barangay at landmark mo. Ang final availability ay depende sa line route, distance, at serviceability validation.",
    "coverage.bannerPill1": "13 barangays",
    "coverage.bannerPill2": "Kailangan ng location validation",
    "coverage.formKicker": "Coverage Checker",
    "coverage.formTitle": "I-send ang location details mo.",
    "coverage.formText": "Ire-review namin ang barangay, exact location, at contact number mo, tapos magfo-follow up kami para sa serviceability confirmation.",
    "coverage.barangay": "Barangay",
    "coverage.mobile": "Mobile number",
    "coverage.street": "Street / Landmark",
    "coverage.mobilePh": "09XXXXXXXXX",
    "coverage.streetPh": "Street name, purok, o nearby landmark",
    "coverage.submit": "Submit Coverage Check",
    "coverage.sms": "Text instead",
    "coverage.listKicker": "Baler Barangays",
    "coverage.listTitle": "Accepted ang coverage inquiries sa lahat ng listed barangays.",
    "coverage.listText": "Final installation availability ay subject pa rin sa exact location at line validation.",
    "coverage.noteTitle": "Usual installation timeline",
    "coverage.noteText": "Usually 2–3 days after confirmation at slot availability.",
    "coverage.msgSuccess": "Ready na ang coverage inquiry mo. Paki-text din ito para ma-confirm ng team ang exact location.",
    "coverage.msgSaved": "Na-save rin ito sa lead sheet.",
    "coverage.msgSheetError": "Hindi na-save sa lead sheet. I-check ang Apps Script URL sa app.js.",
    "apply.bannerKicker": "Application",
    "apply.bannerTitle": "Simulan ang fiber application online.",
    "apply.bannerText": "I-fill out ang details at preferred plan mo. Manual na rereviewhin ng team namin ang application at kokontakin ka para sa coverage at installation scheduling.",
    "apply.bannerPill1": "₱500 installation fee",
    "apply.bannerPill2": "Postpaid • 30-day cycle",
    "apply.formKicker": "Application Form",
    "apply.formTitle": "I-submit ang details mo.",
    "apply.formText": "Pakicomplete ang name, contact number, barangay, exact address, at preferred plan mo.",
    "apply.name": "Full name",
    "apply.mobile": "Mobile number",
    "apply.barangay": "Barangay",
    "apply.plan": "Preferred plan",
    "apply.address": "Exact address",
    "apply.notes": "Notes",
    "apply.namePh": "Full name",
    "apply.mobilePh": "09XXXXXXXXX",
    "apply.addressPh": "House / street / purok / barangay / landmark",
    "apply.notesPh": "Preferred install schedule, landmark, o ibang helpful notes",
    "apply.planPlaceholder": "Choose a plan",
    "apply.submit": "Submit Application",
    "apply.sms": "Or text application",
    "apply.processKicker": "Process",
    "apply.processTitle": "Ano ang next?",
    "apply.processText": "Ni-review ng team namin ang bawat application, vina-validate ang location, at kino-coordinate ang schedule directly sa'yo.",
    "apply.step1Title": "Review",
    "apply.step1Text": "Ire-review namin ang location at selected plan mo.",
    "apply.step2Title": "Validation",
    "apply.step2Text": "Ico-confirm namin ang serviceability at installation requirements.",
    "apply.step3Title": "Scheduling",
    "apply.step3Text": "Ico-coordinate namin ang installation schedule with you.",
    "apply.step4Title": "Activation",
    "apply.step4Text": "Mai-install at maa-activate ang connection mo.",
    "apply.summaryTitle": "Application summary",
    "apply.summaryText": "Installation fee: ₱500 • Unlimited plans • May customer service",
    "apply.msgSaved": "✅ Submitted successfully.",
    "apply.msgSubmitting": "Submitting...",
    "apply.refLabel": "Reference No.",
    "apply.refHint": "Paki-save ang reference number na ito for follow-up.",
    "apply.msgFallback": "Ready na ang application mo. Pakisend via text para ma-review agad ng team.",
    "apply.msgSheetError": "Hindi na-save sa lead sheet. Ready na ang text submission sa ibaba.",
    "support.bannerKicker": "Support",
    "support.bannerTitle": "Customer assistance bago at pagkatapos ng installation.",
    "support.bannerText": "Para sa troubleshooting, installation follow-ups, at service concerns, ready tumulong ang team namin.",
    "support.bannerPill1": "Local maintenance team",
    "support.bannerPill2": "Customer service available",
    "support.card1Title": "Installation scheduling",
    "support.card1Text": "Typical installation ay 2–3 days after confirmation at slot availability.",
    "support.card1Btn": "Go to Application",
    "support.card2Title": "Repair and maintenance",
    "support.card2Text": "May maintenance team within the area para mas mabilis ang support coordination kapag kailangan ng on-site checking.",
    "support.card2Btn": "Contact Support",
    "support.card3Title": "Kapag mabagal ang Wi‑Fi",
    "support.card3Text": "I-reboot muna ang router. Kapag tuloy pa rin ang issue, mag-text o tumawag sa customer service.",
    "support.card3Btn": "Text Customer Service",
    "support.ctaTitle": "Need help right now?",
    "support.ctaText": "Customer Service (Fiber): 0915 168 2910",
    "support.callBtn": "Call Customer Service",
    "support.faqBtn": "Open FAQs",
    "faq.bannerKicker": "FAQs",
    "faq.bannerTitle": "Mga madalas itanong.",
    "faq.bannerText": "Quick answers tungkol sa plans, billing cycle, installation, coverage, at support.",
    "faq.bannerPill1": "12 common questions",
    "faq.bannerPill2": "Tap to expand",
    "faq.cardKicker": "Customer Information",
    "faq.cardTitle": "Need a quick answer?",
    "faq.cardText": "Summarized dito ang current residential service details sa website.",
    "faq.q1": "Magkano ang installation?",
    "faq.a1": "Installation fee ay <b>₱500</b> (one-time).",
    "faq.q2": "Magkano monthly?",
    "faq.a2": "Depende sa plan: <b>₱600</b>, <b>₱700</b>, <b>₱800</b>, o <b>₱1000</b>.",
    "faq.q3": "Prepaid o postpaid? Kailan magbabayad?",
    "faq.a3": "<b>Postpaid</b> ito. Billing ay may <b>30-day cycle</b>.",
    "faq.q4": "Ilang Mbps?",
    "faq.a4": "Ang plans ay mula <b>35 Mbps</b> hanggang <b>100 Mbps</b>.",
    "faq.q5": "Ilang devices ang puwedeng kumonekta?",
    "faq.a5": "Hanggang <b>30 devices</b>, depende sa usage at signal conditions.",
    "faq.q6": "Paano ang bayaran?",
    "faq.a6": "Postpaid ang billing. Iga-guide kayo ng team sa billing at payment instructions during account setup.",
    "faq.q7": "Unlimited ba ito?",
    "faq.a7": "Oo — unlimited internet ito at walang data capping.",
    "faq.q8": "Anong areas ang covered?",
    "faq.a8": "Accepted ang coverage inquiries para sa lahat ng barangays sa Baler, Aurora. Final availability ay depende sa exact location at line validation.",
    "faq.q9": "Pinakamabilis na way mag-apply?",
    "faq.a9": "I-submit ang online application o mag-text / call sa sales number para ma-confirm agad ang coverage at schedule.",
    "faq.q10": "Gaano katagal ang installation?",
    "faq.a10": "Usually <b>2–3 days</b> after confirmation at schedule availability.",
    "faq.q11": "Mabilis ba ang repair team?",
    "faq.a11": "Oo — may maintenance team within the area para mas mabilis ang support coordination.",
    "faq.q12": "Mabagal ang Wi‑Fi — ano ang unang gagawin?",
    "faq.a12": "I-reboot muna ang router. Kapag tuloy pa rin ang issue, contact customer service para matulungan ka.",
    "contact.bannerKicker": "Contact",
    "contact.bannerTitle": "Madaling ma-contact ang tamang team.",
    "contact.bannerText": "Gamitin ang sales number para sa applications at coverage checks, at ang customer service number para sa service concerns at troubleshooting.",
    "contact.bannerPill1": "Sales / Application",
    "contact.bannerPill2": "Customer Service",
    "contact.salesKicker": "Sales",
    "contact.salesTitle": "Sales / Application",
    "contact.salesText": "Para sa new applications, plan selection, at coverage inquiries.",
    "contact.phoneLabel": "Phone",
    "contact.emailLabel": "Email",
    "contact.callSalesBtn": "Call Sales",
    "contact.textSalesBtn": "Text Sales",
    "contact.supportKicker": "Support",
    "contact.supportTitle": "Customer Service (Fiber)",
    "contact.supportText": "Para sa follow-up, troubleshooting, at repair coordination.",
    "contact.csLabel": "Customer Service",
    "contact.tipLabel": "Tip",
    "contact.tipValue": "I-reboot muna ang router bago mag-report ng slow Wi‑Fi.",
    "contact.callCsBtn": "Call Customer Service",
    "contact.textCsBtn": "Text Customer Service",
    "footer.line": "Residential fiber internet • Baler, Aurora • Coverage inquiries sa lahat ng barangays ng Baler",
    "meta.home.title": "Migz Network and Data Solutions | Home",
    "meta.home.desc": "Migz Network and Data Solutions offers residential fiber internet in Baler, Aurora with unlimited plans, coverage checks, and online applications.",
    "meta.plans.title": "Migz Network and Data Solutions | Plans",
    "meta.plans.desc": "View residential fiber internet plans from 35 Mbps to 100 Mbps in Baler, Aurora.",
    "meta.coverage.title": "Migz Network and Data Solutions | Coverage",
    "meta.coverage.desc": "Check fiber coverage by barangay in Baler, Aurora.",
    "meta.apply.title": "Migz Network and Data Solutions | Application",
    "meta.apply.desc": "Apply online for residential fiber internet from Migz Network and Data Solutions.",
    "meta.support.title": "Migz Network and Data Solutions | Support",
    "meta.support.desc": "Customer support and troubleshooting for Migz Network and Data Solutions fiber service.",
    "meta.faq.title": "Migz Network and Data Solutions | FAQs",
    "meta.faq.desc": "Frequently asked questions about Migz Network and Data Solutions fiber internet.",
    "meta.contact.title": "Migz Network and Data Solutions | Contact",
    "meta.contact.desc": "Contact Migz Network and Data Solutions for applications, coverage checks, and support."
  }
};

function byId(id){ return document.getElementById(id); }

function setYear(){
  const year = byId('year');
  if (year) year.textContent = new Date().getFullYear();
}

function initMenu(){
  const btn = byId('menuToggle');
  const wrap = byId('navWrap');
  if(!btn || !wrap) return;

  const closeMenu = () => {
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  };

  const toggleMenu = () => {
    const open = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  wrap.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if(window.innerWidth <= 860) closeMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if(window.innerWidth > 860) return;
    if(!wrap.classList.contains('open')) return;
    if(!wrap.contains(e.target) && !btn.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if(window.innerWidth > 860) closeMenu();
  });
}

function highlightCurrentNav(){
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page);
  });
}

function populateBarangays(){
  const selects = [byId('covBarangay'), byId('appBarangay')].filter(Boolean);
  selects.forEach(select => {
    const prev = select.value;
    select.innerHTML = "";
    const opt = document.createElement('option');
    opt.value = "";
    opt.dataset.placeholder = "true";
    select.appendChild(opt);
    BARANGAYS.forEach(name => {
      const o = document.createElement('option');
      o.value = name;
      o.textContent = name;
      select.appendChild(o);
    });
    if(prev) select.value = prev;
  });

  const chips = byId('barangayChips');
  if(chips){
    chips.innerHTML = "";
    BARANGAYS.forEach(name => {
      const div = document.createElement('div');
      div.className = 'chip';
      div.textContent = name;
      chips.appendChild(div);
    });
  }
}

function applyTranslations(lang){
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if(dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-ph]').forEach(el => {
    const key = el.getAttribute('data-ph');
    if(dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('select option[data-placeholder="true"]').forEach(opt => {
    if(opt.parentElement && opt.parentElement.id === 'appPlan') opt.textContent = dict['apply.planPlaceholder'] || 'Choose a plan';
    else opt.textContent = lang === 'tl' ? 'Pili ng barangay' : 'Choose barangay';
  });

  const titleKey = document.body.dataset.titleKey;
  const descKey = document.body.dataset.descKey;
  if(titleKey && dict[titleKey]) document.title = dict[titleKey];
  const meta = byId('metaDescription');
  if(meta && descKey && dict[descKey]) meta.setAttribute('content', dict[descKey]);

  localStorage.setItem('migz_lang', lang);
  updateSmsLinks(lang);
}

function initLanguage(){
  const sel = byId('langSelect');
  const saved = localStorage.getItem('migz_lang') || 'en';
  if(sel) {
    sel.value = saved;
    sel.addEventListener('change', () => applyTranslations(sel.value));
  }
  applyTranslations(saved);
}

function smsHref(number, body){
  return `sms:${number}?body=${encodeURIComponent(body)}`;
}

function updateSmsLinks(lang){
  const salesText = lang === 'tl'
    ? "Hi Migz Network, mag-aapply po ako ng fiber internet. Name: \nAddress: \nBarangay: \nPlan: \nPreferred install date: \n"
    : "Hi Migz Network, I want to apply for fiber internet. Name: \nAddress: \nBarangay: \nPlan: \nPreferred install date: \n";
  const csText = lang === 'tl'
    ? "Hi Migz Customer Service, may concern po ako sa internet. Name: \nAddress: \nIssue: \nNa-reboot na ba ang router? \n"
    : "Hi Migz Customer Service, I need help with my internet. Name: \nAddress: \nIssue: \nDid you reboot the router? \n";

  const applyTextBtn = byId('applyTextBtn');
  if(applyTextBtn) applyTextBtn.href = smsHref(SALES_NUMBER, salesText);

  const supportTextBtn = byId('supportTextBtn');
  if(supportTextBtn) supportTextBtn.href = smsHref(CS_NUMBER, csText);

  const contactSalesTextBtn = byId('contactSalesTextBtn');
  if(contactSalesTextBtn) contactSalesTextBtn.href = smsHref(SALES_NUMBER, salesText);

  const contactCsTextBtn = byId('contactCsTextBtn');
  if(contactCsTextBtn) contactCsTextBtn.href = smsHref(CS_NUMBER, csText);

  const coverageTextBtn = byId('coverageTextBtn');
  if(coverageTextBtn) {
    coverageTextBtn.dataset.template = lang === 'tl'
      ? "Hi Migz Network, pa-check po ng coverage.\nBarangay: {BARANGAY}\nStreet/Landmark: {STREET}\nMobile: {MOBILE}\n"
      : "Hi Migz Network, please check coverage.\nBarangay: {BARANGAY}\nStreet/Landmark: {STREET}\nMobile: {MOBILE}\n";
    coverageTextBtn.href = smsHref(SALES_NUMBER, coverageTextBtn.dataset.template
      .replace('{BARANGAY}','')
      .replace('{STREET}','')
      .replace('{MOBILE}',''));
  }
}

function makeReference(prefix='APP'){
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MIGZ-${prefix}-${yyyy}${mm}${dd}-${rand}`;
}

async function postToSheets(payload){
  if(!SHEETS_WEBAPP_URL) return { ok:false, skipped:true };
  try {
    const res = await fetch(SHEETS_WEBAPP_URL, {
      method:'POST',
      headers:{'Content-Type':'text/plain;charset=utf-8'},
      body: JSON.stringify(payload)
    });
    const txt = await res.text();
    return { ok: res.ok, text: txt };
  } catch(err) {
    return { ok:false, error:String(err) };
  }
}

function initCoverageForm(){
  const form = byId('coverageForm');
  if(!form) return;
  const result = byId('coverageResult');
  const textBtn = byId('coverageTextBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = byId('langSelect') ? byId('langSelect').value : 'en';
    const dict = translations[lang] || translations.en;
    const barangay = byId('covBarangay').value.trim();
    const mobile = byId('covMobile').value.trim();
    const street = byId('covStreet').value.trim();
    const body = (textBtn.dataset.template || "")
      .replace('{BARANGAY}', barangay)
      .replace('{STREET}', street)
      .replace('{MOBILE}', mobile);
    textBtn.href = smsHref(SALES_NUMBER, body);

    result.style.display = 'block';
    result.innerHTML = dict['coverage.msgSuccess'];

    const payload = {
      type:'coverage_check',
      timestamp:new Date().toISOString(),
      barangay, mobile, street_landmark:street, lang
    };
    const saved = await postToSheets(payload);
    if(saved.ok) result.innerHTML += "<br><br>" + dict['coverage.msgSaved'];
    else if(!saved.skipped) result.innerHTML += "<br><br>" + dict['coverage.msgSheetError'];
  });
}

function initApplyForm(){
  const form = byId('applyForm');
  if(!form) return;

  const savedPlan = localStorage.getItem('migz_selected_plan');
  if(savedPlan && byId('appPlan')) byId('appPlan').value = savedPlan;

  const result = byId('applyResult');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = byId('langSelect') ? byId('langSelect').value : 'en';
    const dict = translations[lang] || translations.en;

    const reference = makeReference('APP');
    const payload = {
      type:'application',
      timestamp:new Date().toISOString(),
      reference,
      name: byId('appName').value.trim(),
      mobile: byId('appMobile').value.trim(),
      barangay: byId('appBarangay').value.trim(),
      plan: byId('appPlan').value.trim(),
      address: byId('appAddress').value.trim(),
      notes: byId('appNotes').value.trim(),
      lang
    };

    result.style.display = 'block';
    result.textContent = dict['apply.msgSubmitting'] || 'Submitting...';

    const saved = await postToSheets(payload);
    if(saved.ok){
      result.innerHTML = `${dict['apply.msgSaved']}<br><br><strong>${dict['apply.refLabel']}:</strong> ${reference}<br><span class="small">${dict['apply.refHint']}</span>`;
      form.reset();
      localStorage.removeItem('migz_selected_plan');
      return;
    }

    const smsBody = lang === 'tl'
      ? `Hi Migz Network, mag-aapply po ako.\nName: ${payload.name}\nMobile: ${payload.mobile}\nBarangay: ${payload.barangay}\nAddress: ${payload.address}\nPlan: ${payload.plan}\nNotes: ${payload.notes}\n`
      : `Hi Migz Network, I want to apply.\nName: ${payload.name}\nMobile: ${payload.mobile}\nBarangay: ${payload.barangay}\nAddress: ${payload.address}\nPlan: ${payload.plan}\nNotes: ${payload.notes}\n`;

    const textLink = smsHref(SALES_NUMBER, smsBody);
    result.innerHTML = `${dict['apply.msgFallback']}<br><br><a href="${textLink}">${dict['apply.sms']}</a>`;
    if(!saved.skipped) result.innerHTML += "<br><br>" + dict['apply.msgSheetError'];
  });
}

function initPlanSelection(){
  document.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan');
      if(plan) localStorage.setItem('migz_selected_plan', plan);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initMenu();
  highlightCurrentNav();
  populateBarangays();
  initLanguage();
  initCoverageForm();
  initApplyForm();
  initPlanSelection();
});
