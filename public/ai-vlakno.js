import {WebWorkerMLCEngineHandler} from "https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js";

const engine = new WebWorkerMLCEngineHandler();
self.onmessage = event => engine.onmessage(event);
