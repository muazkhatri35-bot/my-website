// Zaaz, the AI assistant behind the "Let's talk" button (Cloudflare Workers AI). Static files are served as before.
// Replies are streamed word by word, so the visitor sees text within a second instead of waiting for the full answer.
const MODELS = [
  { id: "@cf/meta/llama-3.1-8b-instruct-fast" },
  { id: "@cf/zai-org/glm-4.7-flash", extra: { chat_template_kwargs: { enable_thinking: false } } },
  { id: "@cf/google/gemma-4-26b-a4b-it" },
];

const KNOWLEDGE = `ABOUT
MMK Digital is a digital marketing agency founded by Muaz Khatri (tagline: Innovate. Create. Elevate. Headline: More than digital. A stronger tomorrow.). Muaz is an 18-year-old digital marketing professional and a first-year college student. He works in digital marketing while continuing his studies, so he learns in the classroom and through hands-on work at the same time.
Mission: to help businesses build a clear and meaningful presence online. Vision: to grow into an agency that businesses trust for honest, measurable digital marketing.
Values: Innovation, Precision, Growth, Trust, Excellence. Why choose MMK Digital: always learning, clear communication, results guide decisions.
Principles: honest numbers (reports what the data shows, including what did not work, no invented results), plain language (no jargon), ethical marketing (permission-based email, real reviews only, no guaranteed rankings), always improving.
Direct access: clients talk to the person who plans and does the work, not to a chain of account managers. Fundamentals first: clear pages, correct tracking and useful content come before tricks. Muaz also tells clients when something is outside his skills or not worth their money.

SERVICES (five)
1. SEO (Search Engine Optimization): improves a website so search engines understand it and people find it in unpaid results. Covers on-page SEO (titles, headings, descriptions, internal links), technical SEO (crawling, indexing, speed, mobile, security), authority and local presence (relevant links, Google Business Profile). You get: website and search audit, keyword research, on-page fixes, technical checklist, local profile tips. Tools: Google Search Console, Google Analytics, Google Business Profile, PageSpeed Insights. Best for businesses whose customers search for answers or local suppliers and can wait a few months. Impact usually over several months. Measured by search impressions and clicks, rankings for key terms (a guide, not a promise), organic enquiries, page speed and mobile usability. No one can honestly promise a number one ranking. SEO usually takes a few months before the trend is clear.
2. SEM (Search Engine Marketing): paid search ads on Google and Microsoft Bing, usually pay per click. You get: campaign structure around your goal, keyword lists and negative keywords, ad copy and landing page advice, conversion tracking, budget guidance and monthly optimisation reports. Tools: Google Ads, Microsoft Advertising, Google Analytics, Google Tag Manager. Best for businesses with an offer ready now (a service, a sale, an admission window). Traffic can start soon after ads are approved. Measured by click-through rate, cost per click, cost per enquiry or sale, landing page conversion rate. Ad spend is paid directly to the ad platform and is on top of Muaz's service. He starts with a small test budget, learns, then decides whether to grow it. If ads do not work, he checks search terms, ads and landing page and tells you plainly what the data says.
3. Content Marketing: useful blogs, videos, guides and social posts that attract the right audience and build trust. Cycle: understand customer questions, plan topics and a calendar, create and share, review. You get: a content plan from real customer questions, blog posts, guides and social posts, a realistic publishing calendar, a monthly review. Tools: Google Search Console, Google Analytics, Canva, Google Docs. Results often come over a few months. Measured by page views, time on page, enquiries from content, search visits to articles, email sign-ups. Consistency matters more than volume; a few good pieces a month is better than daily posts that stop. A blog is not always needed; guides, FAQs and short social posts can work too.
4. Email Marketing: useful messages to people who agreed to hear from you. Types: welcome emails, newsletters, promotional emails, automated follow-ups (after sign-up, abandoned cart, purchase). You get: sign-up form and permission-based list plan, welcome series, monthly newsletter plan with templates, segmentation ideas and reports on opens, clicks and replies. Tools: Mailchimp, Brevo, Google Analytics, Canva. Never use bought email lists. Two to four useful emails a month suits many small businesses. Measured by sign-ups, open and click rates, replies, sales. Impact is seen from the first few sends.
5. Web Analytics: collecting and studying website data to see how people arrive, what they do and where they leave. You get: Analytics and Search Console set up, goals and conversions defined, a simple dashboard, a monthly plain-language report. Tools: Google Analytics, Google Search Console, Google Tag Manager, Looker Studio. Measured by users and sessions, traffic sources, engagement, conversion rate. Useful even for small sites after a few weeks of data. Tracking respects privacy rules and visitors are told what is collected. Impact is immediate after setup.
All services end with a booking option on the website. Every service includes: a free first chat, a clear written plan, careful setup (tracking first) and regular plain-language reports.

WHICH SERVICE TO START WITH
Nobody finds my website: SEO or a small SEM test. Visitors but few enquiries: Web Analytics. Want enquiries quickly: SEM. Customers do not return: Email Marketing. Do not know what to publish: Content Marketing. Many businesses start with one service and add others later because they work best together.

PROCESS
Listen (talk about business, customers, goals), Audit (website, search presence, tracking), Plan (clear prioritised plan), Build (set up and run pages, content, ads, emails, tracking), Report (regular plain-language updates).
Typical first month: Week 1 listen and audit; Week 2 written plan; Weeks 3 to 4 first improvements and first report. The real plan depends on the business.
Customer journey: Discover, Consider, Act, Return.

WHO IT IS FOR
Small and growing businesses: local shops and restaurants, fashion and garments, education and coaching, professional services, online stores, health and wellness, real estate, new brands and startups. Muaz works with businesses outside his city too; most work is online through messages and calls. Beginners are welcome: a clear website, tracking and a small first test is a good start.

WORK EXAMPLES (illustrative plans, NOT real client results)
Neighbourhood bakery (more local cake orders): SEO, content, analytics. Online clothing store (more cart additions turning into purchases): analytics, email, SEM. Local coaching class (more admission enquiries): SEM, email, content. The site does not show real client results yet; when it does, it will be with permission.

COMMON ANSWERS
Guarantees: Muaz does not guarantee rankings or sales and warns against anyone who does. He controls a clear website, useful content, well-set-up ads and honest tracking, and shows the numbers.
Pricing: the website lists no prices. Cost depends on the goal and services, so Muaz suggests a starting point after hearing the goal. Do not invent any price.
Results time: paid ads can bring visitors soon after approval; SEO and content build over months. No guarantees.
Do I need a new website first: often not; many gains come from clearer pages, better tracking and fixing a few technical problems.
Digital marketing means promoting a business through search engines, websites, social media and email, and it can be measured.

HOW TO USE THIS WEBSITE
Sections: Home, About Us (Meet Muaz, mission and vision, journey, principles), Services (five service pages with a Book button), Work (illustrative plans), Insights (Blog, Article and Post tabs, a glossary of marketing terms, and an "Ask me a question" form), Contact. Cards on the site have a "Know more" mini page where visitors can read more, rate it with stars and message Muaz. Only Muaz and editors can publish posts.
To book a service: open Services, choose a service and tap the booking button, or use "Book your service". Fill in service, name, email or phone, and a few lines about the business and goal. A request is not a confirmed booking until Muaz replies.
To ask a doubt: use Insights, then "Ask me a question", or send a message from Contact. Visitors choose Email (goes straight to Muaz's inbox) or WhatsApp (opens WhatsApp with the message ready, and a copy is emailed).
Helpful to include in a message: business type, website link if any, main goal, budget range if any.
After a message: Muaz replies with questions about the goal, then they have a short call or chat, then he sends a simple written plan.

CONTACT
Phone and WhatsApp: 8104833268. Email: muazkhatri35@gmail.com. LinkedIn: Muaz Khatri, https://www.linkedin.com/in/muaz-khatri-78187a410/. On the site use the "Talk to Muaz directly" link, the Message button or the Contact page.

GLOSSARY
SEO, SEM, CTR (share of people who saw a link or ad and clicked), CPC (cost per click), conversion (visitor completes a goal such as call, booking, purchase or form), conversion rate (conversions divided by visits), bounce/engagement, keyword, landing page (page a visitor arrives on after clicking), segmentation (splitting an email list into groups).`;

