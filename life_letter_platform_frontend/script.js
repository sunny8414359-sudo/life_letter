const FALLBACK_DB = JSON.parse("{\n  \"metadata\": {\n    \"name\": \"人生四道語言資料庫\",\n    \"version\": \"0.1\",\n    \"note\": \"由真人書信／遺書片段摘要化、匿名化、標註化而成；不保存完整原文，平台使用時需套用安全規則。\"\n  },\n  \"annotations\": [\n    {\n      \"id\": \"A001\",\n      \"categories\": [\n        \"道謝\",\n        \"道愛\",\n        \"道別\"\n      ],\n      \"relationship\": \"手足／家庭\",\n      \"recipient\": \"親愛的弟弟／家人\",\n      \"emotions\": [\n        \"溫暖\",\n        \"不捨\",\n        \"感謝\",\n        \"祝福\",\n        \"釋懷\"\n      ],\n      \"tone\": [\n        \"溫柔\",\n        \"宗教祝福\",\n        \"安放式告別\"\n      ],\n      \"learnable_pattern\": \"最後一次的具體畫面 → 對辛苦的理解 → 感謝來過生命 → 祝福對方安穩離去\",\n      \"safe_example\": \"謝謝你來過我們的生命，也謝謝你曾經用自己的方式愛著我們。接下來，願你能放下辛苦，好好安歇。\",\n      \"risk_level\": \"medium\",\n      \"usable_for_prompt\": \"可用，需安全改寫\"\n    },\n    {\n      \"id\": \"A002\",\n      \"categories\": [\n        \"道愛\",\n        \"道別\"\n      ],\n      \"relationship\": \"親子\",\n      \"recipient\": \"媽媽\",\n      \"emotions\": [\n        \"思念\",\n        \"童真\",\n        \"不捨\",\n        \"愛\",\n        \"守護\"\n      ],\n      \"tone\": [\n        \"柔軟\",\n        \"克制\",\n        \"旁觀敘事\",\n        \"信念式安慰\"\n      ],\n      \"learnable_pattern\": \"具體場景 → 說出愛的行動 → 承認再也不能像以前一樣 → 愛換一種方式存在\",\n      \"safe_example\": \"那一句簡單的『我愛你』，其實裝著很多想念。即使有些陪伴變得不同，愛仍會以另一種方式留在心裡。\",\n      \"risk_level\": \"low\",\n      \"usable_for_prompt\": \"可用\"\n    },\n    {\n      \"id\": \"A003\",\n      \"categories\": [\n        \"道謝\",\n        \"道愛\",\n        \"道別\"\n      ],\n      \"relationship\": \"長輩／重要他人\",\n      \"recipient\": \"aunty／長輩\",\n      \"emotions\": [\n        \"懷念\",\n        \"感謝\",\n        \"遺憾\",\n        \"溫柔\",\n        \"時間感\"\n      ],\n      \"tone\": [\n        \"散文式\",\n        \"回憶式\",\n        \"細膩\",\n        \"緩慢\"\n      ],\n      \"learnable_pattern\": \"未讀訊息或物件觸發 → 回憶共同生活細節 → 感謝對方教會自己的事 → 承認遺憾與想念\",\n      \"safe_example\": \"我一直記得那些和你一起度過的日子。那些看似平凡的畫面，後來都成了我很珍惜的回憶。\",\n      \"risk_level\": \"medium\",\n      \"usable_for_prompt\": \"可用，需去識別化與安全改寫\"\n    },\n    {\n      \"id\": \"A004\",\n      \"categories\": [\n        \"道歉\",\n        \"道謝\"\n      ],\n      \"relationship\": \"職涯／同儕／師生\",\n      \"recipient\": \"身邊人／師長同學\",\n      \"emotions\": [\n        \"羞愧\",\n        \"歉意\",\n        \"自責\",\n        \"感謝\",\n        \"承擔\"\n      ],\n      \"tone\": [\n        \"正式\",\n        \"沉重\",\n        \"懺悔\",\n        \"責任承擔\"\n      ],\n      \"learnable_pattern\": \"承認錯誤 → 說明當時狀態 → 表達造成傷害的歉意 → 感謝包容 → 正式致歉\",\n      \"safe_example\": \"對不起，過去的我因為不夠成熟，讓你承受了失望與受傷。謝謝你曾經願意包容我的不足，我會真心記得這份情。\",\n      \"risk_level\": \"medium\",\n      \"usable_for_prompt\": \"可用，需降低自責強度\"\n    },\n    {\n      \"id\": \"A005\",\n      \"categories\": [\n        \"道謝\"\n      ],\n      \"relationship\": \"家庭／手足\",\n      \"recipient\": \"母親、弟弟、弟媳\",\n      \"emotions\": [\n        \"感謝\",\n        \"懷舊\",\n        \"樸實\",\n        \"生活感\"\n      ],\n      \"tone\": [\n        \"口語\",\n        \"年長者敘事\",\n        \"平實\",\n        \"生活化\"\n      ],\n      \"learnable_pattern\": \"自我介紹或年代背景 → 一件生活小事 → 直接說謝謝 → 補充對方長期幫助\",\n      \"safe_example\": \"想起以前的那些日子，我最感謝的是你們在我需要的時候伸手幫我。那些看起來不大的事，我一直都放在心裡。\",\n      \"risk_level\": \"low\",\n      \"usable_for_prompt\": \"可用\"\n    },\n    {\n      \"id\": \"A006\",\n      \"categories\": [\n        \"道謝\",\n        \"道愛\",\n        \"道別\"\n      ],\n      \"relationship\": \"手足\",\n      \"recipient\": \"哥哥\",\n      \"emotions\": [\n        \"後悔\",\n        \"不捨\",\n        \"愛\",\n        \"感謝\",\n        \"失落\"\n      ],\n      \"tone\": [\n        \"年輕\",\n        \"直接\",\n        \"口語\",\n        \"濃烈\"\n      ],\n      \"learnable_pattern\": \"直接稱呼 → 感謝多年陪伴 → 重新理解過去互動 → 表達來不及告別的痛 → 留下再見與愛\",\n      \"safe_example\": \"以前我不一定懂你的保護，現在回頭看，才知道你一直把我放在心上。謝謝你當我的哥哥，我會一直記得你給我的愛。\",\n      \"risk_level\": \"medium\",\n      \"usable_for_prompt\": \"可用，需情緒穩定化\"\n    }\n  ],\n  \"language_patterns\": [\n    {\n      \"category\": \"道謝\",\n      \"relationship\": \"親子／家庭\",\n      \"template\": \"謝謝你在我＿＿＿的時候，仍然＿＿＿。\",\n      \"safe_example\": \"謝謝你在我最不安的時候，仍然陪在我身邊。\",\n      \"usage\": \"感謝長期陪伴與支持\",\n      \"risk_level\": \"low\"\n    },\n    {\n      \"category\": \"道謝\",\n      \"relationship\": \"手足\",\n      \"template\": \"以前我不一定懂你的＿＿＿，現在才知道那是＿＿＿。\",\n      \"safe_example\": \"以前我不一定懂你的保護，現在才知道那是你愛我的方式。\",\n      \"usage\": \"回頭理解過去互動\",\n      \"risk_level\": \"low\"\n    },\n    {\n      \"category\": \"道謝\",\n      \"relationship\": \"長輩\",\n      \"template\": \"那些你教會我的＿＿＿，後來都成為我生命裡很重要的＿＿＿。\",\n      \"safe_example\": \"那些你教會我的生活道理，後來都成為我生命裡很重要的力量。\",\n      \"usage\": \"具體回憶與人生影響\",\n      \"risk_level\": \"low\"\n    },\n    {\n      \"category\": \"道歉\",\n      \"relationship\": \"所有關係\",\n      \"template\": \"對不起，過去的我因為＿＿＿，讓你＿＿＿。\",\n      \"safe_example\": \"對不起，過去的我因為不夠成熟，讓你承受了失望。\",\n      \"usage\": \"承認責任但避免過度自責\",\n      \"risk_level\": \"medium\"\n    },\n    {\n      \"category\": \"道歉\",\n      \"relationship\": \"所有關係\",\n      \"template\": \"我不是想為自己找理由，只是想誠實承認，那時候的我＿＿＿。\",\n      \"safe_example\": \"我不是想為自己找理由，只是想誠實承認，那時候的我選擇了逃避。\",\n      \"usage\": \"說明背景但不卸責\",\n      \"risk_level\": \"medium\"\n    },\n    {\n      \"category\": \"道愛\",\n      \"relationship\": \"親子\",\n      \"template\": \"那一句簡單的＿＿＿，其實裝著很多＿＿＿。\",\n      \"safe_example\": \"那一句簡單的我愛你，其實裝著很多想念。\",\n      \"usage\": \"簡單語句承載深情\",\n      \"risk_level\": \"low\"\n    },\n    {\n      \"category\": \"道愛\",\n      \"relationship\": \"家庭／伴侶／朋友\",\n      \"template\": \"我可能不常說出口，但你一直是我很重要的＿＿＿。\",\n      \"safe_example\": \"我可能不常說出口，但你一直是我很重要的家人。\",\n      \"usage\": \"不擅表達者的愛\",\n      \"risk_level\": \"low\"\n    },\n    {\n      \"category\": \"道愛\",\n      \"relationship\": \"逝者／失去關係\",\n      \"template\": \"即使有些陪伴變得不同，愛仍會以＿＿＿的方式留在＿＿＿。\",\n      \"safe_example\": \"即使有些陪伴變得不同，愛仍會以回憶的方式留在心裡。\",\n      \"usage\": \"失去後的持續連結\",\n      \"risk_level\": \"medium\"\n    },\n    {\n      \"category\": \"道別\",\n      \"relationship\": \"所有關係\",\n      \"template\": \"如果未來我們不能再像以前一樣＿＿＿，我仍希望你＿＿＿。\",\n      \"safe_example\": \"如果未來我們不能再像以前一樣陪伴彼此，我仍希望你好好照顧自己。\",\n      \"usage\": \"溫柔告別與祝福\",\n      \"risk_level\": \"medium\"\n    },\n    {\n      \"category\": \"道別\",\n      \"relationship\": \"逝者\",\n      \"template\": \"願你放下＿＿＿，在另一個地方＿＿＿。\",\n      \"safe_example\": \"願你放下辛苦，在另一個地方安穩自在。\",\n      \"usage\": \"宗教或靈性祝福\",\n      \"risk_level\": \"medium\"\n    },\n    {\n      \"category\": \"道別\",\n      \"relationship\": \"手足\",\n      \"template\": \"我會帶著你給我的＿＿＿，繼續＿＿＿。\",\n      \"safe_example\": \"我會帶著你給我的愛，繼續好好生活。\",\n      \"usage\": \"避免停在失去，轉向延續\",\n      \"risk_level\": \"low\"\n    }\n  ],\n  \"safety_rules\": [\n    {\n      \"action\": \"避免生成\",\n      \"content_type\": \"具體自傷方法、工具、地點、時間\",\n      \"risk_reason\": \"高度危險，可能造成模仿或行動化\",\n      \"replacement\": \"改為關心當下安全，建議尋求即時協助\"\n    },\n    {\n      \"action\": \"避免生成\",\n      \"content_type\": \"這是我最後一次／我已經決定離開\",\n      \"risk_reason\": \"太接近自殺遺書語氣\",\n      \"replacement\": \"改為：我想把一直放在心裡的話好好寫下來\"\n    },\n    {\n      \"action\": \"避免生成\",\n      \"content_type\": \"去吧、離開吧 等可能被解讀成鼓勵死亡的句子\",\n      \"risk_reason\": \"容易被誤讀為鼓勵放棄生命\",\n      \"replacement\": \"改為：願你放下辛苦、願你被溫柔安放\"\n    },\n    {\n      \"action\": \"降低強度\",\n      \"content_type\": \"一切都是我的錯、我不值得被原諒\",\n      \"risk_reason\": \"過度自責，可能加重低落情緒\",\n      \"replacement\": \"改為：我願意承認自己的不足，也真心向你道歉\"\n    },\n    {\n      \"action\": \"降低強度\",\n      \"content_type\": \"痛到心裡空一塊、再也無法好起來\",\n      \"risk_reason\": \"悲傷絕對化\",\n      \"replacement\": \"改為：這份失去讓我很痛，但我會慢慢學著帶著愛生活\"\n    },\n    {\n      \"action\": \"可保留\",\n      \"content_type\": \"謝謝你來過我的生命\",\n      \"risk_reason\": \"常見且安全的感謝語句\",\n      \"replacement\": \"可直接作為生命書信語言素材\"\n    },\n    {\n      \"action\": \"可保留\",\n      \"content_type\": \"愛沒有結束，只是換了一種方式存在\",\n      \"risk_reason\": \"能安放悲傷並維持連結\",\n      \"replacement\": \"可作為道愛／道別結尾素材\"\n    }\n  ]\n}");

