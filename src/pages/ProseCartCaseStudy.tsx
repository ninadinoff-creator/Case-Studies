const imgImage122 = "https://www.figma.com/api/mcp/asset/1231a749-9ba3-45f7-aea5-9365fa8e9975";
const imgImage117 = "https://www.figma.com/api/mcp/asset/3e27413b-e1a3-4a68-8560-1b59e7ab9e3c";
const imgImage124 = "https://www.figma.com/api/mcp/asset/4055f418-7626-4f09-a393-846704be741f";
const imgImage125 = "https://www.figma.com/api/mcp/asset/c9382fbe-89e9-4e61-b6d6-c486f5b86777";
const imgImage126 = "https://www.figma.com/api/mcp/asset/1ad25228-b53d-4918-a8ca-121d49615dd0";
const imgImage127 = "https://www.figma.com/api/mcp/asset/7b1e0787-57a2-4573-8178-e2e7af3d4185";
const imgImage128 = "https://www.figma.com/api/mcp/asset/297c6082-d3b9-443c-a730-cf03554e27f3";
const imgImage129 = "https://www.figma.com/api/mcp/asset/569c0be0-6d0f-448e-b734-4f149879508a";
const imgProseCartDemo1 = "https://www.figma.com/api/mcp/asset/0f2e8a65-dc9a-4333-98af-88559d4dcb36";

/* ------------------------------------------------------------------ */
/*  Reusable tiny components                                          */
/* ------------------------------------------------------------------ */

function IPhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[375px] rounded-[50px] border-[12px] border-[#2a2a2a] bg-black shadow-[0_0_0_2px_#1a1a1a]">
      {/* Dynamic Island */}
      <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-full z-10" />
      {/* Screen */}
      <div className="rounded-[38px] overflow-hidden">
        {children}
      </div>
      {/* Home indicator */}
      <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[130px] h-[5px] bg-white/30 rounded-full z-10" />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5 w-full">
      <p className="font-geist text-[16px] font-normal leading-[24px] tracking-[1px] uppercase text-teal whitespace-nowrap">
        {children}
      </p>
      <div className="flex-1 h-px bg-[#e5e5e5]" />
    </div>
  );
}

function Stat({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-px">
      <p className="font-fraunces text-[46px] font-normal leading-[80px] text-teal">
        {value}
      </p>
      <p className="font-geist text-[18px] font-medium leading-[30px] tracking-[-0.15px] text-olive">
        {label}
      </p>
      {note && (
        <p className="font-geist text-[18px] font-light leading-[30px] tracking-[-0.15px] text-olive mt-2.5">
          {note}
        </p>
      )}
    </div>
  );
}

function PillarCard({
  title,
  description,
  color,
}: {
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="flex-1 flex flex-col gap-5 pt-[30px]">
      <div className="flex flex-col gap-2.5">
        <p className="font-geist text-[20px] font-medium leading-[1.5] tracking-[0.07px] text-nearblack">
          {title}
        </p>
        <div className="h-[5px] w-full" style={{ backgroundColor: color }} />
      </div>
      <p className="font-geist text-[20px] font-normal leading-[1.5] text-gray">
        {description}
      </p>
    </div>
  );
}

function BeforeAfterPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-black flex items-center px-[50px] py-[40px] rounded-[10px] w-[620px] shrink-0">
      <div className="flex flex-1 items-start justify-between">{children}</div>
    </div>
  );
}

function PhoneColumn({
  label,
  src,
  height,
}: {
  label: string;
  src: string;
  height: number;
}) {
  return (
    <div className="flex flex-col gap-2.5 items-center">
      <p className="font-geist text-[14px] font-normal leading-[30px] text-[#c4c4c4] uppercase">
        {label}
      </p>
      <div className="w-[240px] overflow-hidden" style={{ height }}>
        <img
          alt=""
          src={src}
          className="w-full h-full object-cover pointer-events-none"
        />
      </div>
    </div>
  );
}

