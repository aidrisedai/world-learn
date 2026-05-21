const lessons = [
  {
    id: "week-1",
    week: "Week 1",
    module: "Module 1",
    moduleTitle: "The Macro Picture & Macro-Economics",
    title: "Mapping the Space Marketplace",
    objective: "Understand how space transformed from a government-funded arms race into a commercial marketplace.",
    video: "Space: The Next Trillion Dollar Industry",
    source: "Wendover Productions",
    duration: "27 mins",
    embedId: "hiRBQxHrxNw",
    why: "It explains the economics of reusable rockets, the plummeting cost of launching mass into orbit, and why the Space Economy is expanding rapidly.",
    prompt: "If launching a payload to space is 90% cheaper than it was 20 years ago, what legacy industries on Earth can now be moved or monitored from space?",
    milestone: "Pick one terrestrial industry, such as maritime shipping, mining, or agriculture, and list 3 blind spots that industry suffers from on the ground.",
    lab: "industry",
    checklist: [
      "Watch the video and write one cost curve insight.",
      "Choose one Earth industry with expensive blind spots.",
      "List 3 things that industry cannot see reliably from the ground.",
      "Name one buyer who would pay for better orbital visibility."
    ]
  },
  {
    id: "week-2",
    week: "Week 2",
    module: "Module 2",
    moduleTitle: "High-Infrastructure Communication Networks",
    title: "Physical Architecture of Constellations",
    objective: "Demystify how global communications systems route data around the Earth without physical wires.",
    video: "How does Starlink Satellite Internet Work?",
    source: "Branch Education",
    duration: "28 mins",
    embedId: "qs2QcycggWU",
    why: "This video breaks down phased array antennas, laser cross-links between satellites, and Low Earth Orbit geometry with clear 3D hardware explanations.",
    prompt: "What happens to data latency when a signal travels through a vacuum in space versus a fiber optic cable underground?",
    milestone: "Sketch a flowchart showing how an email travels from a laptop in rural Alaska, up to an orbital network, and down to a server in London.",
    lab: "latency",
    checklist: [
      "Define LEO in one sentence.",
      "Explain why vacuum transmission can reduce latency.",
      "Map laptop to ground terminal to satellite to server.",
      "Identify where routing delays can still appear."
    ]
  },
  {
    id: "week-3",
    week: "Week 3",
    module: "Module 2",
    moduleTitle: "High-Infrastructure Communication Networks",
    title: "B2B Monetization & Moving Systems",
    objective: "Shift from consumer internet to enterprise infrastructure and moving-machine business models.",
    video: "How Starlink and Others are Going to Supercharge Airplane Wi-Fi",
    source: "The Wall Street Journal",
    duration: "8 mins",
    embedId: "Xb3OwFDEjiM",
    why: "It explains how commercial airlines negotiate contracts to solve the engineering problem of tracking satellites while flying at 500 mph.",
    prompt: "Identify who loses economically when an airplane loses its internet connection mid-flight.",
    milestone: "Draft a basic 1-page business pitch targeting cargo ships or airlines explaining why they should upgrade to an LEO satellite network.",
    lab: "stakeholders",
    checklist: [
      "Name 4 stakeholders affected by mid-flight internet loss.",
      "Estimate the operational or customer cost for each stakeholder.",
      "Pick either cargo ships or airlines as your customer.",
      "Draft the opening paragraph of your upgrade pitch."
    ]
  },
  {
    id: "week-4",
    week: "Week 4",
    module: "Module 3",
    moduleTitle: "Earth Observation & Planetary Big Data",
    title: "Constellations as Planetary Scanners",
    objective: "Shift from communication to observation, where daily images of Earth become a multi-billion dollar data engine.",
    video: "What Earth Looks Like When Everything Stops",
    source: "Bloomberg Originals",
    duration: "11 mins",
    embedId: "bcfVN7GKDX0",
    why: "It shows how CubeSat constellations monitor global changes, from carbon footprints and oil reserves to active supply chain slowdowns.",
    prompt: "If a satellite takes a picture of every parking lot of every Walmart in America every single morning, who would pay millions of dollars to buy that data, and why?",
    milestone: "Identify a global climate or supply chain vulnerability and pitch how a dedicated imaging satellite can solve it.",
    lab: "buyers",
    checklist: [
      "Describe the difference between communication and observation satellites.",
      "Name 3 commercial buyers for daily Earth imagery.",
      "Choose a climate or supply chain vulnerability.",
      "Pitch the satellite data product in 5 sentences."
    ]
  },
  {
    id: "week-5",
    week: "Week 5",
    module: "Module 4",
    moduleTitle: "Capstone System Mapping",
    title: "Enterprise Challenge Framing",
    objective: "Use the first 30 days of learning to define a real-world issue that requires an orbital system, not a standard mobile app.",
    video: "No new video",
    source: "Studio week",
    duration: "Workshop",
    why: "The work shifts from consuming lessons to acting as an enterprise team. Students must decide what belongs in orbit, what stays on Earth, and who pays.",
    prompt: "Choose a major real-world issue: predicting crop failures 3 months early, secure disaster relief communications, monitoring illegal deforestation, or another enterprise-scale problem.",
    milestone: "Define the issue, buyer, orbital choice, and hardware/data function for your system architecture map.",
    lab: "capstone",
    checklist: [
      "Choose one enterprise-scale issue.",
      "Identify the government or enterprise buyer.",
      "Decide LEO or GEO and explain why.",
      "Choose imaging data, routed bandwidth, or signal tracking."
    ]
  },
  {
    id: "week-6",
    week: "Week 6",
    module: "Module 4",
    moduleTitle: "Capstone System Mapping",
    title: "System Architecture Map",
    objective: "Turn the capstone idea into a clear architecture map with orbital choices, hardware functions, and business logic.",
    video: "No new video",
    source: "Presentation week",
    duration: "Workshop",
    why: "The final deliverable proves students can think in systems: orbital layer, terrestrial layer, data product, buyer, and cost savings.",
    prompt: "Build a system architecture map that shows what happens in orbit, what happens on the ground, who buys the output, and how the system saves money or reduces risk.",
    milestone: "Present the architecture map with orbital choice, hardware/data function, and terrestrial business model.",
    lab: "capstone",
    checklist: [
      "Complete all architecture fields.",
      "Write the buyer value proposition.",
      "Explain how the system saves money or reduces risk.",
      "Prepare a 3-minute presentation script."
    ]
  }
];