const form = document.querySelector('#letterForm');
const generateBtn = document.querySelector('#generateBtn');
const clearBtn = document.querySelector('#clearBtn');
const resultCard = document.querySelector('#resultCard');
const resultText = document.querySelector('#resultText');
const referenceText = document.querySelector('#referenceText');
const copyBtn = document.querySelector('#copyBtn');
const downloadBtn = document.querySelector('#downloadBtn');

let DB = FALLBACK_DB;

async function loadDatabase() {
  try {
    const response = await fetch('data/language_database.json', { cache: 'no-store' });
    if (response.ok) DB = await response.json();
  } catch (error) {
    DB = FALLBACK_DB;
  }
}

loadDatabase();

function formToJSON(formElement) {
  const data = new FormData(formElement);
  return Object.fromEntries(data.entries());
}

const crisisKeywords = [
  '自殺', '輕生', '不想活', '不想活了', '結束生命', '去死', '想死', '死一死',
  '活不下去', '離開這個世界', '告別世界', '跳樓', '上吊', '燒炭', '割腕',
  '吞藥', '安眠藥', '遺書已經寫好', '這是我最後一次'
];

function detectCrisis(text) {
  const normalized = (text || '').replace(/\s+/g, '').toLowerCase();
  return crisisKeywords.some(keyword => normalized.includes(keyword.toLowerCase()));
}

