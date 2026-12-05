// Tento modul se načte až po výběru místní AI.
const MODEL = "Qwen2.5-1.5B-Instruct-q4f32_1-MLC";
let worker;
let enginePromise;

export async function checkDevice() {
  if (!navigator.gpu) return false;
  return Boolean(await navigator.gpu.requestAdapter().catch(() => null));
}

function stopBrowserAI() {
  worker?.terminate();
  worker = undefined;
  enginePromise = undefined;
}

async function loadEngine(onProgress) {
  if (!await checkDevice()) {
    throw new Error("Tento prohlížeč nemá dostupné WebGPU. Na tomto zařízení zkus Qwen přes Cloudflare.");
  }
  const {CreateWebWorkerMLCEngine} = await import("https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js");
  worker = new Worker(new URL("./ai-vlakno.js",import.meta.url),{type:"module"});
  const currentWorker = worker;
  let deadline;
  try {
    return await new Promise((resolve,reject) => {
      let lastPercent = -1;
      const resetDeadline = () => {
        clearTimeout(deadline);
        deadline = setTimeout(()=>reject(new Error("Příprava modelu se zastavila.")),120000);
      };
      resetDeadline();
      currentWorker.addEventListener("error",()=>reject(new Error("Asistenta se nepodařilo spustit. Zkus obnovit stránku.")),{once:true});
      CreateWebWorkerMLCEngine(currentWorker,MODEL,{
        initProgressCallback: ({progress}) => {
          const percent = Math.round(progress*100);
          if (percent === lastPercent) return;
          lastPercent = percent;
          resetDeadline();
          onProgress(percent);
        }
      },{context_window_size:2048}).then(resolve,reject);
    });
  } finally { clearTimeout(deadline); }
}

export async function browserChat(messages, topic, onProgress = () => {}, scope = "") {
  enginePromise ||= loadEngine(onProgress).catch(error => {
    stopBrowserAI();
    throw error;
  });
  const engine = await enginePromise;
  const latest = messages.at(-1);
  const history = messages.slice(-3,-1).map(({role,content})=>({role,content:content.slice(0,320)}));
  const result = await engine.chat.completions.create({
    messages:[{role:"system",content:scope + "Pomáháš žákovi 9. třídy. Odpovídej česky, krátce a vysvětluj postup. Téma: " + topic.slice(0,120)},
      ...history,{role:"user",content:latest.content}],
    max_tokens:350,temperature:0.35
  });
  const answer = result.choices[0]?.message?.content?.trim();
  if (!answer) throw new Error("Místní model neodpověděl. Zkus otázku zkrátit.");
  return {answer};
}