function Callout({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l border-teal pl-10">
      <div className="flex flex-col gap-5 font-geist font-medium leading-[30px]">
        <p className="text-[20px] text-teal uppercase">{title}</p>
        <p className="text-[18px] text-gray tracking-[-0.15px]">{body}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Timeline phases                                                   */
/* ------------------------------------------------------------------ */

interface Phase {
  phase: string;
  desc: string;
  pillar: string;
  pillarColor: string;
}

const allPhases: (Phase & { position: "top" | "bottom" })[] = [
  { phase: "Phase 1", desc: "Checkout CTA redesign", pillar: "Streamline UX", pillarColor: "#03887f", position: "top" },
  { phase: "Phase 2", desc: "Trial offer pricing in cart cards", pillar: "Simplify Pricing", pillarColor: "#6b5ce7", position: "bottom" },
  { phase: "Phase 3", desc: "Price display consistency", pillar: "Simplify Pricing", pillarColor: "#6b5ce7", position: "top" },
  { phase: "Phase 4/4.1", desc: "Mobile order summary usability", pillar: "Streamline UX", pillarColor: "#03887f", position: "bottom" },
  { phase: "Phase 5", desc: "Checkout friction + SMS opt-ins", pillar: "Streamline UX", pillarColor: "#03887f", position: "top" },
  { phase: "Phase 6", desc: "Promo pricing & subscription visibility", pillar: "Simplify Pricing", pillarColor: "#6b5ce7", position: "bottom" },
  { phase: "Phase 7", desc: "Personalized ingredient display", pillar: "Clarify Customization", pillarColor: "#d97706", position: "top" },
  { phase: "Phase 8", desc: "Collapsed product cards", pillar: "Streamline UX", pillarColor: "#03887f", position: "bottom" },
  { phase: "Phase 9", desc: "Cart header & copy reframe", pillar: "Clarify Customization", pillarColor: "#d97706", position: "top" },
  { phase: "Phase 10", desc: "Subscription terms transparency", pillar: "Simplify Pricing", pillarColor: "#6b5ce7", position: "bottom" },
];

function PhaseNode({
  phase,
  position,
}: {
  phase: Phase;
  position: "top" | "bottom";
}) {
  const dot = (
    <div className="flex flex-col items-center w-3.5">
      <div className="w-px h-2 bg-[#c4c4c4]" />
      <div
        className="w-3.5 h-3.5 rounded-full border-2 border-white"
        style={{ backgroundColor: phase.pillarColor }}
      />
      <div className="w-px h-2 bg-[#c4c4c4]" />
    </div>
  );

  const label = (
    <div className="flex flex-col gap-1 w-[90px]">
      <p className="font-geist text-[10px] font-semibold leading-[15px] tracking-[0.6px] uppercase text-olive">
        {phase.phase}
      </p>
      <p className="font-geist text-[11px] font-normal leading-[14px] text-olive">
        {phase.desc}
      </p>
      <span
        className="inline-flex items-center px-2.5 h-[17.5px] rounded-full text-white font-geist text-[9px] font-medium leading-[13.5px] w-fit whitespace-nowrap"
        style={{ backgroundColor: phase.pillarColor }}
      >
        {phase.pillar}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col gap-2.5 items-start w-[126px]">
      {position === "top" ? (
        <>
          {label}
          {dot}
        </>
      ) : (
        <>
          {dot}
          {label}
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                         */
/* ------------------------------------------------------------------ */

export default function ProseCartCaseStudy() {
  return (
    <div className="bg-white flex flex-col gap-[120px] w-full">
      {/* ========== HERO ========== */}
      <section className="bg-black">
        <div className="p-20">
          <div className="flex gap-[100px]">
            {/* Left column */}
            <div className="flex-1 flex flex-col gap-20">
              <p className="font-geist text-[16px] font-normal leading-[24px] tracking-[1px] uppercase text-cyan">
                Case Study · Prose
              </p>

              <div className="flex flex-col gap-10">
                <h1 className="font-fraunces text-[80px] font-normal leading-[92px] text-white">
                  Turning a<br />
                  Confusing Cart Into<br />
                  a Conversion Engine
                </h1>
                <p className="font-geist text-[24px] font-normal leading-[1.5] tracking-[-0.44px] text-white">
                  I led UX strategy and execution for a 10-phase,
                  experiment-driven optimization across the cart, order summary,
                  and checkout — delivering measurable conversion lifts and a
                  roadmap that shaped the company's 2026 product direction.
                </p>
              </div>

              {/* Metadata */}
              <div className="flex flex-col gap-[70px]">
                <div className="h-px bg-[rgba(229,229,229,0.5)]" />
                <div className="flex gap-10 max-w-[800px]">
                  <div className="flex-1 flex flex-col gap-10">
                    <div className="flex flex-col gap-2.5">
                      <p className="font-geist text-[14px] font-normal leading-[21px] uppercase text-[#e5e5e5]">
                        role
                      </p>
                      <p className="font-geist text-[18px] font-medium leading-[30px] tracking-[-0.15px] text-white">
                        Senior Director,<br />
                        Product Design and UX Research
                      </p>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <p className="font-geist text-[14px] font-normal leading-[21px] uppercase text-[#9b9b9b]">
                        Team
                      </p>
                      <p className="font-geist text-[18px] font-medium leading-[24px] tracking-[-0.15px] text-white">
                        Sr. Product Manager, UX Researcher, Data Analyst, Sr.
                        Designer, Engineering
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col gap-10">
                    <div className="flex flex-col gap-2.5">
                      <p className="font-geist text-[14px] font-normal leading-[21px] uppercase text-[#9b9b9b]">
                        Timeline
                      </p>
                      <p className="font-geist text-[18px] font-medium leading-[24px] tracking-[-0.15px] text-white">
                        10 phases over 12 months
                      </p>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <p className="font-geist text-[14px] font-normal leading-[21px] uppercase text-[#9b9b9b]">
                        YEAR
                      </p>
                      <p className="font-geist text-[18px] font-medium leading-[24px] tracking-[-0.15px] text-white">
                        2024–2025
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column — phone video */}
            <div className="shrink-0 flex items-center">
              <video
                className="w-[380px] h-[798px] object-cover rounded-[24px]"
                src="/videos/hero-phone.mov"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== BODY SECTIONS ========== */}
      <div className="flex flex-col gap-[120px] px-20">
        {/* ── THE CHALLENGE ───────────────────────────────────── */}
        <section className="flex flex-col gap-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <SectionLabel>the challenge</SectionLabel>
              <h2 className="font-fraunces text-[60px] font-normal leading-[68px] text-black">
                A cart that had to do everything.
              </h2>
            </div>

            <div className="flex gap-20">
              {/* Body text */}
              <div className="flex-1 font-geist text-[24px] font-normal leading-[1.5] text-gray">
                <p>
                  Prose creates fully customized haircare and skincare based on a
                  detailed consultation. After completing the consultation,
                  customers land directly in a cart where they see their
                  personalized products for the first time. As a result, the cart
                  has to do a lot of heavy lifting: explaining the
                  personalization, clarifying pricing and subscriptions, and
                  guiding users toward checkout.
                </p>
                <br />
                <p>
                  Additionally, the team tackled work as large initiatives that
                  took a long time to scope, got descoped by engineering, and
                  left us shipping less than we'd designed. Cross-functional
                  dependencies slowed things further. A full redesign wasn't
                  going to fly — we needed to deliver value inside those
                  realities.
                </p>
              </div>

              {/* Vertical divider */}
              <div className="w-px bg-[#e5e5e5] self-stretch" />

              {/* Stats */}
              <div className="w-[360px] flex flex-col gap-10">
                <Stat value="2%" label="YoY decline in cart-to-order conversion" />
                <Stat value="35%" label="haircare cart visitors moved into checkout" />
                <Stat value="50%" label="checkout visitors completed a purchase" />
              </div>
            </div>
          </div>

          {/* Phone screenshots */}
          <div className="bg-black flex gap-20 items-center justify-center px-10 py-20 rounded-[10px]">
            <div className="flex flex-col gap-2.5 items-center">
              <video
                className="w-[250px] h-[525px] object-cover bg-black"
                src="/videos/prose-cart-demo.mov"
                autoPlay
                loop
                muted
                playsInline
              />
              <p className="font-geist text-[16px] font-medium leading-[30px] text-teal uppercase">
                cart
              </p>
            </div>
            <div className="flex flex-col gap-2.5 items-center">
              <div className="w-[250px] h-[525px] overflow-hidden">
                <img alt="" src={imgImage122} className="w-full h-full object-cover pointer-events-none" />
              </div>
              <p className="font-geist text-[16px] font-medium leading-[30px] text-teal uppercase">
                order summary
              </p>
            </div>
            <div className="flex flex-col gap-2.5 items-center">
              <div className="w-[250px] h-[525px] overflow-hidden relative">
                <img alt="" src={imgImage122} className="absolute w-full h-full object-cover pointer-events-none" />
                <img alt="" src={imgImage117} className="absolute top-[41px] left-[10px] w-[228px] h-[435px] object-cover pointer-events-none" />
              </div>
              <p className="font-geist text-[16px] font-medium leading-[30px] text-teal uppercase">
                checkout
              </p>
            </div>
          </div>
        </section>

        {/* ── THE APPROACH ────────────────────────────────────── */}
        <section className="flex flex-col gap-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <SectionLabel>the approach</SectionLabel>
              <h2 className="font-georgia text-[60px] leading-[75px] text-nearblack">
                Three strategic pillars.
              </h2>
            </div>

            <div className="flex flex-col gap-10">
              <div className="pr-[400px]">
                <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
                  I had identified some key issues firsthand through a heuristic
                  review — the cart buried our 60% discount behind 15%
                  subscription pricing, the order summary split discounts into
                  confusing line items, and competing promos diluted the message.
                  I brought these findings to the team, and we validated them
                  against funnel data, session recordings, and user testing. The
                  patterns clustered clearly into three areas, which became our
                  strategic pillars.
                </p>
              </div>

              <div className="flex gap-10">
                <PillarCard
                  title="Streamline the UX"
                  description="Reduce friction across the purchase flow"
                  color="#03887f"
                />
                <PillarCard
                  title="Simplify Pricing & Subscription"
                  description="Make pricing transparent and subscription benefits clear"
                  color="#6b5ce7"
                />
                <PillarCard
                  title="Clarify Customization"
                  description="Showcase personalization value upfront"
                  color="#d97706"
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-[#e5e5e5]" />

          {/* Ship small, learn fast */}
          <div className="flex flex-col gap-10">
            <h3 className="font-fraunces text-[56px] font-normal leading-[60px] text-black">
              Ship small, learn fast, course-correct
            </h3>
            <div className="pr-[400px]">
              <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
                Rather than a big-bet redesign, I pushed to break the work into
                smaller phases. My product partner and I started shipping the
                highest-impact opportunities first. When results came back
                positive, the approach sold itself and leadership got behind it.
                That's how we ended up with 10 targeted experiments, each
                building on the last.
              </p>
            </div>

            {/* Timeline */}
            <div className="relative w-full mb-20">
              {/* Top row phases */}
              <div className="relative z-10 grid grid-cols-10 w-full">
                {allPhases.map((p) => (
                  <div key={p.phase} className="flex flex-col items-start">
                    {p.position === "top" ? (
                      <PhaseNode phase={p} position="top" />
                    ) : (
                      /* Spacer matching top node height so line aligns */
                      <div className="h-[109px]" />
                    )}
                  </div>
                ))}
              </div>

              {/* Horizontal line — sits at dot center: label~69 + gap10 + stem8 + radius7 = 94px */}
              <div className="absolute left-0 right-0 top-[94px] h-px bg-[#e5e5e5] z-0" />

              {/* Bottom row — top offset so dot centers land on the line: 94 - stem8 - radius7 = 79px */}
              <div className="absolute top-[79px] left-0 right-0 z-10 grid grid-cols-10 w-full">
                {allPhases.map((p) => (
                  <div key={p.phase} className="flex flex-col items-start">
                    {p.position === "bottom" ? (
                      <PhaseNode phase={p} position="bottom" />
                    ) : (
                      <div />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT CHANGED ────────────────────────────────────── */}
        <section className="flex flex-col gap-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <SectionLabel>what changed</SectionLabel>
              <h2 className="font-fraunces text-[56px] font-normal leading-[60px] text-black">
                Cart
              </h2>
            </div>

            <div className="flex gap-20 max-w-[1241px]">
              <BeforeAfterPanel>
                <PhoneColumn label="before" src={imgImage124} height={828} />
                <PhoneColumn label="after" src={imgImage125} height={821} />
              </BeforeAfterPanel>
              <div className="flex flex-col gap-20 justify-center w-[560px]">
                <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
                  The 60% first-order discount was buried in the order summary,
                  well past the point most users dropped off. We highlighted it
                  in the cart to lead with value. Beyond pricing, the checkout
                  button was easy to miss and was confused with browser UI, so it
                  became a brighter, floating CTA. A visual ingredients section
                  replaced hidden details, drawing attention to the personalized
                  nature of each product. Collapsible cards and tighter copy cut
                  the noise.
                </p>
                <Callout
                  title="The pricing tradeoff"
                  body="We knew that showing the 60% discount in the cart would create a mismatch with the 15% discount displayed in order summary. We shipped it anyway. The lift was worth it, and we already had a plan to fix the inconsistency in the next phase."
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-[#e5e5e5]" />

          {/* Order Summary */}
          <div className="flex flex-col gap-10">
            <h2 className="font-fraunces text-[56px] font-normal leading-[60px] text-black">
              Order Summary
            </h2>
            <div className="flex gap-20 max-w-[1241px]">
              <BeforeAfterPanel>
                <PhoneColumn label="before" src={imgImage126} height={580} />
                <PhoneColumn label="after" src={imgImage127} height={672} />
              </BeforeAfterPanel>
              <div className="flex flex-col gap-20 justify-center w-[560px]">
                <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
                  Information hierarchy shifted to emphasize savings and drive
                  conversion. The confusing discount breakdown was replaced with
                  one clear line, products were grouped by frequency, and the
                  first order discount was given emphasis. On mobile, the
                  full-page takeover was replaced with a bottom sheet that keeps
                  users in the flow.
                </p>
                <Callout
                  title="The fix that missed the real problem"
                  body="Our first attempt improved the contents of the order summary modal but nothing changed. Our data analyst flagged that users were hitting the back button at a high rate from the order summary. Session recordings confirmed it: users didn't realize they were still in the cart. I pivoted the team to replace the modal with a bottom sheet, keeping the cart visible and solving the real problem."
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-[#e5e5e5]" />

          {/* Checkout */}
          <div className="flex flex-col gap-10">
            <h2 className="font-fraunces text-[56px] font-normal leading-[60px] text-black">
              Checkout
            </h2>
            <div className="flex gap-20 max-w-[1241px]">
              <BeforeAfterPanel>
                <PhoneColumn label="before" src={imgImage128} height={986} />
                <PhoneColumn label="after" src={imgImage129} height={973} />
              </BeforeAfterPanel>
              <div className="flex flex-col gap-20 justify-center w-[560px]">
                <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
                  The checkout had to balance business goals, user needs, and
                  legal requirements — all without scaring users off. Flow
                  friction was reduced by combining SMS opt-ins, removing a back
                  button that was bleeding users, and tucking legal terms behind
                  progressive disclosure.
                </p>
                <Callout
                  title="The transparency overcorrection"
                  body="We tried to give users full visibility into their subscription pricing at checkout. It backfired — too much information at the wrong moment scared people off. We rolled it back, waited, and came back with a more visual, easily scanned approach that surfaced just the essentials earlier in the flow."
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── THE OUTCOME ─────────────────────────────────────── */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-5 pr-[400px]">
            <SectionLabel>the Outcome</SectionLabel>
            <h2 className="font-georgia text-[60px] leading-[75px] text-nearblack">
              From optimization to<br />
              full redesign.
            </h2>
          </div>
          <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray pr-[400px]">
            The insights from this work didn't just improve the existing
            experience — they validated the phased approach and paved the way for
            a project I'd long been advocating for: a full lower funnel redesign.
            It was approved for the 2026 roadmap, and the new experience pulls
            shopping and decision-making into a dedicated Routine page, freeing
            the cart to do what carts do best.
          </p>

          <div className="flex gap-20 w-full">
            <div className="w-[320px] shrink-0">
              <Stat
                value="+34%"
                label="YoY increase in prospect session conversion rate"
                note="Includes upper-funnel improvements"
              />
            </div>
            <div className="w-px bg-[#e5e5e5] self-stretch" />
            <div className="flex-1 flex flex-col gap-10">
              <div className="flex gap-10">
                <div className="flex-1">
                  <Stat value="+4%" label="conversion (haircare)" />
                </div>
                <div className="flex-1">
                  <Stat value="+2.5%" label="conversion (skincare)" />
                </div>
              </div>
              <div className="flex gap-10">
                <div className="flex-1">
                  <Stat value="+3.6%" label="cart-to-checkout rate (haircare)" />
                </div>
                <div className="flex-1">
                  <Stat value="+6%" label="subscription penetration (haircare)" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── REFLECTION ──────────────────────────────────────── */}
        <section className="flex flex-col gap-10 pr-[400px]">
          <div className="flex flex-col gap-5">
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="font-georgia text-[60px] leading-[75px] text-nearblack">
              Strategic leadership,<br />
              hands-on craft.
            </h2>
          </div>
          <p className="font-geist text-[24px] font-normal leading-[1.5] text-gray">
            I set the direction and changed how the team works, moving from
            large, high-risk initiatives to continuous experimentation. I stayed
            close to the craft, designing the early phases myself before
            transitioning execution to a senior designer I mentored. That way of
            working influenced how the broader team approached projects going
            forward. When something didn't work, we learned from it and came back
            smarter.
          </p>
        </section>
      </div>

      {/* ========== NEXT STEPS (dark footer) ========== */}
      <section className="bg-black">
        <div className="p-20">
          <div className="flex gap-[100px]">
            <div className="flex-1 flex flex-col gap-5">
              <p className="font-geist text-[16px] font-normal leading-[24px] tracking-[1px] uppercase text-teal">
                next steps
              </p>
              <div className="flex flex-col gap-10 text-white">
                <h2 className="font-georgia text-[60px] leading-[75px]">
                  Routine and Cart Redesign
                </h2>
                <div className="font-geist text-[24px] font-normal leading-[1.5]">
                  <p className="mb-8">
                    This work paved the way for a full Routine and Cart redesign
                    — currently in progress. The new Routine page gives
                    personalization the space it deserves, while the cart becomes
                    a clean repository for decisions. This separation also
                    unlocks a cart that can handle multiple product categories,
                    setting the foundation for Prose's next phase of growth.
                  </p>
                  <p>Covered in a separate case study.</p>
                </div>
              </div>
            </div>
            <div className="shrink-0 flex items-center">
              <IPhoneFrame>
                <video
                  className="w-full object-cover"
                  src="/videos/routine-demo.mov"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </IPhoneFrame>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
