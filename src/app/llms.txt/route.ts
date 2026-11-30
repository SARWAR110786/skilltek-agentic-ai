import { FAQ, MODULES, PROJECTS, SITE } from "@/lib/content";

export const dynamic = "force-static";

/** Plain-text summary of the course for AI assistants (llmstxt.org format). */
export function GET() {
  const body = `# ${SITE.program} | ${SITE.name}

> A ${SITE.duration.toLowerCase()} hands-on course in Thatta, Pakistan, teaching students to build AI agents and business automations with no-code and low-code tools (n8n, Make, Zapier, OpenAI, Gemini, Claude, Supabase, WhatsApp Cloud API).

## Course
- Duration: ${SITE.duration}
- Modules: ${MODULES.length}
- Apply: ${SITE.applyUrl}
- Website: ${SITE.url}

## Curriculum
${MODULES.map((m, i) => `${i + 1}. ${m.title}: ${m.topics.join(", ")}`).join("\n")}

## Portfolio projects
${PROJECTS.map((p) => `- ${p.title}: ${p.summary}`).join("\n")}

## FAQ
${FAQ.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Contact
- Address: ${SITE.address}
- Phone: ${SITE.phone}
- Email: ${SITE.email}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