const videoPlaylists = {
  "week-1": [
    {
      id: "w1-wendover",
      title: "Space: The Next Trillion Dollar Industry",
      source: "Wendover Productions",
      duration: "27 mins",
      embedId: "hiRBQxHrxNw",
      role: "Core economics",
      transcript: [
        ["0:00", "Frames space as an industry where launch cost is the main bottleneck."],
        ["6:00", "Reusable rockets change the unit economics by spreading hardware cost across more flights."],
        ["14:00", "Lower launch prices unlock business models that were impossible when every kilogram was scarce."],
        ["22:00", "The interesting question becomes which Earth industries can now buy orbital infrastructure."]
      ],
      cards: [
        ["Cost curve", "A launch price drop does not just make old space cheaper. It creates new markets."],
        ["Market lens", "Ask who pays when visibility, communication, or timing improves by an order of magnitude."],
        ["Student move", "Pick a legacy industry and hunt for expensive blind spots."]
      ]
    },
    {
      id: "w1-business",
      title: "Reusable Rockets & New Space Economy",
      source: "Business School 101",
      duration: "13 mins",
      embedId: "jk9G0NCH928",
      role: "Business model primer",
      transcript: [
        ["0:00", "Introduces reusable launch as a shift from bespoke missions to repeatable operations."],
        ["4:00", "Connects lower launch costs to new private companies, customers, and services."],
        ["8:00", "Shows how the new space economy includes data, connectivity, logistics, and defense."],
        ["11:00", "Ends with the business question: where does space create measurable customer value?"]
      ],
      cards: [
        ["Reusable asset", "The rocket becomes infrastructure, not just a one-time vehicle."],
        ["Customer map", "Space companies sell to governments, enterprises, researchers, and consumers."],
        ["Milestone hint", "Choose a buyer before choosing a technology."]
      ]
    },
    {
      id: "w1-startalk",
      title: "What's Up with Reusable Rockets?",
      source: "StarTalk",
      duration: "12 mins",
      embedId: "FNkJ9tSOwa8",
      role: "Concept reinforcement",
      transcript: [
        ["0:00", "Explains why reusing the most expensive parts of a rocket matters."],
        ["3:00", "Compares rocket reuse to aviation-like operational thinking."],
        ["7:00", "Highlights reliability, refurbishment, and launch cadence as the hard parts."],
        ["10:00", "Connects engineering improvements to broader access to orbit."]
      ],
      cards: [
        ["Analogy", "Reusable rockets push space closer to an airline model, but with far harder physics."],
        ["Hidden constraint", "Reuse only matters if refurbishment is fast and cheap."],
        ["Discussion", "What industries become viable if launches are frequent rather than rare?"]
      ]
    }
  ],
  "week-2": [
    {
      id: "w2-branch",
      title: "How does Starlink Satellite Internet Work?",
      source: "Branch Education",
      duration: "28 mins",
      embedId: "qs2QcycggWU",
      role: "Core architecture",
      transcript: [
        ["0:00", "Builds the network from user terminal, satellite, ground station, and internet backbone."],
        ["7:00", "Explains why low Earth orbit reduces distance but requires many moving satellites."],
        ["15:00", "Breaks down phased array antennas and how beams can steer electronically."],
        ["23:00", "Introduces satellite handoffs and cross-links as the system scales globally."]
      ],
      cards: [
        ["System parts", "A constellation is a moving network, not a single satellite."],
        ["Physics edge", "Shorter paths can lower latency, but routing and handoffs still matter."],
        ["Diagram task", "Draw each hop in the email path before writing explanations."]
      ]
    },
    {
      id: "w2-realpars",
      title: "How Does Starlink Work?",
      source: "RealPars",
      duration: "10 mins",
      embedId: "6IZvmht0aik",
      role: "Fast explainer",
      transcript: [
        ["0:00", "Gives a compact overview of satellite internet versus terrestrial internet."],
        ["3:00", "Shows how user terminals connect to overhead satellites."],
        ["6:00", "Covers why many satellites are needed for coverage and continuity."],
        ["9:00", "Summarizes the value of LEO for underserved places."]
      ],
      cards: [
        ["Coverage", "A user needs a satellite in view, so the system needs density."],
        ["Continuity", "Handoffs are normal because the satellites are always moving."],
        ["Check", "Can you explain why GEO has coverage advantages but latency penalties?"]
      ]
    },
    {
      id: "w2-laser",
      title: "Will Starlink need ground stations with laser link satellites?",
      source: "Ellie in Space",
      duration: "9 mins",
      embedId: "Iev3AyLqhKk",
      role: "Cross-link focus",
      transcript: [
        ["0:00", "Introduces why ground stations can be a bottleneck in remote coverage."],
        ["3:00", "Explains the promise of satellite-to-satellite laser links."],
        ["6:00", "Connects cross-links to ocean, polar, and low-infrastructure regions."],
        ["8:00", "Raises the tradeoff between network complexity and global reach."]
      ],
      cards: [
        ["Cross-link", "Laser links let traffic move across space before returning to Earth."],
        ["Tradeoff", "More capable satellites can reduce ground dependency but raise system complexity."],
        ["Flowchart hint", "Use laser links when your route crosses oceans or remote regions."]
      ]
    }
  ],
  "week-3": [
    {
      id: "w3-wsj",
      title: "How Starlink and Others are Going to Supercharge Airplane Wi-Fi",
      source: "The Wall Street Journal",
      duration: "8 mins",
      embedId: "Xb3OwFDEjiM",
      role: "Core B2B case",
      transcript: [
        ["0:00", "Sets up the customer problem: aircraft need stable broadband while moving fast."],
        ["2:00", "Explains how airlines compare passenger experience, operations, and contract value."],
        ["5:00", "Highlights the hardware challenge of tracking satellites from a moving aircraft."],
        ["7:00", "Shows why aviation connectivity is an enterprise infrastructure sale."]
      ],
      cards: [
        ["B2B lens", "The buyer is the airline, but the value spreads across passengers, crew, and operations."],
        ["Moving target", "Aviation internet is hard because both the user and satellites are moving."],
        ["Pitch move", "Sell uptime, customer loyalty, and operational data, not just speed."]
      ]
    },
    {
      id: "w3-time",
      title: "How Does Airplane Wi-Fi Work?",
      source: "TIME",
      duration: "4 mins",
      embedId: "FBlevhidXE0",
      role: "Baseline explainer",
      transcript: [
        ["0:00", "Explains the basic methods aircraft use to connect to the internet."],
        ["1:30", "Compares air-to-ground and satellite connectivity in simple terms."],
        ["2:45", "Shows why capacity is shared across passengers and routes."],
        ["3:30", "Ends with the user experience problem that airlines are trying to improve."]
      ],
      cards: [
        ["Baseline", "Know the old architecture before arguing for an LEO upgrade."],
        ["Constraint", "Bandwidth is shared, so customer experience depends on capacity and demand."],
        ["Question", "Which airline pain is bigger: unhappy passengers or lost operational visibility?"]
      ]
    },
    {
      id: "w3-primal",
      title: "Why Starlink's In-flight WiFi is a Game Changer",
      source: "Primal Space",
      duration: "13 mins",
      embedId: "80qgIUQgDrs",
      role: "Upgrade case",
      transcript: [
        ["0:00", "Introduces why legacy in-flight systems often feel slow or unreliable."],
        ["4:00", "Shows how LEO constellations can add capacity and reduce latency."],
        ["8:00", "Connects better connectivity to passenger expectations and airline differentiation."],
        ["11:00", "Explores what adoption could mean for the broader aviation market."]
      ],
      cards: [
        ["Upgrade logic", "An airline buys a network upgrade when it changes retention, revenue, or operations."],
        ["Differentiation", "Connectivity can become part of the airline brand."],
        ["Pitch hint", "Use numbers: downtime cost, premium ticket value, or fleet-wide contract savings."]
      ]
    }
  ],
  "week-4": [
    {
      id: "w4-bloomberg",
      title: "What Earth Looks Like When Everything Stops",
      source: "Bloomberg Originals",
      duration: "11 mins",
      embedId: "bcfVN7GKDX0",
      role: "Core observation case",
      transcript: [
        ["0:00", "Shows how global activity changes become visible from orbit."],
        ["3:00", "Connects satellite imagery to economic activity, emissions, and transportation."],
        ["7:00", "Highlights daily monitoring as a way to detect change, not just take pictures."],
        ["10:00", "Frames Earth observation as a data product for decision makers."]
      ],
      cards: [
        ["Change detection", "The value is not one image. It is comparing images over time."],
        ["Data buyer", "Financial, climate, logistics, and policy teams all pay for earlier signals."],
        ["Milestone hint", "Pick a vulnerability where a daily image would change a decision."]
      ]
    },
    {
      id: "w4-skywatch",
      title: "Learn About Earth Observation Data",
      source: "SkyWatch",
      duration: "8 mins",
      embedId: "-Tn42BDc3UQ",
      role: "Data basics",
      transcript: [
        ["0:00", "Introduces Earth observation as remotely sensed data about the planet."],
        ["2:00", "Distinguishes imagery types, revisit rates, and resolution."],
        ["5:00", "Explains how raw imagery becomes analytics for businesses."],
        ["7:00", "Connects satellite data to monitoring, planning, and risk management."]
      ],
      cards: [
        ["Resolution", "Sharper images are not always better if revisit rate or coverage matters more."],
        ["Data product", "The customer usually buys an answer, not raw pixels."],
        ["Design choice", "Choose the sensor based on the decision your buyer needs to make."]
      ]
    },
    {
      id: "w4-google",
      title: "From satellite imagery to queryable insights",
      source: "Google Research",
      duration: "11 mins",
      embedId: "FviGaVEByS4",
      role: "AI analytics",
      transcript: [
        ["0:00", "Moves from images as pictures to images as searchable data."],
        ["3:00", "Explains how machine learning can detect patterns across large image archives."],
        ["7:00", "Shows why analysts need tools that turn pixels into queries and alerts."],
        ["10:00", "Connects Earth AI to faster decisions at planetary scale."]
      ],
      cards: [
        ["Analytics layer", "The satellite captures data, but software turns it into a product."],
        ["Scale", "AI matters when humans cannot inspect every image manually."],
        ["Capstone bridge", "Your final system needs both orbital collection and terrestrial analytics."]
      ]
    }
  ],
  "week-5": [
    {
      id: "w5-ackoff",
      title: "Russ Ackoff - Systems Thinking",
      source: "systemHUB",
      duration: "12 mins",
      embedId: "3wxQpvCsGsU",
      role: "Systems mindset",
      transcript: [
        ["0:00", "Introduces the idea that a system is defined by relationships, not just parts."],
        ["4:00", "Explains why optimizing one part can make the whole system worse."],
        ["8:00", "Connects system behavior to purpose, feedback, and constraints."],
        ["11:00", "Sets up why capstone teams must map interactions before proposing solutions."]
      ],
      cards: [
        ["System lens", "A satellite, buyer, ground station, and analyst only matter through their relationships."],
        ["Trap", "Do not optimize the orbital layer while ignoring the buyer workflow."],
        ["Capstone move", "Map cause, feedback, and decision points before drawing hardware."]
      ]
    },
    {
      id: "w5-map",
      title: "Systems Thinking and Systems Maps",
      source: "Systems Change Finland",
      duration: "17 mins",
      embedId: "5kDrOcpc9_A",
      role: "Mapping method",
      transcript: [
        ["0:00", "Introduces systems maps as a way to make complexity visible."],
        ["5:00", "Shows how nodes and links can reveal leverage points."],
        ["10:00", "Explains why maps are thinking tools, not decoration."],
        ["15:00", "Connects mapping to better team decisions and clearer communication."]
      ],
      cards: [
        ["Map purpose", "A map should show what changes what."],
        ["Leverage", "Look for the node where better data changes many downstream decisions."],
        ["Studio task", "Draw the buyer's decision flow before drawing the satellite."]
      ]
    },
    {
      id: "w5-satellite-systems",
      title: "Systems Engineering: fitting all the cogs in the satellite",
      source: "Millennium Space Systems",
      duration: "8 mins",
      embedId: "03Vnim9_dYo",
      role: "Space systems",
      transcript: [
        ["0:00", "Shows that a satellite is a tightly integrated set of subsystems."],
        ["2:00", "Introduces tradeoffs across power, payload, communications, and operations."],
        ["5:00", "Explains why mission goals drive technical choices."],
        ["7:00", "Connects systems engineering to reliability and real-world constraints."]
      ],
      cards: [
        ["Mission first", "Hardware choices should follow the job, not the other way around."],
        ["Subsystem tradeoff", "Every added capability costs mass, power, money, or complexity."],
        ["Capstone check", "Can your architecture explain why each component is necessary?"]
      ]
    }
  ],
  "week-6": [
    {
      id: "w6-satellite-systems",
      title: "Systems Engineering: fitting all the cogs in the satellite",
      source: "Millennium Space Systems",
      duration: "8 mins",
      embedId: "03Vnim9_dYo",
      role: "Final architecture check",
      transcript: [
        ["0:00", "Reviews how mission goals translate into subsystems."],
        ["2:00", "Highlights integration and constraint management."],
        ["5:00", "Shows why reliability is designed across the whole system."],
        ["7:00", "Prepares teams to defend their architecture choices."]
      ],
      cards: [
        ["Defense", "Every box on your map needs a reason to exist."],
        ["Constraint", "Explain what your system gives up as well as what it gains."],
        ["Presentation move", "Start with mission outcome, then explain the architecture."]
      ]
    },
    {
      id: "w6-pitch",
      title: "How to pitch your business to investors",
      source: "Marc Randolph",
      duration: "9 mins",
      embedId: "3-yreuHvTGY",
      role: "Pitch craft",
      transcript: [
        ["0:00", "Frames pitching as clarity about problem, audience, and value."],
        ["3:00", "Shows why strong pitches avoid vague claims and lead with specifics."],
        ["6:00", "Explains how to make the audience understand why now matters."],
        ["8:00", "Connects confidence to evidence, not hype."]
      ],
      cards: [
        ["Clarity", "A strong capstone pitch makes the buyer and pain obvious."],
        ["Evidence", "Use the weekly milestones as proof, not filler."],
        ["Close", "End with how the system saves money, reduces risk, or improves response time."]
      ]
    },
    {
      id: "w6-map",
      title: "Systems Thinking and Systems Maps",
      source: "Systems Change Finland",
      duration: "17 mins",
      embedId: "5kDrOcpc9_A",
      role: "Map refinement",
      transcript: [
        ["0:00", "Reinforces systems maps as communication tools."],
        ["5:00", "Shows how relationships matter more than a list of parts."],
        ["10:00", "Encourages teams to find leverage points and consequences."],
        ["15:00", "Supports final cleanup of the architecture map."]
      ],
      cards: [
        ["Map critique", "If two boxes do not exchange data, money, or decisions, remove the connection."],
        ["Leverage point", "Highlight where orbital data changes the buyer's behavior."],
        ["Final check", "The map should be understandable in 30 seconds."]
      ]
    }
  ]
};

