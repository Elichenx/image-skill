#!/usr/bin/env node
/**
 * liuhua-image generate script
 * API: https://sd.exacg.cc/api/v1/generate_image
 * Model: zimage (model_index=5)
 *
 * Usage:
 *   EXACG_API_KEY=sk-xxx node generate.js "prompt text" portrait
 *   EXACG_API_KEY=sk-xxx node generate.js "prompt text" landscape
 *   # 默认比例: portrait (9:16)
 */

const fs = require('fs');
const path = require('path');

const API_URL = process.env.EXACG_API_URL || 'https://sd.exacg.cc/api/v1/generate_image';
const MODEL_INDEX = Number(process.env.ZIMAGE_MODEL_INDEX || '5');

function getArg(name) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith('--')) return process.argv[idx + 1];
  return undefined;
}

function parseRatio(input) {
  const v = (input || 'portrait').toLowerCase();
  if (v === 'portrait' || v === 'p') return { width: 864, height: 1536, ratio: 'portrait' };
  return { width: 1536, height: 864, ratio: 'landscape' };
}

async function run() {
  const prompt = process.argv[2];
  const ratioArg = process.argv[3] || 'portrait';
  const API_KEY = process.env.EXACG_API_KEY || getArg('api-key');

  if (!prompt) {
    throw new Error('缺少提示词。用法: node generate.js "提示词" [portrait|landscape] [--api-key sk-xxx]');
  }
  if (!API_KEY) {
    throw new Error('缺少 EXACG_API_KEY（或传 --api-key）。');
  }

  const { width, height, ratio } = parseRatio(ratioArg);
  const payload = {
    prompt,
    negative_prompt:
      process.env.EXACG_NEGATIVE_PROMPT ||
      'lowres, bad anatomy, bad hands, extra fingers, missing fingers, deformed, blurry, watermark, text, logo, worst quality, low quality',
    width,
    height,
    steps: Number(process.env.EXACG_STEPS || '20'),
    cfg: Number(process.env.EXACG_CFG || '7'),
    seed_like: Number(process.env.EXACG_SEED_LIKE || '0'),
    model_index: MODEL_INDEX,
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const raw = await res.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error(`接口返回非 JSON (HTTP ${res.status}): ${raw.slice(0, 300)}`);
  }

  if (!res.ok || (data.code && data.code !== 200)) {
    throw new Error(`生图失败 (HTTP ${res.status}): ${JSON.stringify(data).slice(0, 500)}`);
  }

  const imageUrl = data?.data?.image_url || data?.image_url;
  if (!imageUrl) {
    throw new Error(`未返回 image_url: ${JSON.stringify(data).slice(0, 500)}`);
  }

  const imageRes = await fetch(imageUrl);
  if (!imageRes.ok) {
    throw new Error(`下载图片失败: ${imageRes.status} ${imageRes.statusText}`);
  }

  const ext = (new URL(imageUrl).pathname.split('.').pop() || 'jpg').slice(0, 5);
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const outDir = path.join(__dirname, 'outputs');
  const outPath = path.join(outDir, `liuhua-${ratio}-${ts}.${ext}`);

  fs.mkdirSync(outDir, { recursive: true });
  const buffer = Buffer.from(await imageRes.arrayBuffer());
  fs.writeFileSync(outPath, buffer);

  // 机器可读输出，方便上层 agent 解析
  console.log(
    JSON.stringify(
      {
        ok: true,
        model_index: MODEL_INDEX,
        ratio,
        width,
        height,
        filePath: outPath,
        imageUrl,
        points_left: data?.data?.points_left,
      },
      null,
      2,
    ),
  );
}

run().catch((err) => {
  console.error(err?.message || String(err));
  process.exit(1);
});