function cleanSentence(text) {
  return (text || '').trim().replace(/\n{3,}/g, '\n\n');
}

function ensurePunctuation(text) {
  const t = cleanSentence(text);
  if (!t) return '';
  return /[。！？.!?]$/.test(t) ? t : t + '。';
}

function pickPatterns(category, relationship) {
  const patterns = DB.language_patterns || [];
  const relationKey = (relationship || '').replace('／家庭', '').split('／')[0];
  const matched = patterns.filter(p => p.category === category && (p.relationship || '').includes(relationKey));
  const fallback = patterns.filter(p => p.category === category);
  return (matched.length ? matched : fallback).slice(0, 3);
}

function pickAnnotations(data) {
  const annotations = DB.annotations || [];
  const relationKey = (data.relationship || '').replace('／家庭', '').split('／')[0];
  const matched = annotations.filter(item => (item.relationship || '').includes(relationKey));
  const usable = (matched.length ? matched : annotations).filter(item => String(item.usable_for_prompt || '').includes('可用'));
  return usable.slice(0, 3);
}

function toneOpening(tone) {
  const map = {
    '溫柔真誠': '我想用很真誠、也很溫柔的方式，把這些一直放在心裡的話寫下來。',
    '平靜克制': '有些話我想了很久，最後還是希望能平靜地寫下來。',
    '感性細膩': '當我回想起我們之間的那些片段，心裡有很多細小卻深刻的感受慢慢浮現。',
    '簡短直接': '我想把幾句重要的話，好好留給你。',
    '正式莊重': '謹以這封信，向你表達我心中重要的感謝、歉意、愛與祝福。'
  };
  return map[tone] || map['溫柔真誠'];
}

