
const userText = document.getElementById("userText");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

// 감정 분석 사전
const emotionWords = {
  "슬픔": ["슬프", "눈물", "이별", "그립", "외롭", "울", "아픔", "상처"],
  "기쁨": ["행복", "웃음", "기쁘", "즐겁", "설레", "사랑", "좋아"],
  "분노": ["화나", "분노", "짜증", "미워", "억울"],
  "불안": ["걱정", "두렵", "불안", "무섭", "초조"],
  "희망": ["꿈", "희망", "미래", "빛", "기대", "시작"]
};

// 분위기 분석 사전
const moods = {
  "따뜻한": ["사랑", "햇살", "포근", "가족", "봄", "웃음"],
  "쓸쓸한": ["비", "밤", "혼자", "이별", "눈물", "그립"],
  "희망적인": ["꿈", "빛", "미래", "시작", "희망"],
  "긴장감 있는": ["두렵", "어둠", "위험", "불안", "무섭"]
};

// 문장 개선 사전
const alternatives = {
  "슬프다": "마음 한구석에 조용히 비가 내린다.",
  "좋다": "마음속에 작은 기쁨이 피어난다.",
  "외롭다": "세상에 홀로 남겨진 듯한 기분이다.",
  "힘들다": "긴 터널을 천천히 지나가는 기분이다.",
  "예쁘다": "눈길을 오래 붙잡는 한 폭의 그림 같다.",
  "행복하다": "마음속에 따스한 햇살이 번진다.",
  "그립다": "지나간 시간이 마음속에 머문다."
};

// 어휘 추천 사전
const vocabulary = {
  "슬프": ["서글프다", "애처롭다", "비통하다", "쓸쓸하다"],
  "기쁘": ["즐겁다", "흐뭇하다", "벅차다", "감격스럽다"],
  "좋": ["훌륭하다", "만족스럽다", "마음에 들다", "인상적이다"],
  "예쁘": ["아름답다", "고운", "수려하다", "매력적이다"],
  "외롭": ["쓸쓸하다", "적막하다", "고독하다", "허전하다"],
  "힘들": ["버겁다", "고단하다", "고달프다", "벅차다"],
  "무섭": ["두렵다", "섬뜩하다", "불안하다", "위협적이다"],
  "화나": ["분개하다", "격분하다", "언짢다", "불쾌하다"],
  "그립": ["애틋하다", "간절하다", "아련하다", "보고 싶다"],
  "행복": ["충만하다", "평온하다", "따스하다", "즐겁다"],
  "빛": ["광채", "햇살", "광명", "불빛"],
  "꿈": ["소망", "염원", "바람", "희망"]
};

// 비유 표현 사전
const metaphors = {
  "슬픔": [
    "슬픔은 마음속에 조용히 내리는 비와 같다.",
    "그리움은 닿을 수 없는 곳에서 빛나는 별이다.",
    "눈물은 말하지 못한 마음의 언어다."
  ],
  "기쁨": [
    "기쁨은 마음속에서 피어나는 꽃이다.",
    "행복은 햇살처럼 조용히 스며든다.",
    "웃음은 어두운 하루를 밝히는 작은 등불이다."
  ],
  "분노": [
    "분노는 가슴속에서 타오르는 불꽃이다.",
    "화는 마음속에 쌓인 뜨거운 파도다.",
    "억울함은 출구를 찾지 못한 메아리다."
  ],
  "불안": [
    "불안은 안개 속을 걷는 발걸음이다.",
    "걱정은 마음속을 떠도는 그림자다.",
    "두려움은 보이지 않는 벽과 같다."
  ],
  "희망": [
    "희망은 어두운 밤을 밝히는 작은 별이다.",
    "꿈은 아직 피어나지 않은 꽃봉오리다.",
    "미래는 새로운 이야기가 시작되는 빈 페이지다."
  ]
};

// 글쓰기 주제
const writingTopics = [
  {
    title: "잊히지 않는 하루",
    guide: "평범했던 하루가 특별한 기억으로 남게 된 이유를 시나 짧은 이야기로 표현해 보세요."
  },
  {
    title: "말하지 못한 마음",
    guide: "누군가에게 끝내 전하지 못한 말을 중심으로 한 편의 글을 써 보세요."
  },
  {
    title: "비 오는 날의 풍경",
    guide: "빗소리, 창문, 거리의 모습 등을 활용해 비 오는 날의 감정을 묘사해 보세요."
  },
  {
    title: "시간이 멈춘다면",
    guide: "시간이 멈춘 순간 자신이 무엇을 바라보고 어떤 생각을 할지 상상해 보세요."
  },
  {
    title: "나만 알고 있는 장소",
    guide: "자신에게 특별한 장소를 오감과 구체적인 장면을 활용해 묘사해 보세요."
  },
  {
    title: "어제의 나에게",
    guide: "과거의 자신에게 편지를 쓴다는 생각으로 후회와 응원, 깨달음을 담아 보세요."
  },
  {
    title: "사라지는 것들의 아름다움",
    guide: "계절, 추억, 관계처럼 언젠가 사라지는 것에서 발견한 아름다움을 표현해 보세요."
  },
  {
    title: "만약 마음이 색깔을 가진다면",
    guide: "현재 자신의 마음을 하나의 색으로 정하고 그 색을 풍경과 사물에 빗대어 표현해 보세요."
  }
];

