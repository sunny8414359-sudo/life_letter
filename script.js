const consentModal = document.getElementById('consentModal');
const consentCheckbox = document.getElementById('consentCheckbox');
const agreeBtn = document.getElementById('agreeBtn');

function openPlatformAfterConsent() {
  document.body.classList.remove('consent-locked');
  if (consentModal) consentModal.classList.add('hidden');
}

// 每次進入網頁都重新顯示使用提醒。
// 不使用 sessionStorage，避免使用者上次同意後，重新整理時彈窗不再出現。
if (consentModal) {
  consentModal.classList.remove('hidden');
}
document.body.classList.add('consent-locked');

if (consentCheckbox && agreeBtn) {
  consentCheckbox.addEventListener('change', () => {
    agreeBtn.disabled = !consentCheckbox.checked;
  });
  agreeBtn.addEventListener('click', () => {
    if (consentCheckbox.checked) openPlatformAfterConsent();
  });
}

let DB = {};

const form = document.getElementById('letterForm');
const resultCard = document.getElementById('resultCard');
const resultText = document.getElementById('resultText');
const referenceText = document.getElementById('referenceText');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');

async function loadDatabase() {
  try {
    const response = await fetch('data/language_database.json', { cache: 'no-store' });
    if (response.ok) DB = await response.json();
  } catch (error) {
    DB = {};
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

function clean(text) {
  return (text || '')
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function stripEnding(text) {
  return clean(text).replace(/[。！？!?]+$/g, '');
}

function end(text) {
  const t = clean(text);
  if (!t) return '';
  return /[。！？.!?]$/.test(t) ? t : t + '。';
}

function soften(text) {
  return clean(text)
    .replace(/一切都是我的錯/g, '我知道自己有做得不好的地方')
    .replace(/都是我的錯/g, '我有需要承擔與面對的地方')
    .replace(/請原諒我/g, '也希望有一天，這份歉意能被你溫柔地收下')
    .replace(/我已長眠在銀河之中/g, '如果有一天我們必須面對分離')
    .replace(/我已離開世界/g, '如果有一天我不能再像以前一樣陪在你身邊')
    .replace(/你一定要好好活著/g, '我希望你能好好生活')
    .replace(/不要難過/g, '難過的時候，也請允許自己慢慢感受')
    .replace(/不要哭/g, '想哭的時候，也不需要逞強');
}

function splitSentences(text) {
  const t = soften(text);
  if (!t) return [];
  const parts = t
    .replace(/\n+/g, '。')
    .split(/(?<=[。！？!?])|[；;]/)
    .map(s => end(s.trim()))
    .filter(s => s.length > 1);
  return parts.length ? parts : [end(t)];
}

function joinSentences(sentences) {
  return sentences.map(end).join('');
}

function removeRepeatedLead(text, leads) {
  let t = clean(text);
  leads.forEach(lead => {
    const re = new RegExp('^' + lead.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[，,、：:\s]*');
    t = t.replace(re, '');
  });
  return t;
}

function relationNoun(relationship) {
  if ((relationship || '').includes('親子') || (relationship || '').includes('家庭')) return '家人';
  if ((relationship || '').includes('手足')) return '手足';
  if ((relationship || '').includes('伴侶')) return '伴侶';
  if ((relationship || '').includes('朋友')) return '朋友';
  if ((relationship || '').includes('長輩')) return '生命裡重要的長輩';
  if ((relationship || '').includes('自我')) return '自己';
  return '生命裡重要的人';
}

function toneSet(tone) {
  const sets = {
    '溫柔真誠': {
      opening: '有些話放在心裡很久了，我想用很真誠、也很溫柔的方式，好好寫給你。',
      memoryLead: '我一直記得',
      reflection: '回頭看，那些看似平凡的片刻，其實都在我心裡留下了很深的位置。',
      closing: '願這些文字能把我的感謝、歉意、愛與祝福，好好地交到你手上。'
    },
    '平靜克制': {
      opening: '這些話我想了很久，最後還是希望能平靜地寫下來。',
      memoryLead: '我記得',
      reflection: '很多事情過去以後，我才更清楚地知道，有些心意需要被好好說出來。',
      closing: '願你未來的日子平安順心，也願我們之間重要的部分能被好好安放。'
    },
    '感性細膩': {
      opening: '當我回想起我們之間的那些片段，很多細小卻深刻的感受又慢慢浮現。',
      memoryLead: '我最常想起的，是',
      reflection: '那些畫面也許不是什麼轟轟烈烈的大事，卻像光一樣，照在我生命裡很柔軟的地方。',
      closing: '願這份愛和記憶，不只停在失去或遺憾裡，也能成為往後日子裡溫柔的力量。'
    },
    '簡短直接': {
      opening: '我想把幾句最重要的話，好好寫給你。',
      memoryLead: '我記得',
      reflection: '有些事不一定說得很長，但我希望你知道，我是真心的。',
      closing: '謝謝你，也願你平安。'
    },
    '正式莊重': {
      opening: '謹以這封信，向你表達我心中重要的感謝、歉意、愛與祝福。',
      memoryLead: '我仍記得',
      reflection: '回顧過往，我深知這段關係在我的生命中具有無可取代的意義。',
      closing: '願這封信能承載我真摯的心意，也願你未來平安順遂。'
    }
  };
  return sets[tone] || sets['溫柔真誠'];
}

function openingLine(data) {
  const recipient = clean(data.recipient) || '你';
  if ((data.relationship || '').includes('自我')) return '親愛的自己：';
  if (/^親愛的/.test(recipient)) return recipient + '：';
  return '親愛的' + recipient + '：';
}

function composeMemory(data, tone) {
  const memory = clean(data.memory);
  if (memory) {
    return `${tone.memoryLead}${stripEnding(memory)}。${tone.reflection}`;
  }
  const thanks = splitSentences(data.thanks)[0];
  const love = splitSentences(data.love)[0];
  if (thanks || love) {
    return `想到你，我最先浮現的不是什麼宏大的場面，而是那些被你陪伴、被你放在心上的時刻。${tone.reflection}`;
  }
  return tone.reflection;
}

function composeThanksLove(data) {
  const thanks = removeRepeatedLead(soften(data.thanks), ['謝謝你', '謝謝']);
  const love = removeRepeatedLead(soften(data.love), ['我愛你', '其實我很愛你', '我很愛你', '我想讓你知道']);
  const relation = relationNoun(data.relationship);

  if (thanks && love) {
    return `我想先謝謝你，${stripEnding(thanks)}。也想讓你知道，${stripEnding(love)}。對我來說，你不只是${relation}，也是我生命裡很重要、很想珍惜的存在。`;
  }
  if (thanks) {
    return `我想先謝謝你，${stripEnding(thanks)}。這些事情也許你不一定一直記得，但對我來說，它們都曾經真實地支撐過我。`;
  }
  if (love) {
    return `有一件事我一直想讓你知道：${stripEnding(love)}。也許我平常不太會表達，但這份在乎一直都在。`;
  }
  return `謝謝你出現在我的生命裡。也許我不是每一次都能把心意說得完整，但你對我而言，一直都是很重要的人。`;
}

function composeSorry(data) {
  const sorry = removeRepeatedLead(soften(data.sorry), ['對不起', '很抱歉', '抱歉']);
  if (!sorry) {
    return `如果過去有些時候，我沒有把話說好、沒有好好理解你，也希望你知道，那不是因為你不重要，而是因為我還不夠懂得如何表達。`;
  }
  return `在感謝和愛之外，我也有一些抱歉想好好說出口。對不起，${stripEnding(sorry)}。我不想只是輕輕帶過這份遺憾，而是想誠實地承認：有些地方我確實做得不夠好，也讓你承受了本來不該由你一個人承擔的感受。`;
}

function composeGoodbye(data) {
  const goodbye = removeRepeatedLead(soften(data.goodbye), ['希望', '我希望', '最後']);
  if (!goodbye) {
    return `往後的日子裡，我希望你能好好照顧自己，慢慢走向更平安、更明亮的生活。`;
  }
  return `最後，我想把這份祝福留給你。希望${stripEnding(goodbye)}。如果某些時候你想起這封信，願它帶給你的不是沉重，而是一點被愛著、被祝福著的感覺。`;
}

function composeLongExpansion(data, tone) {
  const relation = relationNoun(data.relationship);
  if ((data.relationship || '').includes('伴侶')) {
    return `我知道，有些愛不是每天掛在嘴邊才算數。有時候它藏在擔心裡、藏在叮嚀裡，也藏在那些想靠近卻不知道怎麼開口的沉默裡。正因為你是我摯愛的${relation}，我才更希望你不要把所有責任都往自己身上扛。你已經很努力了，也值得在未來的日子裡，被生活溫柔地接住。`;
  }
  if ((data.relationship || '').includes('家庭') || (data.relationship || '').includes('親子') || (data.relationship || '').includes('手足')) {
    return `家人之間的愛，有時候很安靜，甚至有些彆扭。我們不一定每次都能把話說得漂亮，也不一定每個擁抱都來得及給出去。可是那些照顧、擔心、等待和陪伴，其實早就一點一點成為我心裡很深的牽掛。`;
  }
  if ((data.relationship || '').includes('朋友')) {
    return `朋友之間很珍貴的地方，是即使生活把彼此帶往不同方向，曾經真心陪過的一段路也不會因此消失。我一直感謝那些你願意聽我說話、願意理解我的時刻。`;
  }
  return `人和人之間能夠相遇，本來就不是理所當然。能在某段生命裡和你有過交會，對我來說，是一件值得感謝，也值得好好記住的事。`;
}

function buildLetter(data) {
  const tone = toneSet(data.tone);
  const length = data.length || '中版';
  const paragraphs = [];

  paragraphs.push(openingLine(data));
  paragraphs.push(tone.opening);

  if (length !== '短版') paragraphs.push(composeMemory(data, tone));
  paragraphs.push(composeThanksLove(data));

  if (length === '長版') paragraphs.push(composeLongExpansion(data, tone));

  paragraphs.push(composeSorry(data));
  paragraphs.push(composeGoodbye(data));
  paragraphs.push(tone.closing);
  paragraphs.push('珍重。');

  return paragraphs.filter(Boolean).map(p => clean(p)).join('\n\n');
}

function pickPatterns(category, relationship) {
  const patterns = DB.language_patterns || [];
  const rel = relationNoun(relationship);
  const matched = patterns.filter(p => p.category === category && (p.relationship || '').includes(rel));
  const fallback = patterns.filter(p => p.category === category);
  return (matched.length ? matched : fallback).slice(0, 2);
}

function buildReferences(data) {
  const annotations = DB.annotations || [];
  const rel = relationNoun(data.relationship);
  const matched = annotations.filter(item => (item.relationship || '').includes(rel)).slice(0, 3);
  const parts = [];
  parts.push('本次生成邏輯：共同回憶／具體畫面 → 感謝與愛 → 遺憾與道歉 → 祝福與安放。');
  if (matched.length) {
    parts.push('\n參考資料標註：');
    matched.forEach(item => parts.push(`- ${item.id}｜${(item.categories || []).join('、')}｜${item.learnable_pattern}`));
  }
  parts.push('\n參考句型：');
  ['道謝', '道歉', '道愛', '道別'].forEach(cat => {
    pickPatterns(cat, data.relationship).forEach(p => parts.push(`- ${cat}｜${p.safe_example}`));
  });
  parts.push('\n安全處理：避免生成具體自傷方法、死亡計畫、強烈自責或鼓勵離開生命的語句。');
  return parts.join('\n');
}

function crisisMessage() {
  return '我注意到你現在寫下的內容裡，可能有很強烈的痛苦或危險訊號。\n\n這封信可以先暫停一下。你不需要急著完成任何告別，也不需要一個人承受這些。\n\n請先聯繫身邊信任的人，或立刻尋求當地緊急協助。如果你人在台灣，也可以撥打 1925 安心專線、1995 生命線、1980 張老師，或在有立即危險時撥打 119／110。';
}

form.addEventListener('submit', (event) => {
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
      resultText.textContent = buildLetter(data);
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