const governmentLessons = [
  {
    id: "gov-week-1",
    week: "Week 1",
    module: "Module 1",
    moduleTitle: "Public Money & Fiscal Choices",
    title: "Where Government Money Comes From and Goes",
    objective: "Understand budgets as a public priority map: revenue, mandatory spending, discretionary programs, deficits, and tradeoffs.",
    video: "Fiscal Policy and Stimulus",
    source: "CrashCourse",
    duration: "11 mins",
    embedId: "otmgFQHbaDo",
    why: "Students need a macro picture before judging any public program. Budgets reveal what a government has promised, what it can change, and what it is forced to finance.",
    prompt: "If you controlled a $1 trillion public budget, what would you fund first, what would you cut, and what political resistance would appear immediately?",
    milestone: "Pick one public budget category and map who benefits, who pays, and what metric would prove the spending is working.",
    lab: "budget",
    checklist: [
      "Separate revenue, mandatory spending, discretionary spending, and debt service.",
      "Choose one budget category to investigate.",
      "Name the public outcome the spending is supposed to buy.",
      "Identify one group that would resist cutting or changing it."
    ]
  },
  {
    id: "gov-week-2",
    week: "Week 2",
    module: "Module 2",
    moduleTitle: "Procurement & Vendor Systems",
    title: "How Government Buys Things",
    objective: "Demystify procurement: requirements, bids, compliance, vendors, contracts, timelines, and why public buying feels slow.",
    video: "What is Procurement?",
    source: "Management Tutorials",
    duration: "6 mins",
    embedId: "A5lcAZ0fWB8",
    why: "Most public-sector innovation dies in the buying process. Students learn that a good product is not enough if the agency cannot legally, safely, or politically purchase it.",
    prompt: "Why might government buy a worse tool even when a better tool exists?",
    milestone: "Draft a procurement map for one public need, from problem definition to vendor selection to contract performance.",
    lab: "procurement",
    checklist: [
      "Define the public need in one sentence.",
      "List the requirements a vendor would have to satisfy.",
      "Identify where risk, fairness, or compliance slows the purchase.",
      "Name one way the buying process could be improved without removing accountability."
    ]
  },
  {
    id: "gov-week-3",
    week: "Week 3",
    module: "Module 3",
    moduleTitle: "Bureaucracy & Operating Rules",
    title: "Why Bureaucracies Exist",
    objective: "Understand agencies as operating systems: rules, expertise, hierarchy, discretion, and public accountability.",
    video: "Bureaucracy Basics",
    source: "CrashCourse",
    duration: "9 mins",
    embedId: "I8EQAnKntLs",
    why: "Bureaucracy is not just red tape. It is how large public promises become repeatable service delivery, with tradeoffs between speed, fairness, expertise, and control.",
    prompt: "When is a rule protecting the public, and when is the same rule blocking the public from getting help?",
    milestone: "Choose one agency process and identify which rules are protective, which are outdated, and which need better data.",
    lab: "bureaucracy",
    checklist: [
      "Explain the difference between political leaders and career civil servants.",
      "Identify one rule that creates fairness or safety.",
      "Identify one rule that creates delay or confusion.",
      "Describe where frontline discretion should or should not exist."
    ]
  },
  {
    id: "gov-week-4",
    week: "Week 4",
    module: "Module 4",
    moduleTitle: "Oversight, Waste & Accountability",
    title: "How Public Systems Prove They Work",
    objective: "Study audits, inspectors general, performance metrics, fraud prevention, and accountability loops.",
    video: "Office of the Inspector General",
    source: "National Science Foundation Policy Office",
    duration: "4 mins",
    embedId: "1TzbkzgVu6Q",
    why: "A public system needs trust. Students learn how oversight catches waste and abuse, but also how measurement can distort behavior if the wrong metric becomes the target.",
    prompt: "If an agency reports that it processed 100,000 applications, what does that number hide?",
    milestone: "Create a measurement plan for one public service with output, outcome, equity, and fraud-risk metrics.",
    lab: "oversight",
    checklist: [
      "Distinguish outputs from outcomes.",
      "Name one fraud, waste, or abuse risk.",
      "Choose one equity or access metric.",
      "Explain how an audit could improve the system without paralyzing it."
    ]
  },
  {
    id: "gov-week-5",
    week: "Week 5",
    module: "Module 5",
    moduleTitle: "Service Delivery Challenge",
    title: "Map a Citizen Pain Point",
    objective: "Frame a real public-service issue as a system with citizens, agencies, vendors, rules, data, and political constraints.",
    video: "What Is Public Sector Management?",
    source: "The Explainer Office",
    duration: "7 mins",
    embedId: "-FGK70txWx4",
    why: "Students now move from studying government to redesigning a service. The work is to see the whole operating environment, not just propose an app.",
    prompt: "Pick one painful public interaction: permits, benefits, emergency response, transit, housing, school funding, or licensing. Where does the experience break?",
    milestone: "Define the citizen journey, the agency workflow, the data handoffs, and the bottleneck that causes the most harm.",
    lab: "public-service",
    checklist: [
      "Choose one public-service pain point.",
      "Map the citizen journey from need to resolution.",
      "Map the agency workflow behind the scenes.",
      "Identify the highest-leverage bottleneck."
    ]
  },
  {
    id: "gov-week-6",
    week: "Week 6",
    module: "Module 6",
    moduleTitle: "Public Systems Capstone",
    title: "Build a Public Systems Map",
    objective: "Present a practical improvement with agency logic, budget path, procurement path, citizen value, and accountability metrics.",
    video: "Doing Government Differently to Accelerate Innovation",
    source: "TEDx Talks",
    duration: "14 mins",
    embedId: "3h-sEm2DHXU",
    why: "The final deliverable proves students can improve a public system responsibly: better outcomes, feasible purchasing, clear metrics, and respect for public accountability.",
    prompt: "Design a public system improvement that would survive budget review, procurement review, frontline use, and public scrutiny.",
    milestone: "Present a public systems map showing agency owner, budget source, procurement path, citizen experience, data flow, and success metrics.",
    lab: "public-capstone",
    checklist: [
      "Complete the public systems architecture fields.",
      "Explain who owns the problem inside government.",
      "Show how the solution would be purchased or piloted.",
      "Prepare a 3-minute public-value pitch."
    ]
  }
];

