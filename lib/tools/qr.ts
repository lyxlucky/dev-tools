import QRCode from "qrcode";

export interface QrResult {
  ok: boolean;
  svg: string;
  size: number;
  error?: string;
}

export async function generateQrSvg(input: string): Promise<QrResult> {
  const text = input || "DevKit";
  try {
    const svg = await QRCode.toString(text, {
      type: "svg",
      errorCorrectionLevel: "M",
      margin: 4,
      color: {
        dark: "#111111",
        light: "#ffffff",
      },
    });

    const sizeMatch = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    const size = sizeMatch ? Number(sizeMatch[1]) : 0;
    return { ok: true, svg, size };
  } catch (error) {
    return {
      ok: false,
      svg: "",
      size: 0,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export const QR_SAMPLE = "https://example.com/tools";