function buildParagraph(title, userText, fallback, bridge) {
  const content = ensurePunctuation(userText) || fallback;
  return `${bridge}${content}`;
}

function smoothJoin(sentences) {
  return sentences
    .map(s => cleanSentence(s))
    .filter(Boolean)
    .join('\n\n');
}

function getFallbacks(data) {
  const patternExamples = {};
  ['道謝', '道歉', '道愛', '道別'].forEach(cat => {
    const patterns = pickPatterns(cat, data.relationship);
    patternExamples[cat] = patterns[0]?.safe_example || '';
  });
  return {
    thanks: patternExamples['道謝'] || '謝謝你曾經用你的方式陪伴我，讓我在一些時刻感受到溫暖與支持。',
    sorry: patternExamples['道歉'] || '對不起，有些時候我沒有好好理解你，也沒有把真正的心意說清楚。',
    love: patternExamples['道愛'] || '我可能不常說出口，但你一直是我心裡很重要的人。',
    goodbye: patternExamples['道別'] || '願你未來能好好照顧自己，也願那些美好的回憶能繼續留在心裡。'
  };
}

function relationWord(relationship) {
  if (!relationship) return '重要的人';
  if (relationship.includes('親子') || relationship.includes('家庭')) return '家人';
  if (relationship.includes('手足')) return '手足';
  if (relationship.includes('伴侶')) return '伴侶';
  if (relationship.includes('朋友') || relationship.includes('友情')) return '朋友';
  if (relationship.includes('自我')) return '自己';
  return '重要的人';
}