Object.assign(videoPlaylists, {
  "gov-week-1": [
    {
      id: "g1-crashcourse",
      title: "Fiscal Policy and Stimulus",
      source: "CrashCourse",
      duration: "11 mins",
      embedId: "otmgFQHbaDo",
      role: "Macro budget frame",
      transcript: [
        ["0:00", "Introduces government spending and taxation as tools for shaping economic outcomes."],
        ["3:00", "Connects fiscal choices to recessions, unemployment, inflation, and public demand."],
        ["7:00", "Shows that spending decisions create winners, tradeoffs, and timing problems."],
        ["10:00", "Frames fiscal policy as a system of levers rather than a simple yes-or-no ideology."]
      ],
      cards: [
        ["Budget as choices", "A budget is a priority map, not just a spreadsheet."],
        ["Tradeoff lens", "Every public dollar has beneficiaries, payers, and opportunity costs."],
        ["Student move", "Choose a spending category and define the outcome it claims to buy."]
      ]
    },
    {
      id: "g1-outlays",
      title: "Government Spending and Outlays",
      source: "Decode Econ",
      duration: "8 mins",
      embedId: "5ey979B47nc",
      role: "Spending categories",
      transcript: [
        ["0:00", "Explains outlays as actual payments made by government."],
        ["2:00", "Breaks spending into categories students can compare."],
        ["5:00", "Shows how commitments and policy choices shape what can be changed."],
        ["7:00", "Connects budget categories to public programs people experience."]
      ],
      cards: [
        ["Outlay", "An outlay is money leaving the government to pay for commitments or services."],
        ["Constraint", "Some spending is easier to change than other spending."],
        ["Question", "Which category would be hardest to reform, and why?"]
      ]
    },
    {
      id: "g1-discretionary",
      title: "Book Brief - Discretionary Budget",
      source: "National Priorities",
      duration: "5 mins",
      embedId: "48a8UD1BcpM",
      role: "Discretionary focus",
      transcript: [
        ["0:00", "Introduces the discretionary budget as the portion lawmakers debate each year."],
        ["1:30", "Shows how defense and domestic programs compete inside this category."],
        ["3:00", "Highlights how public values show up through budget allocation."],
        ["4:30", "Sets up the question of what should be funded and measured."]
      ],
      cards: [
        ["Annual fight", "Discretionary spending is where many visible policy fights happen."],
        ["Public values", "Spending categories reveal what a society protects or postpones."],
        ["Milestone hint", "Pick one category and define a success metric."]
      ]
    }
  ],
  "gov-week-2": [
    {
      id: "g2-procurement",
      title: "What is Procurement?",
      source: "Management Tutorials",
      duration: "6 mins",
      embedId: "A5lcAZ0fWB8",
      role: "Core concept",
      transcript: [
        ["0:00", "Defines procurement as the process of acquiring goods and services."],
        ["2:00", "Explains requirements, suppliers, selection, and purchase controls."],
        ["4:00", "Connects procurement to cost, risk, reliability, and value."],
        ["5:30", "Sets up why public procurement needs extra fairness and accountability."]
      ],
      cards: [
        ["Procurement", "Buying is a system: need, requirement, vendor, contract, delivery, review."],
        ["Public constraint", "Government buying must balance speed with fairness and legality."],
        ["Design question", "Where would your improvement enter the buying process?"]
      ]
    },
    {
      id: "g2-bc-bid",
      title: "Overview of Government Procurement & BC Bid",
      source: "Surrey & White Rock Board of Trade",
      duration: "15 mins",
      embedId: "-FxMX2iSAeg",
      role: "Public buying example",
      transcript: [
        ["0:00", "Introduces a real public procurement portal and vendor pathway."],
        ["5:00", "Shows how opportunities, requirements, and submissions are structured."],
        ["10:00", "Explains how process transparency affects vendor participation."],
        ["14:00", "Connects procurement literacy to better public-sector selling."]
      ],
      cards: [
        ["Portal logic", "Procurement portals are marketplaces with rules, deadlines, and evidence."],
        ["Vendor friction", "Small businesses may lose before they start if requirements are unclear."],
        ["Milestone hint", "Map the steps a vendor must survive."]
      ]
    },
    {
      id: "g2-sam",
      title: "SAM.gov for Beginners 2026",
      source: "GovClose",
      duration: "18 mins",
      embedId: "4dE9Mtgo_WY",
      role: "Vendor pathway",
      transcript: [
        ["0:00", "Introduces SAM.gov as a gateway for federal contracting."],
        ["5:00", "Explains registration, eligibility, and opportunity discovery."],
        ["11:00", "Shows how administrative requirements can block new vendors."],
        ["16:00", "Frames public contracts as a system with compliance overhead."]
      ],
      cards: [
        ["Access barrier", "The first challenge may be registration, not the product."],
        ["Compliance cost", "Public customers often require documentation before innovation."],
        ["Question", "How could government reduce friction while keeping accountability?"]
      ]
    }
  ],
  "gov-week-3": [
    {
      id: "g3-crashcourse",
      title: "Bureaucracy Basics",
      source: "CrashCourse",
      duration: "9 mins",
      embedId: "I8EQAnKntLs",
      role: "Core operating system",
      transcript: [
        ["0:00", "Introduces bureaucracy as the administrative machinery of government."],
        ["3:00", "Explains agencies, expertise, rulemaking, and implementation."],
        ["6:00", "Shows why bureaucracy can be both necessary and frustrating."],
        ["8:00", "Connects agency power to accountability and democratic control."]
      ],
      cards: [
        ["Operating system", "Agencies convert laws and budgets into repeatable action."],
        ["Dual nature", "Rules can protect fairness and also create delay."],
        ["Student move", "Sort rules into protective, outdated, and data-starved."]
      ]
    },
    {
      id: "g3-heimler",
      title: "Bureaucracy: Discretionary & Rule Making Authority",
      source: "Heimler's History",
      duration: "7 mins",
      embedId: "zYALQrnnBe4",
      role: "Authority deep dive",
      transcript: [
        ["0:00", "Explains discretionary authority inside agencies."],
        ["2:00", "Shows how agencies make rules to implement broad laws."],
        ["4:00", "Connects rulemaking to policy details citizens actually experience."],
        ["6:00", "Frames oversight as a way to control agency discretion."]
      ],
      cards: [
        ["Discretion", "Laws often leave agencies room to decide how implementation works."],
        ["Rulemaking", "A policy can change through detailed rules, not only new laws."],
        ["Question", "Where should frontline staff have discretion?"]
      ]
    },
    {
      id: "g3-khan",
      title: "Presidential oversight of the bureaucracy",
      source: "Khan Academy",
      duration: "5 mins",
      embedId: "-KAp6sQcXBA",
      role: "Control mechanism",
      transcript: [
        ["0:00", "Introduces presidential tools for influencing agencies."],
        ["1:30", "Explains appointments, executive orders, and management pressure."],
        ["3:00", "Shows that agency work sits between expertise and politics."],
        ["4:30", "Connects bureaucratic control to accountability questions."]
      ],
      cards: [
        ["Control", "Political leaders steer agencies, but career staff carry institutional memory."],
        ["Tension", "Expertise and democratic accountability can pull in different directions."],
        ["Milestone hint", "Name who can change the rule you are studying."]
      ]
    }
  ],
  "gov-week-4": [
    {
      id: "g4-oig",
      title: "Office of the Inspector General",
      source: "National Science Foundation Policy Office",
      duration: "4 mins",
      embedId: "1TzbkzgVu6Q",
      role: "Oversight basics",
      transcript: [
        ["0:00", "Introduces inspectors general as independent oversight bodies."],
        ["1:00", "Explains audits, investigations, and fraud prevention."],
        ["2:30", "Shows how oversight supports trust in public programs."],
        ["3:30", "Connects findings to recommendations and corrective action."]
      ],
      cards: [
        ["Trust layer", "Oversight is part of the public system, not an afterthought."],
        ["Audit logic", "Audits test whether money, rules, and outcomes line up."],
        ["Student move", "Add a fraud or waste risk to your service map."]
      ]
    },
    {
      id: "g4-voa",
      title: "US Inspectors General Audit Government Business",
      source: "Voice of America",
      duration: "3 mins",
      embedId: "308A-Ct9rNs",
      role: "Public accountability case",
      transcript: [
        ["0:00", "Shows inspectors general looking for efficiency and integrity."],
        ["1:00", "Connects audits to public confidence in government operations."],
        ["2:00", "Explains why independent review matters when money and power are involved."],
        ["3:00", "Frames oversight as a feedback loop for management."]
      ],
      cards: [
        ["Independence", "Oversight needs enough distance to tell uncomfortable truths."],
        ["Feedback", "A finding should lead to a management change."],
        ["Question", "What would your capstone measure besides speed?"]
      ]
    },
    {
      id: "g4-tedx",
      title: "The hidden power of auditing",
      source: "TEDx Talks",
      duration: "12 mins",
      embedId: "465Bkxh4uMw",
      role: "Measurement mindset",
      transcript: [
        ["0:00", "Introduces auditing as a way to reveal hidden system behavior."],
        ["4:00", "Shows why evidence changes conversations about performance."],
        ["8:00", "Explains that measurement can build trust when used well."],
        ["11:00", "Connects audits to learning, not only punishment."]
      ],
      cards: [
        ["Evidence", "Good oversight makes invisible behavior visible."],
        ["Metric risk", "Bad metrics can reward shallow compliance."],
        ["Milestone hint", "Use output, outcome, equity, and risk metrics together."]
      ]
    }
  ],
  "gov-week-5": [
    {
      id: "g5-management",
      title: "What Is Public Sector Management?",
      source: "The Explainer Office",
      duration: "7 mins",
      embedId: "-FGK70txWx4",
      role: "Service delivery frame",
      transcript: [
        ["0:00", "Introduces public sector management as delivering public value through institutions."],
        ["2:00", "Explains coordination across people, budgets, rules, and services."],
        ["4:00", "Shows why management choices affect citizen experience."],
        ["6:00", "Connects public management to accountability and outcomes."]
      ],
      cards: [
        ["Public value", "Government management is about outcomes people can experience."],
        ["Behind the counter", "Citizen pain often comes from internal workflow and data handoffs."],
        ["Student move", "Map both the citizen journey and the agency workflow."]
      ]
    },
    {
      id: "g5-public-service",
      title: "What Is Public Service Explained with Examples",
      source: "ConsultKano",
      duration: "8 mins",
      embedId: "5DQgR2WXf6Y",
      role: "Citizen lens",
      transcript: [
        ["0:00", "Defines public service and gives examples citizens recognize."],
        ["2:30", "Connects service quality to accessibility, reliability, and fairness."],
        ["5:00", "Explains factors needed for a public service to work."],
        ["7:00", "Frames public service as an everyday interface with government."]
      ],
      cards: [
        ["Citizen interface", "Most people judge government through service moments."],
        ["Fair access", "A service improvement must work for people with less time, money, or information."],
        ["Question", "Who is most harmed by the current process?"]
      ]
    },
    {
      id: "g5-innovation",
      title: "Doing Government Differently to Accelerate Innovation",
      source: "TEDx Talks",
      duration: "14 mins",
      embedId: "3h-sEm2DHXU",
      role: "Innovation case",
      transcript: [
        ["0:00", "Challenges the assumption that public systems cannot innovate."],
        ["4:00", "Shows how leadership, process, and culture affect public innovation."],
        ["9:00", "Connects experimentation to better service delivery."],
        ["13:00", "Frames innovation as changing how government learns."]
      ],
      cards: [
        ["Innovation", "Public innovation needs permission to test and evidence to scale."],
        ["Culture", "Rules matter, but culture decides whether improvement survives."],
        ["Milestone hint", "Choose a bottleneck that can be piloted safely."]
      ]
    }
  ],
  "gov-week-6": [
    {
      id: "g6-innovation",
      title: "Doing Government Differently to Accelerate Innovation",
      source: "TEDx Talks",
      duration: "14 mins",
      embedId: "3h-sEm2DHXU",
      role: "Final inspiration",
      transcript: [
        ["0:00", "Frames government innovation as a management and systems challenge."],
        ["4:00", "Shows how better processes can unlock better outcomes."],
        ["9:00", "Connects experimentation to public trust and speed."],
        ["13:00", "Prepares students to pitch a realistic improvement."]
      ],
      cards: [
        ["Pitch frame", "Lead with public value, then explain feasibility."],
        ["Pilot logic", "Show how a small trial can reduce risk."],
        ["Final check", "Your solution must survive rules, budget, staff, and public scrutiny."]
      ]
    },
    {
      id: "g6-pitch",
      title: "How to pitch your business to investors",
      source: "Marc Randolph",
      duration: "9 mins",
      embedId: "3-yreuHvTGY",
      role: "Pitch craft",
      transcript: [
        ["0:00", "Frames pitching as clarity about problem, audience, and value."],
        ["3:00", "Shows why strong pitches avoid vague claims and lead with specifics."],
        ["6:00", "Explains how to make the audience understand why now matters."],
        ["8:00", "Connects confidence to evidence, not hype."]
      ],
      cards: [
        ["Clarity", "A strong public-sector pitch names the agency owner and citizen pain."],
        ["Evidence", "Use metrics and workflow maps as proof."],
        ["Close", "End with better service, lower risk, or measurable savings."]
      ]
    },
    {
      id: "g6-systems-map",
      title: "Systems Thinking and Systems Maps",
      source: "Systems Change Finland",
      duration: "17 mins",
      embedId: "5kDrOcpc9_A",
      role: "Map refinement",
      transcript: [
        ["0:00", "Reinforces maps as tools for understanding relationships."],
        ["5:00", "Shows how leverage points emerge from connected systems."],
        ["10:00", "Encourages teams to make complexity understandable."],
        ["15:00", "Supports final cleanup before presentation."]
      ],
      cards: [
        ["Map critique", "Every arrow should show money, data, authority, or service movement."],
        ["Leverage point", "Highlight where one change improves many outcomes."],
        ["Presentation", "Make the map readable in 30 seconds."]
      ]
    }
  ]
});

