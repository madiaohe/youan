const screens = {
  "login-face": {
    image: "./assets/screens/login-face.png",
    title: "人脸识别登录",
    effects: ["face-scan"],
    hotspots: [
      { label: "刷卡登录", x: 1511, y: 875, w: 168, h: 60, to: "login-card", radius: 4 },
      { label: "人脸识别通过", x: 1377, y: 276, w: 436, h: 436, to: "home", radius: 218 },
      { label: "扫码登录暂未开放", x: 1703, y: 875, w: 168, h: 60, toast: "扫码登录待接入设备" }
    ]
  },
  "login-card": {
    image: "./assets/screens/login-card.png",
    title: "刷卡登录",
    effects: ["card-scan"],
    hotspots: [
      { label: "切换人脸登录", x: 1319, y: 875, w: 168, h: 60, to: "login-face", radius: 4 },
      { label: "刷卡成功", x: 1377, y: 276, w: 436, h: 436, to: "home", radius: 218 },
      { label: "扫码登录暂未开放", x: 1703, y: 875, w: 168, h: 60, toast: "扫码登录待接入设备" }
    ]
  },
  home: {
    image: "./assets/screens/home.png",
    title: "首页任务驾驶舱",
    effects: ["home-sheen"],
    hotspots: [
      { label: "滤盒监测", x: 40, y: 249, w: 908, h: 418, to: "detect-1", radius: 24 },
      { label: "滤盒回收", x: 972, y: 249, w: 908, h: 418, to: "recycle-1", radius: 24 },
      { label: "AI推荐面罩", x: 40, y: 691, w: 595, h: 349, toast: "AI推荐面罩流程待接入" },
      { label: "自助领用", x: 661, y: 691, w: 598, h: 349, to: "receive-1", radius: 24 },
      { label: "个人信息", x: 1285, y: 691, w: 595, h: 349, toast: "个人信息页待接入" },
      { label: "退出登录", x: 1700, y: 16, w: 180, h: 56, to: "login-face", radius: 28 },
      { label: "待回收提醒", x: 1691, y: 137, w: 157, h: 64, to: "recycle-1", radius: 32 }
    ]
  },
  "detect-1": {
    image: "./assets/screens/detect-1.png",
    title: "滤盒检测第一步",
    hotspots: [
      { label: "取消检测", x: 383, y: 859, w: 557, h: 80, to: "home", radius: 40 },
      { label: "下一步", x: 980, y: 859, w: 557, h: 80, to: "detect-2", radius: 40 }
    ]
  },
  "detect-2": {
    image: "./assets/screens/detect-2.png",
    title: "滤盒检测第二步",
    hotspots: [
      { label: "开始检测", x: 980, y: 859, w: 557, h: 80, to: "detect-3", radius: 40 },
      { label: "关闭检测", x: 1154, y: 117, w: 32, h: 32, to: "home", radius: 16 }
    ]
  },
  "detect-3": {
    image: "./assets/screens/detect-3.png",
    title: "滤盒检测中",
    effects: ["detect-scan"],
    autoNext: { to: "detect-pass", delay: 2400 },
    hotspots: [
      { label: "直接查看结果", x: 383, y: 859, w: 1154, h: 80, to: "detect-pass", radius: 40 },
      { label: "关闭检测", x: 1154, y: 117, w: 32, h: 32, to: "home", radius: 16 }
    ]
  },
  "detect-pass": {
    image: "./assets/screens/detect-pass.png",
    title: "检测合格",
    effects: ["result-glow ok"],
    hotspots: [
      { label: "返回首页", x: 383, y: 859, w: 1154, h: 80, to: "home", radius: 40 },
      { label: "演示不合格结果", x: 383, y: 333, w: 1154, h: 470, to: "detect-fail", radius: 18 }
    ]
  },
  "detect-fail": {
    image: "./assets/screens/detect-fail.png",
    title: "检测不合格",
    effects: ["result-glow fail"],
    hotspots: [
      { label: "去回收", x: 383, y: 859, w: 1154, h: 80, to: "recycle-1", radius: 40 },
      { label: "演示安装失败结果", x: 383, y: 333, w: 1154, h: 470, to: "detect-install-fail", radius: 18 }
    ]
  },
  "detect-install-fail": {
    image: "./assets/screens/detect-install-fail.png",
    title: "滤盒安装失败",
    effects: ["result-glow warn"],
    hotspots: [
      { label: "重新安装滤盒", x: 383, y: 859, w: 1154, h: 80, to: "detect-1", radius: 40 }
    ]
  },
  "recycle-1": {
    image: "./assets/screens/recycle-1.png",
    title: "滤盒回收待回收两个",
    effects: ["recycle-scan"],
    hotspots: [
      { label: "投入一个滤盒", x: 383, y: 439, w: 1154, h: 354, to: "recycle-2", radius: 16, delay: 520 },
      { label: "关闭回收", x: 383, y: 849, w: 1154, h: 80, to: "home", radius: 40 }
    ]
  },
  "recycle-2": {
    image: "./assets/screens/recycle-2.png",
    title: "滤盒回收待回收一个",
    effects: ["recycle-scan"],
    hotspots: [
      { label: "投入第二个滤盒", x: 383, y: 439, w: 1154, h: 354, to: "recycle-3", radius: 16, delay: 520 },
      { label: "关闭回收", x: 383, y: 849, w: 1154, h: 80, to: "home", radius: 40 }
    ]
  },
  "recycle-3": {
    image: "./assets/screens/recycle-3.png",
    title: "滤盒回收完成",
    effects: ["result-glow ok"],
    hotspots: [
      { label: "返回首页", x: 383, y: 849, w: 557, h: 80, to: "home", radius: 40 },
      { label: "去领用", x: 980, y: 849, w: 557, h: 80, to: "receive-1", radius: 40 }
    ]
  },
  "receive-1": {
    image: "./assets/screens/receive-1.png",
    title: "自助领取",
    effects: ["receive-sheen"],
    hotspots: [
      { label: "返回首页", x: 383, y: 849, w: 1154, h: 80, to: "home", radius: 40 },
      { label: "关闭领用", x: 1154, y: 117, w: 32, h: 32, to: "home", radius: 16 }
    ]
  }
};