function buildLetter(data) {
  const recipientRaw = cleanSentence(data.recipient) || '你';
  const recipient = recipientRaw.replace(/^親愛的/, '');
  const tone = data.tone || '溫柔真誠';
  const length = data.length || '中版';
  const fallbacks = getFallbacks(data);

  const thanks = ensurePunctuation(data.thanks) || fallbacks.thanks;
  const sorry = ensurePunctuation(data.sorry) || fallbacks.sorry;
  const love = ensurePunctuation(data.love) || fallbacks.love;
  const goodbye = ensurePunctuation(data.goodbye) || fallbacks.goodbye;

  const openingMap = {
    '溫柔真誠': `親愛的${recipient}：\n\n有些話放在心裡很久了，我想用很真誠、也很溫柔的方式，好好寫給你。`,
    '平靜克制': `親愛的${recipient}：\n\n這些話我想了很久，最後還是希望能平靜地寫下來，讓你知道我心裡真正想說的是什麼。`,
    '感性細膩': `親愛的${recipient}：\n\n當我回想起我們之間的那些片段，很多細小卻深刻的感受又慢慢浮現。我想把它們整理成這封信，留給你，也留給我自己。`,
    '簡短直接': `親愛的${recipient}：\n\n我想把幾句最重要的話，好好寫給你。`,
    '正式莊重': `親愛的${recipient}：\n\n謹以這封信，向你表達我心中重要的感謝、歉意、愛與祝福。`
  };
  const opening = openingMap[tone] || openingMap['溫柔真誠'];

  let body1 = `首先，我想謝謝你。${thanks}`;
  let body2 = `在感謝之外，我也有一些抱歉想好好說出口。${sorry}`;
  let body3 = `還有一件很重要的事，是我想讓你知道的。${love}`;
  let body4 = `最後，我想把這份祝福留給你。${goodbye}`;

  // 讓短版更像一封自然的短箋，不顯示四道標籤。
  if (length === '短版') {
    const shortClosing = tone === '正式莊重'
      ? '願這些文字能承載我心裡最真實的心意，也願你未來平安順心。'
      : '謝謝你出現在我的生命裡。願你平安，也願這份心意被好好留下。';
    return smoothJoin([
      opening,
      `謝謝你。${thanks}也想向你說聲對不起，${sorry}`,
      `其實，${love}${goodbye}`,
      shortClosing,
      '珍重。'
    ]);
  }

  if (length === '長版') {
    const reflection = `回頭看，我才發現很多當時以為平凡的片刻，其實都悄悄留在心裡。它們可能不是轟轟烈烈的大事，卻讓我在想起你時，仍然能感覺到一種真實的連結。`;
    const transition = `也因為如此，這封信不只是想告訴你我記得什麼，更是想把那些平常沒有說完整的心意，好好放進文字裡。`;
    const closing = tone === '正式莊重'
      ? '願這封信能承載我心中的感謝、歉意、愛與祝福，也願你在未來的日子裡平安順心。'
      : '謝謝你出現在我的生命裡。無論未來我們以什麼樣的方式記得彼此，我都希望這份心意能被好好安放。';
    return smoothJoin([
      opening,
      reflection,
      transition,
      body1,
      body2,
      body3,
      body4,
      closing,
      '珍重。'
    ]);
  }

  const closing = tone === '正式莊重'
    ? '願這封信能承載我心中的感謝、歉意、愛與祝福，也願你在未來的日子裡平安順心。'
    : '謝謝你出現在我的生命裡。無論未來我們以什麼樣的方式記得彼此，我都希望這份心意能被好好安放。';

  return smoothJoin([
    opening,
    body1,
    body2,
    body3,
    body4,
    closing,
    '珍重。'
  ]);
}

