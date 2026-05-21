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
    source: "Studio session",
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
    source: "Presentation session",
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
        ["Evidence", "Use the step milestones as proof, not filler."],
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

function defaultFrameworkCards(week) {
  return [
    ["Core claim", week.why],
    ["Pressure test", week.prompt],
    ["Deliverable", week.milestone],
    ["System lens", "Track the buyer, technical wedge, operational blocker, and proof needed to make the idea real."]
  ];
}

const v = (embedId, title, source, duration, role) => ({ embedId, title, source, duration, role });

function domainVideoQueue(week, lessonId, cards, library = [], weekIndex = 0) {
  if (!library.length) return null;
  const picks = [0, 1, 2].map((offset) => library[(weekIndex + offset) % library.length]);

  return picks.map((video, index) => ({
    id: `${lessonId}-${video.embedId}`,
    title: video.title,
    source: video.source,
    duration: video.duration,
    embedId: video.embedId,
    role: index === 0 ? (video.role || "Core video") : (video.role || "Supporting video"),
    transcript: video.transcript || [
      ["Watch", `Use this video to connect ${week.title} to a real founder, operator, or market example.`],
      ["Notice", week.why],
      ["Apply", week.prompt],
      ["Produce", week.milestone]
    ],
    cards: video.cards || cards
  }));
}

function articleStudyQueue(week, lessonId, cards, source = "Worldie Studio") {
  const briefingLabel = source.includes("Founders") ? "Manifesto briefing" : "Domain briefing";

  return [
    {
      id: `${lessonId}-briefing`,
      title: `${briefingLabel}: ${week.title}`,
      source,
      duration: "Reading",
      embedId: "",
      role: "Core argument",
      transcript: [
        ["Claim", week.why],
        ["Question", week.prompt],
        ["Output", week.milestone]
      ],
      cards
    },
    {
      id: `${lessonId}-case-drill`,
      title: `Case drill: ${week.moduleTitle || week.title}`,
      source: "Worldie Studio",
      duration: "Workshop",
      embedId: "",
      role: "Application",
      transcript: [
        ["Step 1", "Name the system boundary before proposing a solution."],
        ["Step 2", "Identify who pays, who operates it, and what proof changes their decision."],
        ["Step 3", "Write the risk that could make the idea fail even if the technology works."]
      ],
      cards: [
        ["Boundary", "Decide what is inside the system and what sits outside it."],
        ["Buyer", "A frontier idea becomes real only when someone can adopt or finance it."],
        ["Risk", "Name technical, market, regulatory, and operating risks separately."]
      ]
    },
    {
      id: `${lessonId}-studio-review`,
      title: `Studio review: ${week.milestone}`,
      source: "Worldie Studio",
      duration: "Milestone",
      embedId: "",
      role: "Assessment",
      transcript: [
        ["Review", "Compare your answer against the checklist and learning cards."],
        ["Revise", "Make the strongest assumption explicit and add evidence for it."],
        ["Defend", "Prepare a two-minute explanation of why this system matters now."]
      ],
      cards: [
        ["Evidence", "Use one concrete example, metric, or historical analogy."],
        ["Clarity", "A strong deliverable can be understood by someone outside the domain."],
        ["Next step", "Define the experiment that would make the idea more or less believable."]
      ]
    }
  ];
}

function makeArticleModule(config) {
  return {
    id: config.id,
    code: config.code,
    title: config.title,
    shortTitle: config.shortTitle,
    status: config.status,
    thesis: config.thesis,
    description: config.description,
    accent: config.accent,
    defaultCapstone: config.defaultCapstone,
    nextDomains: config.nextDomains || [],
    lessons: config.weeks.map((week, index) => {
      const lessonId = `${config.id}-week-${index + 1}`;
      const frameworkCards = week.frameworkCards?.length ? week.frameworkCards : defaultFrameworkCards(week);
      const source = week.source || config.source || "Founders Fund Manifesto";
      const briefingLabel = source.includes("Founders") ? "Manifesto briefing" : "Domain briefing";

      return {
        id: lessonId,
        week: `Week ${index + 1}`,
        module: `Module ${index + 1}`,
        moduleTitle: week.moduleTitle || week.title,
        title: week.title,
        objective: week.objective,
        video: week.video || `${briefingLabel}: ${week.title}`,
        source,
        duration: week.duration || "Reading + workshop",
        embedId: week.embedId || "",
        why: week.why,
        prompt: week.prompt,
        milestone: week.milestone,
        lab: week.lab || (index >= 4 ? "capstone" : "framework"),
        labTitle: week.labTitle || `${week.moduleTitle || week.title} Lab`,
        frameworkCards,
        checklist: week.checklist || [],
        videos: week.videos || domainVideoQueue(week, lessonId, frameworkCards, config.videoLibrary, index) || articleStudyQueue(week, lessonId, frameworkCards, source)
      };
    })
  };
}

