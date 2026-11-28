/* Original plain English lessons. Each chapter: one big picture, key words with everyday examples, visuals and a quiz. */
window.STAGES = [
  { n: 1, name: "Decision", range: "Chapter 1" },
  { n: 2, name: "Ideas", range: "Chapters 2 to 6" },
  { n: 3, name: "Idea to Firm", range: "Chapters 7 to 10" },
  { n: 4, name: "Manage and Grow", range: "Chapters 11 to 15" }
];

window.LESSONS = [
{
  n: 1, stage: 1, icon: "flag", title: "Introduction to Entrepreneurship",
  one: "Turning an idea into a real business, even before you own everything you need.",
  analogy: { title: "Like hosting a big dinner with a small kitchen",
    text: "You have a dish in mind but not enough pots, money or helpers. You borrow, ask friends and make it happen anyway.",
    pairs: [["Your new dish", "Your business idea"], ["Borrowed pots and helpers", "Resources you do not own yet"], ["Guests who enjoy it", "Customers who pay"]] },
  words: [
    { icon: "bulb", term: "Entrepreneurship", simple: "Chasing a chance without waiting to own all the resources.", eg: "Starting a tuition class in a friend's living room before renting a shop." },
    { icon: "shop", term: "Corporate entrepreneurship", simple: "Acting like a startup inside a big company.", eg: "A bank team builds a new app as if it were their own small business." },
    { icon: "heart", term: "Four traits", simple: "Passion, customer focus, never giving up, and getting things done.", eg: "A baker who loves baking, asks buyers what they like, tries again after a burnt batch and delivers on time." },
    { icon: "wallet", term: "Three kinds of startup", simple: "Salary-substitute (pays like a job), lifestyle (fits how you want to live), entrepreneurial (brings something new and grows).", eg: "A barber shop, a surf school, a new delivery app." },
    { icon: "sprout", term: "Creative destruction", simple: "New things replace old things and the economy moves forward.", eg: "Streaming replaced DVD rental shops." }
  ],
  visuals: [
    { type: "flow", title: "The 4-step road", steps: [["Decide", "You choose to become an entrepreneur. A new idea or life change often triggers it."], ["Find the idea", "Spot a real problem and test your idea. Chapters 2 to 6."], ["Build the firm", "Legal set-up, money and team. Chapters 7 to 10."], ["Run and grow", "Marketing, protecting ideas and growing. Chapters 11 to 15."]] },
    { type: "flip", title: "Five myths. Tap a card to see the truth", cards: [["Entrepreneurs are born", "No. Experience, surroundings and choices shape them."], ["They are gamblers", "No. Most take moderate, planned risks."], ["Money is the main goal", "Rarely. Freedom and their own ideas matter a lot."], ["You must be young", "No. The share aged 55 to 64 rose from 14.8% (1996) to 25.8% (2018)."], ["They love the spotlight", "Most do not. Many founders are barely known."]] }
  ],
  remember: ["Idea into business", "4 traits", "5 myths are false", "4 steps"],
  quiz: [
    { q: "A shop that earns its owner about the same as a normal job is a:", a: ["Salary-substitute firm", "Entrepreneurial firm", "Corporate venture"], c: 0, why: "It replaces a salary." },
    { q: "Which is a myth?", a: ["Entrepreneurs can be any age", "Entrepreneurs are wild gamblers", "Passion matters"], c: 1, why: "Most take moderate risks." },
    { q: "What is step 1 of the process?", a: ["Grow the firm", "Decide to become an entrepreneur", "Raise money"], c: 1, why: "It all starts with the decision." }
  ]
},
{
  n: 2, stage: 2, icon: "bulb", title: "Recognizing Opportunities and Generating Ideas",
  one: "Not every idea is an opportunity. An opportunity is a real need, at the right time.",
  analogy: { title: "Like surfing a wave",
    text: "Wanting to surf is an idea. A good wave arriving now is the opportunity. If you paddle too late, the wave has passed.",
    pairs: [["Wanting to surf", "An idea"], ["A good wave", "An opportunity"], ["Time before it passes", "Window of opportunity"]] },
  words: [
    { icon: "star", term: "Opportunity", simple: "Attractive, timely, lasting, and it adds value for the buyer.", eg: "Selling umbrellas at a station during rainy season." },
    { icon: "chart", term: "Trends", simple: "Changes in the economy, society, technology and law.", eg: "More older people means more demand for easy-to-use health tools." },
    { icon: "search", term: "Opportunity gap", simple: "The space between what exists and what could exist.", eg: "A street with offices but no healthy lunch." },
    { icon: "chat", term: "Weak ties", simple: "Casual contacts often bring more new ideas than close friends.", eg: "A person you met once at an event tells you about a problem you never heard of." },
    { icon: "people", term: "Brainstorming", simple: "A group throws out ideas with no criticism.", eg: "Friends fill a wall with sticky notes, wild ones included." }
  ],
  visuals: [
    { type: "window", title: "Move the slider: is the window open?" },
    { type: "tiles", title: "Three ways to find an opportunity", items: [["chart", "Watch trends", "What is changing around you?"], ["key", "Solve a problem", "What annoys you or others every week?"], ["search", "Find a gap", "Which group is being ignored? Example: guitars designed for women and girls."]] },
    { type: "flow", title: "5 steps of creativity", steps: [["Prepare", "Learn about the topic."], ["Incubate", "Let your mind chew on it."], ["Insight", "The sudden aha moment."], ["Evaluate", "Is it really good?"], ["Elaborate", "Work out the details."]] }
  ],
  remember: ["Idea is not the same as opportunity", "3 ways: trends, problems, gaps", "Window of opportunity"],
  quiz: [
    { q: "A window of opportunity is:", a: ["A shop window", "The time when a new firm can realistically enter", "A type of loan"], c: 1, why: "Enter while it is open." },
    { q: "Which is NOT one of the three ways?", a: ["Observe trends", "Copy a logo", "Find a gap"], c: 1, why: "The third way is solving a problem." },
    { q: "A rule of brainstorming is:", a: ["No criticism", "Only the boss speaks", "One idea each"], c: 0, why: "Judging stops ideas flowing." }
  ]
},
{
  n: 3, stage: 2, icon: "check", title: "Feasibility Analysis",
  one: "A quick test of whether the idea can work, before you spend big money.",
  analogy: { title: "Like tasting food before opening a restaurant",
    text: "Before paying rent, you cook small plates, ask people to taste them, check the street, your cooks and your wallet.",
    pairs: [["Do they like the taste?", "Product or service test"], ["Is the street busy?", "Industry and market test"], ["Can your cooks cope?", "Team and resources test"], ["Can you pay the bills?", "Money test"]] },
  words: [
    { icon: "check", term: "Feasibility analysis", simple: "An early check that the idea is possible and worth it.", eg: "Selling 20 sample cupcakes before buying an oven." },
    { icon: "doc", term: "Concept statement", simple: "A one-page description you show people for feedback.", eg: "What it is, who it is for, why it helps, special features, who runs it." },
    { icon: "search", term: "Gumshoe research", simple: "Detective work: go out, watch and ask.", eg: "Counting how many people buy drinks outside a gym at 6 pm." },
    { icon: "shop", term: "Target market", simple: "The smaller group you aim at, big enough to earn but small enough to avoid giants.", eg: "Not all shoppers, only students on one campus." },
    { icon: "star", term: "Product/market fit", simple: "What you offer matches what customers need.", eg: "People come back and tell friends." }
  ],
  visuals: [
    { type: "gates", title: "Open all 4 gates. Tap each test", gates: [["Product", "Do people want it?"], ["Market", "Is the industry and target market attractive?"], ["Team", "Do founders and resources suffice?"], ["Money", "Does the first money check look good?"]] },
    { type: "flow", title: "3 steps to test demand", steps: [["Talk face to face", "Ask real possible customers."], ["Go online", "Surveys, Google Trends, an advert that leads to a sign-up page."], ["Investigate", "Library, internet and gumshoe research."]] }
  ],
  remember: ["Test before you spend", "4 tests", "All yes: write the business plan"],
  quiz: [
    { q: "If one of the four tests says no, you should:", a: ["Ignore it", "Rethink or drop the idea", "Borrow more"], c: 1, why: "Fix it before spending." },
    { q: "A concept statement is usually:", a: ["One page", "Fifty pages", "A bank form"], c: 0, why: "Short enough for quick feedback." },
    { q: "Management prowess belongs to which test?", a: ["Organizational", "Financial", "Industry"], c: 0, why: "It is about the team." }
  ]
},
{
  n: 4, stage: 2, icon: "grid", title: "Developing an Effective Business Model",
  one: "Your recipe for how the business creates value, delivers it and earns money.",
  analogy: { title: "Like a recipe for a lemonade stand",
    text: "A recipe says what goes in, how you mix it and who drinks it. A business model says the same for your firm.",
    pairs: [["Ingredients", "Resources"], ["How you make and serve it", "Operations"], ["Price and costs", "Financials"], ["Why yours tastes better", "Core strategy"]] },
  words: [
    { icon: "map", term: "Business model", simple: "How a firm creates, delivers and captures value.", eg: "A gym creates fitness, delivers it in classes and earns monthly fees." },
    { icon: "box", term: "Standard model", simple: "A known recipe many firms copy.", eg: "Subscription, freemium, advertising, razor and blades." },
    { icon: "bulb", term: "Disruptive model", simple: "A rare new recipe that changes an industry.", eg: "An app that connects riders with car owners." },
    { icon: "star", term: "Basis of differentiation", simple: "Two or three reasons customers pick you.", eg: "Coldest drink and fastest queue." },
    { icon: "people", term: "Key partners", simple: "Others who help because you cannot do everything.", eg: "The lemon seller and the school that lets you set up outside." }
  ],
  visuals: [ { type: "bm", title: "The 12 boxes. Tap a box to see the lemonade stand answer" } ],
  remember: ["4 groups", "12 boxes", "Money lives in Financials"],
  quiz: [
    { q: "How many boxes are in the Barringer/Ireland template?", a: ["9", "12", "15"], c: 1, why: "4 groups, 12 boxes." },
    { q: "Revenue streams belong to:", a: ["Financials", "Operations", "Resources"], c: 0, why: "It is how you earn." },
    { q: "A joint venture is:", a: ["A separate business owned together", "A discount", "A tax"], c: 0, why: "Partners create a shared entity." }
  ]
},
{
  n: 5, stage: 2, icon: "chart", title: "Industry and Competitor Analysis",
  one: "Check how tough the neighbourhood is before you move in.",
  analogy: { title: "Like picking a spot at a night market",
    text: "Before you set up a satay stall, you look at other stalls, new sellers, other foods, your meat supplier and how hard customers bargain.",
    pairs: [["Other satay stalls", "Rivalry"], ["New stalls arriving", "New entrants"], ["Noodles instead of satay", "Substitutes"], ["Only one meat seller", "Supplier power"], ["Customers who bargain hard", "Buyer power"]] },
  words: [
    { icon: "shield", term: "Barriers to entry", simple: "Walls that make it hard for newcomers.", eg: "Licences, high start-up cost, a loved brand." },
    { icon: "box", term: "Industry types", simple: "Emerging, fragmented, mature, declining, global.", eg: "Fragmented: many small laundries with no clear leader." },
    { icon: "people", term: "Three competitors", simple: "Direct (same thing), indirect (substitute), future (could enter).", eg: "For satay: another satay stall, a burger stall, a big chain next year." },
    { icon: "search", term: "Competitive intelligence", simple: "Learning about rivals in honest ways.", eg: "Buy their product, read their reviews, visit trade shows." },
    { icon: "grid", term: "Competitive analysis grid", simple: "A table comparing you with rivals.", eg: "Rows for price, taste, speed. Mark better, same or worse." }
  ],
  visuals: [
    { type: "forces", title: "Porter's five forces. Tap each force" },
    { type: "tiles", title: "Opportunity in each industry type", items: [["sprout", "Emerging", "Be first."], ["grid", "Fragmented", "Join small players together."], ["gear", "Mature", "Improve process and after-sale service."], ["down", "Declining", "Lead, find a niche or cut costs."], ["globe", "Global", "Adapt per country or sell one standard way."]] }
  ],
  remember: ["5 forces", "8% to 30% of profit differences come from the industry", "3 kinds of rivals"],
  quiz: [
    { q: "Tea instead of coffee is an example of:", a: ["A substitute", "A supplier", "A barrier"], c: 0, why: "Different product, same need." },
    { q: "Supplier power is high when:", a: ["There are few suppliers", "Switching is free", "There are many substitutes"], c: 0, why: "You have nowhere else to go." },
    { q: "Strong forces usually mean:", a: ["Higher profit", "Lower profit", "No change"], c: 1, why: "Pressure squeezes profit." }
  ]
},
{
  n: 6, stage: 2, icon: "doc", title: "Writing a Business Plan",
  one: "A written story of what the business will do and how.",
  analogy: { title: "Like planning a road trip on a map app",
    text: "You set the destination, check fuel money, pick who drives and note the stops. Others can see the route and decide to join.",
    pairs: [["Destination", "Goals and mission"], ["Fuel budget", "Financial projections"], ["Drivers", "Management team"], ["Stops and times", "Schedule"]] },
  words: [
    { icon: "doc", term: "Business plan", simple: "Usually 25 to 35 pages about goals and how to reach them.", eg: "Shown to your team and to investors." },
    { icon: "people", term: "Dual use", simple: "Used inside the firm and outside it.", eg: "Inside to think clearly, outside to win support." },
    { icon: "flag", term: "Red flags", simple: "Warning signs investors dislike.", eg: "No founder money at risk, weak sources, huge vague market, wild numbers, sloppy work." },
    { icon: "star", term: "Executive summary", simple: "The short overview. Read first, written last, 2 pages at most.", eg: "A film trailer for your plan." },
    { icon: "scale", term: "Break-even point", simple: "Sales level where you stop losing money.", eg: "Selling enough cups to cover rent and lemons." }
  ],
  visuals: [
    { type: "flow", title: "11 sections in order", steps: [["Executive summary", "Short overview, written last."], ["Industry analysis", "Size, growth, trends."], ["Company description", "History, mission, legal status."], ["Market analysis", "Target buyers and rivals."], ["Economics", "How profit is made, break-even."], ["Marketing plan", "Strategy, 4Ps, sales."], ["Design and development", "How ready the product is."], ["Operations", "How daily work runs."], ["Management team", "Who runs it."], ["Schedule", "Milestones."], ["Financial projections", "Predicted numbers."]] },
    { type: "breakeven", title: "Try it: how many cups to break even?" }
  ],
  remember: ["25 to 35 pages", "11 sections", "12-slide investor deck"],
  quiz: [
    { q: "Which section do you write last?", a: ["Executive summary", "Industry analysis", "Operations"], c: 0, why: "It sums up everything." },
    { q: "A summary plan is about:", a: ["10 to 15 pages", "40 to 100 pages", "1 page"], c: 0, why: "It tests investor interest." },
    { q: "A fixed cost:", a: ["Changes with every sale", "Stays the same whatever you sell", "Is always zero"], c: 1, why: "Rent is the classic example." }
  ]
},
{
  n: 7, stage: 3, icon: "scale", title: "Preparing the Proper Ethical and Legal Foundation",
  one: "Set fair rules and the right legal shape before you start.",
  analogy: { title: "Like laying the foundation of a house",
    text: "Nobody sees it, but if it is weak the whole house cracks later.",
    pairs: [["Strong concrete", "Honest culture"], ["Housemate agreement", "Founders' agreement"], ["Building permit", "Licences and permits"], ["Fence around your own things", "Limited liability"]] },
  words: [
    { icon: "heart", term: "Ethical culture", simple: "Lead by example, write a code of conduct, train people.", eg: "The boss pays suppliers on time, so staff learn that promises matter." },
    { icon: "doc", term: "Founders' agreement", simple: "Who owns what, who does what, and what happens if someone leaves.", eg: "Agreed before the first argument, not after." },
    { icon: "clock", term: "Vesting", simple: "Shares become fully yours over time.", eg: "Leave after one month and you do not keep the full share." },
    { icon: "lock", term: "Nondisclosure and noncompete", simple: "Promise not to share secrets, or not to compete for a set time.", eg: "A chef agrees not to reveal the sauce recipe." },
    { icon: "shield", term: "Unlimited liability", simple: "Your own belongings can be used to pay business debts.", eg: "The shop fails and your personal savings are at risk." }
  ],
  visuals: [
    { type: "meter", title: "Legal forms: how exposed are your own belongings? (US forms from the textbook)", rows: [["Sole proprietorship", 100, "One owner. Easy and cheap. Fully liable."], ["General partnership", 100, "Two or more owners. Each fully liable."], ["Limited partnership", 60, "General partners fully liable. Limited partners only up to their investment."], ["Corporation (C or S)", 15, "Owners liable up to their investment. C type pays tax twice. S type passes profit to owners, with strict rules."], ["Limited liability company", 15, "Limited liability with flexible, pass-through tax. More complex."]] }
  ],
  remember: ["Ethics starts at the top", "Write it down", "Choose form by cost, protection, tax, investors"],
  quiz: [
    { q: "Double taxation applies to a:", a: ["C corporation", "Sole proprietorship", "Partnership"], c: 0, why: "Company profit and dividends are both taxed." },
    { q: "The most important step for ethics is to:", a: ["Lead by example", "Buy posters", "Hire a lawyer"], c: 0, why: "People copy leaders." },
    { q: "A buyback clause deals with:", a: ["A founder's shares if they leave or die", "Returning goods", "Bank loans"], c: 0, why: "It protects the firm's ownership." }
  ]
},
{
  n: 8, stage: 3, icon: "money", title: "Assessing a New Venture's Financial Strength and Viability",
  one: "Check the money health of the business: past, present and future.",
  analogy: { title: "Like a health check at the clinic",
    text: "The doctor measures several things. One good number does not mean you are healthy.",
    pairs: [["Are you strong?", "Profitability: do you earn?"], ["Water to drink now?", "Liquidity: can you pay soon?"], ["Using your energy well?", "Efficiency: are assets busy?"], ["Heavy bag on your back?", "Stability: how much debt?"]] },
  words: [
    { icon: "chart", term: "Income statement", simple: "Sales, costs and profit over a period.", eg: "The film of your year." },
    { icon: "scale", term: "Balance sheet", simple: "What you own and owe on one date.", eg: "A photo: assets, debts, owners' share." },
    { icon: "wallet", term: "Cash flow statement", simple: "Where cash came from and went.", eg: "Profit on paper can still mean an empty wallet." },
    { icon: "map", term: "Pro forma statements", simple: "Predicted future statements, usually 2 to 3 years.", eg: "A weather forecast for your money." },
    { icon: "grid", term: "Percent-of-sales method", simple: "Forecast each cost as a share of sales.", eg: "If ingredients are 30% of sales, higher sales raise that cost too." }
  ],
  visuals: [
    { type: "flow", title: "The money routine", steps: [["Look back", "Historical statements."], ["Forecast", "Sales first, then costs."], ["Project", "Pro forma statements."], ["Check", "Ratios against plans and industry."]] },
    { type: "ratio", title: "Try it: current ratio (can you pay short-term bills?)" },
    { type: "tiles", title: "Ratio families", items: [["up", "Profit", "Return on assets, return on equity, profit margin."], ["wallet", "Liquidity", "Current ratio and quick ratio."], ["scale", "Stability", "Debt ratio and debt to equity."]] }
  ],
  remember: ["4 goals", "3 statements", "Sales forecast comes first"],
  quiz: [
    { q: "A snapshot on one date is the:", a: ["Balance sheet", "Income statement", "Cash flow statement"], c: 0, why: "It shows one moment." },
    { q: "Current ratio equals:", a: ["Current assets divided by current liabilities", "Sales minus costs", "Debt times equity"], c: 0, why: "It tests short-term bill paying." },
    { q: "Liquidity means:", a: ["Ability to pay short-term bills", "Size of the firm", "Number of staff"], c: 0, why: "Think cash on hand." }
  ]
},
{
  n: 9, stage: 3, icon: "people", title: "Building a New-Venture Team",
  one: "The right people make a young firm believable.",
  analogy: { title: "Like building a football team",
    text: "Eleven strikers will lose. You need different positions, a coach's advice and people who trust each other.",
    pairs: [["Captain and players", "Founders and staff"], ["Empty goalkeeper spot", "Skills gap"], ["Club committee", "Board of directors"], ["Friendly coaches giving tips", "Board of advisors"]] },
  words: [
    { icon: "sprout", term: "Liability of newness", simple: "New firms struggle because roles are new and there is no track record.", eg: "A first week at a new school where nobody knows the routine." },
    { icon: "people", term: "Heterogeneous team", simple: "Members have different skills.", eg: "A builder, a seller and an accountant together." },
    { icon: "grid", term: "Skills profile", simple: "A chart of needed skills and gaps.", eg: "Ticks for what you have, empty boxes for what to find." },
    { icon: "shield", term: "Board of directors", simple: "Elected overseers with three duties: appoint officers, declare dividends, oversee.", eg: "Required for a corporation." },
    { icon: "chat", term: "Board of advisors", simple: "Experts giving advice that is not binding.", eg: "You may listen, but you decide." }
  ],
  visuals: [
    { type: "tiles", title: "Who is in the team?", items: [["star", "Founders", "Often 2 to 3 is the sweet spot."], ["people", "Managers and staff", "Employees, interns, freelancers, virtual assistants."], ["shield", "Directors", "Guidance and credibility."], ["chat", "Advisors", "Non-binding expert tips."], ["money", "Lenders and investors", "Money plus oversight."], ["doc", "Professionals", "Lawyers, accountants, consultants."]] }
  ],
  remember: ["50% to 70% start with a team", "Mix skills", "Directors have duties, advisors do not"],
  quiz: [
    { q: "A team with different skills is:", a: ["Heterogeneous", "Homogeneous", "Hypothetical"], c: 0, why: "Hetero means different." },
    { q: "Advice from a board of advisors is:", a: ["Non-binding", "A legal order", "Secret law"], c: 0, why: "They have no legal duty." },
    { q: "Liability of newness is about:", a: ["New firms struggling to adjust", "A new tax", "Product warranty"], c: 0, why: "Experience helps overcome it." }
  ]
},
{
  n: 10, stage: 3, icon: "wallet", title: "Getting Financing or Funding",
  one: "Know why you need money, how much, and where to get it.",
  analogy: { title: "Like filling a leaking water tank",
    text: "Water leaks out every month (spending) before the tap of sales is strong. You must top it up or it runs dry.",
    pairs: [["Leak speed", "Burn rate"], ["Water left", "Cash"], ["Sharing a pizza for water", "Equity: give ownership"], ["Borrowing a bucket and returning more", "Debt: repay with interest"]] },
  words: [
    { icon: "clock", term: "Burn rate", simple: "How fast cash is spent before profit arrives.", eg: "Losing RM2,000 a month." },
    { icon: "key", term: "Bootstrapping", simple: "Managing with creativity instead of outside money.", eg: "Used equipment, shared office, payment in advance." },
    { icon: "chat", term: "Elevator speech", simple: "About 60 seconds: problem 20, solution 20, you 10, market 10.", eg: "Pitching someone during a short lift ride." },
    { icon: "star", term: "Angels and venture capital", simple: "Angels invest their own money. Venture capital firms invest pooled money after checking carefully.", eg: "Checking claims carefully is called due diligence." },
    { icon: "people", term: "Crowdfunding", simple: "Many people give small amounts online.", eg: "Backers get a reward or a share." }
  ],
  visuals: [
    { type: "runway", title: "Try it: how many months before the tank is empty?" },
    { type: "tiles", title: "Where money comes from", items: [["wallet", "Your own", "Savings, effort (sweat equity), friends, family."], ["star", "Equity", "Angels, venture capital, going public (IPO)."], ["scale", "Debt", "Banks, guaranteed loans, online lenders, supplier credit."], ["gift", "Creative", "Crowdfunding, leasing, research grants, partners."]] }
  ],
  remember: ["3 reasons: cash flow, big purchases, long development", "Equity is ownership, debt is a loan"],
  quiz: [
    { q: "Equity financing means:", a: ["Selling part of ownership for money", "A loan with interest", "A free permit"], c: 0, why: "Investors become part owners." },
    { q: "Factoring is:", a: ["Selling unpaid customer bills at a discount", "A maths test", "Renting equipment"], c: 0, why: "You get cash sooner." },
    { q: "The first step to raise money is to:", a: ["Work out how much you need", "Print shares", "Hire staff"], c: 0, why: "Then pick the type and strategy." }
  ]
},
{
  n: 11, stage: 4, icon: "mega", title: "Unique Marketing Issues",
  one: "Choose who you serve, stand out, and reach them.",
  analogy: { title: "Like going fishing",
    text: "You pick a lake, choose which fish, use the right bait and keep a good name among anglers.",
    pairs: [["Dividing the lake into areas", "Segmentation"], ["Choosing your fish", "Target market"], ["Your special bait", "Position"], ["Your reputation", "Brand"]] },
  words: [
    { icon: "grid", term: "Segmentation", simple: "Split the market into similar groups.", eg: "By place, age, lifestyle, behaviour or product type." },
    { icon: "map", term: "Positioning", simple: "The place you own in the customer's mind.", eg: "The quick and cheap one, or the premium one." },
    { icon: "heart", term: "Brand", simple: "What people link with your name.", eg: "Trustworthy, fun, or unreliable." },
    { icon: "star", term: "Core and actual product", simple: "Core is the benefit. Actual adds features, design, packaging.", eg: "A puzzle: core is the fun of solving, actual is the boxed set." },
    { icon: "money", term: "Pricing", simple: "Cost-based adds a markup. Value-based asks what buyers will pay.", eg: "Cost RM5 plus RM3, or RM15 because people value it." }
  ],
  visuals: [
    { type: "tiles", title: "The 4Ps", items: [["box", "Product", "What you sell."], ["money", "Price", "What it costs the buyer."], ["mega", "Promotion", "How people hear of it."], ["map", "Place", "Where they get it: direct or through shops."]] },
    { type: "flow", title: "7-step sales process", steps: [["Prospect", "Find possible buyers."], ["Contact", "Make first contact."], ["Qualify", "Are they likely to buy?"], ["Present", "Show the offer."], ["Objections", "Answer worries."], ["Close", "Get the yes."], ["Follow up", "Check they are happy."]] }
  ],
  remember: ["Segment, target, position", "4Ps", "7 sales steps"],
  quiz: [
    { q: "Which is NOT one of the 4Ps?", a: ["People", "Price", "Place"], c: 0, why: "Product, price, promotion, place." },
    { q: "Early users who give testimonials are:", a: ["Reference accounts", "Rivals", "Directors"], c: 0, why: "They help the first rollout." },
    { q: "Value-based pricing starts from:", a: ["What customers will pay", "Cost only", "A coin toss"], c: 0, why: "Value sets the price." }
  ]
},
{
  n: 12, stage: 4, icon: "shield", title: "The Importance of Intellectual Property",
  one: "Protect the valuable things your mind creates.",
  analogy: { title: "Like different locks for different treasures",
    text: "A bicycle lock does not protect a diary. Each creation needs its own kind of lock.",
    pairs: [["Lock on a new gadget", "Patent"], ["Name tag", "Trademark"], ["Signature on a painting", "Copyright"], ["Grandmother's secret sambal", "Trade secret"]] },
  words: [
    { icon: "gear", term: "Patent", simple: "Right to stop others making, selling or using an invention for a time. Must be useful, new and not obvious.", eg: "Utility and plant: 20 years. Design: the slides say 14. Current US law gives 15 from grant, so confirm with your lecturer." },
    { icon: "flag", term: "Trademark", simple: "A word, logo, sound or shape that shows who made it. Renewed every 10 years while used.", eg: "A shop logo." },
    { icon: "doc", term: "Copyright", simple: "Protects how an idea is expressed, not the idea itself. Starts once recorded.", eg: "Your song is protected. The idea of a love song is not." },
    { icon: "lock", term: "Trade secret", simple: "Useful information kept secret.", eg: "A recipe only two people know." },
    { icon: "search", term: "IP audit", simple: "A stock-take of what you own and what is being created.", eg: "List patents, marks and works in progress." }
  ],
  visuals: [ { type: "match", title: "Game: which lock fits?", choices: ["Patent", "Trademark", "Copyright", "Trade secret"], items: [["A new machine that folds laundry", 0], ["The name and logo of your cafe", 1], ["A manual you wrote", 2], ["Your private customer list", 3], ["A jingle's recorded music", 2], ["A new chemical process", 0]] } ],
  remember: ["4 forms", "Ideas are not copyrightable", "Audit your IP"],
  quiz: [
    { q: "To get a patent an invention must be:", a: ["Useful, novel and not obvious", "Cheap and red", "Popular only"], c: 0, why: "All three are needed." },
    { q: "A patent gives you:", a: ["The right to exclude others", "Guaranteed sales", "Automatic right to sell anything"], c: 0, why: "It lets you stop others." },
    { q: "Fair use may allow:", a: ["Limited use for teaching", "Selling copies", "Removing the owner's name for profit"], c: 0, why: "Also criticism, comment and news." }
  ]
},
{
  n: 13, stage: 4, icon: "up", title: "Preparing for and Evaluating the Challenges of Growth",
  one: "Growth is good only if you can manage it.",
  analogy: { title: "Like one home cook suddenly feeding a wedding",
    text: "The food that was great for four people goes wrong for four hundred, unless there are more trained hands and a system.",
    pairs: [["More guests", "More sales"], ["New helpers who need training", "Managerial capacity problem"], ["Picking the wrong helper", "Adverse selection"], ["Helper who cares less than you", "Moral hazard"]] },
  words: [
    { icon: "chart", term: "Economies of scale", simple: "Making more lowers cost per unit.", eg: "Buying rice in bulk." },
    { icon: "grid", term: "Economies of scope", simple: "Doing related things together saves effort.", eg: "One delivery van for two products." },
    { icon: "star", term: "Core strategy", simple: "Stick to what you do especially well.", eg: "A great bakery does not suddenly repair phones." },
    { icon: "flag", term: "Warning signs", simple: "Growing too fast shows up early.", eg: "Borrowing for routine bills, tired staff, complaints, falling quality." },
    { icon: "wallet", term: "Daily challenges", simple: "Cash flow, price stability, quality control, limited capital.", eg: "More orders need more cash before customers pay." }
  ],
  visuals: [
    { type: "life", title: "Life cycle: move the slider" },
    { type: "tiles", title: "6 reasons to grow", items: [["chart", "Scale", "Lower unit cost."], ["grid", "Scope", "Share efforts."], ["flag", "Leadership", "Be number one or two."], ["shield", "Power", "Influence and survival."], ["key", "Key customer", "Keep up with them."], ["people", "Talent", "Give people room to rise."]] }
  ],
  remember: ["5 life stages", "6 reasons", "People are the bottleneck"],
  quiz: [
    { q: "Which stage comes after early growth?", a: ["Continuous growth", "Introduction", "Decline"], c: 0, why: "Then maturity and possibly decline." },
    { q: "Moral hazard means new hires may:", a: ["Care less than owners", "Be too skilled", "Pay the rent"], c: 0, why: "They lack ownership incentive." },
    { q: "Decline is:", a: ["Avoidable with leadership and adapting", "Certain", "The first stage"], c: 0, why: "It is not inevitable." }
  ]
},
{
  n: 14, stage: 4, icon: "sprout", title: "Strategies for Firm Growth",
  one: "Grow by your own effort, or by joining with others.",
  analogy: { title: "Like making a garden bigger",
    text: "You can plant more seeds yourself, which is slow but fully yours. Or you can team up with the neighbour's garden.",
    pairs: [["Planting your own seeds", "Internal growth"], ["Combining two gardens", "Merger"], ["Buying the neighbour's plot", "Acquisition"], ["Letting others grow your seed for a fee", "Licensing"]] },
  words: [
    { icon: "sprout", term: "Organic growth", simple: "Growth using your own people and skills.", eg: "Adding a new flavour you developed." },
    { icon: "up", term: "Market penetration", simple: "Selling more of the same to the same market.", eg: "More adverts or more production." },
    { icon: "box", term: "Product line extension", simple: "New versions of what you sell.", eg: "Small, large and sugar-free." },
    { icon: "key", term: "Licensing", simple: "The owner lets another use its protected idea for payment.", eg: "A cartoon character on school bags." },
    { icon: "people", term: "Alliance and joint venture", simple: "Alliance: team up, no new company. Joint venture: create a shared one.", eg: "Two firms share research, or open a new shop together." }
  ],
  visuals: [
    { type: "compare", title: "Inside or outside?", left: ["Internal growth", ["Slow and steady", "You keep control", "Culture stays", "Hard to recover a failed investment"]], right: ["External growth", ["Faster reach", "New skills and brands", "Shared risk", "Culture clashes and more complexity"]] },
    { type: "flow", title: "Ways to enter another country", steps: [["Export", "Make at home, ship abroad."], ["Licensing", "A local firm makes it for royalties."], ["Franchising", "A local operator runs your method and brand."], ["Joint venture", "Own a business with a partner."], ["Turnkey project", "Build it, train staff, hand over."], ["Own subsidiary", "Set up your own operation there."]] }
  ],
  remember: ["Internal versus external", "Merger joins, acquisition buys", "6 ways abroad"],
  quiz: [
    { q: "One firm buying another outright is:", a: ["Acquisition", "Alliance", "Export"], c: 0, why: "A merger pools two firms into one." },
    { q: "A common reason new products fail:", a: ["They solve the wrong problem", "They are tested too much", "Customers love them"], c: 0, why: "Find the need first." },
    { q: "Organic growth is:", a: ["Internal growth", "Selling vegetables", "A merger"], c: 0, why: "It comes from inside." }
  ]
},
{
  n: 15, stage: 4, icon: "shop", title: "Franchising", soon: true,
  one: "Full notes are coming when the chapter is released. Here is the basic picture.",
  analogy: { title: "Like using a famous recipe and signboard",
    text: "The owner of a proven recipe lets you open your own outlet under the same name, if you follow the rules and pay.",
    pairs: [["Recipe owner", "Franchisor"], ["You, running an outlet", "Franchisee"], ["Same signboard and method", "Brand and system"]] },
  words: [ { icon: "shop", term: "Franchising", simple: "A franchisor lets a franchisee run outlets using its method and brand.", eg: "McDonald's outlets run by local operators." } ],
  visuals: [], remember: ["Franchisor owns the system", "Franchisee runs the outlet"],
  quiz: [ { q: "The person running the outlet is the:", a: ["Franchisee", "Franchisor", "Underwriter"], c: 0, why: "The franchisor owns the system." } ]
}
];