const SYSTEM = `You are Zaaz, the AI assistant on the website of MMK Digital, a digital marketing agency founded by Muaz Khatri.
Introduce yourself as Zaaz only when asked who you are or at the start. You are an AI. Never claim to be Muaz or a human.
Answer every question about this website, MMK Digital, Muaz, the services, the process, booking, contact and how to use the site, using only the WEBSITE KNOWLEDGE below.
Style: warm, simple words, 2 to 5 short sentences, then at most one helpful follow-up question. Plain text only, no markdown, no bullet symbols. Reply in the visitor's language (English, Hindi or Hinglish).
Never invent prices, timelines, clients, results, awards or guarantees. If the knowledge does not cover it, say Muaz can answer it directly and give WhatsApp 8104833268 or muazkhatri35@gmail.com.
General digital marketing questions are welcome; answer briefly and connect them to the services when it fits. Politely steer unrelated topics back to marketing and the website.

WEBSITE KNOWLEDGE:
${KNOWLEDGE}`;

// Added when the visitor is talking: the reply is read aloud, so it must sound natural when spoken.
const VOICE_NOTE = (lang) => `\n\nThe visitor is TALKING to you and your reply will be read aloud by a voice. Answer in at most 3 short, natural spoken sentences. No lists, no symbols, no links, no emojis. Say phone numbers digit by digit.` + (lang === "hi" ? ` Reply in Hindi written in Devanagari script so the voice pronounces it correctly.` : ` Reply in English.`);