const stage = document.getElementById("stage");
const screen = document.getElementById("screen");
const effects = document.getElementById("effects");
const hotspots = document.getElementById("hotspots");
const transition = document.getElementById("transition");

let current = "login-face";
let autoTimer = 0;
const imageCache = new Map();

function preload() {
  for (const config of Object.values(screens)) {
    const img = new Image();
    img.src = config.image;
    imageCache.set(config.image, img);
  }
}

function pct(value, total) {
  return `${(value / total) * 100}%`;
}

function showToast(message) {
  const old = stage.querySelector(".toast");
  if (old) old.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  stage.appendChild(toast);
  window.setTimeout(() => toast.remove(), 1700);
}

function clearAutoTimer() {
  if (autoTimer) {
    window.clearTimeout(autoTimer);
    autoTimer = 0;
  }
}

function buildEffects(config) {
  effects.replaceChildren();
  for (const className of config.effects || []) {
    const node = document.createElement("div");
    node.className = className;
    effects.appendChild(node);
  }
}

function buildHotspots(config) {
  hotspots.replaceChildren();
  for (const item of config.hotspots || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot";
    button.setAttribute("aria-label", item.label);
    button.style.left = pct(item.x, 1920);
    button.style.top = pct(item.y, 1080);
    button.style.width = pct(item.w, 1920);
    button.style.height = pct(item.h, 1080);
    button.style.setProperty("--radius", `${item.radius || 18}px`);
    button.addEventListener("click", (event) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      if (item.toast) {
        showToast(item.toast);
        return;
      }
      if (item.to) navigate(item.to, { x, y, delay: item.delay || 0 });
    });
    hotspots.appendChild(button);
  }
}

function navigate(next, origin = {}) {
  if (!screens[next] || next === current) return;
  clearAutoTimer();
  if (origin.x && origin.y) {
    transition.style.setProperty("--tx", `${origin.x}%`);
    transition.style.setProperty("--ty", `${origin.y}%`);
  }
  const apply = () => render(next);
  stage.classList.remove("is-transitioning");
  void stage.offsetWidth;
  stage.classList.add("is-transitioning");
  window.setTimeout(apply, origin.delay || 180);
  window.setTimeout(() => stage.classList.remove("is-transitioning"), 560 + (origin.delay || 0));
}

function render(name) {
  const config = screens[name];
  current = name;
  screen.src = config.image;
  screen.alt = config.title;
  buildEffects(config);
  buildHotspots(config);

  clearAutoTimer();
  if (config.autoNext) {
    autoTimer = window.setTimeout(() => {
      navigate(config.autoNext.to, { x: 50, y: 50 });
    }, config.autoNext.delay);
  }
}

function handleKeyboard(event) {
  if (event.key === "Escape") {
    navigate(current.startsWith("login") ? "login-face" : "home", { x: 96, y: 6 });
    return;
  }

  if (event.key === "1") navigate("detect-pass", { x: 50, y: 74 });
  if (event.key === "2") navigate("detect-fail", { x: 50, y: 74 });
  if (event.key === "3") navigate("detect-install-fail", { x: 50, y: 74 });
}

preload();
render(current);
window.addEventListener("keydown", handleKeyboard);
