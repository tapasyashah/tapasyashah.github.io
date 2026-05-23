export default function Home() {
  const CALENDLY = 'https://calendly.com/tapasyashah/free-consultation-call'

  return (
    <>
      {/* NAV */}
      <nav>
        <a href="#hero" className="nav-name">Tapasya Shah</a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="nav-cta">
              Book a call
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <div id="hero">
        <div className="hero-left">
          <p className="hero-label fade-up">Operations and AI Systems Consultant</p>
          <h1 className="hero-headline fade-up">
            Lead handoffs, ops workflows,<br />and AI where it pays.<br /><em>Built and shipped</em><br />in weeks, not quarters.
          </h1>
          <p className="hero-sub fade-up">
            I design and build the operational systems behind your sales, support, and internal ops. Inbound leads get worked in minutes, handoffs stop dropping, and AI gets wired into the steps where it actually saves hours.
          </p>
          <div className="hero-actions fade-up">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book a free 30-min call
            </a>
            <a href="#work" className="btn-secondary">See the work</a>
          </div>
        </div>
        <div className="hero-right fade-up">
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">Scispot</div>
              <div className="stat-label">Built full automation and marketing ops stack at a B2B SaaS startup</div>
            </div>
            <div className="stat">
              <div className="stat-num">Amex</div>
              <div className="stat-label">PMO and cross-functional operations at enterprise scale</div>
            </div>
            <div className="stat">
              <div className="stat-num">UW</div>
              <div className="stat-label">Science and Business, University of Waterloo</div>
            </div>
          </div>
          <p className="hero-bio">
            Startup speed and enterprise process rigor do not usually come from the same person. I have worked inside both, and that is what makes the systems I build actually last.
          </p>
        </div>
      </div>

      {/* TRUST BAR */}
      <div id="trust">
        <div className="trust-inner">
          <span className="trust-label">Background in</span>
          <div className="trust-divider"></div>
          <div className="trust-logos">
            <span className="trust-org">Scispot</span>
            <span className="trust-org">American Express</span>
            <span className="trust-org">Hoffmann-La Roche</span>
            <span className="trust-org">University of Waterloo</span>
            <span className="trust-org">Velocity Cornerstone</span>
          </div>
        </div>
      </div>

      {/* PAIN */}
      <div id="pain">
        <div className="section-wrap">
          <div className="section-label">Sound familiar?</div>
          <div className="pain-grid">
            <div className="pain-item">
              <div className="pain-num">01</div>
              <div className="pain-title">Your team is doing work your tools should be doing</div>
              <p className="pain-desc">Copying data between systems, chasing follow-ups, manually updating statuses. High-value people spending time on low-value admin because there is no system to do it for them.</p>
            </div>
            <div className="pain-item">
              <div className="pain-num">02</div>
              <div className="pain-title">Leads go quiet after the form submission</div>
              <p className="pain-desc">Someone filled out your demo request. It went into a shared inbox. Two days later a rep finally followed up. The prospect already picked a competitor. This is fixable.</p>
            </div>
            <div className="pain-item">
              <div className="pain-num">03</div>
              <div className="pain-title">No one knows what anything costs in time</div>
              <p className="pain-desc">Reporting takes three hours a week. Onboarding a new hire takes two full days of a senior person&apos;s time. Intake gets triaged by whoever happens to see it first. None of this needs to be manual.</p>
            </div>
            <div className="pain-item bottom-row">
              <div className="pain-num">04</div>
              <div className="pain-title">Handoffs are verbal agreements that get forgotten</div>
              <p className="pain-desc">Work gets passed between teams through Slack messages and meeting notes. Nobody knows what is done, what is blocked, or who owns what. Things fall through not because people are careless but because the system has no memory.</p>
            </div>
            <div className="pain-item bottom-row">
              <div className="pain-num">05</div>
              <div className="pain-title">You bought AI tools. Nothing actually changed.</div>
              <p className="pain-desc">Everyone has a ChatGPT account. Nobody has AI wired into the specific workflows where it would save real time. The tools are there. The integration into how the team actually works is not.</p>
            </div>
            <div className="pain-item bottom-row">
              <div className="pain-num">06</div>
              <div className="pain-title">The process that worked at five people is breaking at fifteen</div>
              <p className="pain-desc">You grew fast and the operations never caught up. Now everything feels slower than it should, coordination is expensive, and fixing it keeps getting deprioritized because it is not urgent until it is.</p>
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <div id="services">
        <div className="section-wrap">
          <div className="section-label">What I build</div>
          <div className="services-intro">
            <h2 className="services-heading">Three services. Each ends with a working system, not a deck.</h2>
            <p className="services-desc">
              Every engagement ends with a working system: documented, tested, and handed off with 30 days of support. You get something your team can actually run from day one.
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-number">01</div>
              <div className="service-name">Lead and CRM Automation</div>
              <p className="service-desc">From inbound form to qualified, followed-up, tracked lead. No manual steps, no leads going cold, no spreadsheet handoffs.</p>
              <div className="service-deliverable">You get</div>
              <p className="service-deliverable-text">A fully automated lead pipeline: form capture, CRM creation, AI enrichment, qualification routing, follow-up sequences, no-show recovery, and Slack alerts for your team. Tested and documented.</p>
              <div className="service-tags">
                <span className="tag">HubSpot / Airtable</span>
                <span className="tag">n8n / Make</span>
                <span className="tag">AI enrichment</span>
                <span className="tag">Follow-up sequences</span>
                <span className="tag">No-show recovery</span>
                <span className="tag">Slack alerts</span>
              </div>
            </div>
            <div className="service-card">
              <div className="service-number">02</div>
              <div className="service-name">Internal Operations Systems</div>
              <p className="service-desc">Intake, escalation, approvals, and coordination built into a system with clear ownership and no lost handoffs.</p>
              <div className="service-deliverable">You get</div>
              <p className="service-deliverable-text">A structured operational workflow: centralized intake with auto-routing, SLA tracking, escalation triggers, live status visibility, and automated reporting. Built around your actual team structure.</p>
              <div className="service-tags">
                <span className="tag">Intake and routing</span>
                <span className="tag">SLA tracking</span>
                <span className="tag">Escalation flows</span>
                <span className="tag">Approval chains</span>
                <span className="tag">Live dashboards</span>
                <span className="tag">Auto reporting</span>
              </div>
            </div>
            <div className="service-card">
              <div className="service-number">03</div>
              <div className="service-name">AI Workflow Integration</div>
              <p className="service-desc">AI applied to specific parts of your workflow where it reduces real work. Scoped to the steps where it saves the most hours, not bolted on as a feature.</p>
              <div className="service-deliverable">You get</div>
              <p className="service-deliverable-text">An AI layer wired into your existing workflow: ticket triage, meeting summaries, response drafting, enrichment, or internal query routing. Scoped to where it saves the most time.</p>
              <div className="service-tags">
                <span className="tag">Ticket triage</span>
                <span className="tag">AI summaries</span>
                <span className="tag">Response drafting</span>
                <span className="tag">Data enrichment</span>
                <span className="tag">Internal copilots</span>
                <span className="tag">Claude / OpenAI API</span>
              </div>
            </div>
          </div>
          <p className="pricing-note">Projects typically start at $3,500 CAD and are scoped and priced based on complexity before any work begins. No hourly billing. You know the number before you commit.</p>
        </div>
      </div>

      {/* CASE STUDIES */}
      <div id="work">
        <div className="section-wrap">
          <div className="section-label">Selected work</div>

          {/* Case 1 — named client, most credible */}
          <div className="case-study case-study--named">
            <div className="case-meta">
              <div className="case-header-row">
                <div className="case-index">01</div>
                <div className="case-client-type">Scispot, B2B SaaS, life sciences</div>
              </div>
              <div className="case-outcome">
                <strong>Outcome</strong>
                Inbound lead-to-first-contact time dropped from an average of 26 hours to under 4 minutes. No-show recovery rate improved by 40%. Zero additional headcount.
              </div>
              <h3 className="case-title">Demo pipeline automation for an inbound-led sales motion</h3>
              <div className="case-client-context">25-person company. Sales team of 3. No dedicated RevOps. Growing inbound volume with no system to handle it.</div>
              <div className="case-duration">Engagement length: 3 weeks</div>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="case-book-link">
                Similar problem? Book a call
              </a>
            </div>
            <div className="case-body">
              <div className="case-block">
                <div className="case-block-label">The situation</div>
                <p>The team was processing every inbound demo request manually. A form submission would land in a shared Gmail inbox, someone would copy the details into HubSpot when they had time, and follow-up after no-shows depended entirely on whether a rep remembered. At 20 to 30 inbound requests per week, leads were going cold before anyone reached them.</p>
              </div>
              <div className="case-block">
                <div className="case-block-label">What was broken</div>
                <ul>
                  <li>No automated handoff from form to CRM: manual every time</li>
                  <li>Lead qualification was inconsistent across reps</li>
                  <li>No-show recovery was whoever remembered to follow up</li>
                  <li>No real-time pipeline visibility for the team</li>
                  <li>Slack alerts for new leads were ad hoc and often missed</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">The system built</div>
                <ul>
                  <li>Form submission triggers immediate HubSpot record creation with AI-enriched lead summary</li>
                  <li>Qualification scoring routes leads to the right rep based on company size, role, and source</li>
                  <li>Confirmation and prep sequences fire automatically without rep input</li>
                  <li>No-show detection triggers a 3-touch recovery workflow over 5 days</li>
                  <li>Slack alert fires within 90 seconds of form submission with full lead context</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">Stack</div>
                <ul>
                  <li>n8n for workflow orchestration</li>
                  <li>HubSpot with automated property updates and deal stage tracking</li>
                  <li>OpenAI API for lead enrichment and summary generation</li>
                  <li>Slack for team alerts</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Case 2 — anonymised */}
          <div className="case-study">
            <div className="case-meta">
              <div className="case-header-row">
                <div className="case-index">02</div>
                <div className="case-client-type">Enterprise operations group, financial services</div>
              </div>
              <div className="case-outcome">
                <strong>Outcome</strong>
                Request-to-assignment time reduced from 2 to 3 days to under half a day. Leadership eliminated two standing status meetings per week. Escalations handled within defined SLAs for the first time.
              </div>
              <h3 className="case-title">Cross-functional intake and escalation system for an ops team at scale</h3>
              <div className="case-client-context">Multi-team function. Cross-functional dependencies. High stakeholder coordination overhead and no standard intake process.</div>
              <div className="case-duration">Engagement length: 4 weeks</div>
              <p className="case-anon-note">Client name withheld. References available on the first call.</p>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="case-book-link">
                Similar problem? Book a call
              </a>
            </div>
            <div className="case-body">
              <div className="case-block">
                <div className="case-block-label">The situation</div>
                <p>A multi-team operations group was receiving requests through email, Slack, and ad hoc conversations. There was no structured intake, no standard escalation path, and no single view of what was in progress versus blocked. Leadership ran two 45-minute status meetings per week just to get visibility. Escalations were decided based on who was most vocal, not most urgent.</p>
              </div>
              <div className="case-block">
                <div className="case-block-label">What was broken</div>
                <ul>
                  <li>Requests arrived through four channels with no triage or prioritization</li>
                  <li>Ownership assignment was informal and often contested</li>
                  <li>Escalation path did not exist: whoever was loudest got prioritized</li>
                  <li>Status reporting required manual compilation every week</li>
                  <li>Blockers had no structured path to resolution or visibility</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">The system built</div>
                <ul>
                  <li>Centralized intake form with auto-routing by request type and urgency tier</li>
                  <li>Ownership assignment on submission with SLA clock that starts immediately</li>
                  <li>Escalation workflow triggers automatically at 80% of SLA window, not on request</li>
                  <li>Live Airtable dashboard gives leadership real-time status without a meeting</li>
                  <li>Weekly digest auto-compiled and distributed to stakeholders every Monday at 9am</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">Stack</div>
                <ul>
                  <li>Airtable as operational database and tracking layer</li>
                  <li>n8n for routing, SLA logic, and escalation triggers</li>
                  <li>Slack for status alerts and escalation notifications</li>
                  <li>Google Workspace for digest generation and distribution</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Case 3 — anonymised */}
          <div className="case-study">
            <div className="case-meta">
              <div className="case-header-row">
                <div className="case-index">03</div>
                <div className="case-client-type">SaaS startup, seed stage</div>
              </div>
              <div className="case-outcome">
                <strong>Outcome</strong>
                Median first-response time dropped from 6 hours to under an hour. Triage and routing eliminated as a manual task. Common issue categories now fully handled without human touchpoints.
              </div>
              <h3 className="case-title">AI-assisted support triage and first-response drafting system</h3>
              <div className="case-client-context">Small support team of 2 handling growing inbound ticket volume. No dedicated support ops. Response times slipping as product grew.</div>
              <div className="case-duration">Engagement length: 2 weeks</div>
              <p className="case-anon-note">Client name withheld. References available on the first call.</p>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="case-book-link">
                Similar problem? Book a call
              </a>
            </div>
            <div className="case-body">
              <div className="case-block">
                <div className="case-block-label">The situation</div>
                <p>Two support reps were manually reading every inbound ticket, deciding how to categorize it, figuring out who should handle it, and writing a first response from scratch. With 60 to 80 tickets per week and two people, the math did not work. Response times were drifting, quality was inconsistent, and the team had no headroom to handle growth.</p>
              </div>
              <div className="case-block">
                <div className="case-block-label">What was broken</div>
                <ul>
                  <li>No automated classification: every ticket read manually before anything moved</li>
                  <li>Routing was whoever saw the ticket first, not structured assignment</li>
                  <li>First responses written from scratch: slow and inconsistent</li>
                  <li>High-priority tickets had no escalation trigger</li>
                  <li>Common issues had no automated path: same work done repeatedly</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">The system built</div>
                <ul>
                  <li>Inbound tickets classified automatically by category, priority, and sentiment on arrival</li>
                  <li>Routing assigns to the right rep based on classification and current workload</li>
                  <li>Claude API drafts a context-aware first response using ticket content and the resolution knowledge base</li>
                  <li>High-severity tickets trigger an immediate Slack escalation before a human even opens them</li>
                  <li>Top 5 issue categories resolved automatically without rep involvement</li>
                </ul>
              </div>
              <div className="case-block">
                <div className="case-block-label">Stack</div>
                <ul>
                  <li>Claude API for classification and response drafting</li>
                  <li>n8n for routing, escalation, and automation logic</li>
                  <li>Intercom as the ticketing surface</li>
                  <li>Notion as the resolution knowledge base the AI queries against</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* MID-PAGE CTA — appears immediately after case studies */}
      <div id="mid-cta">
        <div className="mid-cta-wrap">
          <p className="mid-cta-line">Those outcomes took 2 to 4 weeks. Tell me what yours would be.</p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book a free 30-min call
          </a>
        </div>
      </div>

      {/* ABOUT */}
      <div id="about">
        <div className="section-wrap">
          <div className="section-label">Background</div>
          <div className="about-grid">
            <div>
              <h2 className="about-heading">Why this background matters for your operations.</h2>
              <blockquote className="about-quote">
                The gap between people who know the tools and people who know the process is where most operational systems quietly fail.
              </blockquote>
              <div className="about-body">
                <p>I started building automation systems at Scispot, a B2B SaaS company, where I owned the full marketing and sales operations stack. That meant designing and implementing lead routing, CRM workflows, AI-assisted follow-ups, demo recovery, internal Slack alerts, and content automation, all while reporting directly on outcomes. By the end of that role, the inbound funnel ran without daily manual triage.</p>
                <p>At American Express, I worked inside a large PMO and cross-functional operations environment. Stakeholder coordination, process governance, escalation paths, and formal handoffs at enterprise scale. The kind of complexity that breaks if you do not build it right the first time.</p>
                <p>The combination is unusual. Startup speed meets enterprise process rigor. That is what makes the systems I build hold up past the first week.</p>
              </div>
            </div>
            <div>
              <ul className="credentials-list">
                <li className="credential-item">
                  <div>
                    <div className="credential-role">Automation and Marketing Ops</div>
                    <div className="credential-org">Scispot, B2B SaaS</div>
                  </div>
                  <span className="credential-type">Startup</span>
                </li>
                <li className="credential-item">
                  <div>
                    <div className="credential-role">PMO and Operations</div>
                    <div className="credential-org">American Express</div>
                  </div>
                  <span className="credential-type">Enterprise</span>
                </li>
                <li className="credential-item">
                  <div>
                    <div className="credential-role">Pharma Technical Analyst</div>
                    <div className="credential-org">Hoffmann-La Roche</div>
                  </div>
                  <span className="credential-type">Enterprise</span>
                </li>
                <li className="credential-item">
                  <div>
                    <div className="credential-role">Founder&apos;s Office</div>
                    <div className="credential-org">Schbang Media Services</div>
                  </div>
                  <span className="credential-type">Agency</span>
                </li>
                <li className="credential-item">
                  <div>
                    <div className="credential-role">Science and Business, Co-op</div>
                    <div className="credential-org">University of Waterloo</div>
                  </div>
                  <span className="credential-type">Academic</span>
                </li>
                <li className="credential-item">
                  <div>
                    <div className="credential-role">Velocity Cornerstone cohort</div>
                    <div className="credential-org">Waterloo Velocity, Finnav</div>
                  </div>
                  <span className="credential-type">Founder</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* PROCESS — moved before FAQ */}
      <div id="process">
        <div className="section-wrap">
          <div className="section-label">How it works</div>
          <div className="process-row">
            <h2 className="process-heading">Four phases. One working system.</h2>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-num">01</div>
                <div>
                  <div className="step-title">Operational audit (the first call)</div>
                  <p className="step-desc">We map the actual workflow, not the intended one. Where does work enter? Where does it stall? What is being done manually that a system should handle? This is a working session with a defined output: a clear picture of what is broken and why. The free 30-minute call is this conversation.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-num">02</div>
                <div>
                  <div className="step-title">System design and scope sign-off</div>
                  <p className="step-desc">I design the workflow system around the specific bottlenecks we identified. You see exactly what gets built, how it will work, and what it will cost before any implementation starts. No surprises mid-project.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-num">03</div>
                <div>
                  <div className="step-title">Build and test</div>
                  <p className="step-desc">The system is built, tested against realistic scenarios, and validated before handoff. This phase includes written documentation your team can reference, not a screen recording nobody will watch.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-num">04</div>
                <div>
                  <div className="step-title">Handoff and 30-day support</div>
                  <p className="step-desc">You receive a system that runs. If anything breaks or needs adjustment in the first 30 days, I fix it. That is included in the project price. The goal is a system that works in production, not just in demo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ — moved after Process */}
      <div id="faq">
        <div className="section-wrap">
          <div className="section-label">Common questions</div>
          <div className="faq-grid">
            <h2 className="faq-heading">Things people ask before reaching out.</h2>
            <div className="faq-list">
              <div className="faq-item">
                <div className="faq-q">How is this different from hiring a Zapier freelancer or a general VA?</div>
                <p className="faq-a">A Zapier freelancer connects two tools. That is one layer of the problem. What I build starts with understanding the operational bottleneck, designing the system around it, and then implementing across the full workflow: data routing, AI integration, escalation logic, documentation, and testing. The output is a system that keeps running, not a setup you have to maintain yourself.</p>
              </div>
              <div className="faq-item">
                <div className="faq-q">We are a small team. Are we too early for this?</div>
                <p className="faq-a">The best time to build the system is before a manual process costs you a customer or a hire. Most of the companies I work with are between 5 and 50 people: past the everyone-just-figures-it-out stage but not yet large enough to have a dedicated ops team. That is exactly where this work has the most leverage.</p>
              </div>
              <div className="faq-item">
                <div className="faq-q">What does &quot;30 days of support&quot; actually mean?</div>
                <p className="faq-a">It means that if anything breaks or needs adjustment in the first month after handoff, I fix it. No new scope, no new invoice. The system needs to actually work in production, not just in testing, and I stand behind that.</p>
              </div>
              <div className="faq-item">
                <div className="faq-q">How long does a typical project take?</div>
                <p className="faq-a">Most projects complete in 2 to 4 weeks depending on scope and how quickly we can align on requirements. The operational audit happens in week one. Design and build in weeks two and three. Testing and handoff in week four. For smaller scopes, it is faster.</p>
              </div>
              <div className="faq-item">
                <div className="faq-q">Do I need to know anything technical to work with you?</div>
                <p className="faq-a">No. You need to know your operations: where things are breaking and what a better outcome looks like. I handle the system design and implementation. You stay in the decisions that require your business context, and I handle the rest.</p>
              </div>
              <div className="faq-item">
                <div className="faq-q">What if I am not sure whether my problem is solvable this way?</div>
                <p className="faq-a">That is exactly what the first call is for. You describe the situation. I will tell you clearly whether an automated system would help, what it would take, and whether it is worth doing. If it is not the right fit, I will say so. The 30-minute call and the operational audit in week one are the same conversation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section id="contact">
        <div className="cta-inner">
          <p className="cta-label">Work with me</p>
          <h2 className="cta-heading">
            Tell me what is<br /><em>breaking.</em><br />I will tell you if<br />I can fix it.
          </h2>
          <p className="cta-sub">The first call is 30 minutes. You describe the operational situation. I tell you clearly whether a system can solve it and what that would look like. You leave knowing whether it is worth pursuing.</p>
          <p className="cta-note">Free to book. Honest if it is not the right fit.</p>
          <div className="cta-buttons">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary btn-primary--light">
              Book a free 30-min call
            </a>
            <a href="mailto:tapasyashah03@gmail.com" className="btn-secondary btn-secondary--light">
              Send an email instead
            </a>
          </div>
          <p className="cta-social-proof">Background: Scispot, American Express, Hoffmann-La Roche, University of Waterloo</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-name">Tapasya Shah</div>
        <div className="footer-links">
          <a href="mailto:tapasyashah03@gmail.com">tapasyashah03@gmail.com</a>
          <a href="https://linkedin.com/in/tapasyashah/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/tapasya_shah_" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://finnav.xyz" target="_blank" rel="noopener noreferrer">Finnav</a>
        </div>
      </footer>

      <script dangerouslySetInnerHTML={{ __html: `
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }
          });
        }, { threshold: 0.08 });

        document.querySelectorAll('.case-study, .pain-item, .service-card, .process-step, .faq-item, .credential-item').forEach(el => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(14px)';
          el.style.transition = 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
          observer.observe(el);
        });
      `}} />
    </>
  )
}
