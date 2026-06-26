export interface CurlConversion {
  ok: boolean;
  fetchCode: string;
  axiosCode: string;
  pythonCode: string;
  error?: string;
}

interface ParsedCurl {
  url: string;
  method: string;
  headers: Record<string, string>;
  data: string;
}

function splitArgs(input: string): string[] {
  const args: string[] = [];
  let current = "";
  let quote: "'" | '"' | null = null;
  let escape = false;

  for (const char of input.replace(/\\\r?\n/g, " ")) {
    if (escape) {
      current += char;
      escape = false;
      continue;
    }
    if (char === "\\") {
      escape = true;
      continue;
    }
    if ((char === "'" || char === '"') && !quote) {
      quote = char;
      continue;
    }
    if (quote === char) {
      quote = null;
      continue;
    }
    if (/\s/.test(char) && !quote) {
      if (current) args.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  if (current) args.push(current);
  return args;
}

function parseCurl(input: string): ParsedCurl {
  const args = splitArgs(input.trim());
  if (args[0] !== "curl") throw new Error("请输入以 curl 开头的命令");
  const parsed: ParsedCurl = { url: "", method: "GET", headers: {}, data: "" };

  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    const next = args[i + 1];
    if (arg === "-X" || arg === "--request") {
      parsed.method = next?.toUpperCase() || parsed.method;
      i++;
    } else if (arg === "-H" || arg === "--header") {
      const [key, ...rest] = (next || "").split(":");
      if (key && rest.length) parsed.headers[key.trim()] = rest.join(":").trim();
      i++;
    } else if (["-d", "--data", "--data-raw", "--data-binary"].includes(arg)) {
      parsed.data = next || "";
      parsed.method = parsed.method === "GET" ? "POST" : parsed.method;
      i++;
    } else if (!arg.startsWith("-") && !parsed.url) {
      parsed.url = arg;
    }
  }

  if (!parsed.url) throw new Error("未找到请求 URL");
  return parsed;
}

export function convertCurl(input: string): CurlConversion {
  if (!input.trim()) return { ok: true, fetchCode: "", axiosCode: "", pythonCode: "" };
  try {
    const parsed = parseCurl(input);
    const headers = JSON.stringify(parsed.headers, null, 2);
    const body = parsed.data ? `,\n  body: ${JSON.stringify(parsed.data)}` : "";
    const fetchCode = `await fetch(${JSON.stringify(parsed.url)}, {
  method: ${JSON.stringify(parsed.method)},
  headers: ${headers}${body}
});`;

    const axiosData = parsed.data ? `,\n  data: ${JSON.stringify(parsed.data)}` : "";
    const axiosCode = `await axios({
  url: ${JSON.stringify(parsed.url)},
  method: ${JSON.stringify(parsed.method.toLowerCase())},
  headers: ${headers}${axiosData}
});`;

    const pythonCode = `import requests

response = requests.request(
    ${JSON.stringify(parsed.method)},
    ${JSON.stringify(parsed.url)},
    headers=${JSON.stringify(parsed.headers, null, 4).replace(/"([^"]+)":/g, '"$1":')}${parsed.data ? `,
    data=${JSON.stringify(parsed.data)}` : ""}
)`;

    return { ok: true, fetchCode, axiosCode, pythonCode };
  } catch (error) {
    return {
      ok: false,
      fetchCode: "",
      axiosCode: "",
      pythonCode: "",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export const CURL_SAMPLE = `curl 'https://api.example.com/users' \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer token' \\
  --data-raw '{"name":"Ada"}'`;