const industryBlindSpots = {
  "Maritime shipping": ["Unreported port congestion", "Route fuel waste", "Dark vessel movement"],
  Mining: ["Remote site activity", "Tailings dam stress", "Unauthorized extraction"],
  Agriculture: ["Crop stress before harvest", "Irrigation failures", "Pest spread across regions"],
  Insurance: ["Storm damage scale", "Fraudulent claims", "Asset exposure maps"],
  Energy: ["Pipeline leaks", "Grid outage terrain", "Solar farm performance"]
};

const stakeholderCards = [
  ["Airline", "Refunds, loyalty loss, support load, and premium cabin disappointment."],
  ["Passenger", "Missed work, entertainment loss, payment failure, and lower trust."],
  ["Crew", "Less operational data and more customer conflict during the flight."],
  ["Connectivity vendor", "Service penalties, churn risk, and contract renegotiation pressure."]
];

const buyerCards = [
  ["Hedge funds", "Estimate revenue before quarterly reports using parking lots and inventory signals."],
  ["Retail chains", "Compare foot traffic, staffing needs, and regional demand shifts."],
  ["Logistics firms", "Spot port backups, warehouse congestion, and delivery delays early."],
  ["Climate teams", "Track emissions proxies, land use change, and disaster recovery."]
];

const defaultCapstone = {
  issue: "Predicting global crop failures 3 months before they happen",
  buyer: "National food security agency",
  orbit: "LEO",
  function: "Multispectral imaging data",
  ground: "Regional agronomists, cloud analytics, and policy teams",
  model: "Governments subscribe to early warning reports that reduce emergency imports, stabilize prices, and target aid before famine risk spikes."
};

const governmentDefaultCapstone = {
  issue: "Reducing delays in emergency rental assistance",
  buyer: "City housing department",
  orbit: "Agency operating model",
  function: "Eligibility data, case routing, vendor payments, and fraud checks",
  ground: "Residents, case workers, finance staff, community partners, and oversight teams",
  model: "The city pilots a workflow redesign that cuts processing time, reduces duplicate paperwork, and gives auditors cleaner evidence that funds reached eligible households."
};

const modules = [
  {
    id: "orbital-systems",
    code: "OS-01",
    title: "Orbital Systems",
    shortTitle: "Space",
    status: "Live",
    thesis: "Use space infrastructure to solve enterprise and planetary-scale problems.",
    description: "Launch economics, satellite networks, Earth observation, data products, and system architecture.",
    accent: "space",
    lessons,
    defaultCapstone,
    nextDomains: ["Government Management", "Food Systems", "Energy & Grid", "Healthcare Operations"]
  },
  {
    id: "government-management",
    code: "GM-02",
    title: "Government Spending & Management",
    shortTitle: "Government",
    status: "New",
    thesis: "Learn how public money, agencies, procurement, and service delivery actually work.",
    description: "Budgets, procurement, bureaucracy, oversight, citizen experience, and public systems maps.",
    accent: "civic",
    lessons: governmentLessons,
    defaultCapstone: governmentDefaultCapstone,
    nextDomains: ["Infrastructure Finance", "Public Health", "Housing", "Emergency Management"]
  }
];

const storeKey = "worldie-systems-platform-v1";

