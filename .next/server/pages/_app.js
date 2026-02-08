const CHUNK_PUBLIC_PATH = "server/pages/_app.js";
const runtime = require("../chunks/ssr/[turbopack]_runtime.js");
runtime.loadChunk("server/chunks/ssr/[root-of-the-server]__50c78c1c._.js");
runtime.getOrInstantiateRuntimeModule("[project]/orchids-interview-prep-platform-main/orchids-interview-prep-platform-main/node_modules/next/app.js [ssr] (ecmascript)", CHUNK_PUBLIC_PATH);
module.exports = runtime.getOrInstantiateRuntimeModule("[project]/orchids-interview-prep-platform-main/orchids-interview-prep-platform-main/node_modules/next/app.js [ssr] (ecmascript)", CHUNK_PUBLIC_PATH).exports;
