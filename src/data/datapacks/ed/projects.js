import { IoLogoGithub } from "react-icons/io5";
import { FaFilePdf } from "react-icons/fa6";

export const projects = [
    {
        id: "eleosphere",
        title: "Eleosphere",
        tags: ["personal", "backend", "claudecode", "frontend", "fullstack", "js", "nextjs", "nodejs"],
        dates: [{
            start: "2026-11",
            end: null
        }],
        summary: [
            "Social network for social causes."
        ],
        description: [
            "Eleosphere is a platform that answers \"what can I do near me?\" for social causes: charities, volunteering, animal shelters, food banks, goods banks, blood donation, environmental causes and more."
        ]
    },
    {
        id: "linha_de_codigo",
        title: "Linha de Código",
        label: "Linha de Código",
        tags: ["ccg", "claudecode", "frontend", "js", "nodejs"],
        dates: [{
            start: "2026-09",
            end: "2026-12"
        }],
        summary: [
            "Web platform to create embroidery designs."
        ],
        description: [
            "\"Linha de Código\" aims to create a web platform for creating Guimarães embroidery designs, built from a gallery of individual elements previously collected in \"*O traço e a linha*\" by Cecília Lages. In practical terms, the development of the web application will result from defining programming parameters that allow users to create an embroidery composition, which can then be printed and subsequently embroidered.",
            "## My contributions:",
            "* Web platform",
            "### **Partner**: [A Oficina](https://www.aoficina.pt/en/)",
            {
                type: "button",
                label: "Website",
                link: "https://linhadecodigo.aoficina.pt/"
            },,
            {
                type: "button",
                label: "Project website",
                link: "https://www.aoficina.pt/en/detail-eventos/20260501-linha-de-codigo/"
            },
        ]
    },
    {
        id: "idex_machina",
        title: "IDEx MACHINA",
        label: "IDEx MACHINA",
        tags: ["ccg", "csharp", "unity", "vr", "windows", "xr"],
        dates: [{
            start: "2026-08",
            end: "2026-12"
        }],
        summary: [
            "UI assets for industrial machines monitoring and virtual simulation of their operations."
        ],
        description: [
            "IDEx MACHINA aims to create an integrated digital platform for the complete development of industrial machines, from the mechanical design phase to the programming of automatons and virtual simulation of their operation.",
            "This platform will feature advanced motion simulation, interoperable communication with robots from various brands, and integration of Extended Reality technology. By creating digital twins and an immersive interface, users will be able to validate projects more efficiently and with less risk. This holistic approach will reduce development time and costs, eliminating redundancies and promoting effective multidisciplinary collaboration.",
            "## My contributions:",
            "* UI assets, namely prefabs, scripts and scriptable objects.",
            "### **Partner**: [Controlar](https://controlar.com/en/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://www.ccg.pt/en/research-and-innovation/projects/idex-machina"
            },
        ]
    },
    {
        id: "portfolio",
        title: "Portfolio / CV",
        tags: ["personal", "frontend", "ghcopilot", "js", "latex", "nodejs", "reactjs"],
        dates: [{
            start: "2026-04",
            end: "2026-05"
        }],
        summary: [
            "Vibe-coded website in React.js, hosted in GitHub Pages, powered by AI agents, and easily customizable through data files."
        ],
        description: [
            "Vibe-coded website in React.js, hosted in GitHub Pages, powered by AI agents, and easily customizable through data files.",
            {
                type: "button",
                icon: "profile_icon.png",
                label: "Website",
                link: "https://edsantos237.github.io/portfolio/"
            }
        ]
    },
    {
        id: "xrgrit",
        title: "XR-GRIT -- Gamified XR Platform for Robotics Instruction and Training",
        group: "MASTER",
        label: "XR-GRIT",
        tags: ["featured", "ccg", "android", "csharp", "gamedev", "unity", "viroo", "vr", "xr", "xritk"],
        dates: [{
            start: "2025-09",
            end: "2026-06"
        }],
        summary: [
            {
                type: "image",
                path: "xrgrit.png"
            }
        ],
        description: [
            {
                type: "image",
                path: "xrgrit.png"
            },
            "XR-GRIT is a Virtual Reality platform that redefines robotics training through immersive simulation and structured gamification.",
            "The system enables learners to perform realistic robotic operations such as pick-and-place, machine tending, and safety procedures, all within a fully virtual environment that replicates industrial conditions safely and accurately.",
            "At its core, XR-GRIT integrates narrative-driven missions, progress-tracking mechanics, and visual metaphors representing achievement and advancement.",
            "Trainees are guided by an avatar facilitator, who introduces objectives, demonstrates procedures, and provides feedback throughout the modules, ensuring an intuitive, instructor-like learning flow.",            
            {
                type: "image",
                path: "xrgrit2.png"
            },
            {
                type: "image",
                path: "xrgrit3.png"
            },
            "## My contributions:",
            "* Integration into the VIROO platform.",
            "* Development of the environment, interactions, gamification mechanics and tutor timelines.",
            "* Integration of teaching content (3D models, animations, videos, images, audio and exercises).",
            "* **[Participation in the MASTER Final Event in Oldenburg, Germany](https://www.master-xr.eu/final-event/)**.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/2RsYF83Yetk"
            },
            "### **Partner**: [CTCV](https://www.ctcv.pt//index_eng.html)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://www.ccg.pt/en/research-and-innovation/projects/xr-grit"
            },
            {
                type: "button",
                icon: "master.png",
                label: "MASTER",
                link: "https://www.master-xr.eu"
            },
            {
                type: "button",
                icon: "master.png",
                label: "Open Call",
                link: "https://www.master-xr.eu/oc-project/xr-grit/"
            }
        ]
    },
    {
        id: "nyxium",
        title: "Nyxium",
        tags: ["featured", "suspended", "personal", "android", "csharp", "mobile", "unity"],
        dates: [{
            start: "2025-08",
            end: "2026-04"
        }],
        summary: [
            {
                type: "image",
                path: "nyxium_horiz.jpg"
            }
        ],
        description: [
            "Mobile app with clock and compass to display the orientation of celestial bodies, with astronomy and astrology (with birth chart) modes.",
            {
                type: "image",
                path: "nyxium_horiz.jpg"
            },
            {
                type: "image",
                path: "nyxium_astrol.jpg"
            }
        ]
    },
    {
        id: "texpact",
        title: "T&C Product Lifecycle Management 4.0",
        group: "TEXP@CT -- Innovation Pact for the Digitalization of Textiles and Clothing",
        label: "TEXP@CT",
        tags: ["ccg", "android", "ar", "backend", "csharp", "http", "js", "mobile", "networking", "nodejs", "unity", "webrtc", "websocket", "xr"],
        dates: [{
            start: "2024-09",
            end: "2026-05"
        }],
        summary: [
            "Remote Assistance system using AR for the textile and clothing industry."
        ],
        description: [
            "TEXP@CT is a mobilizing agenda for the textile and clothing sector, focused on the development of a set of innovative digital solutions and technologies for different areas of work.",
            "The work package **WP6 -- Digital Product | PPS22: T&C Product Lifecycle Management 4.0** consists on a PLM architecture for potential integration with other software products.",
            // "**TEXP@CT is a response to the challenge of digital transition and adaptation to Industry 4.0 in the textile and clothing sector.**",
            // "The **Pact for Innovation in the Textile and Clothing Industry** will develop a set of 26 digital solutions and technologies, for different areas of work, namely robotics, product engineering, industrial processes, artificial intelligence, smart textiles, data sharing and digital skills.",
            // "With this pact, it is intended that there will be a significant boost in the **adoption of innovative digital technologies and solutions**, making the sector more attractive for current and future global markets and for human resources, more resilient, more sustainable and more sophisticated.",
            // "This project is financed by the Recovery Plan and Resilience.",
            // "# WP6 - Digital Product | PPS22: T&C Product Lifecycle Management 4.0",
            // "PLM architecture on which project IT companies will develop their own versions of a PLM suite. By proceeding this way, the project preserves each company's DevOps choices, potential integration with other software products, and their market strategy.",
            "## My contributions:",
            "* Remote Assistance system for video and audio communication through WebRTC between a remote expert on a mobile device and a clothes technician equipped with Magic Leap 2.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/XMux8fM3f20"
            },
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/BPCUYvUVYVs"
            },
            "### **Partners**: [Citeve](https://www.citeve.pt/), [Inforcávado](https://inforcavado.com/), [INFOS](https://infos.pt/en/), [F3M](https://www.f3m.pt/gb), [Mind](https://www.mind.pt/mind/en/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://ccg.pt/en/research-and-innovation/projects/texpct-innovation-pact-for-the-digitalization-of-textiles-and-clothing"
            }
            // {
            //     type: "button",
            //     icon: "texpact.png",
            //     label: "Project website",
            //     link: "https://texpact.pt/"
            // },
            // {
            //     type: "button",
            //     icon: "texpact.png",
            //     label: "PPS22",
            //     link: "https://texpact.pt/solucoes/artigos___solucoes/pps22__t_c_product_lifecycle_management_4_0-e7a21c3f"
            // }
        ]
    },
    {
        id: "ecp",
        title: "Ceramic and Glass Digital Training Academy",
        group: "ECP -- Ecoceramics and Crystalware of Portugal",
        label: "ECP",
        tags: ["featured", "ccg", "android", "ar", "arfoundation", "backend", "csharp", "gamedev", "http", "js", "mobile", "networking", "nodejs", "unity", "windows", "vr", "xr", "xritk"],
        dates: [{
            start: "2023-12",
            end: "2026-07"
        }],
        summary: [
            "Digital Training Academy with virtual and immersive learning methods for continuous and advanced worker training."
        ],
        description: [
            "### Role: **Technical Project Coordinator**",
            "ECP's agenda aims to strengthen the competitiveness of the ceramics and crystal industries at national level through innovation, differentiation and a solid collaborative dynamic.",
            "The **WP7 -- CER_CAPACITATES | PPS 32: Ceramic and Glass Digital Training Academy** work package focuses on the continuous and advanced training of the active population through virtual and immersive training learning methods, which recreate the factory environment (manufacturing processes), laboratory, warehouse, simulating situations for problem solving, for the generation of new ideas, analysis and processing of data to support decision making.",
            // "**This is an integrated, cross-cutting initiative for the ceramics and crystal sectors, focused on their critical competitiveness factors and aimed at improving their international positioning.**",
            // "Ecocerâmica e Cristalaria de Portugal Agenda's aims to strengthen the competitiveness of the ceramics and crystal industries at national level, based on factors of innovation, differentiation and a solid collaborative dynamic, with investments in all stages of the sector's value chain and sustained by improving the qualifications of its assets.",
            // "# WP7 - CER_CAPACITATES | PPS 32: Ceramic and Glass Digital Training Academy",
            // "WP7 will focus on the continuous and advanced training of the active population, supporting the fundamental axes of the Agenda, namely, the re-engineering process, Innovation infusion, Energy Transition, Decarbonisation, Circular Economy, Industrial Symbiosis, and Industrial Design with a focus on Ecodesign, Digital Transition - namely, Additive Manufacturing technologies, BIM Libraries and I4.0 applied to the sector - Continuous and Advanced Training for Digital Transformation, Sustainability and Energy Transition.",
            // "Accessible to the entire sector, through virtual and immersive training learning methods, which recreate the factory environment (manufacturing processes), laboratory, warehouse, simulating situations for problem solving, for the generation of new ideas, analysis and processing of data to support decision making.",
            // "The Ceramic and Glass Sectors have a high deficit of qualified and even undifferentiated labor. As a critical current problem that will tend to get worse shortly, it is urgent to find a sustainable mitigation solution. Consumption patterns and technological development will bring a new paradigm in the attraction, qualification, and retention of company assets, a paradigm that drives the development of synergies between the business industries and the scientific and technological system in Portugal.",
            // "To overcome the challenge of requalifying and qualifying the sector's workers, we will development 113 training courses, involving 1765 trainees, in alignment with the strategic development axes of the project, such as the energy and digital transition, the circularity of materials and decarbonization.",
            // "**Approaching academia, entities of the R&D system, technology suppliers, and national and international clients are factors that reinforce companies' competitiveness. Putting knowledge and technology at the service of companies to meet the challenges, is the focus of the 3rd activity of this WP, which aims to create synergies between the various stakeholders, bringing to discussion the best international practices, the best technologies, and the promotion of national ceramics.**",
            "## My contributions:",
            "* TCA -- **Training Configuration System** -- desktop app for trainers to build immersive scenes composed with 3D objects with customizable properties, interactions and animations, following a set of steps.",
            "* ARTA -- **Augmented Reality Training System** -- mobile app and Meta Quest 3 app for trainees to load created training scenes to be performed in augmented and mixed reality.",
            "* VRTA -- **Virtual Reality Training System** -- virtual reality app for trainees to load a training course for robotics with multiple types of media content, interactions, gamification mechanics, and tutor narrative.",
            "* TSIS -- **Training Session Information System** -- back-end system to store training info and provide it to the apps through a REST API.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/YqAKVt1mczU"
            },
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/mY7fUsA-E1s"
            },
            "### **Partners**: [CTCV](https://www.ctcv.pt//index_eng.html), [FCUP](https://www.up.pt/fcup/en/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://ccg.pt/en/research-and-innovation/projects/ecp-ecoceramics-and-crystalware-of-portugal"
            },
            {
                type: "button",
                icon: "ecp.ico",
                label: "ECP",
                link: "https://agendaecp.pt/en"
            },
            {
                type: "button",
                icon: "ecp.ico",
                label: "WP7 | PPS 32",
                link: "https://agendaecp.pt/en/activities/wp7"
            }
        ]
    },
    {
        id: "hfpt323",
        title: "Devices for remote physical monitoring and recovery, based on gamification",
        group: "HfPT -- Health from Portugal",
        label: "HfPT A3.2.3",
        tags: ["ccg", "android", "backend", "csharp", "http", "js", "latex", "mobile", "networking", "nodejs", "unity", "webrtc", "websocket", "windows"],
        dates: [{
            start: "2024-03",
            end: "2026-06"
        }],
        summary: [
            "Remote monitoring and telemedicine system for healthcare."
        ],
        description: [
            "The HfPT agenda focuses on the design, development and production of advanced solutions for the health markets, based on innovation and technology.",
            "The **WP3 -- Sensing and robotics | A3.2.3: Devices for remote physical monitoring and recovery, based on gamification** work package focuses on the Gripwise system, based on a connected portable dynamometer, mobile applications and a cloud data aggregator platform. The project aims to develop a mobile application for digital games to prescribe customized and quantified physical activity and rehabilitation with remote monitoring.",
            // "The Health *from* Portugal (HfPT) Agenda aims at positioning Portugal as a world reference hub in the design, development and production of advanced solutions for the health markets, based on innovation and technology.",
            // "The HfPT Agenda is designed to provide an integrated response to the challenges facing the health sector, taking advantage of the emerging opportunities surrounding the digital and green transition and economic resilience. In general terms, the Mobilizing Agenda aims to position Portugal as a reference hub in the design and development of healthcare products and services that stand out for their degree of innovation and incorporation of technology.",
            // "The **Smart Health Solutions Vertical** is designed to foster a new paradigm for the operation and management of healthcare systems, geared towards the collection and analysis of data generated by the devices to be developed. These innovations are expected to stimulate the definition of new digital health models based on digital and patient-centered, with a focus on reducing costs and improving the quality of the services provided.",
            // "# WP3 - Sensing and robotics | A3.2.3: Devices for remote physical monitoring and recovery, based on gamification",
            // "The development of diagnostic methods is fundamental and transversal to the practice of occupational medicine and health. These methods allow for the early detection of pathologies to treat them effectively, more economically, and with a significant impact on the patient's quality of life. However, it is necessary to create new solutions that better respect their physical condition and the conditions of ergonomics and usability, with faster and more active feedback.",
            // "Gripwise is a system based on a connected portable dynamometer, mobile applications, and the cloud data aggregator platform (GDPR), gathering data for frailty and sarcopenia assessments in a simple and effective workflow, aimed at maintaining the health and quality of life of the elderly. The sub-project aims the development of accessories to be applied to the Gripwise dynamometer to assess the strength of various muscle groups, applicable to recovery from frailty and remote physiotherapy, to reinforce the patent granted in the USA and the main markets in Europe. This development will also include the creation of a mobile application for digital games made using Gripwise to prescribe customized and quantified physical activity and rehabilitation with remote monitoring.",
            {
                type: "image",
                path: "gripwise.png"
            },
            "## My contributions:",
            "* Video call module through WebRTC between a remote doctor and the patient using the Gripwise app.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/fMbwnmRuo-U"
            },
            "### **Partners**: [Gripwise](https://gripwisetech.com), [CeNTI](https://www.centi.pt/en/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://ccg.pt/en/research-and-innovation/projects/hfpt-health-from-portugal"
            },
            {
                type: "button",
                icon: "hfpt.svg",
                label: "HfPT",
                link: "https://www.healthfromportugal.pt/en/"
            },
            {
                type: "button",
                icon: "hfpt.svg",
                label: "WP3 | A3.2.3",
                link: "https://www.healthfromportugal.pt/en/organization-of-the-agenda/smart-health-solutions/sensorizacao-e-robotica/dispositivos-monitorizacao-recuperacao-fisica-distancia-gamificacao/"
            }
        ]
    },
    {
        id: "hfpt534",
        title: "Augmented Reality system for visualizing processed slide data",
        group: "HfPT -- Health from Portugal",
        label: "HfPT A5.3.4",
        tags: ["featured", "ccg", "android", "ar", "arfoundation", "backend", "csharp", "http", "js", "mobile", "networking", "nodejs", "unity", "webgl", "windows", "xr"],
        dates: [{
            start: "2023-10",
            end: "2026-06"
        }],
        summary: [
            {
                type: "image",
                path: "hfpt534.png"
            }
        ],
        description: [
            "The HfPT agenda focuses on the design, development and production of advanced solutions for the health markets, based on innovation and technology.",
            "The **WP5 -- Digital consultation and telemedicine | A5.3.4: Augmented Reality system for visualizing processed slide data** work package focuses on the development of a set of interactive applications for anatomical pathology learning in classes and in [FMUC's Museum of Anatomical Pathology](https://www.uc.pt/en/fmuc/iap-pm/museum/).",
            // "The Health *from* Portugal (HfPT) Agenda aims at positioning Portugal as a world reference hub in the design, development and production of advanced solutions for the health markets, based on innovation and technology.",
            // "The HfPT Agenda is designed to provide an integrated response to the challenges facing the health sector, taking advantage of the emerging opportunities surrounding the digital and green transition and economic resilience. In general terms, the Mobilizing Agenda aims to position Portugal as a reference hub in the design and development of healthcare products and services that stand out for their degree of innovation and incorporation of technology.",
            // "The **Smart Health Solutions Vertical** is designed to foster a new paradigm for the operation and management of healthcare systems, geared towards the collection and analysis of data generated by the devices to be developed. These innovations are expected to stimulate the definition of new digital health models based on digital and patient-centered, with a focus on reducing costs and improving the quality of the services provided.",            
            // "# WP5 - Digital consultation and telemedicine | A5.3.4: Augmented Reality system for visualizing processed slide data (QRCode ID)",
            // "The rise of the health market will be driven by new opportunities related to the growth, increased longevity and aging of the global population, which will lead to a progressive increase in the incidence/prevalence of oncological, neurological, cerebro-cardiovascular, metabolic and osteoarticular diseases.",
            {
                type: "image",
                path: "hfpt534.png"
            },
            "## My contributions:",
            "* AR mobile app for visitors of the Museum of Anatomical Pathology to have access to additional info and digital twins of exposed pieces in Augmented Reality.",
            "* Desktop app for students to simulate Anatomical Pathology laboratory classes with laboratory tools and fully customizable.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/fMbwnmRuo-U"
            },
            "### **Partners**: [BMD](https://www.bmd-software.com/), [FMUC](https://www.uc.pt/en/fmuc/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://ccg.pt/en/research-and-innovation/projects/hfpt-health-from-portugal"
            },
            {
                type: "button",
                icon: "hfpt.svg",
                label: "HfPT",
                link: "https://www.healthfromportugal.pt/en/"
            },
            {
                type: "button",
                icon: "hfpt.svg",
                label: "WP5 | A5.3.4",
                link: "https://www.healthfromportugal.pt/en/organization-of-the-agenda/smart-health-solutions/consulta-digital-e-telemedicina/sistema-realidade-aumentada-visualizacao-dados-laminas-processadas/"
            }
        ]
    },
    {
        id: "skyscanner",
        title: "Sky Scanner",
        tags: ["suspended", "personal", "mobile", "android", "csharp", "mapbox", "unity"],
        dates: [{
            start: "2025-03",
            end: "2025-03"
        }],
        summary: [
            {
                type: "image",
                path: "skyscanner_cover.png"
            }
        ],
        description: [
            "Mobile app in development to track airplanes in 3D and eventually satellites. Currently in standby.",
            {
                type: "image",
                path: "skyscanner.png"
            }
        ]
    },
    {
        id: "openlabs",
        title: "OpenLabs -- Open Pilot Labs Network",
        label: "OpenLabs",
        tags: ["ccg", "android", "backend", "csharp", "http", "js", "linux", "ml", "mobile", "networking", "nodejs", "unity", "webrtc", "websocket", "windows"],
        dates: [
            {
                start: "2024-06",
                end: "2024-07"
            },
            {
                start: "2026-07",
                end: "2026-07"
            }
        ],
        summary: [
            "Demonstrative app to display in real-time a digital twin of a given environment (CCG's building) along with a mobile robot and a set of detection cameras."
        ],
        description: [
            "The OpenLabs project is an open network of industrial laboratories for companies' digital and sustainable transformation, aimed at boosting new production and service provision forms, and improving SMEs' ability to test use cases when implementing innovative solutions.",
            "## My contributions (2024):",
            "* Demonstrative app to display a digital twin of CCG's building along with a mobile robot and a set of detection cameras.",
            "* Communication system through WebRTC to retrieve robot coordinates and coordinates of detected people to be displayed.",
            "## My contributions (2026):",
            "* Video call module through WebRTC between a remote doctor and the patient using the Gripwise app (from **HfPT A3.2.3** project).",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/H5_kQZDzgy0"
            },
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://ccg.pt/en/research-and-innovation/projects/openlabs-open-pilot-labs-network"
            },
            {
                type: "button",
                icon: "openlabs.png",
                label: "Project website",
                link: "https://openlabs-network.com/"
            }
        ]
    },
    {
        id: "solarsystem",
        title: "SolAR System",
        tags: ["ccg", "android", "ar", "arfoundation", "csharp", "mobile", "xr", "unity"],
        dates: [{
            start: "2024-07",
            end: "2024-07"
        }],
        summary: [
            "Unity project to view and interact with the Solar System in AR."
        ],
        description: [
            "AR and 3D modeling training course for CCG's Tech Training Hub where users develop a Unity project to view and interact with the Solar System in Augmented Reality.",
            "## My contributions:",
            "* Unity and AR Foundation project/tutorial.",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Tech Training Hub",
                link: "https://tthub.ccg.pt/"
            },
        ]
    },
    {
        id: "cmms",
        title: "Cognitive CMMS -- Cognitive Computerized Maintenance Management System",
        label: "Cognitive CMMS",
        tags: ["ccg", "arfoundation", "android", "ar", "backend", "csharp", "firebase", "http", "js", "mobile", "networking", "nodejs", "webgl", "webrtc", "websocket", "xr"],
        dates: [{
            start: "2021-09",
            end: "2023-09"
        }],
        summary: [
            "Mobile app to list and display assets info and tasks on a given location with indoor navigation system."
        ],
        description: [
            "The Cognitive CMMS project aims to develop a solution that acts transversally in the maintenance management of buildings and their equipment, with a view to the future of predictive maintenance and intelligent CMMS 5.0 systems.",
            "## My contributions:",
            "* Mobile app development to list and display assets info and tasks on a given location with indoor navigation system.",
            "* Remote Assistance expert desktop app for video and audio communication with file and annotations exchange through WebRTC with technicians equipped with HoloLens 1.0.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/sdArXSJv3iw"
            },
            "### **Partners**: [Cegid](https://www.cegid.com/), [UMinho](https://www.uminho.pt/en/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://www.ccg.pt/en/research-and-innovation/projects/cognitive-cmms-cognitive-computerized-maintenance-management-system"
            },
        ]
    },
    {
        id: "i2am",
        label: "I2AM",
        title: "I2AM: Intelligent Immersive Aircraft Modification",
        tags: ["ccg", "ar", "backend", "csharp", "http", "js", "networking", "nodejs", "unity", "webrtc", "websocket", "windows", "xr"],
        dates: [{
            start: "2022-03",
            end: "2023-08"
        }],
        summary: [
            "Remote Assistance system for aviation inspection in AR."
        ],
        description: [
            "Solution based on augmented reality for remote assistance centered on aviation maintenance operations (borescope inspection) and with holographic visualization of information (from the worker on-site to the remote inspector).",
            "## My contributions:",
            "* Remote Assistance expert desktop app for video and audio communication with file and annotations exchange through WebRTC with aviation inspectors equipped with HoloLens 2.0.",
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/Kxz-InCzgc0"
            },
            "### **Partner**: [Aeromec](https://www.aeromec.pt)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://www.ccg.pt/en/research-and-innovation/projects/i2am-intelligent-immersive-aircraft-modification"
            },
        ]
    },
    {
        id: "admin",
        title: "ADM.IN: Advanced Decision Making IN Productive Systems Through Intelligent Networks",
        label: "ADM.IN",
        tags: ["featured", "ccg", "ar", "backend", "csharp", "http", "js", "networking", "nodejs", "unity", "webrtc", "websocket", "windows", "xr"],
        dates: [{
            start: "2022-09",
            end: "2023-07"
        }],
        summary: [
            {
                type: "image",
                path: "admin.png"
            },
        ],
        description: [
            "Development of a knowledge management architecture and framework for the integration of Augmented Reality and Mixed Reality, oriented towards knowledge of the maintenance and monitoring process through indicators applied in some critical maintenance activities.",
            {
                type: "image",
                path: "admin.png"
            },
            {
                type: "image",
                path: "admin2.png"
            },
            "## My contributions:",
            "* **Maintenance Configurator** -- desktop app to display a digital twin of a given machine and customize a set of telemetries, diagnosis tree and intervention steps.",
            "* **Remote Assistance** -- expert desktop app for video and audio communication with file and annotations exchange through WebRTC with technicians equipped with HoloLens 2.0.",
            "### **Partner**: [Sonae Arauco](https://www.sonaearauco.com/)",
            {
                type: "button",
                icon: "ccg.svg",
                label: "Project website",
                link: "https://www.ccg.pt/en/research-and-innovation/projects/admin-advanced-decision-making-in-productive-systems-through-intelligent-networks"
            },
        ]
    },
    {
        id: "tsim",
        title: "TSIM -- Test System Intelligent Machines",
        label: "TSIM",
        tags: ["ccg", "backend", "ar", "aspnet", "csharp", "frontend", "js", "http", "nestjs", "networking", "nextjs", "nodejs", "unity", "webrtc", "websocket", "windows", "xr"],
        dates: [{
            start: "2021-05",
            end: "2022-10"
        }],
        summary: [
            "Auto diagnosis and validation system, with maintenance step-by-step holographic indications and remote assistance support."
        ],
        description: [
            "The central objective of the TSIM project is the design and development of modular test systems, accompanied by a self-diagnosis system, interactive manuals and a remote assistance system, using Augmented Reality.",
            // "It is structured in three distinct components that are translated into the main lines of R&D involved:",
            // "* R&D new modular automatic test system, aims at the development of coupling modules that allow the testing of different types of products on the same platform;",
            // "* R&D new self-diagnosis system of the automatic test systems, aims at the development of a self-diagnosis system for assessing the health status of the test equipment;",
            // "* R&D a new interactive after-sales assistance application for maintenance and remote assistance, aims to develop a system that allows the visualization of equipment information and after-sales assistance using AR and mixed techniques.",
            "## My contributions:",
            "* **Back-office app**:",
            "  * **Authentication module** -- WebSocket connection handler and HTTP REST endpoints access;",
            "  * **Designer module** -- content files manager, machine 3D model instantiation, content files instantiation for maintenance steps;",
            "  * **Remote Assistance module** -- contacts management, WebRTC P2P call management (video and audio) with annotations and content files exchange, and sessions log management.",
            "* **Backend servers**:",
            "  * **Authentication module** -- WebSocket server, HTTP REST endpoints, and users database;",
            "  * **Designer module** -- content files HTTP REST endpoints;",
            "  * **Remote Assistance module** -- sessions log HTTP REST endpoints and database.",
            "### **Partners**: [Controlar](https://controlar.com/en/), [UMinho](https://www.uminho.pt/en/)",
            {
                type: "button",
                icon: "controlar.svg",
                label: "Project website",
                link: "https://controlar.com/portugal-2020-si-idt-projeto-em-copromocao-n-o-40130-tsim-test-system-intelligent-machines/"
            },
        ]
    },
    {
        id: "dissertation",
        title: "Augmented Reality System with Gamification for Education",
        label: "Master's Dissertation",
        year: "5th year",
        subject: "Dissertation in Telecommunications and Informatics Engineering",
        grade: {
            value: 19,
            range: 20
        },
        tags: ["featured", "university", "dissert_msc", "android", "ar", "arfoundation", "backend", "csharp", "frontend", "fullstack", "gamedev", "http", "js", "mapbox", "mobile", "mysql", "networking", "nodejs", "reactjs", "sql", "unity", "xr"],
        dates: [{
            start: "2020-09",
            end: "2022-03"
        }],
        summary: [
            {
                type: "image",
                path: "dissertation/ss5.jpg"
            },
            {
                type: "image",
                path: "dissertation/ss6.jpg"
            }
        ],
        description: [
            "# Original title (PT): \"*Sistema de Realidade Aumentada com Gamificação para o Ensino*\"",
            "System centered on a location-based AR game for mobile devices named “**QuizHuntAR**”, heavily inspired by the game Pokémon GO, with education as its theme, that should be played by students. In this game, players must physically move to hotspots indicated on the map and perform tasks by solving exercises in a treasure hunting logic. This system is also composed of a back-office web app, where teachers can manage the game's content, namely hotspots and exercises, while students can access statistics regarding their class. These applications are supported by a REST API and a database to manage the accessed services and to store information regarding users, exercises, hotspots, and other aspects.",
            "### Advisor: [Luís Gonzaga Mendes Magalhães](https://algoritmi.uminho.pt/user/luis-gonzaga-mendes-magalhaes/)",
            {
                type: "pdf",
                path: "dissertation/Dissertation-a82350.pdf"
            },
            {
                type: "image",
                path: "dissertation/ss1.jpg"
            },
            {
                type: "image",
                path: "dissertation/ss2.jpg"
            },
            {
                type: "image",
                path: "dissertation/ss3.jpg"
            },
            {
                type: "image",
                path: "dissertation/ss4.png"
            }
        ]
    },
    {
        id: "fof",
        label: "Factory of the Future / P51",
        title: "Factory of the Future: Smart Manufacturing / P51 -- Training for operators with new methodologies",
        tags: ["featured", "ccg", "ar", "backend", "csharp", "http", "mysql", "sql", "unity", "webgl", "vr", "xr"],
        dates: [{
            start: "2021-08",
            end: "2022-01"
        }],
        summary: [
            {
                type: "image",
                path: "fof.png"
            },
        ],
        description: [
            "Gamified training and evaluation system for machine operations in VR and AR (HoloLens).",
            {
                type: "image",
                path: "fof.png"
            },
            {
                type: "image",
                path: "fof2.png"
            },
            {
                type: "image",
                path: "fof3.png"
            },
            "## My contributions:",
            "* **Task Configurator** -- flowchart designer to define each task's flow through steps and conditions, and respective precedences and awarded points.",
            "* **XR Configurator** -- back-office app to assign interactions (VR only) and 3D annotations (VR and AR) using a QR code marker as reference point for each step and machine components, to be displayed in the VR and AR player apps.",
            "### **Partners**: [Bosch](https://www.bosch.com/), [UMinho](https://www.uminho.pt/en/)",
            {
                type: "button",
                icon: "uminho.jpg",
                label: "Project website",
                link: "https://www.eng.uminho.pt/en/researchinnovate/projectsinindustry/Pages/projetoFactoryFuture.aspx"
            },
        ]
    },
    {
        id: "voice_transcription",
        title: "Voice Transcription app",
        tags: ["personal", "android", "androidstudio", "mobile", "java"],
        dates: [{
            start: "2021-07",
            end: "2021-07"
        }],
        summary: [
            "Voice Transcription mobile app shared with my family so they can communicate with its deaf members."
        ],
        description: [
            "Voice Transcription mobile app shared with my family so they can communicate with its deaf members. Based on Google's [Speech Recognizer API](https://developer.android.com/reference/android/speech/SpeechRecognizer).",
            {
                type: "image",
                path: "voice_transcriptor.jpg"
            },
            "Made specially for my grandmother who lost her hearing ability, and for over three years, it became the main communication channel between her and the rest of the family on a daily basis. It has a large font and high contrast coloring to be easily readable for her, and easily usable for the rest of the family.",
        ]
    },
    {
        id: "rva_1",
        title: "VRollercoastAR",
        year: "5th year",
        subject: "Virtual and Augmented Reality",
        grade: {
            value: 19,
            range: 20
        },
        tags: ["featured", "university", "android", "ar", "cardboard", "csharp", "http", "mobile", "mysql", "sql", "unity", "vuforia", "vr", "xr"],
        dates: [{
            start: "2020-09",
            end: "2021-02"
        }],
        summary: [
            {
                type: "image",
                path: "rva/ss1.jpg"
            },
            {
                type: "image",
                path: "rva/ss2.jpg"
            }
        ],
        description: [
            "VR and AR system inspired on a rollercoaster business in pandemic times, split in two mobile apps:",
            "* **VRollercoastAR Builder** -- Augmented Reality app to build rollercoaster tracks;",
            "* **VRollercoastAR Player** -- Virtual Reality app (Cardboard) to ride the built rollercoaster tracks.",
            {
                type: "image",
                path: "rva/ss3.jpg"
            },
            {
                type: "image",
                path: "rva/ss4.jpg"
            },
            {
                type: "image",
                path: "rva/ss5.jpg"
            },
            {
                type: "image",
                path: "rva/ss6.jpg"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Final report",
                link: {
                    type: "file",
                    path: "rva/RVA-G5.pdf"
                }
            }
        ]
    },
    {
        id: "su_1",
        title: "Detection of bike riding events with a mobile phone",
        label: "BikeMonitor",
        year: "5th year",
        subject: "Ubiquitous Systems",
        grade: {
            value: 18.53,
            range: 20
        },
        tags: ["featured", "university", "android", "androidstudio", "firebase", "http", "java", "ml", "mobile", "python", "tensorflow"],
        dates: [{
            start: "2020-09",
            end: "2021-01"
        }],
        summary: [
            "Mobile app to detect bike riding events (holes in the road, breaks and stops) using a machine learning model based on the phone's sensors data."
        ],
        description: [
            "System composed of a mobile app to detect bike riding events (holes in the road, breaks and stops) using a machine learning model based on the phone's sensors data -- accelerometer and GPS, and a back-office web app to display the detected events on a map and respective statistics.",
            {
                type: "image",
                path: "su/ss1.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Final report",
                link: {
                    type: "file",
                    path: "su/P2-BikeEvents_final_report.pdf"
                }
            },
            {
                type: "button",
                label: "GitHub",
                icon: IoLogoGithub,
                link: "https://github.com/edsantos237/BikeMonitor"
            }
        ]
    },
    {
        id: "edshot",
        title: "edShot",
        tags: ["suspended", "personal", "backend", "android", "androidstudio", "ar", "gamedev", "java", "mobile", "networking", "tcp", "tensorflow", "udp", "xr"],
        dates: [
            {
                start: "2019-07",
                end: "2019-09"
            },
            {
                start: "2020-02",
                end: "2020-09"
            }
        ],
        summary: [
            {
                type: "image",
                path: "edshot.jpg"
            }
        ],
        description: [
            "Unfinished project that consists on a mobile AR multiplayer laser tag game.",
            "This was actually my first attempt at developing an AR app, and given that I didn't use any AR framework nor a 3D engine, I had to create formulas that received the user's and the targets' GPS coordinates and orientation to place the targets on the screen.",
            "The idea was eventually scrapped because GPS isn't proper for tracking players in a laser tag game that could be played indoors, and it wasn't viable to take advantage of other sensors. I tried to use TensorFlow to draw the targets based on the camera feed, but it still wasn't viable nor precise enough.",
            {
                type: "image",
                path: "edshot.jpg"
            }
        ]
    },
    {
        id: "tsm_2",
        title: "PCM Audio Distribution",
        year: "4th year",
        subject: "Multimedia Technologies and Services",
        grade: {
            value: 17.0,
            range: 20
        },
        tags: ["university", "backend", "core", "java", "linux", "networking", "udp", "tcp"],
        dates: [{
            start: "2020-05",
            end: "2020-07"
        }],
        summary: [
            "Audio distribution system to compress and stream PCM audio from a server to multiple clients."
        ],
        description: [
            "System composed of a server that reads PCM audio files, and streams compressed samples to multiple clients through UDP and TCP protocols (along with resending mechanisms for lost packets), and a client that receives the audio stream and plays it in real-time.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP3 report",
                link: {
                    type: "file",
                    path: "tsm/TP3-a74230-a82157-a82350.pdf"
                }
            }
        ]
    },
    {
        id: "tsm_1",
        title: "Shannon-Fano and LZW file compressor",
        year: "4th year",
        subject: "Multimedia Technologies and Services",
        grade: {
            value: 19.0,
            range: 20
        },
        tags: ["university", "clang", "linux"],
        dates: [{
            start: "2020-02",
            end: "2020-07"
        }],
        summary: [
            "File compressor and decompressor based on Shannon-Fano and LZW algorithms."
        ],
        description: [
            "System composed of a compressor that receives a file and compresses it based on Shannon-Fano and LZW algorithms, and a decompressor that receives the compressed file and restores it to its original state.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP1 report",
                link: {
                    type: "file",
                    path: "tsm/TP1-a82350.pdf"
                }
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP2 report",
                link: {
                    type: "file",
                    path: "tsm/TP2-a82350.pdf"
                }
            }
        ]
    },
    {
        id: "pti2_1",
        title: "Corporative messaging and alerting services for vehicular networks",
        year: "4th year",
        subject: "Project of Telecommunications and Informatics II",
        grade: {
            value: 19,
            range: 20
        },
        tags: ["featured", "university", "backend", "core", "iot", "java", "http", "linux", "mysql", "networking", "python", "sql", "tcp", "udp"],
        dates: [{
            start: "2020-02",
            end: "2020-06"
        }],
        summary: [
            {
                type: "image",
                path: "pti2/ss2.png"
            }
        ],
        description: [
            "# Original title (PT): \"*Serviços corporativos de mensagens e alertas para redes veiculares*\"",
            "System composed of an IPv6 vehicular network, where vehicles communicate with each other through RSUs and OBUs, to send and receive messages and alerts based on services provided by their brand.",
            {
                type: "image",
                path: "pti2/ss1.png"
            },
            {
                type: "image",
                path: "pti2/ss2.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Final report (#3)",
                link: {
                    type: "file",
                    path: "pti2/R3-G1.pdf"
                }
            }
        ]
    },
    {
        id: "rm_1",
        title: "E-Scudo -- Mobile application to carry out cryptocurrency transactions",
        label: "E-Scudo",
        year: "4th year",
        subject: "Mobile Networks",
        grade: {
            value: 18,
            range: 20
        },
        tags: ["featured", "certified", "university", "backend", "corda", "http", "java"],
        dates: [{
            start: "2020-03",
            end: "2020-06"
        }],
        summary: [
            "Mobile app to carry out cryptocurrency transactions based on the Portuguese financial system and through Corda blockchain platform."
        ],
        description: [
            "# Original title (PT): \"*Aplicação móvel para efetuar transações em criptomoedas*\"",
            "Mobile app to carry out cryptocurrency transactions based on the Portuguese financial system and through Corda blockchain platform.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "INNCYBER presentation",
                link: {
                    type: "file",
                    path: "rm/E-Scudo-INNCYBER.pdf"
                }
            },
            "## Participated in the 1st edition of INNCYBER Innovation Award (2019/2020).",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Certificate of Participation -- INNCYBER Innovation Award",
                link: {
                    type: "file",
                    path: "rm/Certificado de Participação-José Eduardo da Silva Santos.pdf"
                }
            }
        ]
    },
    {
        id: "gr_2",
        title: "Music server with SNMP interface",
        year: "4th year",
        subject: "Network Management",
        grade: {
            value: 15.0,
            range: 20
        },
        tags: ["university", "backend", "http", "java", "linux", "networking", "snmp"],
        dates: [{
            start: "2020-01",
            end: "2020-02"
        }],
        summary: [
            {
                type: "image",
                path: "gr/ss5.png"
            },
        ],
        description: [
            "# Original title (PT): \"*Servidor musical com interface SNMP*\"",
            "System composed of an interface server that provides access to a music library stored in the file system of the operating system where an SNMP agent is running.",
            "This service contains a program for the SNMP agent and a web interface for the user.",
            {
                type: "image",
                path: "gr/ss4.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP3 report",
                link: {
                    type: "file",
                    path: "gr/TP3-GR-MIETI-a82157-a82350-Relatório.pdf"
                }
            }
        ]
    },
    {
        id: "gr_1",
        title: "Monitoring tool",
        year: "4th year",
        subject: "Network Management",
        grade: {
            value: 15.0,
            range: 20
        },
        tags: ["university", "backend", "frontend", "js", "linux", "networking", "nodejs", "reactjs", "snmp"],
        dates: [{
            start: "2019-11",
            end: "2020-02"
        }],
        summary: [
            {
                type: "image",
                path: "gr/ss3.png"
            }
        ],
        description: [
            "# Original title (PT): \"*Ferramenta de monitorização*\"",
            "Monitoring tool that retrieves information from an SNMP agent and displays it in a web interface.",
            {
                type: "image",
                path: "gr/ss1.png"
            },
            {
                type: "image",
                path: "gr/ss2.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP2 report",
                link: {
                    type: "file",
                    path: "gr/TP2-GR-MIETI-a82350-Relatório.pdf"
                }
            }
        ]
    },
    {
        id: "carrilhoinator",
        title: "Carrilhoinator",
        tags: ["personal", "android", "androidstudio", "java", "js", "mobile", "nodejs"],
        dates: [{
            start: "2019-12",
            end: "2019-12"
        }],
        summary: [
            "Mobile app that plays random audio clips that were sent from a friend over four years across group chats."
        ],
        description: [
            "Mobile app that plays random audio clips that were sent from a friend over four years across group chats."
        ]
    },
    {
        id: "sco_1",
        title: "Communication between two devices using laser and through air",
        year: "4th year",
        subject: "Optical Communications Systems",
        grade: {
            value: 14,
            range: 20
        },
        tags: ["university", "arduino", "embedded"],
        dates: [{
            start: "2019-10",
            end: "2020-01"
        }],
        summary: [
            "Communication system between two Arduino devices using laser and through air."
        ],
        description: [
            "Communication system between two Arduino devices using laser and through air, where one device is the transmitter and the other is the receiver. The transmitter sends a message coded in binary by blinking an LED that emits a laser light, while the receiver detects the light with a photoreceptor and amplifier and decodes the message.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "sco/REL_SCO-5.pdf"
                }
            }
        ]
    },
    {
        id: "pti1_1",
        title: "Colaborative sensing-based traffic monitoring services",
        year: "4th year",
        subject: "Project of Telecommunications and Informatics I",
        grade: {
            value: 18,
            range: 20
        },
        tags: ["featured", "university", "android", "androidstudio", "backend", "clang", "coap", "http", "iot", "java", "js", "linux", "mobile", "mysql", "networking", "sql"],
        dates: [{
            start: "2019-09",
            end: "2020-01"
        }],
        summary: [
            {
                type: "image",
                path: "pti1/ss1.png"
            }
        ],
        description: [
            "# Original title (PT): \"*Serviços de monitorização de tráfego baseado em collaborative sensing*\"",
            "Traffic monitoring system based on collaborative sensing, where vehicles send information regarding their speed and location to a server that processes this information and provides public access services like vehicle status for authority, traffic congestion information for drivers, navigation system, speed alerts, public transportation locations, and towing services.",
            {
                type: "image",
                path: "pti1/ss1.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Final report (#2)",
                link: {
                    type: "file",
                    path: "pti1/R2-G1.pdf"
                }
            },
            {
                type: "button",
                label: "GitHub",
                icon: IoLogoGithub,
                link: "https://github.com/edsantos237/PTI1Project"
            }
        ]
    },
    {
        id: "cripto_1",
        title: "Server/client communication system with encryption and certificates",
        year: "4th year",
        subject: "Cryptography",
        grade: {
            value: 16.0,
            range: 20
        },
        tags: ["university", "linux", "python", "tcp"],
        dates: [{
            start: "2019-09",
            end: "2020-01"
        }],
        summary: [
            "Communication system between a server and a client with encryption and certificates, where each side exchanges encrypted messages, decrypted and authenticated through shared public keys and certificates."
        ],
        description: [
            "Communication system between a server and a client with encryption and certificates, where each side exchanges encrypted messages, decrypted and authenticated through shared public keys and certificates.",
        ]
    },
    {
        id: "sd_1",
        title: "Chat server",
        year: "3rd year",
        subject: "Distributed Systems",
        grade: {
            value: 18,
            range: 20
        },
        tags: ["university", "backend", "java", "linux", "networking", "tcp"],
        dates: [{
            start: "2019-05",
            end: "2019-06"
        }],
        summary: [
            "TCP server/client system where the server manages multi-threaded client socket connections for asynchronous messaging."
        ],
        description: [
            "# Original title (PT): \"*Servidor de chat*\"",
            "TCP server/client system where the server manages multi-threaded client socket connections for asynchronous messaging."
        ]
    },
    {
        id: "pds_1",
        title: "Electrocardiogram signal",
        year: "3rd year",
        subject: "Digital Signal Processing",
        tags: ["university", "matlab"],
        dates: [{
            start: "2019-05",
            end: "2019-06"
        }],
        summary: [
            "Analysis of contaminated electrocardiogram signals with noise filtering and sampling conversion."
        ],
        description: [
            "# Original title (PT): \"*Sinal de electrocardiograma*\"",
            "Analysis of contaminated electrocardiogram signals with noise filtering and sampling conversion.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "pds/Relatorio.pdf"
                }
            }
        ]
    },
    {
        id: "rc2_1",
        title: "IPv4 packet forwarding router",
        year: "3rd year",
        subject: "Computer Networks II",
        grade: {
            value: 17.75,
            range: 20
        },
        tags: ["university", "core", "java", "networking", "wireshark"],
        dates: [{
            start: "2019-04",
            end: "2019-06"
        }],
        summary: [
            "IPv4 packet forwarding router that receives packets from a network interface, and forwards them through a forwarding table's ruleset."
        ],
        description: [
            "IPv4 packet forwarding router that receives packets from a network interface, and forwards them through a forwarding table's ruleset.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "rc2/Relatorio.pdf"
                }
            }
        ]
    },
    {
        id: "lti2_1",
        title: "SMAF.G7 -- Physical activity monitoring system",
        year: "3rd year",
        subject: "Laboratories of Telecommunications and Informatics II",
        grade: {
            value: 17.69,
            range: 20
        },
        tags: ["featured", "university", "arduino", "backend", "clang", "embedded", "http", "iot", "linux", "mysql", "networking", "sql", "tcp", "udp"],
        dates: [{
            start: "2019-02",
            end: "2019-06"
        }],
        summary: [
            {
                type: "image",
                path: "lti2/ss2.png"
            }
        ],
        description: [
            "# Original title (PT): \"*Sistema de monitorização de atividade física*\"",
            "Physical activity monitoring system based on an Arduino with a set of sensors that send data to a set of hubs and management services through UDP and TCP, where the data is interpreted as behavior statuses and stored in a database to be accessed in a web application.",
            {
                type: "image",
                path: "lti2/ss1.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Final report",
                link: {
                    type: "file",
                    path: "lti2/RF-G7.pdf"
                }
            }
        ]
    },
    {
        id: "lti1_1",
        title: "Chatting Application",
        year: "3rd year",
        subject: "Laboratories of Telecommunications and Informatics I",
        grade: {
            value: 16,
            range: 20
        },
        tags: ["university", "arduino", "embedded", "java", "networking"],
        dates: [{
            start: "2018-09",
            end: "2019-01"
        }],
        summary: [
            {
                type: "image",
                path: "lti1/ss1.png"
            }
        ],
        description: [
            "# Original title (PT): \"*Aplicação de Conversação*\"",
            "Chatting application built along OSI model layers, with serial communication between Arduino and PC, between Arduino and a RF transceiver, and between two RF transceivers, managed with medium access control and communication protocols.",
            {
                type: "image",
                path: "lti1/ss1.png"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report #1",
                link: {
                    type: "file",
                    path: "lti1/R1-G3.pdf"
                }
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report #2",
                link: {
                    type: "file",
                    path: "lti1/R2-G3.pdf"
                }
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report #3",
                link: {
                    type: "file",
                    path: "lti1/R3-G3.pdf"
                }
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report #4",
                link: {
                    type: "file",
                    path: "lti1/R4-G3.pdf"
                }
            }
        ]
    },
    {
        id: "so_1",
        title: "Scheduled Execution of Program Sets",
        year: "3rd year",
        subject: "Operating Systems",
        grade: {
            value: 14.0,
            range: 20
        },
        tags: ["university", "clang", "linux"],
        dates: [{
            start: "2018-11",
            end: "2019-01"
        }],
        summary: [
            "Service to schedule the execution of a set of programs asynchronously through a server/client pipe communication."
        ],
        description: [
            "# Original title (PT): \"*Execução Agendada de Conjuntos de Programas*\"",
            "Service to schedule the execution of a set of programs asynchronously through a server/client pipe communication, where the client sends a set of programs with their respective execution times to the server, and the server executes them at the scheduled times and sends back their output to the client by e-mail.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "so/SO-G6.pdf"
                }
            }
        ]
    },
    {
        id: "rc1_1",
        title: "Simulation of Ethernet LANs and TCP/IP networks using CORE",
        year: "3rd year",
        subject: "Computer Networks I",
        grade: {
            value: 14.0,
            range: 20
        },
        tags: ["university", "core", "networking", "tcp", "wireshark"],
        dates: [{
            start: "2018-11",
            end: "2019-01"
        }],
        summary: [
            "Simulation and analysis of Ethernet LANs and TCP/IP networks using CORE network emulator and Wireshark."
        ],
        description: [
            "# Original title (PT): \"*Simulação de LANs Ethernet e redes TCP/IP usando o CORE*\"",
            "Simulation and analysis of Ethernet LANs and TCP/IP networks using CORE network emulator and Wireshark.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "rc1/Relatório.pdf"
                }
            }
        ]
    },
    {
        id: "eletro2_1",
        title: "PCBs Project",
        year: "2nd year",
        subject: "Electronics II",
        tags: ["university"],
        dates: [{
            start: "2018-06",
            end: "2018-06"
        }],
        summary: [
            "Project to design a PCB."
        ],
        description: [
            "# Original title (PT): \"*Projeto de PCBs*\"",
            "Project to design a PCB."
        ]
    },
    {
        id: "io_2",
        title: "Pallet Warehouse",
        year: "2nd year",
        subject: "Operations Research",
        grade: {
            value: 67,
            range: 100
        },
        tags: ["university", "gusek"],
        dates: [{
            start: "2018-05",
            end: "2018-06"
        }],
        summary: [
            "Project to optimize storage of pallets in a warehouse."
        ],
        description: [
            "# Original title (PT): \"*Armazém de Paletes*\"",
            "Project to optimize storage of pallets in a warehouse.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "Report",
                link: {
                    type: "file",
                    path: "io/Armazém-de-Paletes.pdf"
                }
            }
        ]
    },
    {
        id: "pp2_1",
        title: "Smart Health Control",
        year: "2nd year",
        subject: "Programming Paradigms II",
        grade: {
            value: 13,
            range: 20
        },
        tags: ["featured", "university", "android", "androidstudio", "mobile"],
        dates: [{
            start: "2018-02",
            end: "2018-06"
        }],
        summary: [
            {
                type: "image",
                path: "pp2/ss2.jpg"
            }
        ],
        description: [
            "Mobile app to monitor user's health through a set of features:",
            "* Steps counter and distance measuring -- using accelerometer, gyroscope and GPS.",
            "* Heart rate measure -- using the device's camera and flashlight covered with the user's finger or pulse.",
            "* Calories and workout monitoring -- through user's manual input.",
            {
                type: "image",
                path: "pp2/ss1.jpg"
            }
        ]
    },
    {
        id: "io_1",
        title: "Scientific article research -- \"*Resolution of an Antenna-Satellite assignment problem by means of Integer Linear Programming*\"",
        label: "Scientific article research",
        year: "2nd year",
        subject: "Operations Research",
        grade: {
            value: 62,
            range: 100
        },
        tags: ["university"],
        dates: [{
            start: "2018-04",
            end: "2018-05"
        }],
        summary: [
            "Research and presentation of an existing scientific article related to resources optimization."
        ],
        description: [
            "Research and presentation of an existing scientific article related to resources optimization -- \"*Resolution of an Antenna-Satellite assignment problem by means of Integer Linear Programming*\".",
            {
                type: "button",
                label: "ScienceDirect • 10.1016/j.ast.2014.06.002",
                link: "https://doi.org/10.1016/j.ast.2014.06.002"
            }
        ]
    },
    {
        id: "pp1_1",
        title: "Long term park management",
        year: "2nd year",
        subject: "Programming Paradigms I",
        grade: {
            value: 13,
            range: 20
        },
        tags: ["university", "java"],
        dates: [{
            start: "2017-11",
            end: "2018-01"
        }],
        summary: [
            "Java program to manage parking at a hotel."
        ],
        description: [
            "# Original title (PT): \"*Gestão de Parques de longa duração*\"",
            "Java program to manage parking at a hotel."
        ]
    },
    {
        id: "mp2_3",
        title: "The QUIZZER",
        year: "1st year",
        subject: "Programming Methods II",
        grade: {
            value: 16,
            range: 20
        },
        tags: ["featured", "university", "clang", "gamedev", "latex", "linux"],
        dates: [{
            start: "2017-05",
            end: "2017-06"
        }],
        summary: [
            {
                type: "image",
                path: "mp2/ss1.png"
            }
        ],
        description: [
            "Quiz fighter game in C where the player must answer questions to defeat themed characters.",
            {
                type: "image",
                path: "mp2/ss1.png"
            },
            {
                type: "image",
                path: "mp2/ss2.png"
            },
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/djG5STzFkOQ"
            },
            {
                type: "youtube",
                link: "https://www.youtube.com/embed/g6_N_XRKgoQ"
            },
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP3 Report",
                link: {
                    type: "file",
                    path: "mp2/mp216TP3Gr06.pdf"
                }
            }
        ]
    },
    {
        id: "mp2_2",
        title: "Steam Powered Storage -- Pointers and Linked Lists",
        year: "1st year",
        subject: "Programming Methods II",
        grade: {
            value: 16,
            range: 20
        },
        tags: ["university", "clang", "latex", "linux"],
        dates: [{
            start: "2017-03",
            end: "2017-04"
        }],
        summary: [
            "C program to read and store files content and store it in linked lists."
        ],
        description: [
            "# Original title (PT): \"*Pointers e Listas Ligadas*\"",
            "C program to read and store files content and store it in linked lists.",
            {
                type: "button",
                icon: FaFilePdf,
                label: "TP2 Report",
                link: {
                    type: "file",
                    path: "mp2/mp216TP2Gr06.pdf"
                }
            }
        ]
    },
    {
        id: "mp2_1",
        title: "Arrays, Structs, Files",
        year: "1st year",
        subject: "Programming Methods II",
        grade: {
            value: 15,
            range: 20
        },
        tags: ["university", "clang", "latex", "linux"],
        dates: [{
            start: "2017-02",
            end: "2017-03"
        }],
        summary: [
            "C program to read and store files content and store it in arrays of structs."
        ],
        description: [
            "C program to read and store files content and store it in arrays of structs."
        ]
    },
    {
        id: "mp1_1",
        title: "Morse dictionary decoder",
        year: "1st year",
        subject: "Programming Methods I",
        grade: {
            value: 13,
            range: 20
        },
        tags: ["university", "clang"],
        dates: [{
            start: "2016-11",
            end: "2017-01"
        }],
        summary: [
            "Morse code decoder that translates an input into a list of every possible set of words from a dictionary."
        ],
        description: [
            "Decoder app where, upon inputting a Morse code, the app would decode it into a list of every possible set of words that would be translated from that code. Such words would have to be previously added to a dictionary with each one's Morse code conversion."
        ]
    },
    {
        id: "apib_1",
        title: "Tic Tac Torchic",
        year: "12th grade",
        subject: "Computer Applications B",
        tags: ["high_school", "gamedev", "vbasic", "windows"],
        dates: [{
            start: "2016-04",
            end: "2016-05"
        }],
        summary: [
            {
                type: "image",
                path: "tictactorchic.png"
            }
        ],
        description: [
            "Tic Tac Toe game based on Pokémon battling, where both players would peak one of six Pokémon and battle each other as if a completed row would invoke one of the Pokémon moves and deal damage according to each other's stats, until someone would run out of HP.",
            {
                type: "image",
                path: "tictactorchic.png"
            }
        ]
    }
];