function allLessons() {
  return modules.flatMap((module) => module.lessons);
}

function activeModule() {
  return modules.find((module) => module.id === state?.selectedModuleId) || modules[0];
}

function moduleForLesson(lessonId) {
  return modules.find((module) => module.lessons.some((lesson) => lesson.id === lessonId)) || modules[0];
}

function defaultCapstoneForLesson(lessonId) {
  return moduleForLesson(lessonId).defaultCapstone || defaultCapstone;
}

const emptyWeekState = (lessonId = "") => ({
  prompt: "",
  milestone: "",
  checks: [],
  complete: false,
  selectedVideoId: "",
  watchedVideos: [],
  industry: "Maritime shipping",
  latencyDistance: 9000,
  capstone: { ...defaultCapstoneForLesson(lessonId) }
});

const loadState = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(storeKey));
    if (parsed && parsed.weeks) return normalizeState(parsed);
  } catch (err) {
    return normalizeState(null);
  }
  return normalizeState(null);
};

function normalizeState(raw) {
  const fallbackModule = modules[0];
  const selectedModuleId = modules.some((module) => module.id === raw?.selectedModuleId)
    ? raw.selectedModuleId
    : fallbackModule.id;
  const module = modules.find((item) => item.id === selectedModuleId) || fallbackModule;
  const rawSelected = raw?.selectedWeekId || raw?.selectedId;
  const selectedId = module.lessons.some((lesson) => lesson.id === rawSelected)
    ? rawSelected
    : module.lessons[0].id;
  const weeks = {};
  allLessons().forEach((lesson) => {
    weeks[lesson.id] = { ...emptyWeekState(lesson.id), ...(raw?.weeks?.[lesson.id] || {}) };
  });
  return { selectedModuleId, selectedId, weeks };
}

let state = loadState();
let saveTimer = null;

const app = document.getElementById("app");

function saveState(showToast = false) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem(storeKey, JSON.stringify(state));
    renderSaveState("Saved");
    if (showToast) showToastMessage("Progress saved locally");
  }, 120);
}

