/**
 * ==========================================================================
 * PORTFOLIO DATA & EDITABLE CONFIGURATION
 * ==========================================================================
 * Single source of truth for Prasoon Kushwaha's bilingual portfolio.
 *
 * HOW TO UPDATE PLACEHOLDERS OR ADD NEW CONTENT:
 * 1. Resume PDF: Place your PDF in ./assets/ (e.g. "./assets/Prasoon_Kushwaha_CV.pdf")
 *    and set `profile.resumePdfUrl` below.
 * 2. GitHub Profile: Set `contact.githubUrl` to your full profile URL.
 * 3. Skill Categories: Add/edit items inside `skills` (no percentages required).
 * 4. Publications: Add objects to `publications` using the documented schema.
 * 5. Event Photos / Reports: Update `photo` or `reportUrl` inside `events`.
 */

window.PORTFOLIO_DATA = {
    profile: {
        name: {
            en: "Prasoon Kushwaha",
            hi: "प्रसून कुशवाहा"
        },
        headline: {
            en: "Journalism Student | Public Policy & Governance Enthusiast",
            hi: "पत्रकारिता विद्यार्थी | लोक नीति एवं शासन अध्ययन में रुचि"
        },
        positioning: {
            en: "A multidisciplinary journalism student with an interest in investigative journalism, public policy, governance and research.",
            hi: "खोजी पत्रकारिता, लोक नीति, शासन व्यवस्था और शोध में रुचि रखने वाले एक बहुविषयक पत्रकारिता विद्यार्थी।"
        },
        location: {
            en: "Bhopal, Madhya Pradesh, India",
            hi: "भोपाल, मध्यप्रदेश, भारत"
        },
        languages: {
            en: ["English", "Hindi"],
            hi: ["हिंदी", "अंग्रेज़ी"]
        },
        portrait: {
            // Transparent black-and-white editorial portrait cutout created from supplied photograph
            src: "assets/portrait-bw.png",
            alt: {
                en: "Black-and-white portrait of Prasoon Kushwaha on campus in Bhopal, India",
                hi: "भोपाल परिसर में प्रसून कुशवाहा का श्वेत-श्याम पोर्ट्रेट चित्र"
            },
            captionTitle: {
                en: "Prasoon Kushwaha",
                hi: "प्रसून कुशवाहा"
            },
            captionLocation: {
                en: "Bhopal, India",
                hi: "भोपाल, भारत"
            }
        },
        // Editable Resume PDF path — keep null until official PDF is added to assets/
        resumePdfUrl: null
    },

    philosophy: {
        quote: {
            en: [
                "I entered journalism because I believe that no subject is outside its scope. Journalism is an interdisciplinary field that requires curiosity about every aspect of society, from politics, governance and economics to science, history, culture and human development.",
                "My motivation comes from an interest in understanding different subjects, examining important questions and presenting information through research, facts and responsible journalism."
            ],
            hi: [
                "मैंने पत्रकारिता के क्षेत्र में इसलिए कदम रखा क्योंकि मेरा मानना है कि कोई भी विषय इसकी परिधि से बाहर नहीं है। पत्रकारिता एक अंतःविषयक क्षेत्र है, जिसके लिए राजनीति, शासन और अर्थव्यवस्था से लेकर विज्ञान, इतिहास, संस्कृति और मानव विकास तक समाज के हर पहलू के प्रति जिज्ञासा आवश्यक है।",
                "मेरी प्रेरणा विभिन्न विषयों को समझने, महत्वपूर्ण प्रश्नों का परीक्षण करने तथा शोध, तथ्यों और उत्तरदायी पत्रकारिता के माध्यम से जानकारी प्रस्तुत करने की रुचि से आती है।"
            ]
        },
        introduction: {
            en: [
                "Currently pursuing a Bachelor of Arts in Journalism & Creative Writing (BA-JCW) at Makhanlal Chaturvedi National University of Journalism and Communication in Bhopal, I approach media as a discipline rooted in inquiry rather than surface commentary. Coming from a Higher Secondary foundation in Physics, Chemistry, Mathematics, and Biology (PCMB), I bring structured analytical habits to studying public policy, institutional governance, and social development.",
                "Alongside classroom study, I have worked on practical student media workflows—contributing to the departmental newspaper Vikalp and helping build the multidisciplinary practical newspaper project Kaalchakra across reporting, sub-editing, print layout, and digital presentation. Across every project, my focus remains consistent: ask clear questions, verify primary facts, and communicate complex civic and social realities responsibly."
            ],
            hi: [
                "वर्तमान में माखनलाल चतुर्वेदी राष्ट्रीय पत्रकारिता एवं संचार विश्वविद्यालय, भोपाल से बैचलर ऑफ आर्ट्स इन जर्नलिज्म एंड क्रिएटिव राइटिंग (BA-JCW) का अध्ययन करते हुए, मैं पत्रकारिता को सतही टिप्पणी के बजाय गहन पड़ताल पर आधारित अनुशासन के रूप में देखता हूँ। उच्चतर माध्यमिक स्तर पर भौतिकी, रसायन, गणित और जीव विज्ञान (PCMB) की पृष्ठभूमि से आने के कारण लोक नीति, संस्थागत शासन और सामाजिक विकास के अध्ययन में मेरा दृष्टिकोण विश्लेषणात्मक रहा है।",
                "अकादमिक अध्ययन के साथ-साथ मैंने व्यावहारिक समाचार पत्र निर्माण प्रक्रिया में सक्रिय भूमिका निभाई है—विभागीय समाचार पत्र 'विकल्प' में योगदान दिया है तथा 'कालचक्र' प्रायोगिक समाचार पत्र परियोजना में समाचार संकलन, उप-संपादन, पृष्ठ सज्जा और डिजिटल प्रस्तुति के स्तर पर कार्य किया है। हर कार्य में मेरा प्रयास स्पष्ट प्रश्न पूछने, तथ्यों की पुष्टि करने और जनहित से जुड़े विषयों को उत्तरदायित्व के साथ प्रस्तुत करने का रहता है।"
            ]
        },
        aspirations: {
            en: [
                "Deepening foundational reporting and investigative research methodology during undergraduate study.",
                "Contributing to public policy, governance, and development research fellowships and editorial internships.",
                "Building rigorous, bilingual public-interest journalism that connects empirical evidence with accessible storytelling.",
                "Collaborating with academic institutions, think tanks, and independent media teams on civic and social reporting."
            ],
            hi: [
                "स्नातक अध्ययन के दौरान रिपोर्टिंग और खोजी शोध पद्धति की आधारभूत समझ को और सुदृढ़ करना।",
                "लोक नीति, शासन और विकास अध्ययन से जुड़े शोध फेलोशिप एवं संपादकीय इंटर्नशिप में सक्रिय योगदान देना।",
                "तथ्यात्मक प्रमाणों और स्पष्ट प्रस्तुति को जोड़ते हुए जनहितकारी द्विभाषी पत्रकारिता का अभ्यास करना।",
                "नागरिक और सामाजिक विषयों पर रिपोर्टिंग के लिए शैक्षणिक संस्थानों, शोध केंद्रों और स्वतंत्र मीडिया समूहों के साथ सहयोग करना।"
            ]
        }
    },

    interests: [
        { en: "Journalism", hi: "पत्रकारिता" },
        { en: "Investigative Journalism", hi: "खोजी पत्रकारिता" },
        { en: "Public Policy", hi: "लोक नीति" },
        { en: "Governance", hi: "शासन व्यवस्था" },
        { en: "Research & Analysis", hi: "शोध एवं विश्लेषण" },
        { en: "Creative Writing", hi: "रचनात्मक लेखन" },
        { en: "Social Impact", hi: "सामाजिक प्रभाव" },
        { en: "Data Journalism", hi: "डेटा पत्रकारिता" },
        { en: "International Relations", hi: "अंतर्राष्ट्रीय संबंध" },
        { en: "Digital Media", hi: "डिजिटल मीडिया" },
        { en: "Development Studies", hi: "विकास अध्ययन" },
        { en: "Political Science", hi: "राजनीति विज्ञान" }
    ],

    education: [
        {
            id: "mcu-bhopal",
            period: { en: "2025 – 2029", hi: "2025 – 2029" },
            level: { en: "Undergraduate Degree", hi: "स्नातक उपाधि" },
            degree: {
                en: "Bachelor of Arts in Journalism & Creative Writing (BA-JCW)",
                hi: "बैचलर ऑफ आर्ट्स इन जर्नलिज्म एंड क्रिएटिव राइटिंग (BA-JCW)"
            },
            institution: {
                en: "Makhanlal Chaturvedi National University of Journalism and Communication, Bhopal, Madhya Pradesh, India",
                hi: "माखनलाल चतुर्वेदी राष्ट्रीय पत्रकारिता एवं संचार विश्वविद्यालय, भोपाल, मध्यप्रदेश, भारत"
            },
            facts: [
                {
                    label: { en: "Admission Year", hi: "प्रवेश वर्ष" },
                    value: { en: "2025", hi: "2025" }
                },
                {
                    label: { en: "Current Academic Status", hi: "वर्तमान शैक्षणिक स्थिति" },
                    value: { en: "Second Year, Third Semester", hi: "द्वितीय वर्ष, तृतीय सेमेस्टर" }
                }
            ],
            description: {
                en: "Structured academic study in print and digital journalism, news reporting, editing, media ethics, creative writing, and editorial production.",
                hi: "प्रिंट एवं डिजिटल पत्रकारिता, समाचार लेखन, संपादन, मीडिया नैतिकता, रचनात्मक लेखन और संपादकीय निर्माण का विधिवत शैक्षणिक अध्ययन।"
            }
        },
        {
            id: "mpbse-12",
            period: { en: "2025", hi: "2025" },
            level: { en: "Higher Secondary Education", hi: "उच्चतर माध्यमिक शिक्षा" },
            degree: {
                en: "Higher Secondary Certificate — PCMB Stream",
                hi: "उच्चतर माध्यमिक शिक्षा — PCMB संकाय"
            },
            institution: {
                en: "Madhya Pradesh Board of Secondary Education (MPBSE)",
                hi: "मध्यप्रदेश माध्यमिक शिक्षा मंडल (MPBSE)"
            },
            facts: [
                {
                    label: { en: "Board", hi: "बोर्ड" },
                    value: { en: "Madhya Pradesh Board of Secondary Education (MPBSE)", hi: "मध्यप्रदेश माध्यमिक शिक्षा मंडल (MPBSE)" }
                },
                {
                    label: { en: "Completion Year", hi: "उत्तीर्ण वर्ष" },
                    value: { en: "2025", hi: "2025" }
                },
                {
                    label: { en: "Subject Combination", hi: "विषय संयोजन" },
                    value: { en: "PCMB (Physics, Chemistry, Mathematics and Biology)", hi: "PCMB (भौतिकी, रसायन, गणित एवं जीव विज्ञान)" }
                },
                {
                    label: { en: "School & Leadership", hi: "विद्यालय एवं नेतृत्व" },
                    value: {
                        en: "Jyotsana Public Higher Secondary School, Sidhi\nSchool Head Boy (2024–2025)\nVice Captain, Green House (2022–2023)",
                        hi: "ज्योत्स्ना पब्लिक हायर सेकेंडरी स्कूल, सीधी\nस्कूल हेड बॉय (2024–2025)\nउप-कप्तान, ग्रीन हाउस (2022–2023)"
                    }
                }
            ],
            description: {
                en: "Completed higher secondary education across both physical and life sciences alongside mathematics, forming an analytical foundation for policy, science, and data-oriented inquiry.",
                hi: "गणित, भौतिकी, रसायन और जीव विज्ञान के समन्वित अध्ययन ने नीतिगत, वैज्ञानिक और डेटा-आधारित विश्लेषण के लिए सुदृढ़ आधार प्रदान किया।"
            }
        }
    ],

    training: [
        {
            id: "icps-panchayati-raj",
            title: {
                en: "Basic Certificate Course in Local Self Government — Panchayati Raj",
                hi: "स्थानीय स्वशासन — पंचायती राज आधारभूत प्रमाणपत्र पाठ्यक्रम"
            },
            provider: {
                en: "Institute of Constitutional and Parliamentary Studies (ICPS), New Delhi · Jan–Mar 2026 Batch (April 2026)",
                hi: "संवैधानिक एवं संसदीय अध्ययन संस्थान (ICPS), नई दिल्ली · जनवरी–मार्च 2026 बैच (अप्रैल 2026)"
            },
            focus: {
                en: "Focused training on decentralized governance frameworks, local self-government institutions, and grassroots civic administration.",
                hi: "विकेंद्रीकृत शासन संरचना, स्थानीय स्वशासन संस्थाओं और जमीनी नागरिक प्रशासन से संबंधित प्रशिक्षण।"
            },
            certificateUrl: "assets/icps-panchayati-raj-certificate.pdf"
        },
        {
            id: "reliance-content-writing",
            title: {
                en: "Certificate Course in Copywriting",
                hi: "कॉपीराइटिंग प्रमाणपत्र पाठ्यक्रम"
            },
            provider: {
                en: "Reliance Foundation Skilling Academy · Skill India Digital · Completed Jul 06, 2026 (60 Hours)",
                hi: "रिलायंस फाउंडेशन स्किलिंग अकादमी · स्किल इंडिया डिजिटल · पूर्ण: 06 जुलाई 2026 (60 घंटे)"
            },
            focus: {
                en: "Structured skill training covering clarity in informational writing, copywriting structure, and digital communication practice.",
                hi: "सूचनात्मक लेखन की स्पष्टता, कॉपीराइटिंग संरचना और डिजिटल संचार कौशल पर केंद्रित प्रशिक्षण।"
            },
            certificateUrl: "assets/reliance-copywriting-certificate.jpg"
        },
        {
            id: "graphic-design",
            title: {
                en: "Graphic Design",
                hi: "ग्राफिक डिज़ाइन"
            },
            provider: {
                en: "Professional Skill Development",
                hi: "व्यावसायिक कौशल विकास"
            },
            focus: {
                en: "Applied visual communication, editorial typography, grid hierarchy, and publication layout design principles.",
                hi: "व्यावहारिक दृश्य संचार, संपादकीय टाइपोग्राफी, ग्रिड संरचना और प्रकाशन लेआउट डिज़ाइन के सिद्धांत।"
            },
            certificateUrl: null
        }
    ],

    experience: [
        {
            id: "vikalp",
            type: {
                en: "Departmental Newspaper Experience",
                hi: "विभागीय समाचार पत्र अनुभव"
            },
            title: {
                en: "Vikalp — Departmental Newspaper",
                hi: "विकल्प — विभागीय समाचार पत्र"
            },
            context: {
                en: "Departmental Journalism Training Publication · MCU Bhopal",
                hi: "विभागीय पत्रकारिता प्रशिक्षण प्रकाशन · माखनलाल चतुर्वेदी विश्वविद्यालय, भोपाल"
            },
            summary: {
                en: "Hands-on academic newsroom contribution within the university's departmental newspaper workflow, emphasizing practical print standards rather than independent employment.",
                hi: "विश्वविद्यालय के विभागीय समाचार पत्र की कार्यप्रणाली में प्रत्यक्ष व्यावहारिक सहभागिता, जो स्वतंत्र रोजगार के बजाय अकादमिक न्यूज़ रूम प्रशिक्षण का हिस्सा रही है।"
            },
            responsibilities: {
                en: [
                    "Newspaper page layout and visual grid design",
                    "Sub-editing, headline refinement, and copy verification",
                    "News reporting and campus-level story gathering",
                    "Collaborative print editorial production workflow"
                ],
                hi: [
                    "समाचार पत्र पृष्ठ सज्जा और ग्रिड आधारित लेआउट डिज़ाइन",
                    "उप-संपादन, शीर्षक लेखन और सामग्री की तथ्यात्मक जाँच",
                    "समाचार रिपोर्टिंग और विषयगत तथ्य संकलन",
                    "सहयोगी मुद्रण एवं संपादकीय उत्पादन प्रक्रिया में भागीदारी"
                ]
            },
            links: [
                {
                    label: { en: "Visit Vikalp Website", hi: "विकल्प वेबसाइट देखें" },
                    url: "https://www.mcu.ac.in/vikalp/",
                    external: true
                },
                {
                    label: { en: "Edition (PDF)", hi: "विकल्प (PDF)" },
                    url: "assets/vikalp-mahakal-special-edition.pdf",
                    external: true
                }
            ]
        },
        {
            id: "kaalchakra",
            type: {
                en: "Practical Multidisciplinary Media Project",
                hi: "प्रायोगिक बहुविषयक मीडिया परियोजना"
            },
            title: {
                en: "Kaalchakra — Practical Newspaper Project",
                hi: "कालचक्र — प्रायोगिक समाचार पत्र परियोजना"
            },
            context: {
                en: "Student Practical Newspaper & Digital Initiative · Initiated February 2, 2026",
                hi: "प्रायोगिक समाचार पत्र एवं डिजिटल पहल · प्रारंभ: 2 फ़रवरी 2026"
            },
            summary: {
                en: "A practical multidisciplinary media project spanning the end-to-end creation of a newspaper—from reporting and editorial operations to print layout design and companion web presentation.",
                hi: "समाचार पत्र निर्माण की संपूर्ण प्रक्रिया—समाचार रिपोर्टिंग और संपादकीय संचालन से लेकर पृष्ठ सज्जा, वेबसाइट विकास और डिजिटल प्रस्तुति तक—को समेटने वाली एक व्यावहारिक बहुविषयक मीडिया परियोजना।"
            },
            responsibilities: {
                en: [
                    "Newspaper design and multi-column page layout",
                    "Editing, desk coordination, and editorial operations",
                    "News reporting and structured information synthesis",
                    "Companion website development and digital presentation",
                    "End-to-end participation in the newspaper production workflow"
                ],
                hi: [
                    "समाचार पत्र डिज़ाइन और बहु-स्तंभीय पृष्ठ लेआउट",
                    "संपादन, डेस्क समन्वय और संपादकीय संचालन",
                    "समाचार रिपोर्टिंग एवं सुव्यवस्थित तथ्य संकलन",
                    "सहयोगी वेबसाइट विकास और डिजिटल प्रस्तुति",
                    "संपूर्ण समाचार पत्र उत्पादन कार्यप्रणाली में सक्रिय सहभागिता"
                ]
            },
            links: [
                {
                    label: { en: "Visit Kaalchakra Website", hi: "कालचक्र वेबसाइट देखें" },
                    url: "https://www.thekaalchakra.com",
                    external: true
                },
                {
                    label: { en: "Latest Layout (PDF)", hi: "नवीनतम लेआउट (PDF)" },
                    url: "https://wtbkbggkvxdmnswoxcrn.supabase.co/storage/v1/object/public/e-newspapers/1772966416353-uuvuq.pdf",
                    external: true
                },
                {
                    label: { en: "1st Sem Layout (PDF)", hi: "प्रथम सेमेस्टर लेआउट (PDF)" },
                    url: "https://wtbkbggkvxdmnswoxcrn.supabase.co/storage/v1/object/public/e-newspapers/1772963788810-e2648.pdf",
                    external: true
                }
            ]
        }
    ],

    events: [
        {
            id: "national-shodharthi-samagam",
            title: {
                en: "National Shodharthi Samagam",
                hi: "राष्ट्रीय शोधार्थी समागम"
            },
            location: {
                en: "Bhopal, Madhya Pradesh",
                hi: "भोपाल, मध्यप्रदेश"
            },
            locationVerified: true,
            description: {
                en: "Practical journalism and academic event coverage engaging with scholarly discussions, research presentations, and institutional dialogue.",
                hi: "शोध चर्चाओं, अकादमिक प्रस्तुतियों और संस्थागत संवाद से जुड़े राष्ट्रीय स्तर के आयोजन में व्यावहारिक पत्रकारिता एवं कवरेज अनुभव।"
            },
            photo: null,
            reportUrl: null
        },
        {
            id: "ekatma-parv-omkareshwar",
            title: {
                en: "Ekatma Parv, Omkareshwar",
                hi: "एकात्म पर्व, ओंकारेश्वर"
            },
            location: {
                en: "Omkareshwar, Madhya Pradesh",
                hi: "ओंकारेश्वर, मध्यप्रदेश"
            },
            locationVerified: true,
            description: {
                en: "On-site event observation and practical coverage documenting philosophical, cultural, and public discourse gathered at Omkareshwar.",
                hi: "ओंकारेश्वर में आयोजित दार्शनिक, सांस्कृतिक एवं सार्वजनिक संवाद से जुड़े आयोजन में स्थल-आधारित अवलोकन और व्यावहारिक कवरेज।"
            },
            photo: null,
            reportUrl: null
        },
        {
            id: "mahakal-conference-ujjain",
            title: {
                en: "Mahakal The Master of Time International Conference",
                hi: "महाकाल द मास्टर ऑफ टाइम इंटरनेशनल कॉन्फ्रेंस"
            },
            location: {
                en: "Ujjain, Madhya Pradesh",
                hi: "उज्जैन, मध्यप्रदेश"
            },
            locationVerified: true,
            description: {
                en: "Event coverage and practical documentation at the Mahakal The Master of Time International Conference held in Ujjain.",
                hi: "उज्जैन में आयोजित महाकाल द मास्टर ऑफ टाइम इंटरनेशनल कॉन्फ्रेंस का व्यावहारिक आयोजन कवरेज एवं प्रलेखन।"
            },
            photo: null,
            reportUrl: null
        }
    ],

    projects: [
        {
            id: "proj-kaalchakra",
            categories: ["journalism", "newspaper", "digital"],
            primaryTag: { en: "Newspaper & Digital Media", hi: "समाचार पत्र एवं डिजिटल मीडिया" },
            title: {
                en: "Kaalchakra — Practical Newspaper & Web Platform",
                hi: "कालचक्र — प्रायोगिक समाचार पत्र एवं वेब मंच"
            },
            status: "verified",
            mediaType: "logo",
            mediaSrc: "assets/kaalchakra-logo.png",
            mediaAlt: {
                en: "Kaalchakra masthead emblem",
                hi: "कालचक्र परियोजना का प्रतीक चिह्न"
            },
            description: {
                en: "Practical multidisciplinary newspaper project launched during the second semester (February 2, 2026), integrating news reporting, editorial workflow, print page layout, and digital web presentation.",
                hi: "द्वितीय सेमेस्टर (2 फ़रवरी 2026) के दौरान प्रारंभ की गई प्रायोगिक बहुविषयक समाचार पत्र परियोजना, जिसमें समाचार रिपोर्टिंग, संपादकीय कार्यप्रणाली, मुद्रण लेआउट और डिजिटल वेब प्रस्तुति का समन्वय किया गया।"
            },
            tags: {
                en: ["Newspaper Production", "Editorial Workflow", "Web Development"],
                hi: ["समाचार पत्र निर्माण", "संपादकीय कार्य", "वेब विकास"]
            },
            links: [
                {
                    label: { en: "Visit Live Platform", hi: "वेबसाइट देखें" },
                    url: "https://www.thekaalchakra.com",
                    external: true
                }
            ]
        },
        {
            id: "proj-layouts",
            categories: ["newspaper", "journalism"],
            primaryTag: { en: "Newspaper Production", hi: "समाचार पत्र निर्माण" },
            title: {
                en: "Editorial Newspaper Layout Archive (Semesters I–II)",
                hi: "संपादकीय समाचार पत्र लेआउट संकलन (प्रथम–द्वितीय सेमेस्टर)"
            },
            status: "verified",
            mediaType: "typographic",
            typographicBadge: {
                en: "BROADSHEET ARCHIVE · PDF",
                hi: "समाचार पत्र लेआउट · PDF"
            },
            typographicTitle: {
                en: "Semesters I–II Print & E-Paper Layouts",
                hi: "प्रथम–द्वितीय सेमेस्टर मुद्रण एवं ई-पेपर लेआउट"
            },
            description: {
                en: "Archived print-ready broadsheet and e-newspaper layout exercises illustrating column grid discipline, typographic hierarchy, and visual pacing from Semester I to later editions.",
                hi: "प्रथम सेमेस्टर से आगे के संस्करणों तक कॉलम ग्रिड अनुशासन, टाइपोग्राफिक पदानुक्रम और दृश्य संतुलन को दर्शाने वाले संपादकीय ई-समाचार पत्र लेआउट का संकलन।"
            },
            tags: {
                en: ["Page Layout", "Typography", "Grid Systems"],
                hi: ["पृष्ठ लेआउट", "टाइपोग्राफी", "ग्रिड प्रणाली"]
            },
            links: [
                {
                    label: { en: "Latest Layout (PDF)", hi: "नवीनतम लेआउट (PDF)" },
                    url: "https://wtbkbggkvxdmnswoxcrn.supabase.co/storage/v1/object/public/e-newspapers/1772966416353-uuvuq.pdf",
                    external: true
                },
                {
                    label: { en: "1st Sem Layout (PDF)", hi: "प्रथम सेमेस्टर लेआउट (PDF)" },
                    url: "https://wtbkbggkvxdmnswoxcrn.supabase.co/storage/v1/object/public/e-newspapers/1772963788810-e2648.pdf",
                    external: true
                }
            ]
        },
        {
            id: "proj-vikalp",
            categories: ["journalism", "newspaper"],
            primaryTag: { en: "Departmental Newspaper", hi: "विभागीय समाचार पत्र" },
            title: {
                en: "Vikalp — Departmental Newspaper Production",
                hi: "विकल्प — विभागीय समाचार पत्र निर्माण"
            },
            status: "verified",
            mediaType: "placeholder",
            placeholderLabel: {
                en: "Issue PDF Archive Slot — Editable",
                hi: "अंक PDF संकलन स्थान — संपादन योग्य"
            },
            description: {
                en: "Practical academic newsroom work covering reporting, sub-editing, editorial coordination, and newspaper page design for the university's departmental publication Vikalp.",
                hi: "विश्वविद्यालय के विभागीय प्रकाशन 'विकल्प' के लिए समाचार रिपोर्टिंग, उप-संपादन, संपादकीय समन्वय और पृष्ठ सज्जा पर केंद्रित व्यावहारिक कार्य।"
            },
            tags: {
                en: ["Sub-editing", "Reporting", "Page Design"],
                hi: ["उप-संपादन", "रिपोर्टिंग", "पृष्ठ सज्जा"]
            },
            links: []
        },
        {
            id: "proj-policy-placeholder",
            categories: ["research"],
            primaryTag: { en: "Research & Policy · Editable Slot", hi: "शोध एवं नीति · संपादन योग्य स्थान" },
            title: {
                en: "Public Policy & Governance Briefs (In Preparation)",
                hi: "लोक नीति एवं शासन शोध टिप्पणियाँ (निर्माणाधीन)"
            },
            status: "placeholder",
            mediaType: "placeholder",
            placeholderLabel: {
                en: "Research & Policy Repository — Ready for Verified Briefs",
                hi: "शोध एवं नीति संकलन — प्रमाणित सामग्री जुड़ने हेतु तैयार"
            },
            description: {
                en: "Dedicated project slot reserved for verified policy briefs, local governance analyses informed by ICPS Panchayati Raj training, and undergraduate research notes once finalized for public release.",
                hi: "ICPS पंचायती राज प्रशिक्षण से जुड़े स्थानीय शासन विश्लेषण और स्नातक शोध टिप्पणियों के सार्वजनिक प्रकाशन हेतु आरक्षित संपादन योग्य परियोजना स्थान।"
            },
            tags: {
                en: ["Public Policy", "Governance", "Placeholder"],
                hi: ["लोक नीति", "शासन व्यवस्था", "प्रतीक्षारत"]
            },
            links: []
        },
        {
            id: "proj-creative-placeholder",
            categories: ["creative"],
            primaryTag: { en: "Creative Work · Editable Slot", hi: "रचनात्मक कार्य · संपादन योग्य स्थान" },
            title: {
                en: "Selected Essays & Long-Form Writing Archive",
                hi: "चयनित निबंध एवं दीर्घ-लेखन संकलन"
            },
            status: "placeholder",
            mediaType: "placeholder",
            placeholderLabel: {
                en: "Creative Portfolio Slot — Manuscripts Pending Upload",
                hi: "रचनात्मक लेखन स्थान — पांडुलिपि अपलोड प्रतीक्षारत"
            },
            description: {
                en: "Editable showcase slot for verified essays, literary reflections, and creative non-fiction works once individual manuscripts and external links are curated.",
                hi: "सत्यापित निबंधों, साहित्यिक चिंतन और रचनात्मक गद्य की पांडुलिपियों एवं लिंक को संकलित कर प्रकाशित करने हेतु संपादन योग्य स्थान।"
            },
            tags: {
                en: ["Essays", "Creative Writing", "Placeholder"],
                hi: ["निबंध", "रचनात्मक लेखन", "प्रतीक्षारत"]
            },
            links: []
        }
    ],

    /**
     * EDITABLE SKILL CATEGORIES
     * Note: Deliberately structured without arbitrary percentages or unverified scores.
     */
    skills: [
        {
            id: "journalism-reporting",
            category: { en: "Journalism & Reporting", hi: "पत्रकारिता एवं रिपोर्टिंग" },
            evidence: { en: "Practiced via Vikalp, Kaalchakra & BA-JCW coursework", hi: "'विकल्प', 'कालचक्र' और BA-JCW अध्ययन में व्यावहारिक अभ्यास" },
            summary: {
                en: "Foundational field reporting, campus and event observation, factual verification, and structured news writing.",
                hi: "आधारभूत क्षेत्रीय रिपोर्टिंग, आयोजन एवं परिसर अवलोकन, तथ्य सत्यापन और सुव्यवस्थित समाचार लेखन।"
            },
            items: {
                en: ["News gathering and primary observation", "Structured lead and inverted-pyramid writing", "Event coverage note-taking and documentation", "Fact verification and source attribution"],
                hi: ["समाचार संकलन एवं प्राथमिक अवलोकन", "सुव्यवस्थित इंट्रो और समाचार संरचना लेखन", "आयोजन कवरेज एवं क्षेत्र प्रलेखन", "तथ्य जाँच एवं स्रोत उल्लेख"]
            }
        },
        {
            id: "editing-production",
            category: { en: "Editing & Editorial Production", hi: "संपादन एवं संपादकीय निर्माण" },
            evidence: { en: "Applied in Vikalp & Kaalchakra desk operations", hi: "'विकल्प' एवं 'कालचक्र' संपादकीय डेस्क पर अनुप्रयुक्त" },
            summary: {
                en: "Sub-editing copy for clarity and grammatical accuracy, crafting headlines, and coordinating newsroom production.",
                hi: "स्पष्टता और भाषायी शुद्धता के लिए उप-संपादन, शीर्षक निर्माण तथा समाचार पत्र उत्पादन समन्वय।"
            },
            items: {
                en: ["Sub-editing in Hindi and English", "Headline, deck, and caption refinement", "Proofreading and style consistency", "Issue planning and production workflow coordination"],
                hi: ["हिंदी एवं अंग्रेज़ी में उप-संपादन", "शीर्षक, उप-शीर्षक और कैप्शन परिष्करण", "प्रूफरीडिंग और शैलीगत एकरूपता", "अंक नियोजन एवं संपादकीय कार्यप्रवाह समन्वय"]
            }
        },
        {
            id: "newspaper-layout",
            category: { en: "Newspaper Layout & Design", hi: "समाचार पत्र लेआउट एवं डिज़ाइन" },
            evidence: { en: "Demonstrated across Semesters I–II e-newspaper layouts, Vikalp & Kaalchakra", hi: "प्रथम–द्वितीय सेमेस्टर ई-समाचार पत्र लेआउट, 'विकल्प' एवं 'कालचक्र' में प्रदर्शित" },
            summary: {
                en: "Organizing broadsheet and digital newspaper pages with disciplined column grids, readable typography, and visual balance.",
                hi: "अनुशासित कॉलम ग्रिड, पठनीय टाइपोग्राफी और संतुलित दृश्य संरचना के साथ मुद्रित व डिजिटल समाचार पत्र पृष्ठ निर्माण।"
            },
            items: {
                en: ["Multi-column broadsheet grid architecture", "Print and digital hierarchy planning", "Masthead, folio, and pull-quote composition", "Print-ready PDF preparation"],
                hi: ["बहु-स्तंभीय ब्रॉडशीट ग्रिड संरचना", "मुद्रित व डिजिटल पठनीयता पदानुक्रम", "मास्टहेड, फोलियो और उद्धरण संयोजन", "प्रकाशन-योग्य PDF निर्माण"]
            }
        },
        {
            id: "content-writing",
            category: { en: "Content Writing", hi: "कंटेंट लेखन" },
            evidence: { en: "Supported by Reliance Foundation training & BA-JCW Creative Writing", hi: "रिलायंस फाउंडेशन प्रशिक्षण एवं BA-JCW रचनात्मक लेखन द्वारा समर्थित" },
            summary: {
                en: "Writing clear, audience-appropriate informational articles, reflective essays, and bilingual digital narratives.",
                hi: "पाठक-अनुकूल सूचनात्मक लेख, चिंतनशील निबंध और द्विभाषी डिजिटल सामग्री का स्पष्ट लेखन।"
            },
            items: {
                en: ["Bilingual informational writing (Hindi & English)", "Creative non-fiction and essay drafting", "Audience-oriented editorial structuring", "Clear explanatory summaries"],
                hi: ["द्विभाषी सूचनात्मक लेखन (हिंदी एवं अंग्रेज़ी)", "रचनात्मक गद्य और निबंध लेखन", "पाठक-केंद्रित संपादकीय संरचना", "स्पष्ट व्याख्यात्मक सारांश लेखन"]
            }
        },
        {
            id: "graphic-design",
            category: { en: "Graphic Design", hi: "ग्राफिक डिज़ाइन" },
            evidence: { en: "Developed through Graphic Design skill development & editorial projects", hi: "ग्राफिक डिज़ाइन कौशल विकास और संपादकीय परियोजनाओं के माध्यम से विकसित" },
            summary: {
                en: "Translating editorial themes into restrained visual layouts, publication mastheads, and clean typographic assets.",
                hi: "संपादकीय विषयों को संतुलित दृश्य लेआउट, प्रकाशन प्रतीक और स्वच्छ टाइपोग्राफिक प्रारूप में ढालना।"
            },
            items: {
                en: ["Editorial typography and Devanagari pairing", "Publication graphics and layout templates", "Visual hierarchy and spacing discipline", "Consistent brand and masthead formatting"],
                hi: ["संपादकीय टाइपोग्राफी एवं देवनागरी संयोजन", "प्रकाशन ग्राफिक्स और लेआउट प्रारूप", "दृश्य पदानुक्रम एवं स्पेसिंग अनुशासन", "संतुलित मास्टहेड एवं विज़ुअल फॉर्मेटिंग"]
            }
        },
        {
            id: "research-analysis",
            category: { en: "Research & Analysis", hi: "शोध एवं विश्लेषण" },
            evidence: { en: "Rooted in ICPS Panchayati Raj training, PCMB background & policy study", hi: "ICPS पंचायती राज प्रशिक्षण, PCMB पृष्ठभूमि और नीति अध्ययन पर आधारित" },
            summary: {
                en: "Examining governance structures, public policy documents, and socio-political context through methodical questioning.",
                hi: "व्यवस्थित प्रश्नांकन के माध्यम से शासन संरचनाओं, लोक नीति दस्तावेजों और सामाजिक-राजनीतिक संदर्भों का अध्ययन।"
            },
            items: {
                en: ["Desk research across public policy and governance topics", "Local self-government framework reading (Panchayati Raj)", "Cross-referencing primary documents and facts", "Structured note synthesis across disciplines"],
                hi: ["लोक नीति और शासन विषयों पर डेस्क शोध", "स्थानीय स्वशासन ढाँचे का अध्ययन (पंचायती राज)", "प्राथमिक दस्तावेजों और तथ्यों का तुलनात्मक सत्यापन", "अंतःविषयक शोध टिप्पणियों का संकलन"]
            }
        },
        {
            id: "digital-media",
            category: { en: "Digital Media", hi: "डिजिटल मीडिया" },
            evidence: { en: "Applied in Kaalchakra web presentation & digital publishing exercises", hi: "'कालचक्र' वेब प्रस्तुति एवं डिजिटल प्रकाशन अभ्यास में अनुप्रयुक्त" },
            summary: {
                en: "Building and presenting editorial content for the web with attention to accessibility, bilingual UX, and clean navigation.",
                hi: "सुगम्यता, द्विभाषी उपयोगकर्ता अनुभव और स्पष्ट नेविगेशन के साथ वेब के लिए संपादकीय सामग्री का निर्माण व प्रस्तुति।"
            },
            items: {
                en: ["Web presentation for student publications", "Foundational HTML, CSS, and digital publishing workflows", "Bilingual web content organization", "Digital archive structuring and PDF distribution"],
                hi: ["छात्र प्रकाशनों की वेब प्रस्तुति", "आधारभूत HTML, CSS और डिजिटल प्रकाशन कार्यप्रवाह", "द्विभाषी वेब सामग्री व्यवस्थापन", "डिजिटल अभिलेखागार एवं PDF वितरण संरचना"]
            }
        }
    ],

    /**
     * PUBLICATIONS & WRITING ARCHIVE
     * Keep empty array until verified articles/papers/reports are supplied.
     * Each future item: { id, category: 'articles'|'reports'|'research'|'opinion'|'editorial', title: {en, hi}, date: {en, hi}, venue: {en, hi}, summary: {en, hi}, url }
     */
    publications: [],

    // Previous gallery images removed per user request; upload new authentic photos here when ready
    gallery: [],

    contact: {
        email: "prasoonkushwaha9754@gmail.com",
        linkedinUrl: "https://www.linkedin.com/in/prasoon-kushwaha-030a2532b",
        instagramUrl: "https://www.instagram.com/prasoon_kushwaha_/",
        facebookUrl: "https://www.facebook.com/profile.php?id=100070899257180",
        // Editable GitHub placeholder — set full URL when ready
        githubUrl: null,
        formEndpoint: "https://formsubmit.co/ajax/prasoonkushwaha9754@gmail.com"
    }
};

// Optional browser-local draft preview loader (for Content Studio editor.html)
(function applyLocalDraftIfPresent() {
    try {
        const raw = localStorage.getItem("portfolio_custom_data_v2");
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.profile && parsed.skills) {
            window.PORTFOLIO_DATA = parsed;
            window.PORTFOLIO_DRAFT_ACTIVE = true;
        }
    } catch (err) {
        // Ignore malformed local storage drafts
    }
})();
