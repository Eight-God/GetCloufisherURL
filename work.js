export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const password = url.searchParams.get("password");

    // 密码验证YOUR_PASSWORD修改为你自己想要的
    const correctPassword = "YOUR_PASSWORD";
    if (password !== correctPassword) {
      return new Response("❌ Password incorrect", { status: 401 });
    }

    // 登录第一步
    const loginResp = await fetch("https://cloudfisher.one/az_wts_sb/passport/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: env.EMAIL,
        password: env.PASSWORD
      })
    });

    const loginJson = await loginResp.json();
    const token = loginJson?.data?.auth_data;

    if (!token) {
      return new Response("❌ 登录失败", { status: 500 });
    }

    // 第二步：获取token（原获取订阅链接的步骤）
    const timestamp = Date.now();
    const subscribeResp = await fetch(`https://cloudfisher.one/az_wts_sb/user/getSubscribe?t=${timestamp}`, {
      method: "GET",
      headers: {
        "Authorization": token,
        "Referer": "https://cloudfisher.one/",
        "User-Agent": "Mozilla/5.0"
      }
    });

    const subJson = await subscribeResp.json();
    // 从返回数据中获取token
    const newToken = subJson?.data?.token;

    if (!newToken) {
      return new Response("❌ 获取token失败", { status: 500 });
    }

    // 拼接新的订阅链接
    const subscribeUrl = `https://yuyun.sffyn.com/yuyunsvip?token=${newToken}`;

    // 第三步：访问订阅链接内容
    const contentResp = await fetch(subscribeUrl);
    const content = await contentResp.text(); // 可改为 .json() 若返回 JSON

    return new Response(content, {
      status: 200,
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
};
    