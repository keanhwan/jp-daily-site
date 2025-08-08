// Arrays containing daily content. Feel free to extend these lists to provide more days of unique material.
const WORDS = [
  { jp: 'こんにちは', reading: 'konnichiwa', meaning: '안녕하세요' },
  { jp: 'ありがとう', reading: 'arigatou', meaning: '고마워요' },
  { jp: 'さようなら', reading: 'sayounara', meaning: '안녕히 가세요' },
  { jp: '愛', reading: 'ai', meaning: '사랑' },
  { jp: '友達', reading: 'tomodachi', meaning: '친구' },
  { jp: '勉強', reading: 'benkyou', meaning: '공부' },
  { jp: '図書館', reading: 'toshokan', meaning: '도서관' },
  { jp: '先生', reading: 'sensei', meaning: '선생님' },
  { jp: '学生', reading: 'gakusei', meaning: '학생' },
  { jp: '本', reading: 'hon', meaning: '책' }
];

const SENTENCES = [
  { jp: '今日はいい天気ですね。', reading: 'Kyō wa ii tenki desu ne.', meaning: '오늘은 좋은 날씨네요.' },
  { jp: '明日一緒に映画を見に行きませんか？', reading: 'Ashita issho ni eiga o mi ni ikimasen ka?', meaning: '내일 같이 영화 보러 가지 않을래요?' },
  { jp: '昨日は勉強しました。', reading: 'Kinō wa benkyō shimashita.', meaning: '어제는 공부했어요.' },
  { jp: '私は韓国から来ました。', reading: 'Watashi wa Kankoku kara kimashita.', meaning: '저는 한국에서 왔습니다.' },
  { jp: 'あなたの名前は何ですか。', reading: 'Anata no namae wa nan desu ka.', meaning: '당신의 이름은 무엇인가요?' },
  { jp: '日本語を勉強しています。', reading: 'Nihongo o benkyō shite imasu.', meaning: '일본어를 공부하고 있습니다.' },
  { jp: '図書館で本を読みます。', reading: 'Toshokan de hon o yomimasu.', meaning: '도서관에서 책을 읽습니다.' },
  { jp: '友達と一緒に昼ごはんを食べました。', reading: 'Tomodachi to issho ni hirugohan o tabemashita.', meaning: '친구와 함께 점심을 먹었습니다.' },
  { jp: '先生は親切です。', reading: 'Sensei wa shinsetsu desu.', meaning: '선생님은 친절합니다.' },
  { jp: '学生は勉強が好きです。', reading: 'Gakusei wa benkyō ga suki desu.', meaning: '학생은 공부를 좋아합니다.' }
];

const KANJI = [
  { jp: '日', reading: 'にち (nichi)', meaning: '날, 해' },
  { jp: '本', reading: 'ほん (hon)', meaning: '책, 근본' },
  { jp: '人', reading: 'ひと (hito)', meaning: '사람' },
  { jp: '大', reading: 'だい (dai)', meaning: '크다' },
  { jp: '学', reading: 'がく (gaku)', meaning: '학문' },
  { jp: '友', reading: 'とも (tomo)', meaning: '친구' },
  { jp: '生', reading: 'せい (sei)', meaning: '살다, 탄생' },
  { jp: '先', reading: 'せん (sen)', meaning: '앞, 먼저' },
  { jp: '字', reading: 'じ (ji)', meaning: '글자' },
  { jp: '校', reading: 'こう (kou)', meaning: '학교' }
];

const TIPS = [
  '매일 10분씩 일본어를 읽고 들어보세요.',
  '새로운 단어를 외울 때 예문도 함께 외우세요.',
  '일본 애니메이션이나 드라마를 보며 귀를 익혀보세요.',
  '발음을 정확히 하기 위해 따라 말해보세요.',
  '한자를 쓰면서 뜻과 음을 함께 기억하세요.',
  '친구와 일본어로 대화해보세요.',
  '틀려도 괜찮으니 꾸준히 연습하세요.',
  '알파벳과 히라가나를 확실히 익히세요.',
  '재미있는 소재를 찾아 공부하세요.',
  '목표를 세우고 매일 조금씩 진행하세요.'
];

/**
 * Calculates the day of the year (0-indexed) for the given date.
 * @param {Date} date
 * @returns {number}
 */
function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/**
 * Updates the streak counter stored in localStorage and returns the updated value.
 */
function updateStreak() {
  const today = new Date().toISOString().split('T')[0];
  const lastVisit = localStorage.getItem('lastVisit');
  let streak = parseInt(localStorage.getItem('streak') || '0', 10);
  if (lastVisit) {
    if (today === lastVisit) {
      // same day, streak unchanged
      return streak;
    }
    // calculate difference in days
    const prevDate = new Date(lastVisit);
    const currentDate = new Date(today);
    const diffDays = Math.floor((currentDate - prevDate) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      // continued streak
      streak += 1;
    } else {
      // reset streak
      streak = 1;
    }
  } else {
    streak = 1;
  }
  localStorage.setItem('lastVisit', today);
  localStorage.setItem('streak', String(streak));
  return streak;
}

/**
 * Populates the page with today’s content based on day of year.
 */
function populateContent() {
  const index = dayOfYear(new Date());
  const w = WORDS[index % WORDS.length];
  const s = SENTENCES[index % SENTENCES.length];
  const k = KANJI[index % KANJI.length];
  const t = TIPS[index % TIPS.length];

  document.getElementById('word').textContent = w.jp;
  document.getElementById('wordReading').textContent = w.reading;
  document.getElementById('wordMeaning').textContent = w.meaning;

  document.getElementById('sentence').textContent = s.jp;
  document.getElementById('sentenceReading').textContent = s.reading;
  document.getElementById('sentenceMeaning').textContent = s.meaning;

  document.getElementById('kanji').textContent = k.jp;
  document.getElementById('kanjiReading').textContent = k.reading;
  document.getElementById('kanjiMeaning').textContent = k.meaning;

  document.getElementById('tip').textContent = t;
}

/**
 * Initializes speech synthesis for reading Japanese text.
 * @param {string} text
 */
function speakJapanese(text) {
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ja-JP';
  window.speechSynthesis.speak(utter);
}

// Register service worker for offline caching
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.error('ServiceWorker registration failed', err));
  });
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  populateContent();
  const streak = updateStreak();
  document.getElementById('streak').textContent = `연속 학습일: ${streak}일`;

  document.getElementById('playWord').addEventListener('click', () => {
    speakJapanese(document.getElementById('word').textContent);
  });
  document.getElementById('playSentence').addEventListener('click', () => {
    speakJapanese(document.getElementById('sentence').textContent);
  });
});