const founderFundModules = [
  makeArticleModule({
    id: "real-technology",
    code: "RT-03",
    title: "Real Technology & Venture Capital",
    shortTitle: "Real Tech",
    status: "Draft",
    thesis: "Separate transformational technology from features, bubbles, and fake progress.",
    description: "A manifesto module on why venture once funded the future and how students can recognize real technological development.",
    accent: "frontier",
    defaultCapstone: {
      issue: "Identifying a non-obvious real technology company before consensus forms",
      buyer: "Frontier venture partnership",
      orbit: "Independent thesis",
      function: "Technology-risk assessment, market timing, founder quality, and value creation logic",
      ground: "Technical diligence, customer discovery, capital planning, and milestone tracking",
      model: "The fund backs a difficult but feasible technical wedge where success creates durable value over decades rather than a short bubble window."
    },
    nextDomains: ["Aerospace", "Biotechnology", "Energy", "Advanced Machines"],
    videoLibrary: [
      v("lC3ixCQjPIQ", "PayPal co-founder Peter Thiel on the future of technology", "CBS Mornings", "6 mins", "Future lens"),
      v("PeVjGpNpF6E", "How Peter Thiel Knows If A Startup Is Crazy Smart, Or Just Crazy", "TechCrunch", "5 mins", "Startup judgment"),
      v("X9k53P-2SOg", "Ben Horowitz on American Dynamism and the Future of AI", "a16z", "29 mins", "Ambition and AI"),
      v("Kdql4I-NJ0M", "Ben & Marc: Why Everything Is About to Get 10x Bigger", "a16z", "55 mins", "Scale thesis"),
      v("hiRBQxHrxNw", "Space: The Next Trillion Dollar Industry", "Wendover Productions", "27 mins", "Real technology case")
    ],
    weeks: [
      {
        title: "What Happened to the Future?",
        moduleTitle: "Manifesto Lens",
        objective: "Understand the claim that venture shifted from funding difficult futures to funding incremental features.",
        why: "Students need a lens for judging whether a startup is expanding technological possibility or just rearranging existing behavior.",
        prompt: "What is one popular product today that feels like a feature, and one less popular project that might represent real technology?",
        milestone: "Create a two-column map comparing fake progress and real technological development.",
        checklist: ["Define real technology in your own words.", "Name one fake-problem startup pattern.", "Name one difficult but feasible technical frontier.", "Explain why funding incentives shape what gets built."],
        frameworkCards: [["Real technology", "A capability that expands what society can do, not just how conveniently it clicks."], ["Feature trap", "Incremental products can earn attention while leaving the physical world unchanged."], ["Portfolio lens", "The question is whether success produces durable value or a short timing trade."]]
      },
      {
        title: "Venture Capital's Long Nightmare",
        moduleTitle: "Portfolio History",
        objective: "Study how venture portfolios moved from semiconductors, biotech, and networking into weaker incremental bets.",
        why: "Portfolio history helps students see how capital allocation affects the future that actually gets built.",
        prompt: "Why might a rational investor fund a weak company during a bubble?",
        milestone: "Build a timeline of venture-backed technology eras from semiconductors to the Internet to feature companies.",
        checklist: ["List four historical venture-backed frontiers.", "Explain why ambitious old bets looked risky at the time.", "Define bubble timing risk.", "Identify one lesson for modern founders."]
      },
      {
        title: "Not Everything With a Plug Is Technology",
        moduleTitle: "Technology Quality",
        objective: "Learn to distinguish hard technical progress from businesses that merely use technical surfaces.",
        why: "A product can be digital without being technologically deep, and a web company can be real technology if it solves hard scaling, logistics, or network problems.",
        prompt: "What hidden technical problem does a seemingly simple internet company need to solve?",
        milestone: "Choose one company and identify its real technical core, or argue that it does not have one.",
        checklist: ["Separate interface from technical core.", "Name one hidden scaling problem.", "Explain why Amazon and Facebook are not merely websites.", "Create a real-tech test for startups."]
      },
      {
        title: "Technology Risk vs Market Risk",
        moduleTitle: "Risk Assessment",
        objective: "Understand why difficult but solvable technology risk can be more attractive than easy ideas in crowded markets.",
        why: "The article argues that ambitious technical companies may be less risky than they look because easy ideas have low barriers and crowded competition.",
        prompt: "Would you rather fund a hard technical problem with a huge market or an easy product with obvious demand?",
        milestone: "Score three startup ideas by technology risk, market size, capital intensity, and defensibility.",
        checklist: ["Define technology risk.", "Define market risk.", "Explain barrier to entry.", "Score one idea that looks hard but valuable."]
      },
      {
        title: "Swinging for the Fences",
        moduleTitle: "Ambition & Talent",
        objective: "Explore why ambitious missions attract unusually strong teams and can create larger outcomes.",
        why: "Students should learn that ambition is not decoration. It can be a recruiting advantage, a strategic filter, and a source of persistence.",
        prompt: "Why might the hardest mission attract better builders than an easy app idea?",
        milestone: "Write a mission statement for a frontier company that could attract world-class technical talent.",
        checklist: ["Explain how mission affects recruiting.", "Identify an enormous market.", "Name the technical wedge.", "Write a founder-level reason to keep going."]
      },
      {
        title: "Run the Experiment",
        moduleTitle: "Contrarian Thesis Capstone",
        objective: "Build an investment-style thesis around a difficult, underfunded technical problem.",
        why: "The final lesson turns the manifesto into a repeatable method: think independently, choose a hard problem, and define the experiment that proves it.",
        prompt: "What difficult technical problem would you fund if consensus investors ignored it?",
        milestone: "Present a frontier investment memo with problem, technical wedge, why now, team profile, risks, and experiment plan.",
        checklist: ["Choose a difficult technical problem.", "Explain why it is unpopular or misunderstood.", "Define the experiment.", "Describe what success unlocks."],
        lab: "capstone"
      }
    ]
  }),
  makeArticleModule({
    id: "aerospace-transportation",
    code: "AT-04",
    title: "Aerospace & Transportation",
    shortTitle: "Aerospace",
    status: "Draft",
    thesis: "Reduce distance, launch cost, and travel friction to unlock new markets.",
    description: "Space launch, faster transport, orbital logistics, and the economics of moving people and matter.",
    accent: "space",
    defaultCapstone: {
      issue: "Lowering the cost and time of moving high-value cargo across continents",
      buyer: "Global logistics operator",
      orbit: "Transportation architecture",
      function: "Route design, propulsion economics, safety regulation, and fleet operations",
      ground: "Ports, airports, regulators, insurers, customers, and maintenance crews",
      model: "Enterprises pay for faster delivery when time savings outweigh safety, energy, regulatory, and capital costs."
    },
    nextDomains: ["Energy", "Manufacturing", "Defense Logistics", "Orbital Systems"],
    videoLibrary: [
      v("hiRBQxHrxNw", "Space: The Next Trillion Dollar Industry", "Wendover Productions", "27 mins", "Launch economics"),
      v("FNkJ9tSOwa8", "What's Up with Reusable Rockets?", "StarTalk", "12 mins", "Reusable infrastructure"),
      v("03Vnim9_dYo", "Systems Engineering: fitting all the cogs in the satellite", "Millennium Space Systems", "8 mins", "Systems engineering"),
      v("Yxp9SlOS5RY", "It's Time to Build for America", "a16z", "1 min", "Build mindset"),
      v("Xb3OwFDEjiM", "How Starlink and Others are Going to Supercharge Airplane Wi-Fi", "The Wall Street Journal", "8 mins", "Moving systems")
    ],
    weeks: [
      { title: "Launch Cost as Market Gatekeeper", moduleTitle: "Access to Space", objective: "Understand why lowering launch cost expands demand for everything else in space.", why: "When cost to orbit falls, markets appear that were previously uneconomic.", prompt: "What would become possible if launch cost fell by another order of magnitude?", milestone: "Map five space markets unlocked by cheaper launch.", checklist: ["Define launch elasticity.", "Explain fixed versus variable cost.", "Name three new orbital businesses.", "Choose one market to analyze."] },
      { title: "The Tyranny of Distance", moduleTitle: "Transportation Economics", objective: "Study how faster, cheaper transport lubricates trade and wealth creation.", why: "Transportation is not just movement. It reshapes markets, cities, supply chains, and military power.", prompt: "Where does distance still impose the highest cost today?", milestone: "Pick one route and quantify what speed, reliability, or cost improvement would change.", checklist: ["Choose a transportation corridor.", "Identify time-sensitive users.", "Name safety and regulatory constraints.", "Define the buyer's willingness to pay."] },
      { title: "Why Supersonic Disappeared", moduleTitle: "Stalled Futures", objective: "Analyze why some futuristic transport technologies fail commercially despite technical achievement.", why: "The Concorde-style lesson teaches that performance alone does not beat economics, regulation, and noise constraints.", prompt: "Why can a faster machine still be a worse business?", milestone: "Create a failure map for one ambitious transport technology.", checklist: ["Name the technical achievement.", "Name the economic blocker.", "Name the regulatory blocker.", "Identify a modern workaround."] },
      { title: "Reusable Infrastructure", moduleTitle: "Operational Cadence", objective: "Connect reusable vehicles, maintenance cycles, and utilization rates to business model strength.", why: "Reusable systems only matter when they can be reused frequently, safely, and cheaply.", prompt: "What metric proves that a reusable transportation system is actually working?", milestone: "Build a utilization model for a reusable vehicle or launch system.", checklist: ["Define turnaround time.", "Estimate utilization.", "List maintenance bottlenecks.", "Explain how scale changes cost."] },
      { title: "Transportation System Design", moduleTitle: "Enterprise Challenge", objective: "Choose a transportation bottleneck and design the system around buyers, routes, infrastructure, and constraints.", why: "Students shift from vehicle fascination to system design.", prompt: "What high-value movement problem needs a system, not a vehicle demo?", milestone: "Define buyer, route, cargo/passenger type, regulatory path, and success metric.", checklist: ["Choose the movement problem.", "Identify buyer and user.", "Map infrastructure needed.", "Define success economics."], lab: "capstone" },
      { title: "Mobility Capstone Map", moduleTitle: "Architecture & Business Model", objective: "Present a transportation system map with technical wedge, operations, buyer value, and risk controls.", why: "The deliverable proves that students can connect ambitious hardware to viable operations.", prompt: "How does your system make distance cheaper, faster, safer, or more reliable?", milestone: "Present a complete mobility architecture map.", checklist: ["Complete the architecture fields.", "Explain technical risk.", "Explain operating risk.", "Defend the business model."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "biotechnology",
    code: "BH-05",
    title: "Bio + Health",
    shortTitle: "Bio + Health",
    status: "Draft",
    thesis: "Turn biology from guesswork into an engineering discipline with better data, tools, and trials.",
    description: "Genomics, therapeutic discovery, clinical trials, data sharing, capital intensity, and regulatory strategy.",
    accent: "bio",
    defaultCapstone: {
      issue: "Reducing the time and cost of discovering therapies for rare genetic diseases",
      buyer: "Biotech platform company",
      orbit: "Biology platform wedge",
      function: "Genomic data, disease models, target discovery, and clinical evidence generation",
      ground: "Patients, labs, clinicians, regulators, payers, and trial operators",
      model: "The company licenses a discovery platform and advances internal drug programs where better data reduces failed experiments and accelerates proof of efficacy."
    },
    nextDomains: ["Healthcare Operations", "AI for Science", "Biosecurity", "Longevity"],
    videoLibrary: [
      v("SAtToJulMKQ", "Novartis CEO on the Future of Medicine", "a16z Bio & Health", "57 mins", "Future medicine"),
      v("fzcUaxTmuV0", "Health Tech Founders: The Future of Care Is Personalized, Proactive—and AI-Powered", "a16z", "28 mins", "Care delivery"),
      v("ha52kIXrUGE", "How AI Cut Healthcare Burnout by 70%", "a16z Bio & Health", "47 mins", "AI operations"),
      v("wQWjku287EQ", "The Future of Health Insurance in a Work Remote World", "a16z", "27 mins", "Health markets"),
      v("H53UtVym_OY", "Inventing the Future with Vijay Pande", "BIOS", "4 mins", "Bio investing")
    ],
    weeks: [
      { title: "From DNA to Therapeutics", moduleTitle: "Biology as Code", objective: "Understand why the structure of DNA and computing changed what medicine could attempt.", why: "The article frames biotech as a revolution that began but did not fully sustain its pace.", prompt: "If biology is information, why is medicine still so slow?", milestone: "Map the path from gene insight to therapeutic product.", checklist: ["Define recombinant DNA.", "Explain why insulin mattered.", "Name one modern genomic therapy.", "List the steps from target to treatment."] },
      { title: "The Data Bottleneck", moduleTitle: "Sequencing & Measurement", objective: "Study how slow, expensive, incomplete data blocks biological engineering.", why: "Better data changes discovery from enlightened guesswork to systematic search.", prompt: "What biological measurement would unlock a new wave of therapies?", milestone: "Choose one disease area and identify the missing data layer.", checklist: ["Name the missing dataset.", "Explain who could collect it.", "Identify privacy or consent issues.", "Define the scientific payoff."] },
      { title: "Capital Intensity", moduleTitle: "Trials & Evidence", objective: "Learn why biotech consumes so much capital before knowing whether a product works.", why: "Biotech startups must survive long timelines, expensive experiments, and uncertain clinical outcomes.", prompt: "How would you design a biotech company to learn faster before spending hundreds of millions?", milestone: "Create an evidence ladder from cheap experiments to human trials.", checklist: ["Define preclinical evidence.", "Explain trial phases.", "Name one cost driver.", "Design one early de-risking experiment."] },
      { title: "Therapeutic Discovery", moduleTitle: "From Guesswork to Platforms", objective: "Compare traditional discovery with platform approaches that reuse data, tools, and models.", why: "The manifesto points to medieval discovery methods as a frontier for software, data, and automation.", prompt: "What would make drug discovery feel more like engineering?", milestone: "Design a platform that improves one part of therapeutic discovery.", checklist: ["Choose discovery, validation, trial design, or manufacturing.", "Explain the repeatable tool.", "Name the buyer or user.", "Define the platform advantage."] },
      { title: "Biotech System Challenge", moduleTitle: "Capstone Framing", objective: "Choose a disease, data bottleneck, or discovery process where a platform can create durable value.", why: "Students learn to connect science, patients, regulation, and business model.", prompt: "What biological problem is important, measurable, and not yet solved by incumbents?", milestone: "Define disease area, data need, platform wedge, regulatory risk, and buyer.", checklist: ["Choose a disease or process.", "Define the technical wedge.", "Map stakeholders.", "Identify regulatory path."], lab: "capstone" },
      { title: "Biotech Capstone Map", moduleTitle: "Platform & Proof", objective: "Present a biotech architecture with data, experiments, clinical path, and business model.", why: "The final map proves students understand that biology ventures need both scientific truth and business survival.", prompt: "How does your platform learn faster than the old system?", milestone: "Present the biotech system map.", checklist: ["Complete architecture fields.", "Explain evidence plan.", "Explain payer or partner value.", "Define the first experiment."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "advanced-machines-software",
    code: "AM-06",
    title: "Advanced Machines & Software",
    shortTitle: "Machines",
    status: "Draft",
    thesis: "Make computation, robotics, and AI convert data into useful action in the physical world.",
    description: "Analytical software, robotics, machine learning, AI systems, human interfaces, and productivity.",
    accent: "machine",
    defaultCapstone: {
      issue: "Turning overwhelming industrial sensor data into decisions operators can trust",
      buyer: "Advanced manufacturing operator",
      orbit: "AI and robotics system",
      function: "Data ingestion, anomaly detection, operator interface, robotic action, and feedback learning",
      ground: "Factories, technicians, machines, data pipelines, safety teams, and procurement leads",
      model: "The customer pays for fewer outages, faster analysis, safer operations, and a reusable software layer that improves across facilities."
    },
    nextDomains: ["Manufacturing", "Robotics", "AI Safety", "Industrial Software"],
    videoLibrary: [
      v("3XVDtPU8xKE", "The AI Opportunity that goes beyond Models", "a16z", "70 mins", "AI systems"),
      v("ULszsXDyjMY", "How AI Agents Will Transform in 2026", "a16z", "14 mins", "AI agents"),
      v("4aGbEAnJdbE", "The Death of Data Gatekeeping: AI Makes Everyone An Analyst", "a16z Deep Dives", "82 mins", "Analytical software"),
      v("EjLkFc1xgR4", "Aaron Levie on AI's Enterprise Adoption", "a16z", "59 mins", "Enterprise AI"),
      v("OsLRf6r5U9E", "Building the Real-World Infrastructure for AI", "a16z", "33 mins", "AI infrastructure")
    ],
    weeks: [
      { title: "Hardware Progress vs Software Utility", moduleTitle: "Productivity Gap", objective: "Understand why faster chips do not automatically create better human outcomes.", why: "The article argues that society collects more data than most people can analyze well.", prompt: "Where do we have too much data and not enough usable intelligence?", milestone: "Pick one domain drowning in data and map why current software fails users.", checklist: ["Name the data source.", "Name the user.", "Identify analysis friction.", "Define a better decision."] },
      { title: "Analytical Software That People Can Use", moduleTitle: "Interfaces & Insight", objective: "Study why powerful tools fail when only specialists can operate them.", why: "Great software expands who can reason with complex information.", prompt: "What would a ten-times-better analysis tool let a normal operator do?", milestone: "Design an analysis workflow for a non-expert user.", checklist: ["Choose a user.", "Choose a decision.", "Remove one expert-only step.", "Define a trust signal."] },
      { title: "Robotics Beyond Demos", moduleTitle: "Useful Machines", objective: "Distinguish vanity robots from affordable, versatile machines that solve real bottlenecks.", why: "Robotics becomes transformative when it handles general problems at low enough cost.", prompt: "What boring physical task deserves better robots?", milestone: "Map a robotics use case by task, environment, sensor needs, and failure mode.", checklist: ["Choose a repetitive task.", "Define environment constraints.", "Name sensing and actuation needs.", "Explain safety requirements."] },
      { title: "Machine Learning as Capability", moduleTitle: "AI Components", objective: "Understand machine learning as a way to replicate components of human perception, judgment, and control.", why: "The article points to machine learning as a frontier long before today’s AI boom.", prompt: "Which human judgment would be valuable to partially automate?", milestone: "Design an ML capability with input, prediction, action, and feedback loop.", checklist: ["Define input data.", "Define prediction target.", "Define human override.", "Define feedback loop."] },
      { title: "Advanced Machine Challenge", moduleTitle: "Capstone Framing", objective: "Choose a machine/software system where technical improvement creates a new capability.", why: "Students connect AI, robotics, software, users, and operating environment.", prompt: "What machine should exist that currently feels impossible, too expensive, or too clumsy?", milestone: "Define user, task, data, model, machine action, and safety boundary.", checklist: ["Choose a task.", "Define user and environment.", "Identify technical wedge.", "Map safety and trust."], lab: "capstone" },
      { title: "Machine Systems Capstone", moduleTitle: "Human + Machine Architecture", objective: "Present an architecture that turns data into trusted action.", why: "The final map proves students can design advanced systems around real users and real constraints.", prompt: "How does your system make humans more capable rather than just adding automation theater?", milestone: "Present an advanced machine architecture map.", checklist: ["Complete architecture fields.", "Explain data flow.", "Explain human control.", "Define business value."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "energy",
    code: "EN-07",
    title: "Energy Abundance",
    shortTitle: "Energy",
    status: "Draft",
    thesis: "Create cheaper, cleaner, scalable energy rather than only incremental efficiency gains.",
    description: "Energy demand, wealth, generation, storage, grid constraints, externalities, and commercialization.",
    accent: "energy",
    defaultCapstone: {
      issue: "Delivering low-cost reliable power to energy-hungry industrial customers",
      buyer: "Data center and industrial park operator",
      orbit: "Energy generation and grid architecture",
      function: "Generation technology, storage, grid interconnection, demand response, and regulatory approvals",
      ground: "Utilities, regulators, customers, landowners, financiers, and operations teams",
      model: "The project sells reliable lower-cost power while reducing exposure to fuel volatility, grid congestion, and emissions constraints."
    },
    nextDomains: ["Grid Infrastructure", "Climate Adaptation", "Manufacturing", "Data Centers"],
    videoLibrary: [
      v("IQF5mWuBd-o", "We don't need to expand the grid - we just need to make it smarter", "Abundance Institute", "10 mins", "Grid intelligence"),
      v("Z8JFCJP70rg", "How cheap renewable energy is finally flattening emissions", "Science Magazine", "7 mins", "Energy cost curve"),
      v("sR87uDxjHgI", "Clean Energy Has to Outcompete Fossil Fuels", "Future in Bloom", "43 mins", "Energy markets"),
      v("pVrTsZL9wlc", "Helping Utilities Upgrade Infrastructure Where it Counts", "CleanTechies", "57 mins", "Utility modernization"),
      v("Kdql4I-NJ0M", "Ben & Marc: Why Everything Is About to Get 10x Bigger", "a16z", "55 mins", "Abundance thesis")
    ],
    weeks: [
      { title: "Energy and Wealth", moduleTitle: "Demand Curve", objective: "Understand why material comfort and energy use are tightly linked.", why: "A richer future likely needs more abundant energy, not just slogans about conservation.", prompt: "Where would society use far more energy if power were cheaper and cleaner?", milestone: "Map one energy-hungry future industry and its power needs.", checklist: ["Choose an industry.", "Identify power demand.", "Name reliability requirements.", "Explain why energy cost matters."] },
      { title: "Why Alternatives Struggle", moduleTitle: "Cost & Scale", objective: "Study why many alternative energy investments underperform at generation scale.", why: "The article distinguishes efficiency improvements from genuinely better sources of energy.", prompt: "What makes an energy technology better than conventional sources at scale?", milestone: "Compare two energy technologies by cost, reliability, externalities, and scale limits.", checklist: ["Define levelized cost.", "Name intermittency or fuel constraints.", "Identify externalities.", "Compare scale potential."] },
      { title: "The Grid as a System", moduleTitle: "Transmission & Reliability", objective: "Learn that generation is only one part of energy abundance; moving and balancing power matters too.", why: "Energy breakthroughs fail if they cannot connect to customers reliably.", prompt: "What grid bottleneck can block a good generation technology?", milestone: "Map the route from generation source to customer use.", checklist: ["Identify generation.", "Map transmission.", "Name storage or balancing need.", "Identify regulatory constraint."] },
      { title: "Inventing the Alternative to Alternatives", moduleTitle: "Frontier Energy", objective: "Explore what a truly superior energy technology would need to prove.", why: "The manifesto calls for sources as good as or better than conventional energy at lower cost and scale.", prompt: "What energy source would change the world if it worked cheaply?", milestone: "Create a proof plan for one frontier energy technology.", checklist: ["Choose a frontier technology.", "Define technical risk.", "Define cost target.", "Define first market."] },
      { title: "Energy System Challenge", moduleTitle: "Capstone Framing", objective: "Choose an energy bottleneck and design the system around economics, reliability, and adoption.", why: "Students learn to connect physics, markets, grid operations, and regulation.", prompt: "Who urgently needs cheaper, cleaner, more reliable power?", milestone: "Define customer, generation/storage mix, grid path, regulatory blocker, and business model.", checklist: ["Choose customer.", "Define technical wedge.", "Map grid constraints.", "Explain buyer value."], lab: "capstone" },
      { title: "Energy Capstone Map", moduleTitle: "Power Architecture", objective: "Present an energy system map with source, grid, buyer, economics, and risk plan.", why: "The final deliverable tests whether the idea can move from lab promise to deployed power.", prompt: "How does your system make energy cheaper, cleaner, or more reliable at scale?", milestone: "Present the energy architecture map.", checklist: ["Complete architecture fields.", "Explain cost target.", "Explain reliability plan.", "Defend scale path."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "internet-infrastructure",
    code: "IN-08",
    title: "Internet as Infrastructure",
    shortTitle: "Internet",
    status: "Draft",
    thesis: "Use the internet as a real technology for information transfer, coordination, logistics, and new institutions.",
    description: "Cloud costs, network effects, logistics, data transfer, developer ecosystems, and internet-native business models.",
    accent: "internet",
    defaultCapstone: {
      issue: "Building an internet-native coordination system for fragmented local service providers",
      buyer: "Multi-site service marketplace operator",
      orbit: "Internet infrastructure wedge",
      function: "Identity, matching, payments, logistics, trust, APIs, and data network effects",
      ground: "Users, providers, operators, support teams, payment rails, and compliance systems",
      model: "The platform turns fragmented information into reliable coordination and captures value through transaction fees, subscriptions, or workflow software."
    },
    nextDomains: ["Marketplaces", "Cloud Software", "Digital Identity", "Logistics"],
    videoLibrary: [
      v("OsLRf6r5U9E", "Building the Real-World Infrastructure for AI", "a16z", "33 mins", "Digital infrastructure"),
      v("hYFeaABHPJs", "Where the Growth in Cloud and Enterprise Software Really Is", "a16z", "34 mins", "Cloud software"),
      v("voC0ewDeltA", "Modern Data Infrastructure: ETL to ELT", "a16z", "6 mins", "Data infrastructure"),
      v("GhYzjhb5tmk", "People Marketplaces Take On Groceries", "a16z", "13 mins", "Internet marketplace"),
      v("xgNxZN8U7nI", "Crypto and the Evolution of Open Source", "a16z", "36 mins", "Open internet")
    ],
    weeks: [
      { title: "The Internet Is Not Tapped Out", moduleTitle: "Information Medium", objective: "Understand the internet as a powerful technology, not a finished category.", why: "The article rejects the idea that the internet was exhausted after early consumer web waves.", prompt: "What information flow is still painfully inefficient despite everyone being online?", milestone: "Choose one offline or fragmented workflow the internet has not fully transformed.", checklist: ["Choose a workflow.", "Identify information friction.", "Name users and incentives.", "Define what the internet uniquely improves."] },
      { title: "Real Internet Technology", moduleTitle: "Beyond Websites", objective: "Identify hidden hard problems in logistics, recommendations, social graphs, and developer ecosystems.", why: "Great internet companies often solve deep coordination problems behind simple interfaces.", prompt: "What looks like a simple website but is actually a hard infrastructure problem?", milestone: "Analyze one internet company by its hidden technical systems.", checklist: ["Identify the visible product.", "Identify the hidden system.", "Name scale challenge.", "Explain business model."] },
      { title: "Cloud and Startup Cost Curves", moduleTitle: "Company Formation", objective: "Study how cloud infrastructure reduces the cost of starting and scaling companies.", why: "Lower startup costs change who can experiment and how fast markets can form.", prompt: "What company is possible now because infrastructure is cheaper than it used to be?", milestone: "Build a cost curve comparison for a pre-cloud and cloud-native startup.", checklist: ["Define old infrastructure cost.", "Define cloud cost.", "Explain experimentation speed.", "Identify new market entry."] },
      { title: "Network Effects and Trust", moduleTitle: "Internet Moats", objective: "Explore how internet-native systems create value through users, data, APIs, and trust loops.", why: "The best internet companies are often sui generis because their network structure is unique.", prompt: "What trust problem prevents a network from forming?", milestone: "Map a network effect with supply, demand, data, trust, and monetization.", checklist: ["Identify two sides or participants.", "Define trust mechanism.", "Name data flywheel.", "Define monetization."] },
      { title: "Internet Systems Challenge", moduleTitle: "Capstone Framing", objective: "Choose a coordination or information-transfer problem that the internet still has not solved well.", why: "Students learn that software is serious when it changes coordination at scale.", prompt: "What fragmented market or institution should be rebuilt around better information flow?", milestone: "Define user, network, trust layer, workflow, and business model.", checklist: ["Choose workflow.", "Define participants.", "Map data flow.", "Explain why now."], lab: "capstone" },
      { title: "Internet Capstone Map", moduleTitle: "Coordination Architecture", objective: "Present an internet-native system map with information flow, network effects, and monetization.", why: "The final map proves students can take the internet seriously as infrastructure.", prompt: "How does your system move information in a way that could not be replicated offline?", milestone: "Present an internet infrastructure architecture map.", checklist: ["Complete architecture fields.", "Explain trust model.", "Explain network effect.", "Defend business model."], lab: "capstone" }
    ]
  })
];

const categoryModules = [
  makeArticleModule({
    id: "american-dynamism",
    code: "AD-09",
    title: "American Dynamism",
    shortTitle: "Dynamism",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Build technology for national capacity, public infrastructure, defense, manufacturing, and resilience.",
    description: "A systems track on hard public-private markets where technology has to work in the real world.",
    accent: "dynamism",
    defaultCapstone: {
      issue: "Modernizing a critical national infrastructure workflow",
      buyer: "Public agency, defense prime, or regulated infrastructure operator",
      orbit: "Mission-critical operating system",
      function: "Hardware, software, procurement, compliance, field operations, and resilience planning",
      ground: "Agencies, operators, vendors, auditors, field teams, and citizens",
      model: "The buyer funds a pilot that proves lower operating risk, faster mission execution, and stronger national capacity."
    },
    nextDomains: ["Government Management", "Aerospace", "Energy", "Enterprise"],
    videoLibrary: [
      v("fp8gAbwhPnk", "Intro to American Dynamism", "a16z", "11 mins", "Domain intro"),
      v("X9k53P-2SOg", "Ben Horowitz on American Dynamism and the Future of AI", "a16z", "29 mins", "Strategy"),
      v("Wj6ttdIeBnE", "Palantir CEO on AI Weapons and American Domination", "a16z", "32 mins", "Mission systems"),
      v("pddFfZy4nZU", "Modernizing the Department of War", "a16z", "12 mins", "Public-sector modernization"),
      v("Yxp9SlOS5RY", "It's Time to Build for America", "a16z", "1 min", "Build mindset")
    ],
    weeks: [
      { title: "Technology for National Capacity", moduleTitle: "Mission Markets", objective: "Understand why some startups sell into defense, infrastructure, public safety, energy, logistics, or manufacturing.", why: "American Dynamism companies often serve customers whose needs are urgent, regulated, and operationally complex.", prompt: "What national capability feels strategically important but technologically outdated?", milestone: "Pick one mission market and map the public, private, and field actors involved.", checklist: ["Choose a mission market.", "Name the institutional buyer.", "Identify the operational user.", "Define the public outcome."] },
      { title: "The Public-Private Buyer Map", moduleTitle: "Procurement Reality", objective: "Learn how agencies, primes, operators, and regulators shape adoption.", why: "A great product still has to survive budgets, contracts, security reviews, and integration with old systems.", prompt: "Who has to say yes before a mission-critical technology can be deployed?", milestone: "Build a buyer map for one public-private technology sale.", checklist: ["Name budget owner.", "Name technical evaluator.", "Name legal or security reviewer.", "Name frontline user."] },
      { title: "Industrial Base and Supply Chains", moduleTitle: "Physical Capacity", objective: "Study how manufacturing, logistics, energy, and talent determine whether hard tech can scale.", why: "National capacity depends on factories, suppliers, workers, logistics, and energy, not just software demos.", prompt: "What hidden supply chain could block a promising hard-tech company?", milestone: "Map the industrial dependencies behind one frontier product.", checklist: ["Identify critical materials.", "Identify manufacturing bottleneck.", "Name workforce need.", "Name reliability constraint."] },
      { title: "Trust, Safety, and Compliance", moduleTitle: "Operational Risk", objective: "Understand why mission markets demand security, auditability, safety cases, and reliability.", why: "The customer may be buying lower risk as much as better performance.", prompt: "What proof would make a cautious public buyer trust a new system?", milestone: "Create a deployment risk register with mitigations.", checklist: ["Name safety risk.", "Name cybersecurity risk.", "Name compliance requirement.", "Define evidence needed for trust."] },
      { title: "Dynamism Challenge", moduleTitle: "Capstone Framing", objective: "Choose a mission-critical system and define a startup wedge that can be piloted responsibly.", why: "Students learn to respect institutions while still imagining a better operating model.", prompt: "What public or national system could be ten times more capable with better technology?", milestone: "Define buyer, mission user, technical wedge, procurement path, and success metric.", checklist: ["Choose mission problem.", "Define technical wedge.", "Map adoption path.", "Define pilot metric."], lab: "capstone" },
      { title: "Mission Systems Capstone", moduleTitle: "Deployment Map", objective: "Present an architecture that connects technology, institution, operations, and public value.", why: "The final map proves the idea can move from ambition to a deployable system.", prompt: "How does your system improve national capacity without ignoring safety, trust, and accountability?", milestone: "Present the American Dynamism system map.", checklist: ["Complete architecture fields.", "Explain institutional buyer.", "Explain field deployment.", "Defend public value."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "clf",
    code: "CLF-10",
    title: "Cultural Leadership Fund (CLF)",
    shortTitle: "CLF",
    status: "Draft",
    source: "a16z CLF",
    thesis: "Connect cultural leadership, capital access, technology companies, and talent pathways.",
    description: "A systems track on culture as distribution, trust, ownership, and access to the technology economy.",
    accent: "culture",
    defaultCapstone: {
      issue: "Creating a technology ownership and talent pathway around a cultural community",
      buyer: "Venture platform, creator network, nonprofit coalition, or startup community team",
      orbit: "Culture and capital network",
      function: "Community trust, investor access, talent pipeline, founder support, and partnership design",
      ground: "Creators, operators, nonprofits, startups, LPs, recruiters, and community institutions",
      model: "The network creates value by moving cultural influence into ownership, jobs, partnerships, and early customer trust."
    },
    nextDomains: ["Consumer", "Games", "Fintech", "Enterprise"],
    videoLibrary: [
      v("m5cPeXSL1cI", "a16z Cultural Leadership Fund Presents: Zone of Genius", "a16z", "1 min", "Culture network"),
      v("TKOoEOItvmc", "a16z Cultural Leadership Fund Partner Spotlight", "a16z", "3 mins", "Partner spotlight"),
      v("iVTlsaF5xUE", "a16z Cultural Leadership Summit 2022", "a16z", "1 min", "Summit lens"),
      v("mwgamDoI9N0", "a16z Cultural Leadership Fund x Eastside Golf", "a16z", "2 mins", "Culture and product"),
      v("kg4l7sDffW4", "How This VC Fund Is Funneling More Black Dollars & Talent Into Tech", "Trapital", "49 mins", "Capital access")
    ],
    weeks: [
      { title: "Culture as a Technology Network", moduleTitle: "Influence Systems", objective: "Understand how culture shapes adoption, trust, taste, and distribution.", why: "Cultural leaders can help new technologies cross from niche products into mainstream behavior.", prompt: "What product category depends heavily on cultural trust before people adopt it?", milestone: "Map one cultural network and the behaviors it can influence.", checklist: ["Choose cultural community.", "Name trusted leaders.", "Identify adoption behavior.", "Explain trust mechanism."] },
      { title: "Ownership and Cap Tables", moduleTitle: "Capital Access", objective: "Learn how equity ownership can connect communities to the upside of technology companies.", why: "The CLF lens asks who gets to participate financially when technology creates value.", prompt: "Who benefits economically when a company becomes culturally important?", milestone: "Create a simple ownership map for a startup ecosystem.", checklist: ["Define cap table.", "Name investor type.", "Name community stakeholder.", "Explain upside and risk."] },
      { title: "Talent Pipelines", moduleTitle: "Access to Roles", objective: "Study how people enter technology companies through networks, skills, referrals, and early exposure.", why: "Access is a system, not just individual effort.", prompt: "Where does talent get filtered out before it ever sees the opportunity?", milestone: "Design a talent pathway from community exposure to startup role.", checklist: ["Name target role.", "Name skill gap.", "Name referral or access gap.", "Design one bridge."] },
      { title: "Creator Partnerships", moduleTitle: "Distribution and Authenticity", objective: "Distinguish shallow influencer marketing from real product, community, and business collaboration.", why: "The best partnerships respect credibility, audience needs, and long-term ownership.", prompt: "When does a creator partnership make a product more trustworthy rather than just louder?", milestone: "Build a partnership scorecard for one startup and one cultural leader.", checklist: ["Define audience fit.", "Define product fit.", "Define incentive alignment.", "Identify authenticity risk."] },
      { title: "CLF Challenge", moduleTitle: "Capstone Framing", objective: "Choose a community, startup category, and access problem to redesign as a system.", why: "Students learn to connect culture, money, talent, and technology into one map.", prompt: "How could a cultural network help more people own, build, and shape technology?", milestone: "Define community, technology category, ownership path, talent path, and partner model.", checklist: ["Choose community.", "Choose technology category.", "Map capital pathway.", "Map talent pathway."], lab: "capstone" },
      { title: "Culture + Capital Capstone", moduleTitle: "Network Map", objective: "Present a CLF-style system map that turns influence into durable access and value.", why: "The deliverable shows how culture can become a serious technology adoption and ownership system.", prompt: "How does your system create trust, ownership, talent access, and measurable opportunity?", milestone: "Present the CLF network architecture.", checklist: ["Complete architecture fields.", "Explain trust model.", "Explain economic value.", "Define success metric."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "consumer",
    code: "CS-11",
    title: "Consumer Systems",
    shortTitle: "Consumer",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Build products people choose repeatedly because they fit identity, habit, trust, and everyday life.",
    description: "Consumer behavior, brand, distribution, retention, community, marketplaces, and product loops.",
    accent: "consumer",
    defaultCapstone: {
      issue: "Helping a new consumer habit become trusted and repeatable",
      buyer: "Consumer startup team or product growth team",
      orbit: "Consumer product system",
      function: "User need, onboarding, habit loop, brand trust, distribution, and retention analytics",
      ground: "Users, creators, support teams, product teams, channels, and community spaces",
      model: "The company grows by converting a real need into repeat use, paid conversion, referrals, or marketplace liquidity."
    },
    nextDomains: ["CLF", "Fintech", "Games", "Internet"],
    videoLibrary: [
      v("_QQq9-qOuo8", "What's Next in Consumer Startups?", "a16z", "22 mins", "Consumer trends"),
      v("p4-7x6QiYr0", "Where does consumer AI stand at the end of 2025?", "a16z", "43 mins", "Consumer AI"),
      v("GhYzjhb5tmk", "People Marketplaces Take On Groceries", "a16z", "13 mins", "Marketplace behavior"),
      v("eoZO2LDFaWk", "Layers of Growth", "a16z", "5 mins", "Growth systems"),
      v("RvaDKIc7reM", "Sam Altman's advice for starting a marketplace startup", "Startup Archive", "2 mins", "Marketplace advice")
    ],
    weeks: [
      { title: "Why People Change Behavior", moduleTitle: "Consumer Need", objective: "Understand the difference between novelty, painkiller, status, convenience, and identity-driven products.", why: "Consumer products win when they fit a real behavior better than the old default.", prompt: "What behavior do people already struggle through that a new product could make easier or more meaningful?", milestone: "Choose one consumer behavior and map the current workaround.", checklist: ["Choose behavior.", "Name user pain.", "Name emotional driver.", "Define old default."] },
      { title: "Habit Loops and Retention", moduleTitle: "Repeat Use", objective: "Study triggers, rewards, frequency, switching costs, and retention signals.", why: "A product is not working until people return without being begged.", prompt: "What would make a user come back every day, week, or month?", milestone: "Design a habit loop for one consumer product.", checklist: ["Define trigger.", "Define action.", "Define reward.", "Define retention metric."] },
      { title: "Brand, Trust, and Taste", moduleTitle: "Positioning", objective: "Learn how brands reduce uncertainty and communicate identity.", why: "Consumer trust often arrives before rational feature comparison.", prompt: "What does the product say about the person who uses it?", milestone: "Create a positioning map with audience, promise, proof, and vibe.", checklist: ["Define audience.", "Define promise.", "Define proof point.", "Identify trust risk."] },
      { title: "Distribution Channels", moduleTitle: "Growth Loops", objective: "Compare paid acquisition, referrals, creators, marketplaces, app stores, retail, and community loops.", why: "Great consumer products need a repeatable path to reach users economically.", prompt: "Where would your first 10,000 users come from?", milestone: "Map one growth loop and its cost or constraint.", checklist: ["Choose channel.", "Define acquisition cost.", "Define sharing trigger.", "Name channel risk."] },
      { title: "Consumer Challenge", moduleTitle: "Capstone Framing", objective: "Choose a consumer product opportunity and design the behavior, trust, and growth system.", why: "Students learn that consumer startups are systems of emotion, economics, and retention.", prompt: "What product should exist because people already show the need through messy behavior?", milestone: "Define user, behavior, habit loop, brand promise, growth channel, and revenue model.", checklist: ["Choose user.", "Define habit.", "Define trust signal.", "Define revenue path."], lab: "capstone" },
      { title: "Consumer Capstone Map", moduleTitle: "Behavior Architecture", objective: "Present a consumer system map with adoption, retention, trust, and monetization.", why: "The final map proves students can design beyond a pretty app screen.", prompt: "How does your system turn a human behavior into a durable product business?", milestone: "Present the consumer systems architecture.", checklist: ["Complete architecture fields.", "Explain behavior change.", "Explain growth loop.", "Defend retention signal."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "crypto",
    code: "CR-12",
    title: "Crypto Networks",
    shortTitle: "Crypto",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Use open networks, tokens, wallets, and cryptographic trust to coordinate value online.",
    description: "Blockchains, tokens, wallets, stablecoins, governance, compliance, custody, and network incentives.",
    accent: "crypto",
    defaultCapstone: {
      issue: "Designing a trusted digital ownership or payment network for a specific community",
      buyer: "Protocol team, fintech platform, creator network, or enterprise payments team",
      orbit: "Open network architecture",
      function: "Ledger, wallet, token design, identity, custody, compliance, and governance",
      ground: "Users, validators, developers, regulators, exchanges, custodians, and merchants",
      model: "The network creates value through lower coordination costs, trusted settlement, network fees, or programmable ownership."
    },
    nextDomains: ["Fintech", "Consumer", "Games", "Enterprise"],
    videoLibrary: [
      v("Goo91JLht3U", "Chris Dixon: Crypto Networks and Why They Matter", "a16z crypto", "38 mins", "Crypto networks"),
      v("GSTiKjnBaes", "How Bitcoin Wallets Work", "Simply Explained", "4 mins", "Wallet basics"),
      v("j0qGLAk4yOw", "Why Crypto Tokens Matter", "a16z", "35 mins", "Tokens"),
      v("oy16iHKcys4", "How Stablecoins Will Eat Payments", "a16z crypto", "20 mins", "Stablecoins"),
      v("Lx9sVfNvpXw", "Voting, Security, and Governance in Blockchains and Cryptonetworks", "a16z", "39 mins", "Governance")
    ],
    weeks: [
      { title: "Why Blockchains Exist", moduleTitle: "Trust Without One Database", objective: "Understand the problem of shared state, settlement, ownership, and coordination without a single trusted operator.", why: "Crypto is easiest to understand as a trust architecture, not only a speculative asset class.", prompt: "Where do people need a shared record but do not fully trust one institution to control it?", milestone: "Map one shared-record problem and explain whether a blockchain helps.", checklist: ["Define shared state.", "Name trust problem.", "Name participants.", "Argue blockchain or no blockchain."] },
      { title: "Wallets, Keys, and Custody", moduleTitle: "User Control", objective: "Learn how wallets, private keys, custody, recovery, and user experience shape adoption.", why: "The best protocol can fail if normal users cannot safely hold and recover access.", prompt: "What makes self-custody powerful, and what makes it scary?", milestone: "Design a custody experience for a non-technical user.", checklist: ["Define wallet.", "Explain private key risk.", "Choose custody model.", "Design recovery path."] },
      { title: "Tokens and Incentives", moduleTitle: "Network Economics", objective: "Study how tokens can coordinate builders, users, validators, governance, and liquidity.", why: "Token design is system design with financial consequences.", prompt: "What behavior should a token encourage, and what bad behavior might it accidentally reward?", milestone: "Create an incentive map for a tokenized network.", checklist: ["Define useful action.", "Define reward.", "Name abuse vector.", "Name governance control."] },
      { title: "Stablecoins, Payments, and Compliance", moduleTitle: "Useful Crypto", objective: "Connect crypto rails to payments, remittances, settlement, identity, and regulatory constraints.", why: "Real adoption often begins where crypto solves a painful financial or coordination problem.", prompt: "Where are existing payment rails slow, expensive, or inaccessible?", milestone: "Map a payment use case from sender to recipient to compliance checks.", checklist: ["Choose payment corridor.", "Name current rail.", "Name compliance need.", "Define crypto advantage."] },
      { title: "Crypto Challenge", moduleTitle: "Capstone Framing", objective: "Choose a network problem and decide whether crypto is the right architecture.", why: "Students learn to avoid both reflexive hype and reflexive dismissal.", prompt: "What online community or market needs programmable trust?", milestone: "Define user, trust gap, wallet model, token or no-token choice, compliance path, and business model.", checklist: ["Choose network problem.", "Define trust gap.", "Choose token model.", "Map compliance risk."], lab: "capstone" },
      { title: "Crypto Capstone Map", moduleTitle: "Open Network Architecture", objective: "Present a crypto system map with users, ledger, incentives, custody, governance, and value capture.", why: "The final map proves whether the system benefits from open-network design.", prompt: "How does your system create trust and value that would be harder with a normal database?", milestone: "Present the crypto network architecture.", checklist: ["Complete architecture fields.", "Explain trust model.", "Explain incentives.", "Defend user safety."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "enterprise",
    code: "EP-13",
    title: "Enterprise Systems",
    shortTitle: "Enterprise",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Sell technology into organizations by improving workflows, data, security, and measurable ROI.",
    description: "Enterprise buyers, workflow software, AI apps, data systems, security, procurement, and go-to-market.",
    accent: "enterprise",
    defaultCapstone: {
      issue: "Replacing a spreadsheet-heavy enterprise workflow with a trusted system of intelligence",
      buyer: "Department head, CIO, CFO, or operations leader",
      orbit: "Enterprise workflow platform",
      function: "System of record, AI assistance, integrations, permissions, analytics, and ROI proof",
      ground: "End users, admins, IT, finance, security, compliance, and executives",
      model: "The company sells subscriptions or usage-based seats by proving time savings, lower error rates, better decisions, and measurable payback."
    },
    nextDomains: ["Fintech", "Advanced Machines", "American Dynamism", "Internet"],
    videoLibrary: [
      v("dvVbA9OcBqs", "Box CEO on AI Agents & Why Enterprise Can't Keep Up", "a16z and MTS", "58 mins", "Enterprise AI"),
      v("ULszsXDyjMY", "How AI Agents Will Transform in 2026", "a16z", "14 mins", "AI agents"),
      v("4aGbEAnJdbE", "The Death of Data Gatekeeping: AI Makes Everyone An Analyst", "a16z Deep Dives", "82 mins", "Analysis workflows"),
      v("EjLkFc1xgR4", "Aaron Levie on AI's Enterprise Adoption", "a16z", "59 mins", "Adoption"),
      v("hYFeaABHPJs", "Where the Growth in Cloud and Enterprise Software Really Is", "a16z", "34 mins", "Cloud enterprise")
    ],
    weeks: [
      { title: "The Buyer Is Not Always the User", moduleTitle: "Enterprise Map", objective: "Separate economic buyer, technical buyer, champion, admin, and daily user.", why: "Enterprise products fail when they delight one person but ignore the buying committee.", prompt: "Who benefits from the software, who pays for it, and who can block it?", milestone: "Map the buying committee for one enterprise workflow.", checklist: ["Name daily user.", "Name budget owner.", "Name IT/security reviewer.", "Name internal champion."] },
      { title: "Workflow Pain and ROI", moduleTitle: "Operational Value", objective: "Learn to quantify time saved, errors reduced, revenue gained, or risk avoided.", why: "Enterprise software must usually defend itself with measurable business value.", prompt: "What expensive workflow still runs through email, meetings, or spreadsheets?", milestone: "Build an ROI model for one workflow improvement.", checklist: ["Choose workflow.", "Estimate time cost.", "Estimate error cost.", "Define ROI metric."] },
      { title: "Systems of Record and Intelligence", moduleTitle: "Data Architecture", objective: "Understand how enterprise tools store truth, automate work, and generate recommendations.", why: "The best enterprise products become part of how an organization knows and acts.", prompt: "What system should become smarter because it sees the workflow data?", milestone: "Map data inputs, permissions, decisions, and AI assistance for one workflow.", checklist: ["Name data source.", "Define permission boundary.", "Define recommendation.", "Define human approval."] },
      { title: "Security, Integrations, and Trust", moduleTitle: "Adoption Barriers", objective: "Study why compliance, identity, procurement, and integration work matter.", why: "Trust and integration often decide adoption before features do.", prompt: "What would make IT say no to a useful product?", milestone: "Create an enterprise readiness checklist.", checklist: ["Name security requirement.", "Name integration.", "Name compliance issue.", "Name admin workflow."] },
      { title: "Enterprise Challenge", moduleTitle: "Capstone Framing", objective: "Choose a high-value organizational workflow and design the product, buyer path, and proof.", why: "Students learn enterprise systems as business machinery, not just dashboards.", prompt: "What painful work process should become a system of intelligence?", milestone: "Define user, buyer, workflow, data, integration, security, and ROI model.", checklist: ["Choose workflow.", "Define buyer.", "Map data flow.", "Define ROI proof."], lab: "capstone" },
      { title: "Enterprise Capstone Map", moduleTitle: "Workflow Architecture", objective: "Present an enterprise product system with workflow, data, buyer, adoption, and monetization.", why: "The final map proves the product can survive the enterprise buying and implementation reality.", prompt: "How does your system become indispensable inside an organization?", milestone: "Present the enterprise systems architecture.", checklist: ["Complete architecture fields.", "Explain buying committee.", "Explain integrations.", "Defend ROI."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "fintech",
    code: "FT-14",
    title: "Fintech Systems",
    shortTitle: "Fintech",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Rebuild financial workflows around trust, risk, compliance, money movement, and embedded distribution.",
    description: "Payments, underwriting, banking infrastructure, compliance, fraud, lending, insurance, and embedded finance.",
    accent: "fintech",
    defaultCapstone: {
      issue: "Making a slow or expensive financial workflow faster, safer, and more inclusive",
      buyer: "Financial institution, employer platform, merchant network, or regulated fintech",
      orbit: "Financial operating system",
      function: "Money movement, identity, risk scoring, compliance, fraud controls, and reconciliation",
      ground: "Customers, banks, payment processors, regulators, risk teams, merchants, and support teams",
      model: "The business captures value through transaction fees, interchange, subscriptions, interest spread, risk reduction, or embedded financial services."
    },
    nextDomains: ["Crypto", "Consumer", "Enterprise", "Government Management"],
    videoLibrary: [
      v("nuC-UGxmAks", "The Future of Money: Banking on Fintech", "a16z", "29 mins", "Fintech overview"),
      v("4j5vN0gCX90", "How AI is Powering Payments, with Greg Ulrich of Mastercard", "a16z", "30 mins", "Payments"),
      v("3UXxpoYLACA", "The Oral History of TrialPay -- Obstacles and Opportunities in Payments", "a16z", "46 mins", "Payment history"),
      v("WrQYZdzA4hg", "The Open Source Movement in Fintech", "a16z", "25 mins", "Open finance"),
      v("oy16iHKcys4", "How Stablecoins Will Eat Payments", "a16z crypto", "20 mins", "Stablecoin rails")
    ],
    weeks: [
      { title: "Money Movement and Financial Rails", moduleTitle: "Payment Infrastructure", objective: "Understand cards, ACH, wires, RTP, wallets, ledgers, settlement, and reconciliation.", why: "Fintech starts with the hidden rails that move money and update trust records.", prompt: "Where does money move slower than the user expects?", milestone: "Map one payment flow from sender to receiver to ledger update.", checklist: ["Choose payment flow.", "Name rail.", "Name settlement step.", "Name failure mode."] },
      { title: "Risk, Underwriting, and Fraud", moduleTitle: "Decision Engines", objective: "Learn how fintech systems decide who gets access, at what price, and with what controls.", why: "Financial products are trust products with math, data, incentives, and regulation inside.", prompt: "What data should determine whether someone receives credit, insurance, or payment access?", milestone: "Design a risk model with useful signals and fairness concerns.", checklist: ["Define risk event.", "Name data signals.", "Name bias risk.", "Name fraud control."] },
      { title: "Compliance as Product Architecture", moduleTitle: "Regulated Systems", objective: "Study KYC, AML, disclosures, licensing, consumer protection, privacy, and audit trails.", why: "In fintech, compliance is not paperwork at the end. It shapes product design from the beginning.", prompt: "What rule protects users, and what friction does it create?", milestone: "Build a compliance map for one fintech workflow.", checklist: ["Name regulation.", "Name protected user.", "Name required evidence.", "Name friction point."] },
      { title: "Embedded Finance", moduleTitle: "Distribution", objective: "Explore why financial services increasingly live inside software platforms, marketplaces, payroll, and commerce.", why: "The best fintech distribution may come from being placed exactly where money decisions already happen.", prompt: "What non-financial product should offer a financial service at the moment of need?", milestone: "Map an embedded finance use case with platform, user, risk, and revenue.", checklist: ["Choose host platform.", "Define moment of need.", "Name financial product.", "Define revenue model."] },
      { title: "Fintech Challenge", moduleTitle: "Capstone Framing", objective: "Choose a financial workflow and design around trust, risk, compliance, and distribution.", why: "Students learn that fintech is systems design under regulation and real money movement.", prompt: "What financial process is still too slow, unfair, opaque, or expensive?", milestone: "Define user, financial rail, risk model, compliance path, distribution, and revenue model.", checklist: ["Choose financial workflow.", "Map rail.", "Map risk.", "Map compliance."], lab: "capstone" },
      { title: "Fintech Capstone Map", moduleTitle: "Financial Architecture", objective: "Present a fintech system map with rails, risk, compliance, users, and economics.", why: "The final map proves the product can move money and trust safely.", prompt: "How does your system improve financial access or efficiency without breaking trust?", milestone: "Present the fintech systems architecture.", checklist: ["Complete architecture fields.", "Explain money flow.", "Explain risk controls.", "Defend business model."], lab: "capstone" }
    ]
  }),
  makeArticleModule({
    id: "games",
    code: "GA-15",
    title: "Games & Interactive Worlds",
    shortTitle: "Games",
    status: "Draft",
    source: "a16z Focus Areas",
    thesis: "Build interactive systems where mechanics, community, content, technology, and economies reinforce each other.",
    description: "Game loops, engines, multiplayer systems, live ops, creator tools, virtual economies, and communities.",
    accent: "games",
    defaultCapstone: {
      issue: "Designing a durable multiplayer game or interactive world around a strong core loop",
      buyer: "Game studio, publisher, platform, or creator tool company",
      orbit: "Interactive world architecture",
      function: "Core loop, engine systems, multiplayer infrastructure, content pipeline, economy, and live operations",
      ground: "Players, creators, moderators, designers, engineers, streamers, and platform partners",
      model: "The game creates value through premium sales, subscriptions, cosmetics, battle passes, creator marketplaces, or platform revenue share."
    },
    nextDomains: ["Consumer", "Crypto", "CLF", "Enterprise"],
    videoLibrary: [
      v("27MnQe1iRMU", "CEO of Supercell on the Harsh Truth About Game Development", "a16z speedrun", "30 mins", "Game development"),
      v("vC3-_d62ljM", "Mastering Virtual Worlds & Economies", "a16z Deep Dives", "72 mins", "World economies"),
      v("IZzn1buVsgg", "AI-First Games That Never End", "a16z", "24 mins", "AI games"),
      v("OUEofh1wKmk", "The Speed and Power of AI in Game Development", "a16z Deep Dives", "78 mins", "Game tooling"),
      v("93mR9DmMwuM", "How Gaming is Changing the Media Landscape", "a16z", "45 mins", "Games and media")
    ],
    weeks: [
      { title: "The Core Loop", moduleTitle: "Player Motivation", objective: "Understand how action, feedback, reward, mastery, and progression create play.", why: "A game lives or dies by the repeated loop players choose for fun.", prompt: "What action would someone enjoy repeating even before rewards are added?", milestone: "Design a core loop with action, feedback, reward, and mastery.", checklist: ["Define action.", "Define feedback.", "Define reward.", "Define mastery path."] },
      { title: "Worlds, Rules, and Systems", moduleTitle: "Game Design Architecture", objective: "Study mechanics, constraints, resources, goals, uncertainty, and emergent behavior.", why: "Games are systems where simple rules can create complex player stories.", prompt: "What rule creates interesting choices rather than busywork?", milestone: "Map one game system with resources, constraints, choices, and consequences.", checklist: ["Name resource.", "Name constraint.", "Name player choice.", "Name consequence."] },
      { title: "Multiplayer and Community", moduleTitle: "Social Systems", objective: "Learn how matchmaking, moderation, identity, guilds, chat, streaming, and cooperation shape retention.", why: "Many games become durable because people return for each other.", prompt: "What social behavior should your game encourage, and what toxic behavior must it prevent?", milestone: "Design a multiplayer community system with incentives and moderation.", checklist: ["Define social loop.", "Name matchmaking need.", "Name moderation risk.", "Name community reward."] },
      { title: "Live Ops and Economies", moduleTitle: "Long-Term Worlds", objective: "Understand events, content pipelines, cosmetics, in-game economies, balancing, and monetization.", why: "A game can be a living service where operations and economy design matter as much as launch.", prompt: "How do you add monetization without ruining trust or fun?", milestone: "Create a live-ops calendar and economy map for one game.", checklist: ["Define content cadence.", "Name economy sink.", "Name economy source.", "Define fair monetization."] },
      { title: "Games Challenge", moduleTitle: "Capstone Framing", objective: "Choose a game or interactive world concept and design the loop, community, tech, and business model.", why: "Students learn that games combine art, systems, infrastructure, and economics.", prompt: "What interactive world would people want to return to for months or years?", milestone: "Define player, core loop, social loop, technology stack, economy, and monetization.", checklist: ["Choose player fantasy.", "Define core loop.", "Define tech need.", "Map economy."], lab: "capstone" },
      { title: "Games Capstone Map", moduleTitle: "Interactive World Architecture", objective: "Present a game system map with mechanics, technology, community, live ops, and revenue.", why: "The final map proves the game is a system, not just an idea for a character or setting.", prompt: "How does your game turn interaction into mastery, community, and durable business value?", milestone: "Present the games systems architecture.", checklist: ["Complete architecture fields.", "Explain loop.", "Explain community design.", "Defend monetization."], lab: "capstone" }
    ]
  })
];

function makeRfsModule(config) {
  return makeArticleModule({
    id: config.id,
    code: config.code,
    title: config.title,
    shortTitle: config.shortTitle,
    status: "YC RFS",
    source: "YC Requests for Startups",
    thesis: config.thesis,
    description: config.description,
    accent: "yc",
    defaultCapstone: {
      issue: config.problem,
      buyer: config.buyer,
      orbit: config.architecture,
      function: config.function,
      ground: config.ground,
      model: config.model
    },
    nextDomains: config.nextDomains || ["AI", "Enterprise", "Hard Tech"],
    videoLibrary: config.videoLibrary,
    weeks: [
      {
        title: "Problem Map",
        moduleTitle: "RFS Problem",
        objective: `Understand why ${config.title} is an urgent startup opening now.`,
        why: config.problemWhy || config.thesis,
        prompt: `What broken loop, cost pressure, or new capability makes ${config.title} possible now?`,
        milestone: "Map the current workflow, user pain, cost pressure, and why timing has changed.",
        checklist: ["Name the current bad loop.", "Identify who feels the pain most.", "Name the new technical unlock.", "Define the urgency signal."],
        frameworkCards: [["RFS signal", config.thesis], ["Broken loop", config.problem], ["Why now", config.unlock], ["First wedge", config.function]]
      },
      {
        title: "Technical Wedge",
        moduleTitle: "Buildable System",
        objective: `Turn the RFS idea into a specific technical wedge: ${config.function}.`,
        why: "The best RFS ideas are not slogans. They need a precise wedge that a small team can build and test.",
        prompt: `What is the smallest version of ${config.title} that proves the hard technical insight?`,
        milestone: "Define inputs, model or hardware layer, workflow output, and the first proof experiment.",
        checklist: ["Define system inputs.", "Define model, hardware, or workflow layer.", "Define output.", "Design a proof experiment."]
      },
      {
        title: "Buyer and Adoption",
        moduleTitle: "Go-to-Market",
        objective: `Identify the first buyer, adoption barrier, and reason they would switch.`,
        why: "A breakthrough matters only when a real buyer can adopt it, trust it, and measure value.",
        prompt: `Who buys ${config.title} first, and what evidence would make them move?`,
        milestone: "Create a buyer map with user, economic buyer, blocker, pilot metric, and adoption risk.",
        checklist: ["Name first buyer.", "Name daily user.", "Name blocker.", "Choose pilot metric."]
      },
      {
        title: "RFS System Pitch",
        moduleTitle: "Capstone",
        objective: `Pitch ${config.title} as a startup system with technical proof, buyer logic, and market urgency.`,
        why: "The capstone forces the RFS topic into a defendable system architecture, not just a startup idea.",
        prompt: `How would you convince YC that your version of ${config.title} can become a generational company?`,
        milestone: "Present the RFS system map with problem, wedge, buyer, deployment layer, risks, and proof plan.",
        checklist: ["Complete architecture fields.", "Explain why now.", "Explain the wedge.", "Defend buyer urgency."],
        lab: "capstone"
      }
    ]
  });
}

const ycRfsModules = [
  makeRfsModule({
    id: "yc-low-pesticide-agriculture",
    code: "YC-01",
    title: "AI for Low-Pesticide Agriculture",
    shortTitle: "Low-Pesticide Ag",
    thesis: "Use AI vision, robotics, sensors, and biology to cut chemical use while improving farm economics.",
    description: "Precision agriculture, robotic weeding, pest detection, biological crop protection, and farmer ROI.",
    problem: "Farmers spray more chemicals for diminishing results as pests adapt, costs rise, and health concerns grow.",
    unlock: "AI can see weeds and pests in real time, cheap sensors can monitor fields, and robots can treat individual plants.",
    buyer: "Large farm operator, specialty crop grower, or agricultural services provider",
    architecture: "Precision agriculture system",
    function: "Computer vision, field sensors, robotic treatment, and biological crop protection",
    ground: "Fields, farm equipment, agronomists, input suppliers, crop buyers, and compliance teams",
    model: "Farmers pay when the system reduces chemical spend, protects yields, and lowers regulatory or residue risk.",
    nextDomains: ["Agriculture", "Robotics", "Bio + Health", "Climate"],
    videoLibrary: [
      v("KmxNtDMAj2A", "Why This Robot Kills Weeds With Lasers", "Cleo Abram", "15 mins", "Precision weeding"),
      v("Qg9Zubc7lok", "AI Helps This Robot Reduce Herbicide Use", "CNBC", "2 mins", "AI agriculture"),
      v("V3A6L2Dao6s", "High Density LaserWeeding", "Carbon Robotics", "1 min", "Robotic treatment")
    ]
  }),
  makeRfsModule({
    id: "yc-discovery-engines",
    code: "YC-02",
    title: "AI-Native Discovery Engines",
    shortTitle: "Discovery Engines",
    thesis: "Move from research copilots to closed-loop systems that propose, run, analyze, and improve experiments.",
    description: "AI science, drug discovery, materials discovery, protein engineering, automated labs, and DMTA loops.",
    problem: "Scientific discovery is slow because hypothesis, experiment, interpretation, and iteration still require heavy human effort.",
    unlock: "Frontier models, automated labs, and design-make-test-analyze loops can now compound discovery work.",
    buyer: "Pharma R&D team, materials lab, biotech platform, or research institution",
    architecture: "Closed-loop discovery engine",
    function: "Hypothesis generation, experiment design, lab automation, data analysis, and feedback learning",
    ground: "Researchers, automated labs, assay platforms, data systems, regulators, and IP teams",
    model: "Customers pay for faster discovery cycles, better candidates, and fewer failed experiments.",
    nextDomains: ["Bio + Health", "Advanced Machines", "Enterprise", "Energy"],
    videoLibrary: [
      v("h72_v3mD9hw", "The Lab in a Loop Explained", "SystemDR", "8 mins", "Closed-loop science"),
      v("W85GJQEURXA", "End-to-End Drug Discovery - Design / Make / Test / Analyze", "Chemspeed", "2 mins", "DMTA workflow"),
      v("x5cKM98RsPU", "AI Agents For DMTA Scientific Development and Laboratory Operation", "Artificial, Inc.", "4 mins", "Lab agents")
    ]
  }),
  makeRfsModule({
    id: "yc-ai-native-services",
    code: "YC-03",
    title: "AI-Native Service Companies",
    shortTitle: "AI Services",
    thesis: "Replace outsourced service work directly instead of selling tools that merely assist the work.",
    description: "AI service delivery, insurance brokerage, accounting, compliance, healthcare administration, and operations.",
    problem: "Services spend is far larger than software spend, but many services remain manual, outsourced, slow, and margin-constrained.",
    unlock: "AI models can now perform complex knowledge work across documents, decisions, communication, and operations.",
    buyer: "Operations leader, CFO, compliance head, healthcare administrator, or outsourced services buyer",
    architecture: "AI-native service operator",
    function: "Workflow intake, AI execution, human review, quality assurance, and service-level reporting",
    ground: "Customers, AI agents, human reviewers, compliance teams, documents, and delivery workflows",
    model: "The company charges for completed outcomes, not seats, and wins by delivering faster with lower marginal labor.",
    nextDomains: ["Enterprise", "Fintech", "Bio + Health", "SaaS"],
    videoLibrary: [
      v("LCEmiRjPEtQ", "Andrej Karpathy: Software Is Changing (Again)", "Y Combinator", "40 mins", "Software shift"),
      v("EN7frwQIbKc", "How To Build A Company With AI From The Ground Up", "Y Combinator", "10 mins", "AI-native company"),
      v("eBVi_sLaYsc", "Why Vertical LLM Agents Are The New $1 Billion SaaS Opportunities", "Y Combinator", "37 mins", "Vertical agents")
    ]
  }),
  makeRfsModule({
    id: "yc-personalized-medicine",
    code: "YC-04",
    title: "AI Personalized Medicine",
    shortTitle: "Personalized Med",
    thesis: "Use agents, diagnostics, genomics, EHRs, and n-of-1 therapies to personalize care.",
    description: "Personalized diagnostics, genome sequencing, EHR agents, mRNA therapies, clinical decision support, and care delivery.",
    problem: "Medical care still relies too heavily on population averages while diagnostics and personalized treatment data are expanding.",
    unlock: "Sequencing, wearables, diagnostics, EHR data, and AI agents can synthesize patient-specific evidence.",
    buyer: "Research hospital, specialty clinic, payer, pharma R&D team, or personalized care startup",
    architecture: "Personalized care intelligence layer",
    function: "Patient data ingestion, risk analysis, therapy matching, care recommendations, and clinical review",
    ground: "Patients, clinicians, labs, EHR systems, payers, regulators, and therapy manufacturers",
    model: "The platform earns through clinical subscriptions, treatment matching, diagnostics workflows, or pharma partnerships.",
    nextDomains: ["Bio + Health", "Discovery Engines", "Fintech", "Enterprise"],
    videoLibrary: [
      v("pfbiHmRPmV8", "The Future of Personalized Healthcare Technology", "Stanford Online", "38 mins", "Personalized healthcare"),
      v("dl6TkbzV87c", "The Role of AI in Personalized Health and Precision Care", "M42 Health", "23 mins", "Precision care"),
      v("SAtToJulMKQ", "Novartis CEO on the Future of Medicine", "a16z Bio & Health", "57 mins", "Future medicine")
    ]
  }),
  makeRfsModule({
    id: "yc-company-brain",
    code: "YC-05",
    title: "Company Brain",
    shortTitle: "Company Brain",
    thesis: "Structure company knowledge into a living executable map that AI agents can safely use to do work.",
    description: "Knowledge graphs, enterprise memory, AI skills files, process mining, agent automation, and operational consistency.",
    problem: "Company knowledge is scattered across people, Slack, email, tickets, docs, databases, and undocumented rituals.",
    unlock: "AI can extract, structure, update, and execute operational knowledge if companies create a reliable brain layer.",
    buyer: "COO, CIO, support leader, engineering leader, or AI transformation team",
    architecture: "Company brain knowledge layer",
    function: "Knowledge ingestion, process mapping, policy extraction, skills files, agent guardrails, and freshness checks",
    ground: "Employees, docs, Slack, email, tickets, databases, agents, and approval workflows",
    model: "Companies subscribe when the brain reduces search time, makes automation safer, and standardizes work.",
    nextDomains: ["Enterprise", "Software for Agents", "AI OS", "SaaS"],
    videoLibrary: [
      v("fXizBc03D7E", "5 Types of AI Agents: Autonomous Functions & Real-World Applications", "IBM Technology", "10 mins", "Agent work"),
      v("VLUERHPaEWU", "An Enterprise AI Brain Demo", "Implement AI Agency", "17 mins", "Knowledge layer"),
      v("Ad4FQuzd3vM", "Agentic AI for Enterprise Knowledge Graph Management", "Neo4j", "30 mins", "Knowledge graph")
    ]
  }),
  makeRfsModule({
    id: "yc-counter-swarm-defense",
    code: "YC-06",
    title: "Counter-Swarm Defense",
    shortTitle: "Counter-Swarm",
    thesis: "Treat drone swarm defense like a real-time distributed system with sensors, interceptors, autonomy, and cost advantage.",
    description: "Drone defense, sensor fusion, autonomy attacks, interceptors, non-kinetic defense, and distributed command systems.",
    problem: "Cheap autonomous drone swarms can overwhelm expensive one-shot defenses and disconnected site security systems.",
    unlock: "Sensor fusion, autonomous interceptors, non-kinetic systems, and distributed software can restore defender cost advantage.",
    buyer: "Defense agency, critical infrastructure operator, data center campus, airport, or military unit",
    architecture: "Counter-swarm defense stack",
    function: "Sensor fusion, target classification, interceptor coordination, autonomy disruption, and real-time command",
    ground: "Radar, cameras, jammers, interceptors, operators, protected sites, and command networks",
    model: "Buyers pay for lower loss exposure, cheaper defense per threat, and integrated site protection.",
    nextDomains: ["American Dynamism", "Aerospace", "Advanced Machines", "Enterprise"],
    videoLibrary: [
      v("unraT22a4zY", "Drone Swarms Are Here. This Technology Could Stop Them.", "Sam Eckholm", "24 mins", "Swarm defense"),
      v("xb5qMvie9sU", "Inside the U.S. Military's New Drone Warfare School", "The Wall Street Journal", "6 mins", "Drone warfare"),
      v("k_A9WgeNh1A", "America already has the answer to drone swarms", "Sandboxx", "4 mins", "Defense economics")
    ]
  }),
  makeRfsModule({
    id: "yc-dynamic-interfaces",
    code: "YC-07",
    title: "Dynamic Software Interfaces",
    shortTitle: "Dynamic UI",
    thesis: "Let users and coding agents reshape software interfaces around their actual workflows.",
    description: "Generative UI, agent-editable software, interface primitives, personalization, and software delivery.",
    problem: "Most software ships one-size-fits-all interfaces even though users have radically different workflows.",
    unlock: "Coding agents can act like personal forward-deployed engineers and customize interfaces from shared primitives.",
    buyer: "Product team, enterprise software vendor, design platform, or AI-native app company",
    architecture: "Agent-editable interface system",
    function: "Shared primitives, generative UI, user customization, source access, and safe runtime modification",
    ground: "Users, design systems, front-end components, coding agents, APIs, middleware, and permissions",
    model: "Software companies charge for adaptable primitives, agent access, templates, or enterprise customization workflows.",
    nextDomains: ["Consumer", "Enterprise", "Software for Agents", "SaaS"],
    videoLibrary: [
      v("DBhSfROq3wU", "AI Interfaces Of The Future", "Y Combinator", "36 mins", "Interface future"),
      v("4pbYHXAe7Tg", "GenUI: AI-Generated Interfaces", "NNgroup", "4 mins", "Generative UI"),
      v("euBx8IvZTlA", "Personalize the user experience with generative UI", "Google Cloud Events", "1 min", "Personalized UI")
    ]
  }),
  makeRfsModule({
    id: "yc-space-electronics",
    code: "YC-08",
    title: "Electronics in Space",
    shortTitle: "Space Chips",
    thesis: "Build compute and inference electronics optimized for mass, thermal limits, radiation, and orbital autonomy.",
    description: "Space inference chips, radiation hardening, thermal design, edge compute, and orbital infrastructure.",
    problem: "Reusable rockets will put far more systems in orbit, creating demand for space-native compute capacity.",
    unlock: "Inference chips can be redesigned for radiation, thermal, mass, and autonomy constraints in space.",
    buyer: "Satellite operator, space infrastructure company, defense space program, or orbital data platform",
    architecture: "Space compute hardware stack",
    function: "Radiation-tolerant inference chips, memory, thermal design, edge processing, and mission software",
    ground: "Satellites, launch providers, payload designers, ground stations, operators, and data customers",
    model: "Customers pay for lower bandwidth needs, faster orbital decisions, and higher mission autonomy.",
    nextDomains: ["Orbital Systems", "Inference Chips", "Aerospace", "Semiconductors"],
    videoLibrary: [
      v("cvN7ElsK8O0", "Radiation Hardening Chips For Outer Space", "Semiconductor Engineering", "22 mins", "Radiation hardening"),
      v("AaZ_RSt0KP8", "The Universe is Hostile to Computers", "Veritasium", "23 mins", "Space computing risk"),
      v("ynZYKXcLCzE", "Chips In Space", "Semiconductor Engineering", "10 mins", "Space chips")
    ]
  }),
  makeRfsModule({
    id: "yc-hardware-supply-chain",
    code: "YC-09",
    title: "Hardware Supply Chain",
    shortTitle: "Hardware Chain",
    thesis: "Compress hardware iteration loops with faster parts, suppliers, manufacturing, logistics, and design-production integration.",
    description: "Rapid prototyping, Shenzhen-style supplier networks, hardware iteration, US manufacturing, and logistics.",
    problem: "US hardware teams iterate physical parts far more slowly than dense manufacturing ecosystems like Shenzhen.",
    unlock: "Startups can integrate design, manufacturing, supplier discovery, logistics, and rapid prototyping into faster loops.",
    buyer: "Hardware startup, robotics company, medical device team, aerospace startup, or manufacturer",
    architecture: "Rapid hardware iteration network",
    function: "Supplier network, quoting, prototyping, parts production, quality checks, and logistics coordination",
    ground: "Engineers, suppliers, factories, logistics partners, QA teams, and manufacturing data systems",
    model: "Customers pay for faster iteration, fewer failed builds, shorter lead times, and lower coordination cost.",
    nextDomains: ["American Dynamism", "Advanced Machines", "Aerospace", "Semiconductors"],
    videoLibrary: [
      v("pTFBFHyorr4", "Why Shenzhen is the Best Place in the World for Rapid Product Prototyping", "Greater Bay Area Insider", "4 mins", "Rapid prototyping"),
      v("23EtokebEJQ", "HAX accelerator gives startups access to global supply chain", "CGTN America", "3 mins", "Startup supply chain"),
      v("RqZwf-aW0H4", "The Future of Manufacturing: AI, Autonomous Factories & Reshoring", "AetherMFG", "68 mins", "Manufacturing future")
    ]
  }),
  makeRfsModule({
    id: "yc-space-industrial",
    code: "YC-10",
    title: "Industrial Capabilities in Space",
    shortTitle: "Space Industry",
    thesis: "Develop lunar and orbital industrial capabilities for materials extraction, construction, and manufacturing.",
    description: "Lunar regolith, electrolysis, 3D printing, in-space manufacturing, and space resource utilization.",
    problem: "Long-term space industry needs local materials and manufacturing rather than launching every component from Earth.",
    unlock: "Regolith processing, electrolysis, and 3D printing can turn lunar materials into useful structures and parts.",
    buyer: "Space agency, lunar infrastructure company, launch provider, or defense space customer",
    architecture: "In-space industrial system",
    function: "Material extraction, regolith processing, additive manufacturing, robotics, and lunar operations",
    ground: "Lunar sites, robotic equipment, power systems, mission control, launch logistics, and space customers",
    model: "Customers pay when local production reduces launch mass, speeds construction, and supports sustained operations.",
    nextDomains: ["Orbital Systems", "Aerospace", "Energy", "Hardware Supply Chain"],
    videoLibrary: [
      v("K3-eO_e_16k", "Are Lunar Regolith Bricks the Potential Building Block for the Artemis Base Camp?", "UCF Engineering", "3 mins", "Lunar materials"),
      v("PMwZKzh6sdQ", "Redwire Regolith Print to Space Station", "Redwire", "1 min", "Regolith printing"),
      v("OIBRIM_P2X0", "3D printing with moon dust the foundations of space civilisation", "Loughborough University", "2 mins", "Moon construction")
    ]
  }),
  makeRfsModule({
    id: "yc-agent-inference-chips",
    code: "YC-11",
    title: "Inference Chips for Agent Workflows",
    shortTitle: "Agent Chips",
    thesis: "Design inference silicon and compilers around agent loops, persistent context, tool calls, and bursty execution graphs.",
    description: "AI chips, inference, KV cache memory, context switching, speculative decoding, compilers, and agent workloads.",
    problem: "Most AI chips optimize prompt-response inference, while agents branch, call tools, backtrack, and hold context across steps.",
    unlock: "Purpose-built silicon and compilers can raise utilization for bursty agentic workloads.",
    buyer: "AI cloud provider, model lab, enterprise AI platform, or edge inference operator",
    architecture: "Agentic inference hardware stack",
    function: "Inference silicon, compiler, memory architecture, KV cache persistence, orchestration, and performance tooling",
    ground: "Model servers, agent runtimes, tool systems, cloud operators, chip designers, and developers",
    model: "Customers pay for lower latency, lower cost per agent task, and higher throughput on agent workloads.",
    nextDomains: ["Advanced Machines", "Semiconductors", "Enterprise", "Software for Agents"],
    videoLibrary: [
      v("XtT5i0ZeHHE", "AI Inference: The Secret to AI's Superpowers", "IBM Technology", "11 mins", "Inference basics"),
      v("_commApgmbY", "Beyond GPUs: How Groq and Cerebras Lead the Next Wave in AI Infrastructure", "The Stolen Startup", "13 mins", "AI hardware"),
      v("kc_QqFugzbw", "NVIDIA Acquires Groq", "Caleb Writes Code", "6 mins", "Groq context")
    ]
  }),
  makeRfsModule({
    id: "yc-saas-challengers",
    code: "YC-12",
    title: "SaaS Challengers",
    shortTitle: "SaaS Challengers",
    thesis: "Use AI coding and AI-native workflows to attack legacy SaaS products whose software moats have weakened.",
    description: "AI-native SaaS, legacy software disruption, workflow redesign, bundling, open source, and startup GTM.",
    problem: "Legacy SaaS products have massive codebases and high prices, but AI has collapsed the cost of building alternatives.",
    unlock: "Small teams can now clone, bundle, or rethink complex software categories with AI-native workflows.",
    buyer: "Department leader, operations team, startup, mid-market company, or enterprise software buyer",
    architecture: "AI-native SaaS challenger",
    function: "Workflow redesign, AI-assisted development, integrations, migration, pricing, and support automation",
    ground: "Users, legacy SaaS systems, APIs, data migration, procurement, support, and security teams",
    model: "The challenger wins by being cheaper, faster, bundled, open-source, or fundamentally better for the workflow.",
    nextDomains: ["Enterprise", "Dynamic UI", "Software for Agents", "Company Brain"],
    videoLibrary: [
      v("eBVi_sLaYsc", "Why Vertical LLM Agents Are The New $1 Billion SaaS Opportunities", "Y Combinator", "37 mins", "Vertical AI SaaS"),
      v("aIKfA3gIXwo", "How AI Is Changing Enterprise", "Y Combinator", "49 mins", "Enterprise AI"),
      v("cxcb55zr2Q8", "How AI is breaking the SaaS business model", "Fireship", "5 mins", "SaaS disruption")
    ]
  }),
  makeRfsModule({
    id: "yc-software-for-agents",
    code: "YC-13",
    title: "Software for Agents",
    shortTitle: "Agent Software",
    thesis: "Rebuild software primitives for AI agents through APIs, MCPs, CLIs, docs, permissions, and machine-readable workflows.",
    description: "MCP, APIs, CLIs, agent-first software, tool discovery, documentation, permissions, and machine interfaces.",
    problem: "AI agents are forced to use software designed for humans clicking buttons, making automation slow and brittle.",
    unlock: "Machine-readable interfaces like APIs, MCPs, CLIs, and docs can make agents first-class users.",
    buyer: "AI agent platform, developer tools company, enterprise automation team, or SaaS vendor",
    architecture: "Agent-first software interface layer",
    function: "APIs, MCP servers, CLIs, documentation, permissioning, tool discovery, and agent telemetry",
    ground: "Agents, developers, software vendors, auth systems, data APIs, and workflow tools",
    model: "Vendors pay to make their tools usable by agents; agent platforms pay for reliable capabilities.",
    nextDomains: ["Company Brain", "Enterprise", "Dynamic UI", "SaaS"],
    videoLibrary: [
      v("eur8dUO9mvE", "What is MCP? Integrate AI Agents with Databases & APIs", "IBM Technology", "4 mins", "MCP basics"),
      v("7j1t3UZA1TY", "MCP vs API: Simplifying AI Agent Integration with External Data", "IBM Technology", "13 mins", "Agent integration"),
      v("g9JIUM0MHgQ", "CLI vs MCP: How AI Agents Choose the Right Tool for the Job", "IBM Technology", "14 mins", "Tool interfaces")
    ]
  }),
  makeRfsModule({
    id: "yc-selling-huge-companies",
    code: "YC-14",
    title: "Startups Selling to Huge Companies",
    shortTitle: "Huge Co Sales",
    thesis: "Use AI to help tiny startups build deep products and land pilots with the world’s largest enterprises.",
    description: "Enterprise sales, Fortune 100 pilots, AI product depth, buyer access, design partners, and B2B GTM.",
    problem: "Historically, large companies were hard for startups to reach and too risky for early products to serve.",
    unlock: "AI lets small teams ship deeper products faster while enterprise leaders actively seek AI transformation.",
    buyer: "Fortune 100 executive, business unit leader, innovation team, CIO, or procurement sponsor",
    architecture: "Enterprise design-partner sales system",
    function: "Buyer discovery, pilot scoping, AI product depth, security readiness, and success metrics",
    ground: "Executives, users, procurement, IT, legal, security, and implementation teams",
    model: "Startups win pilots and convert to large contracts by proving urgent value quickly.",
    nextDomains: ["Enterprise", "SaaS", "AI Services", "Company Brain"],
    videoLibrary: [
      v("0fKYVl12VTA", "Enterprise Sales | Startup School", "Y Combinator", "23 mins", "Enterprise sales"),
      v("DH7REvnQ1y4", "The Sales Playbook For Founders", "Y Combinator", "19 mins", "Founder sales"),
      v("o1HFZ8P4rA8", "Which Sales Strategy Is Best For Your Startup?", "Y Combinator", "6 mins", "Sales strategy")
    ]
  }),
  makeRfsModule({
    id: "yc-semiconductor-supply-chain",
    code: "YC-15",
    title: "Supply Chain 2.0 for Semiconductors",
    shortTitle: "Chip Supply 2.0",
    thesis: "Build real-time supply chain, allocation, packaging, risk, and compliance tooling for advanced chips.",
    description: "Semiconductor supply chains, advanced packaging, HBM, export controls, CHIPS Act fabs, and risk monitoring.",
    problem: "AI chips cross many countries and process steps, but supply chains still run through spreadsheets, SAP, and phone calls.",
    unlock: "New fabs, packaging bottlenecks, export controls, and AI demand create urgency for specialized chip supply chain software.",
    buyer: "Fab operator, chip designer, OSAT, electronics manufacturer, automotive OEM, or supply chain team",
    architecture: "Semiconductor supply chain intelligence layer",
    function: "Allocation tracking, packaging constraints, multi-tier risk, export compliance, and capacity forecasting",
    ground: "Fabs, packaging partners, memory suppliers, logistics providers, compliance teams, and OEM customers",
    model: "Customers pay to avoid shortages, reduce allocation surprises, and comply with changing trade rules.",
    nextDomains: ["Inference Chips", "Hardware Supply Chain", "Enterprise", "American Dynamism"],
    videoLibrary: [
      v("a0uQ1ZxfxfQ", "Why AI Chips Made In The U.S. Are Being Sent To Taiwan", "CNBC", "15 mins", "Chip bottlenecks"),
      v("KICfRTzzcaI", "The Semiconductor Supply Chain - A Brief Overview", "Semiconductor Leadership Podcast", "4 mins", "Supply chain basics"),
      v("7gg2eVVayA4", "Semiconductor Packaging Explained", "Samsung Semiconductor Newsroom", "3 mins", "Advanced packaging")
    ]
  }),
  makeRfsModule({
    id: "yc-ai-os-companies",
    code: "YC-16",
    title: "The AI Operating System for Companies",
    shortTitle: "AI Company OS",
    thesis: "Make companies queryable, observable, and self-improving by connecting their artifacts into an intelligence layer.",
    description: "Company-wide intelligence layers, closed-loop operations, AI agents, knowledge graphs, observability, and execution systems.",
    problem: "Companies operate as open loops with scattered meetings, tickets, docs, calls, and decisions that AI cannot reason across.",
    unlock: "AI agents and integrations can connect artifacts into a closed loop that monitors, reasons, and generates executable work.",
    buyer: "CEO, COO, CTO, product leader, engineering leader, or AI transformation owner",
    architecture: "Company AI operating system",
    function: "Meeting capture, ticket analysis, knowledge graph, planning loop, agent specs, and operational monitoring",
    ground: "Slack, Linear, GitHub, Notion, call recordings, CRM, employees, agents, and managers",
    model: "Companies pay when the OS improves shipping speed, alignment, institutional memory, and agent execution quality.",
    nextDomains: ["Company Brain", "Enterprise", "Software for Agents", "SaaS"],
    videoLibrary: [
      v("SePXznjZ-1A", "Agentic Operating System for the Enterprise", "Palantir", "17 mins", "Enterprise AI OS"),
      v("-t5OIbHd8do", "2026: The Year AI Agents Transform Enterprise Operations", "VoxAgent", "13 mins", "Agent operations"),
      v("Ad4FQuzd3vM", "Agentic AI for Enterprise Knowledge Graph Management", "Neo4j", "30 mins", "Knowledge graph")
    ]
  })
];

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
  },
  ...founderFundModules,
  ...categoryModules,
  ...ycRfsModules
];

function replacementVideo(lessonId, embedId, title, source, duration, role = "Primary video") {
  return {
    id: `${lessonId}-${embedId}`,
    title,
    source,
    duration,
    embedId,
    role
  };
}

const uniqueVideoOverrides = {
  "real-technology-week-5": replacementVideo("real-technology-week-5", "0lJKucu6HJc", "Sam Altman - How to Succeed with a Startup", "Y Combinator", "16 mins"),
  "real-technology-week-6": replacementVideo("real-technology-week-6", "bVV26yRjwq0", "Competition is for Losers", "Stanford / Peter Thiel", "50 mins"),
  "aerospace-transportation-week-3": replacementVideo("aerospace-transportation-week-3", "a_wuykzfFzE", "This plane could cross the Atlantic in 3.5 hours. Why did it fail?", "Vox", "10 mins"),
  "aerospace-transportation-week-4": replacementVideo("aerospace-transportation-week-4", "sRfsSr76Ow0", "How Does SpaceX Recover and Reuse Falcon 9?", "NASASpaceflight", "8 mins"),
  "aerospace-transportation-week-5": replacementVideo("aerospace-transportation-week-5", "y9tyXL87l1A", "Logistics Management in 12 minutes", "Leaders Talk - ThinkEduca", "12 mins"),
  "aerospace-transportation-week-6": replacementVideo("aerospace-transportation-week-6", "s_uOLkjrjto", "Future Architecture: Adapting to New Modes of Mobility", "Architecture Archive", "10 mins"),
  "biotechnology-week-6": replacementVideo("biotechnology-week-6", "04T9QRRFO7k", "Biotech in 2026: The Capital, Clinical, and Commercial Triple Threat", "Healthcare Logic for Growth", "14 mins"),
  "advanced-machines-software-week-6": replacementVideo("advanced-machines-software-week-6", "PsWuO5t_fWY", "Human-in-the-Loop: AI Orchestration for Engineers", "Master of Machines", "7 mins"),
  "energy-week-5": replacementVideo("energy-week-5", "Sq-y-wiZduE", "How to Fix Renewable Energy's Hidden Infrastructure Problem", "The Wall Street Journal", "6 mins"),
  "energy-week-6": replacementVideo("energy-week-6", "v1BMWczn7JM", "How Does the Power Grid Work?", "Practical Engineering", "10 mins"),
  "internet-infrastructure-week-5": replacementVideo("internet-infrastructure-week-5", "BTjxUS_PylA", "8 Most Important System Design Concepts You Should Know", "ByteByteGo", "6 mins"),
  "internet-infrastructure-week-6": replacementVideo("internet-infrastructure-week-6", "sMHzfigUxz4", "How the Internet Works in 9 Minutes", "ByteByteGo", "9 mins"),
  "american-dynamism-week-4": replacementVideo("american-dynamism-week-4", "Zd2z2v00Zj4", "AI-Driven Defense and Continuous Security", "Ignite", "51 mins"),
  "american-dynamism-week-5": replacementVideo("american-dynamism-week-5", "2hnoGo27uf8", "What is a Digital Twin?", "IBM Technology", "7 mins"),
  "american-dynamism-week-6": replacementVideo("american-dynamism-week-6", "ewVZPjec2N4", "Decisive moments in Defence", "Thales", "2 mins"),
  "clf-week-6": replacementVideo("clf-week-6", "znLpnQn-K2Q", "The power of networks in the startup ecosystem", "Third Culture Leaders", "38 mins"),
  "consumer-week-5": replacementVideo("consumer-week-5", "u36A-YTxiOw", "The Best Way To Launch Your Startup", "Y Combinator", "21 mins"),
  "consumer-week-6": replacementVideo("consumer-week-6", "0uHesrHH21o", "The Practicalities of Combining Brand and Sales", "The Marketing Architects Podcast", "26 mins"),
  "crypto-week-6": replacementVideo("crypto-week-6", "yubzJw0uiE4", "Blockchain In 7 Minutes", "Simplilearn", "7 mins"),
  "enterprise-week-2": replacementVideo("enterprise-week-2", "s-VNfXJrPMI", "How New AI Agencies Win: One Workflow, Measurable ROI", "The Economic Architect", "8 mins"),
  "enterprise-week-3": replacementVideo("enterprise-week-3", "7hJ8iHFntRQ", "From Systems of Record to Systems of Intelligence", "Galent", "5 mins"),
  "enterprise-week-4": replacementVideo("enterprise-week-4", "yn6CPQ9RioA", "Zero Trust Explained in 4 mins", "IBM Technology", "4 mins"),
  "enterprise-week-5": replacementVideo("enterprise-week-5", "96jN2OCOfLs", "Andrej Karpathy: From Vibe Coding to Agentic Engineering", "Sequoia Capital", "30 mins"),
  "enterprise-week-6": replacementVideo("enterprise-week-6", "OFq_CvRCpA0", "Orchestrating Complex AI Workflows with AI Agents and LLMs", "IBM Technology", "20 mins"),
  "fintech-week-5": replacementVideo("fintech-week-5", "ZEZuI1LCoeI", "Compliance and Risk Management For Product Managers", "Decoding Product with Maria", "11 mins"),
  "fintech-week-6": replacementVideo("fintech-week-6", "7MXV7RfNtv0", "System Design: Global Payment Processing", "ByteMonk", "22 mins"),
  "games-week-6": replacementVideo("games-week-6", "my-zcHqB1d0", "What Is Game Economy Design Really?", "Charlie Czerkawski", "66 mins"),
  "yc-low-pesticide-agriculture-week-4": replacementVideo("yc-low-pesticide-agriculture-week-4", "S0NtcTUxxRg", "On the ground with farming's robot revolution", "Financial Times", "4 mins"),
  "yc-discovery-engines-week-4": replacementVideo("yc-discovery-engines-week-4", "Lh-tAxZizEM", "Building an AI-Driven Autonomous Lab for Life Science R&D", "Discovery Engines", "99 mins"),
  "yc-ai-native-services-week-4": replacementVideo("yc-ai-native-services-week-4", "E7YiKBeOneo", "Give Me 9 Minutes, I'll Make You AI-Native", "Jeff Su", "9 mins"),
  "yc-personalized-medicine-week-3": replacementVideo("yc-personalized-medicine-week-3", "D45o_eDu4cc", "An Integrated Approach to True Personalized Medicine Adoption", "DiaceuticsLabceutics", "63 mins"),
  "yc-personalized-medicine-week-4": replacementVideo("yc-personalized-medicine-week-4", "pgYbTmWjln8", "How Founders are Shaking Up Medicine with AI", "The Gary Bisbee Show", "2 mins"),
  "yc-company-brain-week-4": replacementVideo("yc-company-brain-week-4", "3_eI5r55XhU", "What is Knowledge Management?", "IBM Technology", "9 mins"),
  "yc-counter-swarm-defense-week-4": replacementVideo("yc-counter-swarm-defense-week-4", "al9ITeP4fUA", "Anduril Unveils Roadrunner and Roadrunner-M", "Anduril Industries", "2 mins"),
  "yc-dynamic-interfaces-week-4": replacementVideo("yc-dynamic-interfaces-week-4", "Q9Mk1tcd4z4", "Thesys C1: First-Ever Generative UI API", "WorldofAI", "8 mins"),
  "yc-space-electronics-week-4": replacementVideo("yc-space-electronics-week-4", "m9Nk1aQarGw", "Understanding cosmic radiation effects on electronics", "Texas Instruments", "44 mins"),
  "yc-hardware-supply-chain-week-4": replacementVideo("yc-hardware-supply-chain-week-4", "0QjlWYA9IyA", "Beyond Prototyping: Hardware Startups", "Onshape", "53 mins"),
  "yc-space-industrial-week-4": replacementVideo("yc-space-industrial-week-4", "L01np6I48T8", "Agile Space Industries Capabilities", "Agile Space Industries", "2 mins"),
  "yc-agent-inference-chips-week-4": replacementVideo("yc-agent-inference-chips-week-4", "sWH0T4Zez6I", "Multi Agent Systems Explained", "IBM Technology", "8 mins"),
  "yc-saas-challengers-week-3": replacementVideo("yc-saas-challengers-week-3", "0lzo2tFBFy8", "Atlassian CEO on the SaaS Apocalypse", "a16z", "54 mins"),
  "yc-saas-challengers-week-4": replacementVideo("yc-saas-challengers-week-4", "csa8I2cYzVk", "Choosing Your Next Startup", "a98 Growth", "8 mins"),
  "yc-software-for-agents-week-4": replacementVideo("yc-software-for-agents-week-4", "tzrwxLNHtRY", "Model Context Protocol Clearly Explained", "codebasics", "15 mins"),
  "yc-selling-huge-companies-week-4": replacementVideo("yc-selling-huge-companies-week-4", "MJ9dr5M0dAE", "What Early Stage Startups Can Learn From Fortune 500 Strategy", "Serendipity Sales", "30 mins"),
  "yc-semiconductor-supply-chain-week-4": replacementVideo("yc-semiconductor-supply-chain-week-4", "eX6eAgeeXY0", "How Nvidia Actually Builds AI Chips", "silicon singularity", "2 mins"),
  "yc-ai-os-companies-week-3": replacementVideo("yc-ai-os-companies-week-3", "K4wDnLVDkKw", "Introduction to the AI Adoption Operating System", "Bobby Bakshi Consulting", "3 mins"),
  "yc-ai-os-companies-week-4": replacementVideo("yc-ai-os-companies-week-4", "82qAMBBk2kc", "AI Operating Systems Explained", "Julian Goldie SEO", "9 mins")
};

let uniqueLessonVideoCache = null;

function defaultVideoTranscript(lesson) {
  return [
    ["Watch", `Use this video to anchor ${lesson.title} in a concrete operator, founder, or system example.`],
    ["Notice", lesson.why],
    ["Apply", lesson.prompt],
    ["Produce", lesson.milestone]
  ];
}

function baseLessonVideos(lesson) {
  if (Array.isArray(lesson.videos) && lesson.videos.length) return lesson.videos;
  return videoPlaylists[lesson.id] || [{
    id: `${lesson.id}-primary`,
    title: lesson.video,
    source: lesson.source,
    duration: lesson.duration,
    embedId: lesson.embedId,
    role: "Primary video",
    transcript: [["0:00", "Watch the assigned video and capture the main system idea."]],
    cards: [["Core idea", "Write the strongest insight from the video in your own words."]]
  }];
}

function buildUniqueLessonVideoCache() {
  const usedEmbeds = new Set();
  const cache = {};

  allLessons().forEach((lesson) => {
    const override = uniqueVideoOverrides[lesson.id];
    const candidates = override ? [override] : baseLessonVideos(lesson);
    const selected = candidates.find((video) => video.embedId && !usedEmbeds.has(video.embedId))
      || candidates.find((video) => video.embedId)
      || candidates[0];

    if (selected?.embedId) usedEmbeds.add(selected.embedId);

    cache[lesson.id] = selected ? [{
      ...selected,
      role: selected.role || "Primary video",
      transcript: selected.transcript || defaultVideoTranscript(lesson),
      cards: selected.cards || (lesson.frameworkCards || defaultFrameworkCards(lesson))
    }] : [];
  });

  return cache;
}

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

function stepNumber(lesson) {
  const match = String(lesson.week || "").match(/\d+/);
  return match ? match[0] : "";
}

function stepLabel(lesson) {
  const number = stepNumber(lesson);
  return number ? `Step ${number}` : "Step";
}

function stepContext(lesson) {
  return `${stepLabel(lesson)} - ${lesson.moduleTitle || lesson.title}`;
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
    const { playingVideoId, ...savedWeek } = raw?.weeks?.[lesson.id] || {};
    weeks[lesson.id] = { ...emptyWeekState(lesson.id), ...savedWeek };
  });
  return { selectedModuleId, selectedId, weeks };
}

let state = loadState();
let saveTimer = null;

const app = document.getElementById("app");

function stateForStorage() {
  const weeks = {};
  Object.entries(state.weeks).forEach(([id, week]) => {
    const { playingVideoId, ...savedWeek } = week;
    weeks[id] = savedWeek;
  });
  return { ...state, weeks };
}

function saveState(showToast = false) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem(storeKey, JSON.stringify(stateForStorage()));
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
          <div class="brand-title">Category Tracks</div>
          <div class="brand-subtitle">Join any category, then move step by step through videos, prompts, and system maps.</div>
        </div>
        <div class="progress-block">
          <div class="progress-copy"><span>${module.shortTitle} Track</span><span>${percent}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
          <div class="program-progress">Overall ${totalPercent}% complete</div>
        </div>
        <div class="domain-list" aria-label="Category tracks">
          ${modules.map((item) => moduleButton(item)).join("")}
        </div>
        <nav class="module-list" aria-label="Category steps">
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
            <div class="eyebrow">${module.code} - ${module.status} - ${stepLabel(selected)}</div>
            <h1 class="top-title">${module.title}: ${selected.title}</h1>
          </div>
          <div class="top-actions">
            <button class="tool-button" data-action="previous">Previous Step</button>
            <button class="tool-button" data-action="next">Next Step</button>
          </div>
        </header>

        <div class="mobile-week-strip module-strip" aria-label="Category picker">
          ${modules.map((item) => `<button class="choice-button ${item.id === module.id ? "active" : ""}" data-module="${item.id}">${item.shortTitle}</button>`).join("")}
        </div>
        <div class="mobile-week-strip" aria-label="Step picker">
          ${moduleLessons.map((lesson) => `<button class="choice-button ${lesson.id === selected.id ? "active" : ""}" data-week="${lesson.id}">${stepLabel(lesson)}</button>`).join("")}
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
        <small>${module.lessons.length} steps - ${percent}% complete - ${module.status}</small>
      </span>
    </button>
  `;
}

function moduleOverviewPanel(module) {
  const complete = module.lessons.filter((lesson) => state.weeks[lesson.id]?.complete).length;
  const nextLesson = module.lessons.find((lesson) => !state.weeks[lesson.id]?.complete) || module.lessons[0];
  const cta = complete === 0
    ? "Join Category"
    : complete === module.lessons.length
      ? "Review Category"
      : `Continue at ${stepLabel(nextLesson)}`;

  return `
    <section class="panel domain-overview ${module.accent}">
      <div>
        <div class="eyebrow">Current Category</div>
        <h2>${module.title}</h2>
        <p>${module.thesis}</p>
        <div class="category-start">
          <button class="primary-button" data-action="start-category">${cta}</button>
          <span>${module.lessons.length} guided steps</span>
        </div>
      </div>
      <div class="domain-next">
        <span>Recommended next categories</span>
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
      <span class="module-index">${weekState.complete ? "✓" : stepNumber(lesson)}</span>
      <span class="module-meta">
        <span class="module-week">${stepContext(lesson)}</span>
        <span class="module-name">${lesson.title}</span>
        <span class="module-video-progress">${watchedCount}/${videoCount} items reviewed</span>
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
          <span class="module-tag">${stepContext(lesson)}</span>
          <h2 class="lesson-title">${lesson.title}</h2>
          <p class="lesson-objective">${lesson.objective}</p>
          <div class="lesson-stats">
            <span class="stat-pill"><strong>Media</strong> ${watchedCount}/${videos.length} reviewed</span>
            <span class="stat-pill"><strong>Category</strong> ${module.shortTitle}</span>
            <span class="stat-pill"><strong>Mode</strong> ${lesson.source}</span>
            <span class="stat-pill"><strong>Output</strong> Milestone</span>
          </div>
        </div>
        ${systemVisual(module)}
      </div>
      <div class="lesson-body">
        <div class="lesson-main-copy">
          <h3 class="section-title">Study Queue</h3>
          <div class="video-card">
            ${videoEmbed(selectedVideo)}
            <div class="video-info-row">
              <div>
                <h4 class="video-title">${selectedVideo.title}</h4>
                <div class="video-meta">${selectedVideo.duration} by ${selectedVideo.source} - ${selectedVideo.role}</div>
              </div>
              <button class="${watched ? "ghost-button watched-button" : "primary-button watched-button"}" data-action="toggle-video-watched" data-video-id="${selectedVideo.id}">
                ${watched ? "Reviewed" : "Mark reviewed"}
              </button>
            </div>
            <div class="video-playlist">
              ${videos.map((video) => videoQueueItem(lesson.id, selectedVideo.id, video)).join("")}
            </div>
          </div>
          <div style="height:18px"></div>
          <h3 class="section-title">${selectedVideo.embedId ? "Transcript Notes" : "Reading Notes"}</h3>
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

  if (module.accent !== "space") {
    const labels = {
      frontier: ["Thesis", "Risk", "Proof", "Return"],
      dynamism: ["Mission", "State", "Factory", "Field"],
      culture: ["Culture", "Capital", "Network", "Access"],
      consumer: ["Need", "Habit", "Brand", "Retention"],
      bio: ["Data", "Target", "Trial", "Patient"],
      crypto: ["Ledger", "Token", "Wallet", "Govern"],
      enterprise: ["Workflow", "Buyer", "Data", "ROI"],
      fintech: ["Account", "Risk", "Rail", "Trust"],
      games: ["Loop", "World", "Economy", "Community"],
      machine: ["Input", "Model", "Action", "Feedback"],
      energy: ["Source", "Storage", "Grid", "Demand"],
      internet: ["User", "Trust", "Network", "Value"],
      yc: ["Problem", "Wedge", "Buyer", "Proof"]
    }[module.accent] || ["Problem", "System", "Buyer", "Proof"];

    return `
      <div class="domain-visual ${module.accent}" aria-label="${module.title} system diagram">
        <div class="domain-core">${module.shortTitle}</div>
        ${labels.map((label, index) => `<div class="domain-cell cell-${index + 1}">${label}</div>`).join("")}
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
          <strong>${escapeHtml(video?.title || "Studio Briefing")}</strong>
          <span>Use this block for reading, discussion, milestone drafting, and team review.</span>
        </div>
      </div>
    `;
  }

  const videoId = encodeURIComponent(video.embedId);
  const origin = encodeURIComponent(window.location.origin);
  const weekState = state.weeks[state.selectedId] || emptyWeekState(state.selectedId);
  const playing = weekState.playingVideoId === video.id;
  const src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${origin}`;
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (!playing) {
    return `
      <div class="video-player video-preview" style="background-image: linear-gradient(135deg, rgba(5, 6, 10, 0.18), rgba(5, 6, 10, 0.68)), url('${escapeAttr(thumbnail)}')">
        <button class="video-play-button" data-action="play-video" data-video-id="${escapeAttr(video.id)}" aria-label="Play ${escapeAttr(video.title)}">
          <span></span>
        </button>
      </div>
    `;
  }

  return `
    <div class="video-player">
      <iframe
        loading="eager"
        src="${escapeAttr(`${src}&autoplay=1`)}"
        title="${escapeAttr(video.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    </div>
  `;
}

function lessonVideos(lesson) {
  if (!uniqueLessonVideoCache) uniqueLessonVideoCache = buildUniqueLessonVideoCache();
  return uniqueLessonVideoCache[lesson.id] || [];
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
  const note = video.embedId
    ? "Study notes, not a verbatim transcript. Use them to follow the argument while the video plays."
    : "Reading notes derived from the category source. Use them to follow the argument and prepare your milestone.";

  return `
    <div class="transcript-guide">
      <div class="transcript-note">${note}</div>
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
  if (lesson.lab === "framework") return frameworkLab(lesson.labTitle || "Systems Lab", lesson.frameworkCards || defaultFrameworkCards(lesson));
  return capstoneLab(weekState, lesson);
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

function capstoneLabels(lesson) {
  const module = moduleForLesson(lesson.id);
  const shared = {
    issue: "Real-world issue",
    buyer: "Government or enterprise buyer",
    model: "Business model",
    choice: "Technical wedge",
    function: "System function",
    ground: "Deployment layer",
    primaryLayer: "Core Layer",
    secondaryLayer: "Operating Layer",
    choiceOptions: null
  };

  const byModule = {
    "orbital-systems": {
      choice: "Orbital choice",
      function: "Hardware/data function",
      ground: "Terrestrial layer",
      primaryLayer: "Orbital Layer",
      secondaryLayer: "Ground Layer",
      choiceOptions: ["LEO", "GEO", "Hybrid LEO + GEO"]
    },
    "government-management": {
      buyer: "Agency owner or public buyer",
      choice: "Operating model",
      function: "Public system function",
      ground: "Citizen and agency layer",
      primaryLayer: "Agency Layer",
      secondaryLayer: "Service Layer",
      choiceOptions: ["Agency operating model", "Budget pathway", "Procurement pathway", "Service delivery pathway"]
    },
    "real-technology": {
      buyer: "Investor or first customer",
      choice: "Independent thesis",
      function: "Technology assessment function",
      ground: "Diligence and proof layer",
      primaryLayer: "Thesis Layer",
      secondaryLayer: "Experiment Layer"
    },
    "aerospace-transportation": {
      choice: "Transportation architecture",
      function: "Mobility system function",
      ground: "Infrastructure and operations layer",
      primaryLayer: "Vehicle Layer",
      secondaryLayer: "Operations Layer"
    },
    biotechnology: {
      buyer: "Platform buyer or clinical partner",
      choice: "Biology platform wedge",
      function: "Data and evidence function",
      ground: "Clinical and regulatory layer",
      primaryLayer: "Discovery Layer",
      secondaryLayer: "Evidence Layer"
    },
    "advanced-machines-software": {
      buyer: "Operator or enterprise buyer",
      choice: "AI and robotics system",
      function: "Machine intelligence function",
      ground: "Human and machine layer",
      primaryLayer: "Model Layer",
      secondaryLayer: "Action Layer"
    },
    energy: {
      buyer: "Power buyer",
      choice: "Energy architecture",
      function: "Generation or grid function",
      ground: "Grid and customer layer",
      primaryLayer: "Power Layer",
      secondaryLayer: "Delivery Layer"
    },
    "internet-infrastructure": {
      buyer: "Platform buyer or market participant",
      choice: "Internet infrastructure wedge",
      function: "Coordination function",
      ground: "Network and trust layer",
      primaryLayer: "Information Layer",
      secondaryLayer: "Network Layer"
    },
    "american-dynamism": {
      buyer: "Public or strategic buyer",
      choice: "Mission-critical system",
      function: "National capacity function",
      ground: "Institution and field layer",
      primaryLayer: "Mission Layer",
      secondaryLayer: "Deployment Layer"
    },
    clf: {
      buyer: "Network sponsor or platform owner",
      choice: "Culture and capital network",
      function: "Access and ownership function",
      ground: "Community and startup layer",
      primaryLayer: "Culture Layer",
      secondaryLayer: "Opportunity Layer"
    },
    consumer: {
      buyer: "Consumer user or growth owner",
      choice: "Consumer product system",
      function: "Behavior and retention function",
      ground: "User and distribution layer",
      primaryLayer: "Behavior Layer",
      secondaryLayer: "Growth Layer"
    },
    crypto: {
      buyer: "Protocol or network participant",
      choice: "Open network architecture",
      function: "Trust and incentive function",
      ground: "Wallet and governance layer",
      primaryLayer: "Ledger Layer",
      secondaryLayer: "Network Layer"
    },
    enterprise: {
      buyer: "Economic or technical buyer",
      choice: "Enterprise workflow platform",
      function: "Workflow intelligence function",
      ground: "Organization and integration layer",
      primaryLayer: "Workflow Layer",
      secondaryLayer: "Adoption Layer"
    },
    fintech: {
      buyer: "Financial services buyer",
      choice: "Financial operating system",
      function: "Money movement and risk function",
      ground: "Compliance and customer layer",
      primaryLayer: "Financial Rail",
      secondaryLayer: "Trust Layer"
    },
    games: {
      buyer: "Studio, platform, or player community",
      choice: "Interactive world architecture",
      function: "Game loop and community function",
      ground: "Player and live-ops layer",
      primaryLayer: "Play Layer",
      secondaryLayer: "Community Layer"
    }
  };

  if (module.id.startsWith("yc-")) {
    return {
      ...shared,
      buyer: "First buyer or design partner",
      choice: "RFS architecture",
      function: "Technical wedge",
      ground: "Deployment and adoption layer",
      primaryLayer: "RFS Wedge",
      secondaryLayer: "Adoption Layer"
    };
  }

  return { ...shared, ...(byModule[module.id] || {}) };
}

function capstoneChoiceControl(capstone, labels) {
  if (!labels.choiceOptions?.length) {
    return `<input id="cap-orbit" data-capstone="orbit" value="${escapeAttr(capstone.orbit)}" />`;
  }

  const options = labels.choiceOptions.includes(capstone.orbit)
    ? labels.choiceOptions
    : [capstone.orbit, ...labels.choiceOptions].filter(Boolean);

  return `
    <select id="cap-orbit" data-capstone="orbit">
      ${options.map((option) => `<option ${capstone.orbit === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
    </select>
  `;
}

function capstoneLab(weekState, lesson) {
  const capstone = { ...defaultCapstoneForLesson(lesson.id), ...(weekState.capstone || {}) };
  const labels = capstoneLabels(lesson);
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
            <label for="cap-issue">${labels.issue}</label>
            <input id="cap-issue" data-capstone="issue" value="${escapeAttr(capstone.issue)}" />
          </div>
          <div class="field-row">
            <label for="cap-buyer">${labels.buyer}</label>
            <input id="cap-buyer" data-capstone="buyer" value="${escapeAttr(capstone.buyer)}" />
          </div>
          <div class="field-row">
            <label for="cap-orbit">${labels.choice}</label>
            ${capstoneChoiceControl(capstone, labels)}
          </div>
          <div class="field-row">
            <label for="cap-function">${labels.function}</label>
            <input id="cap-function" data-capstone="function" value="${escapeAttr(capstone.function)}" />
          </div>
          <div class="field-row">
            <label for="cap-ground">${labels.ground}</label>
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
            <div class="map-node"><strong>${labels.primaryLayer}</strong><span>${escapeHtml(capstone.orbit)} using ${escapeHtml(capstone.function)}.</span></div>
            <div class="map-arrow">-></div>
            <div class="map-node"><strong>${labels.secondaryLayer}</strong><span>${escapeHtml(capstone.ground)}.</span></div>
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
          <h3 class="workspace-title">${stepLabel(lesson)} Deliverable</h3>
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
          <textarea id="milestone-response" data-note="milestone" placeholder="Draft the deliverable for this step.">${escapeHtml(weekState.milestone || "")}</textarea>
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
        <button class="${weekState.complete ? "ghost-button" : "primary-button"}" data-action="complete">${weekState.complete ? "Reopen" : "Complete Step"}</button>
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
      const week = selectedWeekState();
      week.selectedVideoId = button.dataset.videoSelect;
      week.playingVideoId = "";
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
  if (action === "start-category") {
    const nextLesson = moduleLessons.find((lesson) => !state.weeks[lesson.id]?.complete) || moduleLessons[0];
    state.selectedId = nextLesson.id;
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
  if (action === "play-video") {
    const videoId = source?.dataset.videoId;
    if (videoId) {
      selectedWeekState().playingVideoId = videoId;
      saveState();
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
    .filter((lesson) => String(lesson.lab).includes("capstone"))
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
        `${stepLabel(lesson)}: ${lesson.title}`,
        `Reviewed Media: ${videoTitles || "[none yet]"}`,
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
  link.download = "worldie-systems-brief.txt";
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