function render() {
  const module = activeModule();
  const moduleLessons = module.lessons;
  const selected = moduleLessons.find((lesson) => lesson.id === state.selectedId) || moduleLessons[0];
  const completed = moduleLessons.filter((lesson) => state.weeks[lesson.id]?.complete).length;
  const percent = Math.round((completed / moduleLessons.length) * 100);
  const totalCompleted = allLessons().filter((lesson) => state.weeks[lesson.id]?.complete).length;
  const totalPercent = Math.round((totalCompleted / allLessons().length) * 100);

  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand-block">
          <div class="brand-kicker">Worldie Systems Studio</div>
          <div class="brand-title">Domain Modules</div>
          <div class="brand-subtitle">Students learn one complex system at a time, then unlock adjacent domains.</div>
        </div>
        <div class="progress-block">
          <div class="progress-copy"><span>${module.shortTitle} Progress</span><span>${percent}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
          <div class="program-progress">Program ${totalPercent}% complete</div>
        </div>
        <div class="domain-list" aria-label="Domain modules">
          ${modules.map((item) => moduleButton(item)).join("")}
        </div>
        <nav class="module-list" aria-label="Course weeks">
          ${moduleLessons.map((lesson) => weekButton(lesson)).join("")}
        </nav>
        <div class="sidebar-actions">
          <button class="ghost-button" data-action="reset">Reset Progress</button>
          <button class="primary-button" data-action="export">Export Brief</button>
        </div>
      </aside>

      <main class="main">
        <header class="topbar">
          <div>
            <div class="eyebrow">${module.code} - ${module.status}</div>
            <h1 class="top-title">${module.title}: ${selected.moduleTitle}</h1>
          </div>
          <div class="top-actions">
            <button class="tool-button" data-action="previous">Previous</button>
            <button class="tool-button" data-action="next">Next</button>
          </div>
        </header>

        <div class="mobile-week-strip module-strip" aria-label="Mobile module picker">
          ${modules.map((item) => `<button class="choice-button ${item.id === module.id ? "active" : ""}" data-module="${item.id}">${item.shortTitle}</button>`).join("")}
        </div>
        <div class="mobile-week-strip" aria-label="Mobile week picker">
          ${moduleLessons.map((lesson) => `<button class="choice-button ${lesson.id === selected.id ? "active" : ""}" data-week="${lesson.id}">${lesson.week}</button>`).join("")}
        </div>

        <div class="content-grid">
          <div class="lesson-column">
            ${moduleOverviewPanel(module)}
            ${lessonPanel(selected)}
            ${labPanel(selected)}
          </div>
          <div class="workspace-column">
            ${workspacePanel(selected)}
          </div>
        </div>
      </main>
    </div>
    <div class="toast" id="toast"></div>
  `;

  bindEvents();
}

function moduleButton(module) {
  const complete = module.lessons.filter((lesson) => state.weeks[lesson.id]?.complete).length;
  const percent = Math.round((complete / module.lessons.length) * 100);
  const active = module.id === state.selectedModuleId ? "active" : "";
  return `
    <button class="domain-button ${active}" data-module="${module.id}">
      <span class="domain-code">${module.code}</span>
      <span class="domain-copy">
        <strong>${module.title}</strong>
        <small>${percent}% complete - ${module.status}</small>
      </span>
    </button>
  `;
}

function moduleOverviewPanel(module) {
  return `
    <section class="panel domain-overview ${module.accent}">
      <div>
        <div class="eyebrow">Current Domain</div>
        <h2>${module.title}</h2>
        <p>${module.thesis}</p>
      </div>
      <div class="domain-next">
        <span>Next domains</span>
        <div>${module.nextDomains.map((domain) => `<b>${domain}</b>`).join("")}</div>
      </div>
    </section>
  `;
}

function weekButton(lesson) {
  const weekState = state.weeks[lesson.id] || emptyWeekState(lesson.id);
  const active = lesson.id === state.selectedId ? "active" : "";
  const done = weekState.complete ? "done" : "";
  const watchedCount = watchedVideosForLesson(lesson.id).length;
  const videoCount = lessonVideos(lesson).length;
  return `
    <button class="module-button ${active} ${done}" data-week="${lesson.id}">
      <span class="module-index">${weekState.complete ? "✓" : lesson.week.replace("Week ", "")}</span>
      <span class="module-meta">
        <span class="module-week">${lesson.week} - ${lesson.module}</span>
        <span class="module-name">${lesson.title}</span>
        <span class="module-video-progress">${watchedCount}/${videoCount} videos watched</span>
      </span>
      <span class="status-dot" aria-hidden="true"></span>
    </button>
  `;
}

function lessonPanel(lesson) {
  const module = moduleForLesson(lesson.id);
  const videos = lessonVideos(lesson);
  const selectedVideo = currentVideo(lesson);
  const watchedCount = watchedVideosForLesson(lesson.id).length;
  const watched = selectedVideo ? isVideoWatched(lesson.id, selectedVideo.id) : false;

  return `
    <section class="panel lesson-panel">
      <div class="lesson-hero">
        <div class="lesson-copy">
          <span class="module-tag">${lesson.week} - ${lesson.module}</span>
          <h2 class="lesson-title">${lesson.title}</h2>
          <p class="lesson-objective">${lesson.objective}</p>
          <div class="lesson-stats">
            <span class="stat-pill"><strong>Videos</strong> ${watchedCount}/${videos.length} watched</span>
            <span class="stat-pill"><strong>Mode</strong> ${lesson.source}</span>
            <span class="stat-pill"><strong>Output</strong> Milestone</span>
          </div>
        </div>
        ${systemVisual(module)}
      </div>
      <div class="lesson-body">
        <div class="lesson-main-copy">
          <h3 class="section-title">Watch Queue</h3>
          <div class="video-card">
            ${videoEmbed(selectedVideo)}
            <div class="video-info-row">
              <div>
                <h4 class="video-title">${selectedVideo.title}</h4>
                <div class="video-meta">${selectedVideo.duration} by ${selectedVideo.source} - ${selectedVideo.role}</div>
              </div>
              <button class="${watched ? "ghost-button watched-button" : "primary-button watched-button"}" data-action="toggle-video-watched" data-video-id="${selectedVideo.id}">
                ${watched ? "Watched" : "Mark watched"}
              </button>
            </div>
            <div class="video-playlist">
              ${videos.map((video) => videoQueueItem(lesson.id, selectedVideo.id, video)).join("")}
            </div>
          </div>
          <div style="height:18px"></div>
          <h3 class="section-title">Transcript Notes</h3>
          ${transcriptGuide(selectedVideo)}
          <div style="height:18px"></div>
          <h3 class="section-title">Why It Matters</h3>
          <p class="why-text">${lesson.why}</p>
        </div>
        <div class="lesson-side-copy">
          <div class="prompt-card">
            <h3 class="section-title">App Prompt</h3>
            <p class="prompt-text">${lesson.prompt}</p>
          </div>
          <div class="milestone-card">
            <h3 class="section-title">Milestone</h3>
            <p class="milestone-text">${lesson.milestone}</p>
          </div>
          <div class="learning-card-stack">
            <h3 class="section-title">Learning Cards</h3>
            ${learningCards(selectedVideo)}
          </div>
        </div>
      </div>
    </section>
  `;
}

function systemVisual(module) {
  if (module.accent === "civic") {
    return `
      <div class="civic-visual" aria-label="Civic system diagram">
        <div class="civic-stack">
          <div class="civic-node citizen">Citizen</div>
          <div class="civic-flow"></div>
          <div class="civic-node agency">Agency</div>
          <div class="civic-flow"></div>
          <div class="civic-node budget">Budget</div>
          <div class="civic-grid-lines"></div>
        </div>
      </div>
    `;
  }

  return `
    <div class="orbit-visual" aria-label="Animated orbital system diagram">
      <div class="orbit-card">
        <div class="orbit-ring one"></div>
        <div class="orbit-ring two"></div>
        <div class="orbit-ring three"></div>
        <div class="planet"></div>
        <div class="satellite"></div>
        <div class="satellite b"></div>
        <div class="satellite c"></div>
      </div>
    </div>
  `;
}

function videoEmbed(video) {
  if (!video || !video.embedId) {
    return `
      <div class="video-player video-placeholder">
        <div>
          <strong>Studio Week</strong>
          <span>Use this block for capstone work time and team review.</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="video-player">
      <iframe
        loading="lazy"
        src="https://www.youtube.com/embed/${video.embedId}?rel=0&modestbranding=1"
        title="${escapeAttr(video.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    </div>
  `;
}

function lessonVideos(lesson) {
  return videoPlaylists[lesson.id] || [{
    id: `${lesson.id}-primary`,
    title: lesson.video,
    source: lesson.source,
    duration: lesson.duration,
    embedId: lesson.embedId,
    role: "Core video",
    transcript: [["0:00", "Watch the assigned video and capture the main system idea."]],
    cards: [["Core idea", "Write the strongest insight from the video in your own words."]]
  }];
}

function currentVideo(lesson) {
  const videos = lessonVideos(lesson);
  const weekState = state.weeks[lesson.id] || emptyWeekState(lesson.id);
  return videos.find((video) => video.id === weekState.selectedVideoId) || videos[0];
}

function watchedVideosForLesson(lessonId) {
  const weekState = state.weeks[lessonId] || emptyWeekState(lessonId);
  return Array.isArray(weekState.watchedVideos) ? weekState.watchedVideos : [];
}

function isVideoWatched(lessonId, videoId) {
  return watchedVideosForLesson(lessonId).includes(videoId);
}

function videoQueueItem(lessonId, selectedId, video) {
  const active = video.id === selectedId ? "active" : "";
  const watched = isVideoWatched(lessonId, video.id);
  return `
    <button class="video-queue-item ${active} ${watched ? "watched" : ""}" data-video-select="${video.id}">
      <span class="video-queue-status">${watched ? "✓" : ""}</span>
      <span class="video-queue-copy">
        <strong>${video.title}</strong>
        <small>${video.duration} - ${video.source}</small>
      </span>
    </button>
  `;
}

function transcriptGuide(video) {
  return `
    <div class="transcript-guide">
      <div class="transcript-note">Study notes, not a verbatim transcript. Use them to follow the argument while the video plays.</div>
      ${(video.transcript || []).map(([time, text]) => `
        <div class="transcript-row">
          <span>${time}</span>
          <p>${text}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function learningCards(video) {
  return `
    <div class="learning-grid">
      ${(video.cards || []).map(([title, body]) => `
        <div class="learning-card">
          <h4>${title}</h4>
          <p>${body}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function labPanel(lesson) {
  const weekState = state.weeks[lesson.id] || emptyWeekState(lesson.id);
  if (lesson.lab === "industry") return industryLab(weekState);
  if (lesson.lab === "latency") return latencyLab(weekState);
  if (lesson.lab === "stakeholders") return stakeholderLab();
  if (lesson.lab === "buyers") return buyersLab();
  if (lesson.lab === "budget") return frameworkLab("Budget Tradeoff Lab", [
    ["Revenue source", "Taxes, fees, borrowing, grants, or transfers that fund the work."],
    ["Spending lock-in", "Mandatory promises, staffing, contracts, and debt limit what can move."],
    ["Public outcome", "The measurable condition the spending is supposed to improve."],
    ["Political resistance", "Every budget change creates groups that gain or lose."]
  ]);
  if (lesson.lab === "procurement") return frameworkLab("Procurement Path Lab", [
    ["Need statement", "What problem the agency is legally trying to solve."],
    ["Requirements", "Security, accessibility, reporting, equity, price, and delivery constraints."],
    ["Vendor selection", "How bids are compared without giving unfair advantage."],
    ["Performance", "How the agency knows the vendor actually delivered value."]
  ]);
  if (lesson.lab === "bureaucracy") return frameworkLab("Rules & Discretion Lab", [
    ["Protective rule", "A rule that prevents abuse, danger, favoritism, or inconsistent treatment."],
    ["Outdated rule", "A rule whose original purpose no longer fits the current service reality."],
    ["Discretion point", "Where frontline staff need judgment instead of a script."],
    ["Escalation path", "How hard cases move to someone with authority."]
  ]);
  if (lesson.lab === "oversight") return frameworkLab("Accountability Metrics Lab", [
    ["Output", "How much work was completed."],
    ["Outcome", "Whether the public problem improved."],
    ["Equity", "Who was served well, who waited, and who was left out."],
    ["Risk", "Where fraud, waste, abuse, or gaming could appear."]
  ]);
  if (lesson.lab === "public-service") return frameworkLab("Citizen Journey Lab", [
    ["Trigger", "The moment a resident realizes they need government help."],
    ["Front door", "The form, office, website, phone line, or partner they enter through."],
    ["Back office", "The internal approvals, checks, handoffs, and payment steps."],
    ["Bottleneck", "The step causing the most delay, confusion, or harm."]
  ]);
  return capstoneLab(weekState);
}

function frameworkLab(title, cards) {
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Systems Lab</div>
          <h3 class="lab-title">${title}</h3>
        </div>
      </div>
      <div class="toolkit-grid">
        ${cards.map(([heading, copy]) => `
          <div class="mini-card">
            <h4 class="mini-title">${heading}</h4>
            <p class="mini-copy">${copy}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function industryLab(weekState) {
  const industry = weekState.industry || "Maritime shipping";
  const spots = industryBlindSpots[industry];
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Orbital Opportunity Lab</div>
          <h3 class="lab-title">Industry blind spots</h3>
        </div>
      </div>
      <div class="choice-grid">
        ${Object.keys(industryBlindSpots).map((name) => `<button class="choice-button ${name === industry ? "active" : ""}" data-industry="${name}">${name}</button>`).join("")}
      </div>
      <div style="height:14px"></div>
      <div class="toolkit-grid">
        ${spots.map((spot) => `
          <div class="mini-card">
            <h4 class="mini-title">${spot}</h4>
            <p class="mini-copy">Could be monitored, predicted, or priced with cheaper orbital coverage.</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function latencyLab(weekState) {
  const distance = Number(weekState.latencyDistance || 9000);
  const vacuumMs = ((distance / 299792) * 1000).toFixed(1);
  const fiberMs = ((distance / 204000) * 1000).toFixed(1);
  const delta = (fiberMs - vacuumMs).toFixed(1);
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Signal Lab</div>
          <h3 class="lab-title">Vacuum vs fiber latency</h3>
        </div>
      </div>
      <div class="range-row">
        <input type="range" min="500" max="18000" step="500" value="${distance}" data-latency-distance aria-label="Transmission distance" />
        <div class="metric-box"><div class="metric-value">${distance.toLocaleString()}</div><div class="metric-label">km path</div></div>
      </div>
      <div style="height:12px"></div>
      <div class="toolkit-grid">
        <div class="metric-box"><div class="metric-value">${vacuumMs}</div><div class="metric-label">ms in vacuum</div></div>
        <div class="metric-box"><div class="metric-value">${fiberMs}</div><div class="metric-label">ms in fiber</div></div>
        <div class="metric-box"><div class="metric-value">${delta}</div><div class="metric-label">ms theoretical advantage</div></div>
        <div class="metric-box"><div class="metric-value">LEO</div><div class="metric-label">shorter hops, more handoffs</div></div>
      </div>
    </section>
  `;
}

function stakeholderLab() {
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Business Model Lab</div>
          <h3 class="lab-title">Who loses when connectivity drops?</h3>
        </div>
      </div>
      <div class="stakeholder-grid">
        ${stakeholderCards.map(([title, copy]) => `
          <div class="mini-card">
            <h4 class="mini-title">${title}</h4>
            <p class="mini-copy">${copy}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function buyersLab() {
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Data Buyer Lab</div>
          <h3 class="lab-title">Who pays for planetary scans?</h3>
        </div>
      </div>
      <div class="buyers-grid">
        ${buyerCards.map(([title, copy]) => `
          <div class="mini-card">
            <h4 class="mini-title">${title}</h4>
            <p class="mini-copy">${copy}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function capstoneLab(weekState) {
  const capstone = { ...defaultCapstone, ...(weekState.capstone || {}) };
  return `
    <section class="panel lab-panel">
      <div class="lab-header">
        <div>
          <div class="eyebrow">Capstone Studio</div>
          <h3 class="lab-title">System architecture builder</h3>
        </div>
      </div>
      <div class="capstone-grid">
        <div class="field-grid">
          <div class="field-row">
            <label for="cap-issue">Real-world issue</label>
            <input id="cap-issue" data-capstone="issue" value="${escapeAttr(capstone.issue)}" />
          </div>
          <div class="field-row">
            <label for="cap-buyer">Government or enterprise buyer</label>
            <input id="cap-buyer" data-capstone="buyer" value="${escapeAttr(capstone.buyer)}" />
          </div>
          <div class="field-row">
            <label for="cap-orbit">Orbital choice</label>
            <select id="cap-orbit" data-capstone="orbit">
              <option ${capstone.orbit === "LEO" ? "selected" : ""}>LEO</option>
              <option ${capstone.orbit === "GEO" ? "selected" : ""}>GEO</option>
              <option ${capstone.orbit === "Hybrid LEO + GEO" ? "selected" : ""}>Hybrid LEO + GEO</option>
            </select>
          </div>
          <div class="field-row">
            <label for="cap-function">Hardware/data function</label>
            <input id="cap-function" data-capstone="function" value="${escapeAttr(capstone.function)}" />
          </div>
          <div class="field-row">
            <label for="cap-ground">Terrestrial layer</label>
            <input id="cap-ground" data-capstone="ground" value="${escapeAttr(capstone.ground)}" />
          </div>
          <div class="field-row">
            <label for="cap-model">Business model</label>
            <textarea id="cap-model" data-capstone="model">${escapeHtml(capstone.model)}</textarea>
          </div>
        </div>
        <div class="architecture-map" aria-label="System architecture map preview">
          <div class="map-node">
            <strong>Issue</strong>
            <span>${escapeHtml(capstone.issue)}</span>
          </div>
          <div class="map-flow">
            <div class="map-node"><strong>Orbital Layer</strong><span>${escapeHtml(capstone.orbit)} constellation using ${escapeHtml(capstone.function)}.</span></div>
            <div class="map-arrow">-></div>
            <div class="map-node"><strong>Ground Layer</strong><span>${escapeHtml(capstone.ground)}.</span></div>
            <div class="map-arrow">-></div>
            <div class="map-node"><strong>Buyer</strong><span>${escapeHtml(capstone.buyer)} buys the output.</span></div>
          </div>
          <div class="map-node">
            <strong>Business Logic</strong>
            <span>${escapeHtml(capstone.model)}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function workspacePanel(lesson) {
  const weekState = state.weeks[lesson.id] || emptyWeekState(lesson.id);
  return `
    <section class="panel workspace-panel">
      <div class="workspace-title-row">
        <div>
          <div class="eyebrow">System Notebook</div>
          <h3 class="workspace-title">${lesson.week} Deliverable</h3>
        </div>
        <div class="save-state" id="save-state">Saved</div>
      </div>
      <div class="notes-grid">
        <div class="field-row">
          <label for="prompt-response">Prompt response</label>
          <textarea id="prompt-response" data-note="prompt" placeholder="Write the answer you would defend in studio discussion.">${escapeHtml(weekState.prompt || "")}</textarea>
        </div>
        <div class="field-row">
          <label for="milestone-response">Milestone draft</label>
          <textarea id="milestone-response" data-note="milestone" placeholder="Draft the deliverable for this week.">${escapeHtml(weekState.milestone || "")}</textarea>
        </div>
      </div>
      <div class="checklist">
        ${lesson.checklist.map((item, index) => `
          <label class="check-item">
            <input type="checkbox" data-check="${index}" ${weekState.checks?.includes(index) ? "checked" : ""} />
            <span>${item}</span>
          </label>
        `).join("")}
      </div>
      <div class="complete-row">
        <div class="completion-copy">Mark complete when the prompt, checklist, and milestone draft are ready for review.</div>
        <button class="${weekState.complete ? "ghost-button" : "primary-button"}" data-action="complete">${weekState.complete ? "Reopen" : "Complete Week"}</button>
      </div>
    </section>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-module]").forEach((button) => {
    button.addEventListener("click", () => {
      const module = modules.find((item) => item.id === button.dataset.module);
      if (!module) return;
      state.selectedModuleId = module.id;
      state.selectedId = module.lessons[0].id;
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-week]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.week;
      state.selectedModuleId = moduleForLesson(button.dataset.week).id;
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action, button));
  });

  document.querySelectorAll("[data-video-select]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedWeekState().selectedVideoId = button.dataset.videoSelect;
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-note]").forEach((field) => {
    field.addEventListener("input", () => {
      const week = selectedWeekState();
      week[field.dataset.note] = field.value;
      renderSaveState("Saving");
      saveState();
    });
  });

  document.querySelectorAll("[data-check]").forEach((box) => {
    box.addEventListener("change", () => {
      const week = selectedWeekState();
      const index = Number(box.dataset.check);
      const checks = new Set(week.checks || []);
      if (box.checked) checks.add(index);
      else checks.delete(index);
      week.checks = Array.from(checks).sort((a, b) => a - b);
      renderSaveState("Saving");
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-industry]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedWeekState().industry = button.dataset.industry;
      saveState();
      render();
    });
  });

  const distance = document.querySelector("[data-latency-distance]");
  if (distance) {
    distance.addEventListener("input", () => {
      selectedWeekState().latencyDistance = Number(distance.value);
      saveState();
      render();
    });
  }

  document.querySelectorAll("[data-capstone]").forEach((field) => {
    field.addEventListener("input", () => {
      const week = selectedWeekState();
      week.capstone = { ...defaultCapstoneForLesson(state.selectedId), ...(week.capstone || {}), [field.dataset.capstone]: field.value };
      syncCapstones(week.capstone);
      renderSaveState("Saving");
      saveState();
    });
    field.addEventListener("change", () => {
      render();
    });
  });
}

function handleAction(action, source) {
  const moduleLessons = activeModule().lessons;
  const index = moduleLessons.findIndex((lesson) => lesson.id === state.selectedId);
  if (action === "previous" && index > 0) {
    state.selectedId = moduleLessons[index - 1].id;
    render();
    saveState();
  }
  if (action === "next" && index < moduleLessons.length - 1) {
    state.selectedId = moduleLessons[index + 1].id;
    render();
    saveState();
  }
  if (action === "complete") {
    const week = selectedWeekState();
    week.complete = !week.complete;
    saveState(true);
    render();
  }
  if (action === "toggle-video-watched") {
    const videoId = source?.dataset.videoId;
    if (videoId) {
      const week = selectedWeekState();
      const watched = new Set(week.watchedVideos || []);
      if (watched.has(videoId)) watched.delete(videoId);
      else watched.add(videoId);
      week.watchedVideos = Array.from(watched);
      saveState(true);
      render();
    }
  }
  if (action === "reset") {
    if (confirm("Reset all Worldie Systems Studio progress on this device?")) {
      localStorage.removeItem(storeKey);
      state = loadState();
      render();
      showToastMessage("Progress reset");
    }
  }
  if (action === "export") {
    exportBrief();
  }
}

function selectedWeekState() {
  if (!state.weeks[state.selectedId]) state.weeks[state.selectedId] = emptyWeekState(state.selectedId);
  return state.weeks[state.selectedId];
}

function syncCapstones(capstone) {
  activeModule().lessons
    .filter((lesson) => lesson.lab.includes("capstone"))
    .forEach(({ id }) => {
    if (!state.weeks[id]) state.weeks[id] = emptyWeekState(id);
    state.weeks[id].capstone = { ...capstone };
  });
}

function exportBrief() {
  const lines = [
    "Worldie Systems Studio Brief",
    "",
    ...modules.flatMap((module) => [
      `${module.title}`,
      module.thesis,
      "",
      ...module.lessons.flatMap((lesson) => {
      const week = state.weeks[lesson.id] || emptyWeekState(lesson.id);
      const watched = watchedVideosForLesson(lesson.id);
      const videoTitles = lessonVideos(lesson)
        .filter((video) => watched.includes(video.id))
        .map((video) => video.title)
        .join("; ");
      return [
        `${lesson.week}: ${lesson.title}`,
        `Watched Videos: ${videoTitles || "[none yet]"}`,
        `Prompt Response: ${week.prompt || "[not drafted]"}`,
        `Milestone Draft: ${week.milestone || "[not drafted]"}`,
        `Complete: ${week.complete ? "yes" : "no"}`,
        ""
      ];
      })
    ])
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "orbital-systems-brief.txt";
  link.click();
  URL.revokeObjectURL(url);
  showToastMessage("Brief exported");
}

function renderSaveState(text) {
  const target = document.getElementById("save-state");
  if (target) target.textContent = text;
}

function showToastMessage(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

render();
