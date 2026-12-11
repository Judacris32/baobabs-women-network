/**
 * Every piece of copy and data on the site lives here, so text can be
 * edited without touching components. Anything in [SQUARE BRACKETS] or
 * marked TODO is a placeholder. See README "Before launch".
 */

export const site = {
  name: "Baobabs Women Network",
  shortName: "Baobabs",
  domain: "baobabswomennetwork.com",
  url: "https://baobabswomennetwork.com",
  // TODO: confirm this inbox exists before launch.
  email: "hello@baobabswomennetwork.com",
  founded: "March 2021",
  foundedYear: 2021,
  city: "Lagos",
  country: "Nigeria",
  timezone: "Africa/Lagos",
  tagline: "Empowering women. Growing leaders. Creating impact.",
  description:
    "Baobabs Women Network empowers young African women through mentorship, knowledge sharing, professional development and meaningful connections.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Mentors", href: "/mentors" },
  { label: "Get involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Numbers: only figures the network has published                    */
/* ------------------------------------------------------------------ */
export const stats = [
  { value: 1110, suffix: "+", label: "Participants reached", caption: "Women who came along, joined in and kept coming back." },
  { value: 600, suffix: "+", label: "Girls mentored", caption: "Every one of them guided by someone who has walked the road." },
  { value: 2021, suffix: "", label: "Growing since", caption: "We started in March 2021 and have kept growing one cohort at a time.", plain: true },
  { value: 7, suffix: "+", label: "Fields represented", caption: "Tech, business, finance, media, the arts, academia and more." },
] as const;

/* ------------------------------------------------------------------ */
/* Story & identity                                                    */
/* ------------------------------------------------------------------ */
export const story = {
  intro:
    "Baobabs Women Network began in March 2021 with one goal in mind. We want young African women to grow through mentorship, shared knowledge, professional development and real friendships.",
  body: [
    "We bring together women from very different fields who all believe the same thing. Nobody should have to build a career, a business or a life of purpose on her own.",
    "Our mentors have walked the road before. They are engineers, founders, bankers, broadcasters, academics and creatives, and they give their time so the next generation can move faster, avoid a few wrong turns and grow in confidence.",
    "It started with a handful of conversations. Today it is cohorts, sessions and a community of women who keep showing up for one another long after a programme ends.",
  ],
  quote:
    "Like the baobab tree, we are laying strong roots today so that generations of women can thrive tomorrow.",
};

export const mission =
  "To give young African women the knowledge, mentorship, networks and opportunities they need to build successful careers, strong businesses and meaningful lives.";

export const vision =
  "We see a generation of confident, skilled African women who lead with purpose, create opportunities for others and leave a lasting mark on their communities and industries.";

export const values = [
  {
    title: "Strength",
    copy: "The baobab stores water to survive the dry season. We help women build the skills and inner strength to keep going when life gets hard.",
  },
  {
    title: "Resilience",
    copy: "Baobabs live for centuries. We care about careers that last, built on good habits, solid skills and relationships that hold up over time.",
  },
  {
    title: "Community",
    copy: "In many villages, people gather under the baobab. Our network is that meeting place, a room where women lift each other up.",
  },
  {
    title: "Growth",
    copy: "Every giant baobab started as a tiny seed. We meet women exactly where they are and help them grow into the women they want to become.",
  },
] as const;

export const fields = [
  "Technology",
  "Business",
  "Academia",
  "Arts",
  "Media",
  "Finance",
  "Entrepreneurship",
] as const;

export const approach = [
  {
    title: "Led by women who've done it",
    copy: "Our mentors do the work every day. They tell you honestly what worked for them and what didn't.",
  },
  {
    title: "Practical over theoretical",
    copy: "Sessions are about real skills and real decisions, like your CV, your next interview, your first pitch or your next career move.",
  },
  {
    title: "Matched with care",
    copy: "We ask about your interests and goals so we can pair you with the right mentors and the right cohort.",
  },
  {
    title: "Community that stays",
    copy: "A cohort comes to an end, but the friendships stay. Our alumni keep supporting each other, and many come back to mentor.",
  },
] as const;

export const journey = [
  {
    when: "March 2021",
    title: "The first seed",
    copy: "Baobabs Women Network is born from a simple idea. Put young women in the same room as women who have already walked the road.",
  },
  {
    when: "Early sessions",
    title: "Mentorship takes root",
    copy: "Our first sessions bring together women from tech, finance, media, business and academia to share honest, practical advice.",
  },
  {
    when: "Cohorts",
    title: "Structured cohorts",
    copy: "Sessions grow into cohorts, so mentees learn alongside their peers and build friendships that last well beyond one conversation.",
  },
  {
    when: "Cohort 04",
    title: "Baobab Digital Futures",
    copy: "Our digital skills cohort pairs young women with mentors in tech, project management, finance and career growth.",
  },
  {
    when: "Today",
    title: "1,110+ women reached",
    copy: "We have now reached more than 1,110 participants and mentored over 600 girls across Nigeria and beyond.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* What we focus on                                                    */
/* ------------------------------------------------------------------ */
export const focusAreas = [
  {
    key: "mentorship",
    title: "Mentorship",
    short: "Someone who has been there, just one conversation away.",
    long: "One on one and group mentoring with women who have built careers and businesses in your field. Bring the questions you can't ask anywhere else.",
  },
  {
    key: "career",
    title: "Career development",
    short: "Real help with interviews, pay rises and fresh starts.",
    long: "Get your CV and LinkedIn reviewed, prepare for interviews, learn to ask for what you're worth and plan your next move with people who hire and lead.",
  },
  {
    key: "leadership",
    title: "Leadership",
    short: "The confidence to walk into any room and lead.",
    long: "Find your voice, lead teams and projects, and take your seat at the decision table without second guessing yourself.",
  },
  {
    key: "entrepreneurship",
    title: "Entrepreneurship",
    short: "From a small idea to your very first customer.",
    long: "Learn from founders who have failed, changed course and tried again. They'll show you how to test an idea, find customers, manage money and grow steadily.",
  },
  {
    key: "technology",
    title: "Technology",
    short: "Skills that open doors, explained without the jargon.",
    long: "Whatever your background, you'll get a real look at tech careers in software, data, product, project management and developer relations.",
  },
  {
    key: "personal",
    title: "Personal development",
    short: "The quiet work that sits behind every big win.",
    long: "Build confidence, focus and wellbeing, along with the everyday habits that keep your ambition going without burning you out.",
  },
  {
    key: "networking",
    title: "Networking",
    short: "Friendships that last long after the event.",
    long: "Meet peers, mentors and partners from many industries. One good introduction at the right time can change your whole journey.",
  },
  {
    key: "knowledge",
    title: "Knowledge sharing",
    short: "Everything we know, shared freely.",
    long: "Open conversations, masterclasses and resources from women who believe knowledge grows when you give it away.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Programme spotlight: details from the Cohort 04 programme           */
/* ------------------------------------------------------------------ */
export const digitalFutures = {
  name: "Baobab Digital Futures",
  cohort: "Cohort 04",
  pitch: "Build the skills. Meet the experts. Shape your future.",
  intro:
    "A digital skills cohort for young women who want a confident start in technology, business and the modern workplace, guided by mentors who work in these fields every day.",
  gains: [
    "Industry-led mentorship",
    "Practical career insights",
    "Digital and professional skills",
    "Career guidance",
    "Technology career exposure",
    "Networking opportunities",
    "Financial literacy",
  ],
  whoCanApply:
    "Young women passionate about technology, business, innovation and professional growth.",
  mentors: [
    { image: "/mentors/chioma-ifeanyi-eze.jpg" as string | null, name: "Chioma Ifeanyi Eze", role: "Accountant", topics: "Finance, financial literacy and career growth" },
    { image: "/mentors/sandra-nwosu.jpg", name: "Sandra Stephanie Nwosu", role: "IT Project Manager", topics: "Technology, project management and career development" },
    // No name card image yet, so this mentor is not shown on the site. Add an image to show her.
    { image: null, name: "Ire Aderinokun", role: "Software Engineer", topics: "Software engineering, digital skills and tech careers" },
  ],
};

export const steps = [
  {
    title: "Apply",
    copy: "Tell us who you are, where you are now and where you want to go. It only takes a few minutes.",
  },
  {
    title: "We read every application",
    copy: "Someone on our team reads every application personally, so please give us up to two weeks to reply.",
  },
  {
    title: "Get matched",
    copy: "We pair you with mentors and a cohort that suit your field and your goals.",
  },
  {
    title: "Learn and build",
    copy: "Join sessions, ask questions, practise new skills and grow with your peers.",
  },
  {
    title: "Pay it forward",
    copy: "Stay in the community, open doors for the women coming after you, and maybe become a mentor one day.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Mentors                                                             */
/* ------------------------------------------------------------------ */
/**
 * MENTORS: how to add a new mentor
 * 1. Save her name card image in /public/mentors (e.g. "jane-doe.jpg").
 *    Cards look best at the same shape as the others, about 866 x 897 px.
 * 2. Add one line below with the image path, her name and her title.
 *    The name and title are not shown on the page (they are already on the
 *    card image). They are used as the image description for screen readers
 *    and search engines.
 * The order here is the order on the homepage slider and the Mentors page.
 */
export type Mentor = { image: string; name: string; title: string };

export const mentors: Mentor[] = [
  { image: "/mentors/odunayo-eweniyi.jpg", name: "Odunayo Eweniyi", title: "Fintech Executive & Investor" },
  { image: "/mentors/sandra-nwosu.jpg", name: "Sandra Stephanie Nwosu", title: "IT Project Manager" },
  { image: "/mentors/rosemary-ohenlen.jpg", name: "Rosemary Rashidatu Ohenlen", title: "Data Analyst" },
  { image: "/mentors/rosemary-kitinang-ndo.jpg", name: "Rosemary Kitinang Ndo", title: "Digital Technology Project Management" },
  { image: "/mentors/tinuola-odeyemi.jpg", name: "Tinuola Odeyemi", title: "Data Analyst" },
  { image: "/mentors/chioma-ifeanyi-eze.jpg", name: "Chioma Ifeanyi Eze", title: "Accountant" },
  { image: "/mentors/yemi-keri.jpg", name: "Yemi Keri", title: "Angel Investor & Executive" },
  { image: "/mentors/peace-itimi.jpg", name: "Peace Itimi", title: "Product Marketer & Storyteller" },
  { image: "/mentors/fara-ashiru-jituboh.jpg", name: "Fara Ashiru Jituboh", title: "CEO & CTO at Okra" },
  { image: "/mentors/omolara-adejuwon.jpg", name: "Omolara Adejuwon", title: "Engineering Lead & Mobile Specialist" },
  { image: "/mentors/ada-nduka-oyom.jpg", name: "Ada Nduka Oyom", title: "Developer Relations Specialist" },
  { image: "/mentors/adora-nwodo.jpg", name: "Adora Nwodo", title: "Software Engineer & Founder" },
];

export const mentorTypes = [
  { title: "Professors & academics", copy: "Teachers who still light up at a good question and bring depth to every session." },
  { title: "Business leaders", copy: "Executives who once sat where you are and will tell you honestly what moves a career forward." },
  { title: "Tech founders & professionals", copy: "Builders and engineers who show you that tech is a door wide open for you too." },
  { title: "Entrepreneurs", copy: "Founders who have failed, changed course and tried again, and who happily share the messy parts." },
  { title: "Industry experts", copy: "Specialists who pass on the shortcuts they wish someone had shown them years ago." },
  { title: "Creatives", copy: "Artists and designers who prove a creative life can also be stable and rewarding." },
  { title: "Media personalities", copy: "Familiar voices from radio and TV who teach you to speak up and own the moment." },
  { title: "Finance & investment professionals", copy: "Bankers and investors who make money matters simple and easy to follow." },
] as const;

export const mentorAsk = [
  { title: "Share what you know", copy: "Speak honestly about your journey, your field and the lessons that took you longest to learn." },
  { title: "Guide a mentee", copy: "Answer questions, look over a CV or a pitch, and help a young woman find her next step." },
  { title: "Show up for a cohort", copy: "Join sessions with a group of mentees and help them see what is possible in your industry." },
] as const;

/* ------------------------------------------------------------------ */
/* Partners: category labels are shown with the logos                  */
/* ------------------------------------------------------------------ */
export const partnerGroups = [
  {
    title: "Finance & development",
    copy: "Institutions that put real money and support behind women's economic growth.",
    logos: [
      { image: "baobabMfb", label: "Financial services" },
      { image: "sterling", label: "Banking" },
      { image: "dangote", label: "Philanthropy & development" },
      { image: "boi", label: "Development finance" },
    ],
  },
  {
    title: "Media & broadcast",
    copy: "Platforms that help share our story, and our mentees' stories, with many more people.",
    logos: [
      { image: "pod", label: "Podcast & digital media" },
      { image: "ait", label: "Broadcast television" },
      { image: "radioNigeria", label: "Broadcast radio" },
      { image: "communityRadio", label: "Community radio" },
    ],
  },
] as const;

export const waysToHelp = [
  {
    title: "Mentor a cohort",
    copy: "Give a few hours of your experience to women who are where you once stood. Your story could be the one that changes their direction.",
    cta: "Offer to mentor",
    subject: "I'd like to mentor",
  },
  {
    title: "Sponsor a programme",
    copy: "Fund a cohort, a masterclass series or the tools mentees need to learn. Your support turns a waiting list into a full class.",
    cta: "Talk sponsorship",
    subject: "Sponsoring a programme",
  },
  {
    title: "Host or co-brand an event",
    copy: "Open your space, your team or your brand to a Baobabs session. We bring the women and you bring the room.",
    cta: "Plan an event",
    subject: "Hosting or co-branding an event",
  },
  {
    title: "Lend your platform",
    copy: "Media partners help us tell the stories of the women we serve and reach the next young woman who needs us.",
    cta: "Become a media partner",
    subject: "Media partnership",
  },
  {
    title: "Refer a young woman",
    copy: "Do you know someone who would thrive with a mentor? Send her our way. A friend's recommendation is often how women find us.",
    cta: "Share the application",
    subject: "",
    href: "/join",
  },
  {
    title: "Spread the word",
    copy: "Tell your friends, colleagues and family about the network. Every conversation puts a mentor or an opportunity in front of someone new.",
    cta: "Share by email",
    subject: "",
    href: "mailto:?subject=A%20network%20you%20should%20know%20about&body=Have%20a%20look%20at%20Baobabs%20Women%20Network%3A%20https%3A%2F%2Fbaobabswomennetwork.com",
  },
] as const;

/* ------------------------------------------------------------------ */
/* FAQ: answers only use what the network already says publicly        */
/* ------------------------------------------------------------------ */
export const faqs = [
  {
    q: "Who can join Baobabs Women Network?",
    a: "Young African women who are serious about growing in technology, business, innovation, finance, the arts, media or academia. You don't need to have it all figured out. Come as you are and tell us where you want to go.",
  },
  {
    q: "Do I need experience in my field?",
    a: "Not at all. Many of our mentees are students or just starting their careers. What matters most is curiosity and a willingness to show up.",
  },
  {
    q: "How are mentees matched with mentors?",
    a: "When you apply, we ask about your interests and goals. We use your answers to pair you with mentors and a cohort that suit where you're headed.",
  },
  {
    q: "How long until I hear back?",
    a: "Someone on our team reads every application personally, so please give us up to two weeks to get back to you.",
  },
  {
    q: "I'm an experienced professional. Can I mentor?",
    a: "Yes, we would love that. We are always looking for women who want to support the next cohort. Send us a note from the Get involved page and we'll be in touch.",
  },
  {
    q: "How can my organisation partner with you?",
    a: "Organisations work with us by mentoring cohorts, sponsoring programmes, hosting events and sharing their media platforms. Email us and tell us what you have in mind.",
  },
] as const;

export const contactTopics = [
  { title: "Joining the network", copy: "Questions about applying, cohorts or what to expect." },
  { title: "Mentoring", copy: "You would like to give your time and experience." },
  { title: "Partnerships & sponsorship", copy: "Your organisation would like to support a cohort or an event." },
  { title: "Media & speaking", copy: "Interviews, features, panels and stories." },
] as const;

/* ------------------------------------------------------------------ */
/* Hero image descriptions (alt text) and focal points.                */
/* Update the alt text if you use a different photo for a slot.        */
/* ------------------------------------------------------------------ */
export const heroImages = {
  home: [
    { alt: "A mentor in a plum blazer talking with a young woman over coffee by a sunset window", position: "50% 35%" },
    { alt: "A facilitator leading a cohort of young women around a table with laptops and sticky notes", position: "55% 35%" },
    { alt: "Women laughing together at a rooftop networking evening under string lights", position: "40% 35%" },
    { alt: "A confident young woman in a mustard blazer walking through a city plaza at golden hour", position: "72% 30%" },
  ],
  about: { alt: "Women of different generations sharing stories in a circle under a baobab tree at golden hour", position: "50% 45%" },
  programmes: { alt: "A young woman presenting ideas at a board of sticky notes to her cohort", position: "35% 35%" },
  mentors: { alt: "A mentor in glasses and a plum scarf guiding a young woman beside a laptop", position: "45% 30%" },
  getInvolved: { alt: "Two women shaking hands across a meeting table as colleagues smile", position: "52% 35%" },
  contact: { alt: "A smiling woman on a phone call at her desk with a laptop and a plum mug", position: "45% 30%" },
  join: { alt: "A smiling woman in a plum blouse at her laptop, ready to take the next step", position: "45% 30%" },
  notFound: { alt: "A woman looking thoughtfully toward a map pin at the end of a dotted path", position: "30% 35%" },
} as const;

/* ------------------------------------------------------------------ */
/* Programmes page                                                     */
/* Proposed programme content. Confirm formats and details with the    */
/* Baobabs team before launch (see README).                            */
/* ------------------------------------------------------------------ */
export const programmePillars = [
  {
    title: "Learn",
    copy: "Practical skills you can use straight away, taught by women who use them at work every day.",
  },
  {
    title: "Connect",
    copy: "Mentors who believe in you, peers who cheer you on and a network that keeps opening doors.",
  },
  {
    title: "Lead",
    copy: "The confidence to speak up, take on bigger roles and lift other women as you rise.",
  },
] as const;

export const programmes = [
  {
    key: "cohorts",
    tag: "Flagship",
    title: "Mentorship Cohorts",
    who: "For young women ready to grow in their career or studies",
    copy: "Our main programme. You join a small group of women and are paired with mentors from your field. Together you set goals, meet regularly and work through the real questions that come up as you grow.",
    highlights: ["Matched with mentors in your field", "Regular group sessions and check ins", "A personal growth plan you keep"],
    format: "Cohort based, online and in person",
  },
  {
    key: "digital",
    tag: "Digital skills",
    title: "Baobab Digital Futures",
    who: "For young women curious about tech and the modern workplace",
    copy: "A digital skills cohort that opens the door to technology careers. Mentees learn from women working in software, project management and finance, and leave with skills employers are looking for.",
    highlights: ["Technology career exposure", "Digital and professional skills", "Financial literacy and career guidance"],
    format: "Cohort based",
  },
  {
    key: "masterclasses",
    tag: "Open sessions",
    title: "Masterclasses & Workshops",
    who: "For anyone in the network who wants a quick, practical boost",
    copy: "Focused sessions led by industry experts on the skills that make a difference. Come for one topic or join every session in the series.",
    highlights: ["CV, LinkedIn and interview preparation", "Personal finance and money confidence", "Public speaking and personal branding"],
    format: "Single sessions throughout the year",
  },
  {
    key: "leadership",
    tag: "Leadership",
    title: "Leadership Circle",
    who: "For women stepping into their first leadership roles",
    copy: "A space to talk honestly about leading people, making hard decisions and handling pressure. Small circles, guided by women who lead teams and organisations.",
    highlights: ["Peer circles with experienced leaders", "Managing people and projects", "Finding your leadership voice"],
    format: "Small group circles",
  },
  {
    key: "founders",
    tag: "Entrepreneurship",
    title: "Founders' Lab",
    who: "For women with a business idea or a young business",
    copy: "Turn an idea into something real. Founders who have done it share how to test an idea, find your first customers, manage money and tell your story to partners and investors.",
    highlights: ["Testing and shaping your idea", "Finding and keeping customers", "Pitching with confidence"],
    format: "Workshops and founder clinics",
  },
  {
    key: "community",
    tag: "Community",
    title: "Meetups & Networking",
    who: "For every member, mentor and friend of the network",
    copy: "Panels, meetups and online hangouts where women share stories, swap opportunities and build friendships that last well beyond a cohort.",
    highlights: ["Panels with inspiring women", "Opportunities shared in the community", "Friendships across industries"],
    format: "Events online and in person",
  },
] as const;

export const audiences = [
  { title: "Students & graduates", copy: "You are still studying or just finished and want a clear picture of where you could go next." },
  { title: "Early career women", copy: "You have started working and want guidance on growing faster and making smart moves." },
  { title: "Career switchers", copy: "You are ready for a change and want help moving into tech, business or a new field." },
  { title: "Aspiring founders", copy: "You have an idea or a small business and want to learn from women who have built one." },
  { title: "Women returning to work", copy: "You have taken a break and want support, confidence and fresh skills to step back in." },
] as const;

export const cohortJourney = [
  { title: "Welcome and orientation", copy: "Meet your cohort, your mentors and the team, and get to know how the programme works." },
  { title: "Set your goals", copy: "Work with your mentor to write a simple growth plan for the next season of your life." },
  { title: "Learn and practise", copy: "Join sessions and masterclasses, try new skills and bring your questions every time." },
  { title: "Build something real", copy: "Put it into practice with a project, a stronger CV, a portfolio or a business pitch." },
  { title: "Celebrate and stay", copy: "Finish strong, celebrate together and join our alumni community for life." },
] as const;

export const outcomes = [
  { title: "A personal growth plan", copy: "Clear goals and next steps that you set with your mentor." },
  { title: "A stronger CV and profile", copy: "A CV and LinkedIn profile that tell your story with confidence." },
  { title: "A mentor in your corner", copy: "Someone experienced who knows your goals and wants you to win." },
  { title: "A circle of peers", copy: "Women at your stage who share ideas, opportunities and encouragement." },
  { title: "Practical, job ready skills", copy: "Digital, professional and money skills you can use straight away." },
  { title: "Confidence to lead", copy: "The courage to speak up, apply for the role and take your seat at the table." },
] as const;

export const programmeFaqs = [
  {
    q: "Which programme should I start with?",
    a: "If you are not sure, apply to join the network and tell us about your goals. We will point you to the programme that fits you best, and many women start with a masterclass before joining a cohort.",
  },
  {
    q: "Can I join more than one programme?",
    a: "Yes. Programmes are designed to work together. You can attend masterclasses and community events while you are part of a cohort.",
  },
  {
    q: "Are sessions online or in person?",
    a: "We run a mix of both so women can take part wherever they are. The details for each cohort are shared before it starts.",
  },
  {
    q: "How much time will I need?",
    a: "Plan for regular sessions plus a little practice in between. We share the full schedule before your cohort begins so you can plan around school or work.",
  },
  {
    q: "What happens when my cohort ends?",
    a: "You become part of our alumni community. You can keep attending events, stay in touch with your mentors and peers, and later give back as a mentor yourself.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Get involved page                                                   */
/* Proposed partnership content. Confirm with the Baobabs team.        */
/* ------------------------------------------------------------------ */
export const partnershipTiers = [
  {
    title: "Community Partner",
    who: "For individuals and small businesses",
    copy: "Support the everyday running of the network and help more young women find us.",
    gives: ["Recognition on our partners page", "Invitations to community events", "Updates on the women you help reach"],
    featured: false,
  },
  {
    title: "Cohort Sponsor",
    who: "For companies and foundations",
    copy: "Back a full cohort and help a group of young women grow from application to alumni.",
    gives: ["Your name linked to a cohort", "Speaking and mentoring slots for your team", "A story of the impact your support made"],
    featured: true,
  },
  {
    title: "Programme Champion",
    who: "For organisations with a focus area",
    copy: "Support a programme that matches your mission, such as Digital Futures or the Founders' Lab.",
    gives: ["Co-branded masterclasses or workshops", "Access to emerging talent", "Recognition across the programme"],
    featured: false,
  },
  {
    title: "Media Partner",
    who: "For broadcasters, podcasts and publishers",
    copy: "Help us tell the stories of the women we serve and reach the next girl who needs a mentor.",
    gives: ["Interviews and features with our mentors", "Shared campaigns and content", "Recognition at our events"],
    featured: false,
  },
] as const;

export const volunteerRoles = [
  { title: "Mentor", copy: "Guide a mentee or a small group through a cohort and share what you have learned." },
  { title: "Workshop facilitator", copy: "Lead a masterclass on a skill you know well, from interviews to investing." },
  { title: "Event volunteer", copy: "Help us welcome women, run sessions smoothly and make every event feel warm." },
  { title: "Content & design", copy: "Write, design, film or edit stories that show the impact of the network." },
  { title: "Campus ambassador", copy: "Share opportunities with young women at your school or university." },
  { title: "Skills volunteer", copy: "Lend professional skills like legal, finance or tech support behind the scenes." },
] as const;

export const partnerProcess = [
  { title: "Say hello", copy: "Send us an email and tell us a little about you or your organisation." },
  { title: "Get to know each other", copy: "We set up a friendly call to understand your goals and share ours." },
  { title: "Shape it together", copy: "We agree what the partnership looks like and how we will work side by side." },
  { title: "Launch", copy: "Your support goes live, whether that is a cohort, an event or a mentoring team." },
  { title: "Share the impact", copy: "We keep you updated with stories and results from the women you helped." },
] as const;

export const supportMakes = [
  { title: "Mentorship that reaches more women", copy: "More cohorts, more mentors and shorter waiting lists." },
  { title: "Learning tools and data", copy: "Devices, data and resources for mentees who need them to take part." },
  { title: "Masterclasses with experts", copy: "Practical sessions on the skills that open doors." },
  { title: "Spaces to gather", copy: "Venues and events where women meet, learn and connect in person." },
] as const;

export const partnerFaqs = [
  {
    q: "Can individuals partner with you, or only organisations?",
    a: "Both. Individuals mentor, volunteer and support as Community Partners, while companies and foundations often sponsor cohorts or programmes.",
  },
  {
    q: "Can we support a specific programme?",
    a: "Yes. Many partners choose a programme that matches their mission, like Baobab Digital Futures or the Founders' Lab. Tell us what matters to you and we will find the right fit.",
  },
  {
    q: "Do you offer volunteering for company teams?",
    a: "We do. Your team can mentor, run a masterclass or speak on a panel. It is a meaningful way for staff to give back.",
  },
  {
    q: "How will our support be recognised?",
    a: "We agree recognition together. It can include your logo on our website, mentions at our sessions and stories we share about our work.",
  },
  {
    q: "How do we get started?",
    a: "Send us an email using any button on this page. We will reply to arrange a short call and take it from there.",
  },
] as const;