function countWords(text, words) {
  return words.filter(word => text.includes(word)).length;
}

function getEmotionScores(text) {
  const scores = {};

  for (const emotion in emotionWords) {
    scores[emotion] = countWords(text, emotionWords[emotion]);
  }

  return scores;
}

function analyzeEmotion(scores) {
  const max = Math.max(...Object.values(scores));

  if (max === 0) return "중립";

  return Object.keys(scores).find(
    emotion => scores[emotion] === max
  );
}

function analyzeMood(text) {
  const scores = {};

  for (const mood in moods) {
    scores[mood] = countWords(text, moods[mood]);
  }

  const max = Math.max(...Object.values(scores));

  if (max === 0) return "차분하고 중립적인 분위기";

  return Object.keys(scores).find(
    mood => scores[mood] === max
  );
}

// 감정 그래프
function showEmotionChart(scores) {
  const chart = document.getElementById("emotionChart");
  chart.replaceChildren();

  const total = Object.values(scores).reduce(
    (sum, value) => sum + value, 0
  );

  if (total === 0) {
    chart.textContent = "분석할 감정 단어가 충분하지 않습니다.";
    return;
  }

  for (const emotion in scores) {
    const percent = Math.round(scores[emotion] / total * 100);

    const row = document.createElement("div");
    row.className = "bar-row";

    const label = document.createElement("span");
    label.textContent = emotion;

    const track = document.createElement("div");
    track.className = "bar-track";

    const bar = document.createElement("div");
    bar.className = "bar-fill";
    bar.style.width = percent + "%";

    track.appendChild(bar);

    const value = document.createElement("span");
    value.textContent = percent + "%";

    row.append(label, track, value);
    chart.appendChild(row);
  }
}

// 반복 단어 분석
function showWordChart(text) {
  const chart = document.getElementById("wordChart");
  chart.replaceChildren();

  const stopWords = [
    "그리고", "하지만", "그래서", "나는", "너는",
    "우리는", "그것", "이것", "저것", "있다",
    "없다", "하다", "정말", "너무"
  ];

  const words = text.match(/[가-힣]{2,}/g) || [];
  const counts = {};

  words.forEach(word => {
    if (!stopWords.includes(word)) {
      counts[word] = (counts[word] || 0) + 1;
    }
  });

  const sorted = Object.entries(counts)
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  if (sorted.length === 0) {
    chart.textContent = "반복해서 사용된 단어가 없습니다.";
    return;
  }

  sorted.forEach(([word, count]) => {
    const row = document.createElement("div");
    row.className = "bar-row";

    const label = document.createElement("span");
    label.textContent = word;

    const track = document.createElement("div");
    track.className = "bar-track";

    const bar = document.createElement("div");
    bar.className = "bar-fill";
    bar.style.width = (count / sorted[0][1] * 100) + "%";

    track.appendChild(bar);

    const value = document.createElement("span");
    value.textContent = count + "회";

    row.append(label, track, value);
    chart.appendChild(row);
  });
}

// 문장 개선
function improveText(text) {
  let improved = text;
  const changed = [];

  for (const word in alternatives) {
    if (improved.includes(word)) {
      improved = improved.split(word).join(alternatives[word]);
      changed.push(word);
    }
  }

  return { improved, changed };
}

// 비유 추천
function showMetaphors(emotion) {
  const box = document.getElementById("metaphor");
  box.replaceChildren();

  const list = metaphors[emotion] || [
    "하루는 한 권의 책과 같다.",
    "마음은 바람에 흔들리는 나뭇잎과 같다.",
    "시간은 멈추지 않고 흐르는 강물과 같다."
  ];

  list.forEach((sentence, index) => {
    const p = document.createElement("p");
    p.className = "metaphor-item";
    p.textContent = (index + 1) + ". " + sentence;
    box.appendChild(p);
  });
}

