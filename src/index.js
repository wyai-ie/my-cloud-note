export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/note") {
      if (request.method === "GET") {
        const text = await env.NOTES_KV.get("content");
        return new Response(JSON.stringify({ text: text || "" }), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const { text, password } = await request.json();
        if (!env.ADMIN_PASSWORD || password !== env.ADMIN_PASSWORD) {
          return new Response(JSON.stringify({ error: "密码错误" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        }
        await env.NOTES_KV.put("content", text ?? "");
        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
