export async function onRequestGet({ env }) {
  // 从云端 KV 读取名为 "content" 的文本
  const text = await env.NOTES_KV.get("content");
  return new Response(JSON.stringify({ text: text || "" }), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestPost({ request, env }) {
  const { text, password } = await request.json();

  // 校验环境变量里设置的密码，防止陌生人篡改你的记事本
  if (!env.ADMIN_PASSWORD || password !== env.ADMIN_PASSWORD) {
    return new Response(JSON.stringify({ error: "密码错误" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 写入云端 KV
  await env.NOTES_KV.put("content", text ?? "");
  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" },
  });
}