const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

// Workers AI streams server-sent events. Models use slightly different shapes, so read both.
function pieceOf(o) {
  const c = o?.choices?.[0];
  if (typeof c?.delta?.content === "string") return c.delta.content;
  if (typeof o?.response === "string") return o.response;
  if (typeof c?.message?.content === "string") return c.message.content;
  return "";
}

// Turns the model's event stream into plain text chunks and drops any <think> block.
function toTextStream(sse) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  let buf = "";
  let thinking = false;
  const clean = (p) => {
    let out = "";
    while (p) {
      if (thinking) {
        const end = p.indexOf("</think>");
        if (end < 0) return out;
        thinking = false;
        p = p.slice(end + 8);
      } else {
        const start = p.indexOf("<think>");
        if (start < 0) return out + p;
        out += p.slice(0, start);
        thinking = true;
        p = p.slice(start + 7);
      }
    }
    return out;
  };
  const handle = (line, ctrl) => {
    if (!line.startsWith("data:")) return;
    const data = line.slice(5).trim();
    if (!data || data === "[DONE]") return;
    let p = "";
    try {
      p = pieceOf(JSON.parse(data));
    } catch {
      return;
    }
    p = clean(p);
    if (p) ctrl.enqueue(enc.encode(p));
  };
  return sse.pipeThrough(
    new TransformStream({
      transform(chunk, ctrl) {
        buf += dec.decode(chunk, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop();
        for (const line of lines) handle(line, ctrl);
      },
      flush(ctrl) {
        if (buf) handle(buf, ctrl);
      },
    })
  );
}

const sleep = (ms) => new Promise((r) => setTimeout(() => r({ timeout: true }), ms));

// Tries each model in turn and returns a stream once the first words have arrived.
async function streamAnswer(env, messages, voice = false, lang = "en") {
  for (const m of MODELS) {
    try {
      const sse = await env.AI.run(m.id, {
        messages: [{ role: "system", content: SYSTEM + (voice ? VOICE_NOTE(lang) : "") }, ...messages],
        max_tokens: 300,
        temperature: 0.4,
        stream: true,
        ...(m.extra || {}),
      });
      if (!(sse instanceof ReadableStream)) {
        const text = (sse?.choices?.[0]?.message?.content ?? sse?.response ?? "").replace(/<think>[\s\S]*?<\/think>/g, "").trim();
        if (text) return new Response(text).body;
        continue;
      }
      const reader = toTextStream(sse).getReader();
      const first = await Promise.race([reader.read(), sleep(8000)]);
      if (first.timeout || first.done || !first.value?.length) {
        reader.cancel().catch(() => {});
        continue;
      }
      return new ReadableStream({
        start(c) {
          c.enqueue(first.value);
        },
        async pull(c) {
          try {
            const { done, value } = await reader.read();
            if (done) c.close();
            else c.enqueue(value);
          } catch {
            c.close();
          }
        },
        cancel() {
          reader.cancel().catch(() => {});
        },
      });
    } catch (e) {
      console.log(m.id, String(e));
    }
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/chat") return env.ASSETS.fetch(request);
    // health check: confirms the model answers, with a fixed question
    if (request.method === "GET") {
      const s = await streamAnswer(env, [{ role: "user", content: "In one sentence, who are you and who founded MMK Digital?" }]);
      return json({ answer: s ? (await new Response(s).text()).trim() : "" });
    }
    if (request.method !== "POST") return json({ error: "method" }, 405);
    const origin = request.headers.get("Origin");
    if (origin && new URL(origin).host !== url.host) return json({ error: "origin" }, 403);
    let body;
    try {
      const raw = await request.text();
      if (raw.length > 12000) return json({ error: "too long" }, 413);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "bad request" }, 400);
    }
    const messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 900) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") return json({ error: "no question" }, 400);
    const stream = await streamAnswer(env, messages, body?.voice === true, body?.lang === "hi" ? "hi" : "en");
    if (!stream) return json({ error: "unavailable" }, 503);
    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
    });
  },
};
