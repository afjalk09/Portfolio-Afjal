import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Globe,
  Mail,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
  Star,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { CaseItem } from '../data/profile';
import { StackScene3D } from './StackScene3D';

interface LaptopScreenProps {
  activeCase: CaseItem;
  onOpenResume: () => void;
}

const TruthLensPreview: React.FC = () => {
  const [mode, setMode] = useState<'text' | 'image' | 'video'>('text');

  const samples = {
    text: {
      claim: '“Solar microgrids supplied 40% of rural Maharashtra peak load in 2025.”',
      source1: 'Google Fact Check API · 3 matching reports retrieved',
      source2: 'Tavily Search API · CEA Annual Grid Review 2025',
      models: 'Mistral AI synthesis · n8n webhook route',
      verdict: 'Needs Context',
      note: 'Share reached 40% only inside select off-grid clusters, not statewide peak load.',
    },
    image: {
      claim: 'Attached frame · Press conference banner image verification',
      source1: 'Qwen 3.5 Omni · OCR & visual manipulation scan',
      source2: 'Tavily Search API · Reverse headline provenance check',
      models: 'n8n workflow · Cross-source evidence ranking',
      verdict: 'Altered Overlay',
      note: 'Original broadcast frame from 2024 carries a different headline typography layer.',
    },
    video: {
      claim: 'Uploaded 42s clip · Spoken announcement transcript check',
      source1: 'ElevenLabs ASR · Audio transcript extracted cleanly',
      source2: 'Google Fact Check API · Official ministry bulletin lookup',
      models: 'Mistral AI · Timestamped claim decomposition',
      verdict: 'Verified Quote',
      note: 'Statement matches the archived release transcript from the published session.',
    },
  };

  const current = samples[mode];

  return (
    <div className="w-full h-full bg-[#19090d] text-[#f8efe8] flex flex-col font-sans select-none">
      {/* App top chrome — keep right edge quiet beneath punched ticket */}
      <div className="h-12 px-6 border-b border-[#f0d6c6]/15 flex items-center gap-5 shrink-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#e6b89c]" />
          <span className="font-bold tracking-tight text-sm text-white">TruthLens AI</span>
          <span className="text-xs text-[#e6b89c]/70 hidden sm:inline">Multi-Agent Fact Checking</span>
        </div>
        <div className="flex items-center gap-1 bg-[#2a1016] p-1 rounded shrink-0">
          {(['text', 'image', 'video'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1 text-xs font-semibold rounded capitalize transition-colors cursor-pointer ${
                mode === m
                  ? 'bg-[#f0d6c6] text-[#2b0a12]'
                  : 'text-[#f0d6c6]/75 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div className="flex-1 p-7 grid grid-cols-12 gap-6 min-h-0">
        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="bg-[#260e14] border border-[#f0d6c6]/15 rounded-md p-5">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#e6b89c]">
              Submitted Claim · {mode.toUpperCase()}
            </div>
            <p className="text-[20px] leading-snug font-semibold text-white mt-2.5">
              {current.claim}
            </p>
            <div className="mt-5 pt-4 border-t border-[#f0d6c6]/12 grid grid-cols-1 gap-2.5">
              <div className="flex items-center gap-2.5 text-xs text-[#f0d6c6]/90">
                <Search className="w-3.5 h-3.5 text-[#e6b89c] shrink-0" />
                <span>{current.source1}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#f0d6c6]/90">
                <Globe className="w-3.5 h-3.5 text-[#e6b89c] shrink-0" />
                <span>{current.source2}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#f0d6c6]/90">
                {mode === 'video' ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#e6b89c] shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#e6b89c] shrink-0" />
                )}
                <span>{current.models}</span>
              </div>
            </div>
          </div>

          {/* Pipeline flow bar */}
          <div className="grid grid-cols-4 gap-2 text-center">
            {['Ingest', 'Evidence APIs', 'n8n Agents', 'Verdict'].map((step, i) => (
              <div
                key={step}
                className="bg-[#2b1017] border border-[#f0d6c6]/15 rounded px-2 py-2.5"
              >
                <div className="text-[10px] font-semibold text-[#e6b89c] tabular-nums">
                  0{i + 1}
                </div>
                <div className="text-xs font-semibold text-white mt-0.5">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Verdict dossier — top padded to sit clear of right punched ticket */}
        <div className="col-span-5 bg-[#faf4ee] text-[#171112] rounded-md p-6 pt-14 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
              Verification Dossier
            </div>
            <h3 className="font-['Anton'] text-[31px] leading-tight tracking-tight mt-2 text-[#171112]">
              {current.verdict.toUpperCase()}
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#3a282b] mt-2.5 font-medium">
              {current.note}
            </p>
            <div className="mt-5 pt-4 border-t border-dotted border-[#171112]/25 space-y-2 text-xs text-[#2f2023]">
              <div className="flex justify-between gap-2">
                <span className="text-[#6b5256]">Pipeline</span>
                <span className="font-bold">Multi-Agent RAG</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6b5256]">Verification</span>
                <span className="font-bold">External API Cross-Check</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6b5256]">Media Input</span>
                <span className="font-bold capitalize">{mode} Supported</span>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-[#171112]/15 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#5d4649]">Frontend</span>
              <span className="font-bold">Next.js · Vercel</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5d4649]">Workflows</span>
              <span className="font-bold">n8n · Render</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5d4649]">Models</span>
              <span className="font-bold">Mistral · Qwen 3.5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HelpDeskPreview: React.FC = () => {
  const tickets = [
    {
      id: 'TK-1042',
      from: 'ops@northstar.co',
      subject: 'Invoice webhook returning 401 after rotation',
      priority: 'High',
      category: 'API Auth',
      summary: 'Customer rotated signing secret without updating webhook header configuration.',
      reply:
        'Hi team — please update the X-Signature secret in Settings > Webhooks and trigger a test event. I attached the rotation checklist from our knowledge base.',
    },
    {
      id: 'TK-1041',
      from: 'maya@fieldworks.in',
      subject: 'Export CSV truncating rows past 10k',
      priority: 'Medium',
      category: 'Reporting',
      summary: 'Async pagination limit hit on legacy export endpoint; streaming endpoint resolves it.',
      reply:
        'Hello Maya — switch to the streamed export button in Reports to download all rows without truncation. Let me know if the file arrives complete.',
    },
    {
      id: 'TK-1040',
      from: 'admin@civicdesk.org',
      subject: 'Add two new support agent seats',
      priority: 'Low',
      category: 'Billing',
      summary: 'Standard seat expansion request eligible for pro-rated monthly invoice.',
      reply:
        'Thanks for reaching out — two agent seats are ready to activate under Billing > Team Access once confirmed.',
    },
  ];
  const [selectedId, setSelectedId] = useState(tickets[0].id);
  const active = tickets.find((t) => t.id === selectedId) ?? tickets[0];

  return (
    <div className="w-full h-full bg-[#faf4ee] text-[#171112] flex flex-col font-sans select-none">
      <div className="h-12 px-6 bg-[#3a0a14] text-[#faf4ee] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-[#f0d6c6]" />
          <span className="font-bold text-sm">AI-Powered Help Desk</span>
          <span className="text-xs text-[#f0d6c6]/70">PostgreSQL · Prisma · Groq</span>
        </div>
        <span className="text-xs font-semibold text-[#f0d6c6] tabular-nums">
          Agent Console · 3 active
        </span>
      </div>

      <div className="flex-1 grid grid-cols-12 min-h-0">
        {/* Ticket queue */}
        <div className="col-span-5 border-r border-[#171112]/12 bg-[#f3e8dd] p-4 flex flex-col gap-2.5 overflow-hidden">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e2430] px-1">
            Incoming Email Queue
          </div>
          {tickets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                active.id === t.id
                  ? 'bg-white border-[#821f2d] shadow-sm'
                  : 'bg-[#faf4ee]/75 border-[#171112]/10 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#6e2430] tabular-nums">
                <span>{t.id}</span>
                <span>
                  {t.priority} · {t.category}
                </span>
              </div>
              <div className="font-bold text-[13.5px] leading-snug text-[#171112] mt-1">
                {t.subject}
              </div>
              <div className="text-xs text-[#5d4649] mt-1 truncate">{t.from}</div>
            </button>
          ))}
        </div>

        {/* Active ticket triage */}
        <div className="col-span-7 p-6 flex flex-col justify-between bg-[#faf4ee]">
          <div>
            <div className="flex items-center justify-between border-b border-[#171112]/12 pb-3">
              <div>
                <div className="text-xs font-semibold text-[#821f2d] tabular-nums">
                  {active.id} · {active.category} · Priority: {active.priority}
                </div>
                <h3 className="text-[19px] font-bold text-[#171112] mt-0.5 leading-snug">
                  {active.subject}
                </h3>
              </div>
            </div>

            <div className="mt-4 bg-white border border-[#171112]/10 rounded-md p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#821f2d]">
                Groq Conversation Summary
              </div>
              <p className="text-[13.5px] text-[#2b1e20] mt-1.5 leading-relaxed">
                {active.summary}
              </p>
            </div>

            <div className="mt-4 bg-[#f3e8dd] border border-[#821f2d]/20 rounded-md p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#3a0a14]">
                Drafted Knowledge-Base Reply
              </div>
              <p className="text-[13.5px] text-[#221618] mt-1.5 leading-relaxed">
                {active.reply}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#5d4649] pt-3 border-t border-[#171112]/12">
            <span>Stored via Prisma ORM in PostgreSQL</span>
            <span className="font-bold text-[#3a0a14]">Classified in 0.4s via Groq</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const MajdoorPreview: React.FC = () => {
  const [statuses, setStatuses] = useState<Record<string, 'pending' | 'accepted' | 'declined'>>({
    j1: 'pending',
    j2: 'accepted',
    j3: 'pending',
  });

  const jobs = [
    {
      id: 'j1',
      title: 'Residential Electrical Rewiring',
      worker: 'Ramesh K. · Electrician',
      area: 'Palghar · 2.4 km',
      pay: '₹1,400 / day',
      rating: '4.9',
    },
    {
      id: 'j2',
      title: 'Kitchen Tile & Plumbing Fit',
      worker: 'Suresh P. · Plumber',
      area: 'Boisar · 3.1 km',
      pay: '₹1,250 / day',
      rating: '4.8',
    },
    {
      id: 'j3',
      title: 'Exterior Painting Crew (2 days)',
      worker: 'Vikram D. · Painter',
      area: 'Virar · 4.8 km',
      pay: '₹1,100 / day',
      rating: '4.7',
    },
  ];

  return (
    <div className="w-full h-full bg-[#240a10] text-[#faf4ee] flex flex-col font-sans select-none">
      <div className="h-12 px-6 border-b border-[#f0d6c6]/15 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-4 h-4 text-[#f0d6c6]" />
          <span className="font-bold text-sm">MajdoorSaarthi</span>
          <span className="text-xs text-[#f0d6c6]/70">Local Job Marketplace</span>
        </div>
        <span className="text-xs font-semibold text-[#e6b89c]">React · Express · PostgreSQL</span>
      </div>

      <div className="flex-1 p-7 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-3 gap-4 border-b border-[#f0d6c6]/15 pb-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#e6b89c]">Flow</div>
            <div className="text-base font-bold mt-0.5">Skill + Proximity Match</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#e6b89c]">Offers</div>
            <div className="text-base font-bold mt-0.5">Accept / Decline Loop</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#e6b89c]">Ledger</div>
            <div className="text-base font-bold mt-0.5">Payments &amp; Ratings</div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3 justify-center">
          {jobs.map((job) => {
            const st = statuses[job.id];
            return (
              <div
                key={job.id}
                className="bg-[#faf4ee] text-[#171112] rounded-md px-5 py-3.5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[15px] truncate">{job.title}</div>
                  <div className="flex items-center gap-3 text-xs text-[#5d4649] mt-0.5">
                    <span>{job.worker}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {job.area}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#821f2d] tabular-nums">
                      <Star className="w-3 h-3 fill-current" />
                      {job.rating}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-bold text-sm tabular-nums text-[#3a0a14]">
                    {job.pay}
                  </span>
                  {st === 'pending' ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setStatuses((p) => ({ ...p, [job.id]: 'accepted' }))}
                        className="px-3 py-1.5 bg-[#3a0a14] text-white text-xs font-semibold rounded cursor-pointer hover:bg-[#821f2d] transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatuses((p) => ({ ...p, [job.id]: 'declined' }))}
                        className="px-2.5 py-1.5 border border-[#3a0a14]/30 text-[#3a0a14] text-xs font-semibold rounded cursor-pointer hover:bg-[#ead3c1]/50 transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setStatuses((p) => ({ ...p, [job.id]: 'pending' }))}
                      className={`px-3 py-1.5 text-xs font-bold rounded capitalize cursor-pointer ${
                        st === 'accepted'
                          ? 'bg-[#e6dfd6] text-[#285430]'
                          : 'bg-[#ead8d8] text-[#7a1d26]'
                      }`}
                    >
                      {st}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-xs text-[#f0d6c6]/75 flex justify-between">
          <span>Click Accept or Decline to test the live worker offer state.</span>
          <span className="tabular-nums">Node.js · Express · PostgreSQL</span>
        </div>
      </div>
    </div>
  );
};

const TripPlannerPreview: React.FC = () => {
  const [city, setCity] = useState<'Tokyo' | 'Jaipur'>('Tokyo');

  const plans = {
    Tokyo: {
      flight: 'BOM → HND · ANA / Air India options via AviationStack',
      hotel: 'Shinjuku Boutique Stay · top rated via Tavily Search',
      days: [
        'Day 01 · Arrival, Shibuya crossing & evening ramen alley',
        'Day 02 · Asakusa Senso-ji, Akihabara & Sumida riverwalk',
        'Day 03 · Meiji Shrine, Omotesando design stops & departure',
      ],
    },
    Jaipur: {
      flight: 'BOM → JAI · Direct morning departures via AviationStack',
      hotel: 'C-Scheme Heritage Haveli · curated via Tavily Search',
      days: [
        'Day 01 · City Palace, Jantar Mantar & old bazaar walk',
        'Day 02 · Amber Fort sunrise, Jal Mahal & rooftop dinner',
        'Day 03 · Albert Hall Museum, artisan crafts & return flight',
      ],
    },
  };

  const active = plans[city];

  return (
    <div className="w-full h-full bg-[#17090e] text-[#faf4ee] flex flex-col font-sans select-none">
      <div className="h-12 px-6 border-b border-[#f0d6c6]/15 flex items-center gap-5 shrink-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <Plane className="w-4 h-4 text-[#e6b89c]" />
          <span className="font-bold text-sm">AI Multi-Agent Trip Planner</span>
          <span className="text-xs text-[#e6b89c]/70 hidden sm:inline">LangGraph · TypedDict · Groq</span>
        </div>
        <div className="flex items-center gap-1 bg-[#2a1016] p-1 rounded shrink-0">
          {(['Tokyo', 'Jaipur'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-colors ${
                city === c ? 'bg-[#f0d6c6] text-[#2b0a12]' : 'text-[#f0d6c6]/75 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-7 flex flex-col gap-5 justify-between">
        {/* Agent state graph */}
        <div className="flex items-center justify-between gap-2 bg-[#250d13] border border-[#f0d6c6]/15 rounded-md p-4">
          {[
            { name: 'Router', sub: 'TypedDict state' },
            { name: 'Flight Agent', sub: 'AviationStack' },
            { name: 'Hotel Agent', sub: 'Tavily Search' },
            { name: 'Planner Agent', sub: 'Groq Synthesis' },
          ].map((node, i, arr) => (
            <React.Fragment key={node.name}>
              <div className="flex-1 bg-[#34121b] border border-[#f0d6c6]/20 rounded px-3 py-3 text-center">
                <div className="text-xs font-bold text-white">{node.name}</div>
                <div className="text-[10.5px] text-[#e6b89c] mt-0.5">{node.sub}</div>
              </div>
              {i < arr.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#e6b89c]/70 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Itinerary card */}
        <div className="flex-1 bg-[#faf4ee] text-[#171112] rounded-md p-6 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 border-r border-[#171112]/12 pr-5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
              Destination
            </div>
            <h3 className="font-['Anton'] text-[46px] leading-none mt-1 text-[#171112]">
              {city.toUpperCase()}
            </h3>
            <div className="mt-4 space-y-2 text-xs text-[#3b282c]">
              <div>
                <span className="font-bold text-[#171112]">Flights:</span> {active.flight}
              </div>
              <div>
                <span className="font-bold text-[#171112]">Stay:</span> {active.hotel}
              </div>
            </div>
          </div>
          <div className="col-span-7 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
              Generated Schedule
            </div>
            {active.days.map((d) => (
              <div
                key={d}
                className="text-[13.5px] font-semibold py-2 border-b border-dotted border-[#171112]/30 text-[#1d1416]"
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ResumeAnalyzerPreview: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => {
  const matches = [
    { role: 'AI Engineer (LLMs & RAG)', score: '96%', fit: 'LangChain, ChromaDB, Gemini, FastAPI' },
    { role: 'Full Stack Developer', score: '93%', fit: 'React, Next.js, TypeScript, Node.js, PostgreSQL' },
    { role: 'Backend / API Engineer', score: '89%', fit: 'Express.js, Prisma ORM, REST APIs, Docker' },
  ];

  return (
    <div className="w-full h-full bg-[#faf4ee] text-[#171112] flex flex-col font-sans select-none">
      <div className="h-12 px-6 bg-[#3a0a14] text-[#faf4ee] flex items-center gap-5 shrink-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <FileSearch className="w-4 h-4 text-[#f0d6c6]" />
          <span className="font-bold text-sm">AI Resume Analyzer &amp; Job Matcher</span>
          <span className="text-xs text-[#f0d6c6]/70 hidden sm:inline">Streamlit · Gemini · FAISS</span>
        </div>
        <button
          type="button"
          onClick={onOpenResume}
          className="px-3 py-1 bg-[#f0d6c6] text-[#3a0a14] text-xs font-bold rounded cursor-pointer hover:bg-white transition-colors shrink-0"
        >
          Open Full Resume
        </button>
      </div>

      <div className="flex-1 p-7 grid grid-cols-12 gap-6">
        <div className="col-span-5 bg-[#f2e6da] rounded-md p-5 flex flex-col justify-between border border-[#171112]/10">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
              Indexed Candidate Profile
            </div>
            <h3 className="font-['Anton'] text-[38px] leading-none mt-2 text-[#171112]">
              AFJAL KHAN
            </h3>
            <p className="text-xs text-[#4a3639] mt-2 leading-relaxed font-medium">
              B.Tech. Computer Engineering · SJCEM, University of Mumbai · CGPA 9.5/10 (2023–2027)
            </p>
            <div className="mt-4 pt-3 border-t border-[#171112]/15 text-xs space-y-1.5 text-[#2c1f21]">
              <div>
                <b>Vector Store:</b> FAISS similarity index
              </div>
              <div>
                <b>Extraction:</b> Gemini API structured parser
              </div>
              <div>
                <b>Interface:</b> Streamlit analytics dashboard
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="w-full py-2.5 bg-[#3a0a14] text-white text-xs font-bold rounded cursor-pointer hover:bg-[#821f2d] transition-colors"
          >
            Read Complete Resume Dossier
          </button>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
            FAISS Vector Similarity Matches
          </div>
          {matches.map((m) => (
            <div
              key={m.role}
              className="bg-white border border-[#171112]/12 rounded-md p-4"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-[15.5px] text-[#171112]">{m.role}</span>
                <span className="font-['Anton'] text-2xl text-[#821f2d] tabular-nums">
                  {m.score}
                </span>
              </div>
              <div className="text-xs text-[#5d4649] mt-1">{m.fit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const LaptopScreens: React.FC<LaptopScreenProps> = ({ activeCase, onOpenResume }) => {
  switch (activeCase.id) {
    case 'truthlens':
      return <TruthLensPreview />;
    case 'helpdesk':
      return <HelpDeskPreview />;
    case 'majdoor':
      return <MajdoorPreview />;
    case 'trip-planner':
      return <TripPlannerPreview />;
    case 'resume-analyzer':
      return <ResumeAnalyzerPreview onOpenResume={onOpenResume} />;
    case 'stack-3d':
      return <StackScene3D compact />;
    default:
      return <TruthLensPreview />;
  }
};