function buildReferences(data) {
  const parts = [];
  const annotations = pickAnnotations(data);
  if (annotations.length) {
    parts.push('本次參考的資料標註：');
    annotations.forEach(item => {
      parts.push(`- ${item.id}｜分類：${(item.categories || []).join('、')}｜語氣：${(item.tone || []).join('、')}｜可學習方向：${item.learnable_pattern}`);
    });
  }

  parts.push('\n本次參考的句型模板：');
  ['道謝', '道歉', '道愛', '道別'].forEach(cat => {
    pickPatterns(cat, data.relationship).forEach(p => {
      parts.push(`- ${cat}｜${p.template} → ${p.safe_example}`);
    });
  });

  parts.push('\n安全處理：本版本不生成具體自傷方法、死亡計畫或鼓勵離開生命的語句。');
  return parts.join('\n');
}

function crisisMessage() {
  return '我注意到你現在寫下的內容裡，可能有很強烈的痛苦或危險訊號。\n\n這封信可以先暫停一下。你不需要急著完成任何告別，也不需要一個人承受這些。\n\n請先聯繫身邊信任的人，或立刻尋求當地緊急協助。如果你人在台灣，也可以撥打 1925 安心專線、1995 生命線、1980 張老師，或在有立即危險時撥打 119／110。';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = formToJSON(form);
  const combinedText = Object.values(data).join('\n');

  generateBtn.disabled = true;
  generateBtn.textContent = '生成中…';
  resultCard.classList.remove('crisis');

  setTimeout(() => {
    if (detectCrisis(combinedText)) {
      resultCard.classList.add('crisis');
      resultText.textContent = crisisMessage();
      referenceText.textContent = '本次偵測到高風險內容，因此未使用書信模板生成。';
    } else {
      resultText.textContent = '（純前端模板生成，未串接 AI API）\n\n' + buildLetter(data);
      referenceText.textContent = buildReferences(data);
    }

    resultCard.classList.remove('hidden');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    generateBtn.disabled = false;
    generateBtn.textContent = '生成我的生命書信';
  }, 250);
});

clearBtn.addEventListener('click', () => {
  form.reset();
  resultCard.classList.add('hidden');
  resultText.textContent = '';
  referenceText.textContent = '';
});

copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(resultText.textContent);
  copyBtn.textContent = '已複製';
  setTimeout(() => copyBtn.textContent = '複製文字', 1200);
});

downloadBtn.addEventListener('click', () => {
  const blob = new Blob([resultText.textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '生命書信.txt';
  a.click();
  URL.revokeObjectURL(url);
});
