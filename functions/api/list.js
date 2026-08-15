// Cloudflare Pages Function - 代理飞书 bitable API
// GET /api/list  → 列「文章信息库」记录
// GET /api/xhs?task_id=N  → 列「小红书文案库」记录（按 task_id）

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const taskId = url.searchParams.get('task_id');
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  };

  // Token 走 env vars (Cloudflare Pages dashboard 配)
  const APP_TOKEN = context.env.BITABLE_APP_TOKEN;
  const TABLE_ID = context.env.BITABLE_TABLE_ID;
  const XHS_TABLE_ID = context.env.BITABLE_XHS_TABLE_ID;
  const USER_TOKEN = context.env.BITABLE_USER_TOKEN;

  if (!APP_TOKEN || !TABLE_ID || !USER_TOKEN) {
    return new Response(JSON.stringify({
      error: 'env not set',
      need: ['BITABLE_APP_TOKEN', 'BITABLE_TABLE_ID', 'BITABLE_USER_TOKEN']
    }), { status: 500, headers: corsHeaders });
  }

  const endpoint = taskId && XHS_TABLE_ID
    ? `https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${XHS_TABLE_ID}/records?page_size=500`
    : `https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${TABLE_ID}/records?page_size=500`;

  try {
    const res = await fetch(endpoint, {
      headers: { 'Authorization': `Bearer ${USER_TOKEN}` }
    });
    const data = await res.json();
    if (data.code !== 0) {
      return new Response(JSON.stringify({ error: data.msg, code: data.code }), {
        status: 500, headers: corsHeaders
      });
    }
    let items = data.data.items;
    if (taskId) items = items.filter(r => r.fields['任务ID'] === Number(taskId));
    return new Response(JSON.stringify({ items, total: items.length }), { headers: corsHeaders });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: corsHeaders
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  });
}