// 새 기능 1: 어휘 추천
function showVocabulary(text) {
  const box = document.getElementById("vocabulary");
  box.replaceChildren();

  let found = 0;

  for (const word in vocabulary) {
    if (text.includes(word)) {
      const item = document.createElement("div");
      item.className = "feedback-item";

      const title = document.createElement("strong");
      title.textContent = "'" + word + "'와 관련된 추천 어휘";

      const words = document.createElement("p");
      words.textContent = vocabulary[word].join(" · ");

      item.append(title, words);
      box.appendChild(item);
      found++;
    }
  }

  if (found === 0) {
    box.textContent = "추천할 수 있는 단어를 찾지 못했습니다. 다른 표현을 사용해 보세요.";
  }
}

// 새 기능 2: 문장 피드백
function showFeedback(text) {
  const box = document.getElementById("feedback");
  box.replaceChildren();

  const sentences = text.split(/[.!?。]+/).filter(s => s.trim());
  const words = text.match(/[가-힣]{2,}/g) || [];
  const counts = {};

  words.forEach(word => {
    counts[word] = (counts[word] || 0) + 1;
  });

  const repeated = Object.entries(counts)
    .filter(([word, count]) => count > 1 && word.length >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const feedbackList = [];

  if (sentences.length === 0) {
    feedbackList.push("완성된 문장을 입력하면 더 구체적인 피드백을 받을 수 있습니다.");
  } else {
    feedbackList.push("총 " + sentences.length + "개의 문장으로 구성되어 있습니다.");
  }

  const longSentences = sentences.filter(s => s.trim().length > 80);

  if (longSentences.length > 0) {
    feedbackList.push("길이가 긴 문장이 있습니다. 문장을 둘로 나누면 읽기 편해질 수 있습니다.");
  } else {
    feedbackList.push("문장 길이가 비교적 간결합니다. 필요한 부분에 구체적인 묘사를 더해 보세요.");
  }

  if (repeated.length > 0) {
    feedbackList.push(
      "반복된 단어: " + repeated.map(item => item[0] + " (" + item[1] + "회)").join(", ") +
      ". 문맥에 맞는 다른 표현을 활용해 보세요."
    );
  } else {
    feedbackList.push("두 번 이상 반복된 주요 단어가 많지 않습니다.");
  }

  if (!/[.!?。]$/.test(text.trim())) {
    feedbackList.push("글의 마지막에 문장부호를 넣으면 문장이 더 자연스럽게 마무리됩니다.");
  } else {
    feedbackList.push("문장 끝에 문장부호를 사용하고 있습니다.");
  }

  feedbackList.forEach(message => {
    const p = document.createElement("p");
    p.className = "feedback-item";
    p.textContent = "• " + message;
    box.appendChild(p);
  });
}

// 전체 문장 분석
analyzeBtn.addEventListener("click", () => {
  const text = userText.value.trim();

  if (!text) {
    alert("분석할 문장을 먼저 입력해 주세요.");
    userText.focus();
    return;
  }

  const scores = getEmotionScores(text);
  const emotion = analyzeEmotion(scores);
  const mood = analyzeMood(text);

  document.getElementById("emotion").textContent =
    "가장 두드러지는 감정: " + emotion;

  document.getElementById("mood").textContent =
    "글의 분위기: " + mood;

  showEmotionChart(scores);
  showWordChart(text);
  showMetaphors(emotion);
  showVocabulary(text);
  showFeedback(text);

  const comparison = improveText(text);
  const beforeAfter = document.getElementById("beforeAfter");
  beforeAfter.replaceChildren();

  const before = document.createElement("p");
  before.textContent = "원본 문장: " + text;

  const after = document.createElement("p");
  after.textContent = "개선 참고 문장: " + comparison.improved;

  beforeAfter.append(before, after);

  document.getElementById("suggestion").textContent =
    comparison.changed.length
      ? "개선에 활용한 표현: " + comparison.changed.join(", ")
      : "등록된 개선 대상 표현을 찾지 못했습니다. 어휘 추천을 참고해 보세요.";

  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth" });
});

// 예시 문장 입력
function insertExample(number) {
  const examples = {
    1: "오늘은 유난히 마음이 무거웠다. 아무렇지 않은 척 웃었지만, 마음 한구석에는 아쉬움이 남아 있었다.",
    2: "나는 너를 기다렸다. 매일 너를 기다렸고, 오늘도 너를 기다리고 있다.",
    3: "그리움이 마음속에 남아 쉽게 사라지지 않았다. 밤이 깊어질수록 그리움은 더욱 커졌다."
  };

  userText.value = examples[number] || "";
  userText.focus();
}

// 새 기능 3: 글쓰기 주제 추천
document.getElementById("topicBtn").addEventListener("click", () => {
  const topic = writingTopics[
    Math.floor(Math.random() * writingTopics.length)
  ];

  const box = document.getElementById("topicResult");
  box.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = topic.title;

  const guide = document.createElement("p");
  guide.textContent = topic.guide;

  box.append(title, guide);
});


