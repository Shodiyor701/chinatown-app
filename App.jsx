import React, { useState, useMemo, useEffect } from "react";
import {
  Settings, ChevronRight, BadgeCheck, Wallet, Gift as GiftIcon,
  Award, Lightbulb, MapPin, Home as HomeIcon, BookOpen, TrendingUp,
  User as UserIcon, Star, Flame, ArrowLeft, Check, X, Sparkles,
  Volume2, Lock,
} from "lucide-react";

const DRAGON_IMG =
  "data:image/jpeg;base64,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";

/* ------------------------------------------------------------------ */
/* HSK 1 vocabulary (150 words, official list)                         */
/* ------------------------------------------------------------------ */
const HSK1_WORDS = [
  ["爱","ài","sevmoq"],["八","bā","sakkiz"],["爸爸","bàba","dada"],
  ["杯子","bēizi","stakan"],["北京","Běijīng","Pekin"],["本","běn","dona (kitob uchun)"],
  ["不客气","bú kèqi","arzimaydi"],["不","bù","yo'q, emas"],["菜","cài","taom"],
  ["茶","chá","choy"],["吃","chī","yemoq"],["出租车","chūzūchē","taksi"],
  ["打电话","dǎ diànhuà","qo'ng'iroq qilmoq"],["大","dà","katta"],["的","de","(egalik yuklamasi)"],
  ["点","diǎn","soat"],["电脑","diànnǎo","kompyuter"],["电视","diànshì","televizor"],
  ["电影","diànyǐng","kino"],["东西","dōngxi","narsa"],["都","dōu","hammasi"],
  ["读","dú","o'qimoq"],["对不起","duìbuqǐ","kechirasiz"],["多","duō","ko'p"],
  ["多少","duōshao","qancha"],["儿子","érzi","o'g'il"],["二","èr","ikki"],
  ["饭店","fàndiàn","restoran"],["飞机","fēijī","samolyot"],["分钟","fēnzhōng","daqiqa"],
  ["高兴","gāoxìng","xursand"],["个","gè","dona"],["工作","gōngzuò","ish"],
  ["狗","gǒu","it"],["汉语","Hànyǔ","xitoy tili"],["好","hǎo","yaxshi"],
  ["号","hào","kun, raqam"],["喝","hē","ichmoq"],["和","hé","va"],
  ["很","hěn","juda"],["后面","hòumiàn","orqasida"],["回","huí","qaytmoq"],
  ["会","huì","bilmoq, qila olmoq"],["火车站","huǒchēzhàn","poyezd stansiyasi"],["几","jǐ","nechta"],
  ["家","jiā","uy, oila"],["叫","jiào","deb atalmoq"],["今天","jīntiān","bugun"],
  ["九","jiǔ","to'qqiz"],["开","kāi","ochmoq, yurgizmoq"],["看","kàn","qaramoq"],
  ["看见","kànjiàn","ko'rmoq"],["块","kuài","so'm (pul birligi)"],["来","lái","kelmoq"],
  ["老师","lǎoshī","o'qituvchi"],["了","le","(grammatik yuklama)"],["冷","lěng","sovuq"],
  ["里","lǐ","ichida"],["六","liù","olti"],["妈妈","māma","oyi"],
  ["吗","ma","(savol yuklamasi)"],["买","mǎi","sotib olmoq"],["猫","māo","mushuk"],
  ["没关系","méi guānxi","hechqisi yo'q"],["没有","méiyǒu","yo'q, ega emas"],["米饭","mǐfàn","guruch (ovqat)"],
  ["明天","míngtiān","ertaga"],["名字","míngzi","ism"],["哪","nǎ","qaysi"],
  ["哪儿","nǎr","qayerda"],["那","nà","o'sha, u"],["呢","ne","-chi?"],
  ["能","néng","qila olmoq"],["你","nǐ","sen"],["年","nián","yil"],
  ["女儿","nǚ'ér","qiz (farzand)"],["朋友","péngyou","do'st"],["漂亮","piàoliang","chiroyli"],
  ["苹果","píngguǒ","olma"],["七","qī","yetti"],["钱","qián","pul"],
  ["前面","qiánmiàn","oldida"],["请","qǐng","iltimos"],["去","qù","bormoq"],
  ["热","rè","issiq"],["人","rén","odam"],["认识","rènshi","tanimoq"],
  ["三","sān","uch"],["商店","shāngdiàn","do'kon"],["上","shàng","ustida, yuqori"],
  ["上午","shàngwǔ","tushdan oldin"],["少","shǎo","kam"],["谁","shéi","kim"],
  ["什么","shénme","nima"],["十","shí","o'n"],["时候","shíhou","payt"],
  ["是","shì","bo'lmoq"],["书","shū","kitob"],["水","shuǐ","suv"],
  ["水果","shuǐguǒ","meva"],["睡觉","shuìjiào","uxlamoq"],["说","shuō","gapirmoq"],
  ["四","sì","to'rt"],["岁","suì","yosh (birlik)"],["他","tā","u (erkak)"],
  ["她","tā","u (ayol)"],["太","tài","juda, o'ta"],["天气","tiānqì","ob-havo"],
  ["听","tīng","eshitmoq"],["同学","tóngxué","sinfdosh"],["喂","wéi","alo (telefonda)"],
  ["我","wǒ","men"],["我们","wǒmen","biz"],["五","wǔ","besh"],
  ["喜欢","xǐhuan","yoqtirmoq"],["下","xià","pastda, tushmoq"],["下午","xiàwǔ","tushdan keyin"],
  ["下雨","xiàyǔ","yomg'ir yog'moq"],["先生","xiānsheng","janob"],["现在","xiànzài","hozir"],
  ["想","xiǎng","o'ylamoq, istamoq"],["小","xiǎo","kichik"],["小姐","xiǎojiě","xonim"],
  ["些","xiē","biroz"],["谢谢","xièxie","rahmat"],["星期","xīngqī","hafta"],
  ["学生","xuésheng","o'quvchi"],["学习","xuéxí","o'qimoq, o'rganmoq"],["学校","xuéxiào","maktab"],
  ["一","yī","bir"],["一点儿","yìdiǎnr","bir oz"],["衣服","yīfu","kiyim"],
  ["医生","yīshēng","shifokor"],["医院","yīyuàn","kasalxona"],["椅子","yǐzi","stul"],
  ["有","yǒu","bor"],["月","yuè","oy"],["再见","zàijiàn","xayr"],
  ["在","zài","-da (joy)"],["怎么","zěnme","qanday"],["怎么样","zěnmeyàng","qanday (holat)"],
  ["这","zhè","bu"],["中国","Zhōngguó","Xitoy"],["中午","zhōngwǔ","tushlik payti"],
  ["住","zhù","yashamoq"],["桌子","zhuōzi","stol"],["字","zì","harf, belgi"],
  ["昨天","zuótiān","kecha"],["坐","zuò","o'tirmoq"],["做","zuò","qilmoq"],
].map(([hanzi, pinyin, uzbek], i) => ({ id: i, hanzi, pinyin, uzbek }));

/* ------------------------------------------------------------------ */
/* Build 60 lessons — 30 "yangi so'z" + 30 "takrorlash"                */
/* ------------------------------------------------------------------ */
function buildLessons() {
  const lessons = [];
  for (let i = 0; i < 30; i++) {
    lessons.push({
      id: i + 1,
      title: `${i + 1}-dars`,
      subtitle: "Yangi so'zlar",
      type: "new",
      words: HSK1_WORDS.slice(i * 5, i * 5 + 5),
    });
  }
  for (let i = 0; i < 30; i++) {
    const a = lessons[i];
    const b = lessons[(i + 13) % 30];
    const words = [...a.words.slice(0, 2), ...b.words.slice(0, 3)];
    lessons.push({
      id: 31 + i,
      title: `${31 + i}-dars`,
      subtitle: "Takrorlash",
      type: "review",
      words,
    });
  }
  return lessons;
}
const LESSONS = buildLessons();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz(words) {
  return shuffle(words).map((w) => {
    const distractors = shuffle(
      HSK1_WORDS.filter((x) => x.id !== w.id)
    ).slice(0, 3);
    const options = shuffle([w, ...distractors]);
    return { word: w, options, answerId: w.id };
  });
}

/* ------------------------------------------------------------------ */
/* Dragon mark (matches the reference logo: gold dragon on red)        */
/* ------------------------------------------------------------------ */
function DragonMark({ size = 120 }) {
  return (
    <div
      className="relative rounded-full overflow-hidden flex items-center justify-center"
      style={{
        width: size,
        height: size,
        boxShadow: "0 0 0 3px #d4af37, 0 8px 24px rgba(0,0,0,0.45)",
      }}
    >
      <img
        src={DRAGON_IMG}
        alt="China Town Learning Center"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Login / Registration screen                                         */
/* ------------------------------------------------------------------ */
function LoginScreen({ onRegister }) {
  const [ism, setIsm] = useState("");
  const [familiya, setFamiliya] = useState("");

  return (
    <div
      className="min-h-full flex flex-col items-center px-6 pt-14 pb-10"
      style={{ background: "linear-gradient(180deg,#7a0f0f 0%,#4a0808 100%)" }}
    >
      <DragonMark size={128} />
      <h1
        className="mt-6 text-amber-300 tracking-widest font-bold text-2xl"
        style={{ fontFamily: "Georgia, serif" }}
      >
        CHINA TOWN
      </h1>
      <p className="text-amber-100/80 tracking-[0.3em] text-xs mt-1">
        LEARNING CENTER
      </p>

      <p className="text-red-100 text-sm mt-8 text-center leading-relaxed">
        Ajdarho seni xitoy tili olamiga taklif qiladi.
        <br />
        Davom etish uchun ro'yxatdan o'ting.
      </p>

      <div className="w-full mt-8 space-y-4">
        <div>
          <label className="text-amber-200 text-xs mb-1 block">Ism</label>
          <input
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            placeholder="Ismingiz"
            className="w-full rounded-xl px-4 py-3 bg-red-950/60 border border-amber-700/50 text-white placeholder-red-300/50 outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="text-amber-200 text-xs mb-1 block">Familiya</label>
          <input
            value={familiya}
            onChange={(e) => setFamiliya(e.target.value)}
            placeholder="Familiyangiz"
            className="w-full rounded-xl px-4 py-3 bg-red-950/60 border border-amber-700/50 text-white placeholder-red-300/50 outline-none focus:border-amber-400"
          />
        </div>
      </div>

      <button
        disabled={!ism.trim() || !familiya.trim()}
        onClick={() => onRegister({ ism: ism.trim(), familiya: familiya.trim() })}
        className="mt-10 w-full rounded-xl py-3.5 font-semibold text-red-950 disabled:opacity-40 transition"
        style={{ background: "linear-gradient(90deg,#f5d576,#d4af37)" }}
      >
        Boshlash
      </button>

      <p className="text-red-300/50 text-[11px] mt-6 text-center">
        Ro'yxatdan o'tish orqali siz HSK 1 kursiga qo'shilasiz
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */
function TopBar({ user }) {
  return (
    <div className="flex items-center gap-3 px-5 pt-6 pb-3">
      <div className="w-10 h-10 rounded-full overflow-hidden">
        <img src={DRAGON_IMG} alt="logo" className="w-full h-full object-cover" />
      </div>
      <div className="flex items-center gap-1">
        <span className="font-semibold text-gray-800">{user.ism}</span>
        <BadgeCheck size={16} className="text-red-600" />
      </div>
    </div>
  );
}

function BottomNav({ tab, setTab }) {
  const items = [
    { key: "home", label: "Bugun", icon: HomeIcon },
    { key: "lessons", label: "Darslar", icon: BookOpen },
    { key: "progress", label: "Natija", icon: TrendingUp },
    { key: "gifts", label: "Sovg'a", icon: GiftIcon },
    { key: "profile", label: "Profil", icon: UserIcon },
  ];
  return (
    <div className="grid grid-cols-5 border-t border-gray-100 bg-white sticky bottom-0">
      {items.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => setTab(key)}
          className="flex flex-col items-center py-2.5 gap-0.5"
        >
          <Icon
            size={20}
            className={tab === key ? "text-red-600" : "text-gray-400"}
          />
          <span
            className={`text-[10px] ${
              tab === key ? "text-red-600 font-semibold" : "text-gray-400"
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home / "Bugun" screen                                               */
/* ------------------------------------------------------------------ */
function HomeScreen({ user, stats, lessons, openLesson }) {
  const today = new Date();
  const dayNames = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1);
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const nextLessonId = stats.completedLessons.length + 1;
  const tasks = [
    {
      key: "hw",
      title: "Uy vazifasi",
      icon: "📘",
      color: "bg-orange-100",
      coin: 3,
      desc: nextLessonId <= 60 ? `${nextLessonId}-darsni yakunlash` : "Barcha darslar tugadi",
    },
    {
      key: "daily",
      title: "Kunlik vazifalar",
      icon: "📝",
      color: "bg-blue-100",
      coin: 3,
      desc: "4 ta so'zni takrorlash",
    },
    {
      key: "hsk",
      title: "HSK Focus",
      icon: "🈶",
      color: "bg-green-100",
      coin: 3,
      desc: "Tinglash va talaffuz",
    },
  ];

  return (
    <div className="pb-4">
      <TopBar user={user} />
      <div className="px-5">
        <div className="flex justify-between mb-5">
          {week.map((d, i) => {
            const isToday = d.toDateString() === today.toDateString();
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-gray-400">{dayNames[i]}</span>
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm ${
                    isToday
                      ? "bg-red-600 text-white font-bold"
                      : "text-gray-500 border border-gray-200"
                  }`}
                >
                  {d.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800">Bugungi vazifalar</h2>
          <span className="text-xs text-gray-400">0/{tasks.length} bajarildi</span>
        </div>

        <div className="space-y-3">
          {tasks.map((t) => (
            <button
              key={t.key}
              onClick={() => t.key === "hw" && nextLessonId <= 60 && openLesson(nextLessonId)}
              className="w-full flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-3.5 shadow-sm text-left"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${t.color}`}>
                {t.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{t.title}</p>
                <p className="text-xs text-gray-400">{t.desc}</p>
              </div>
              <div className="flex items-center gap-1 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">
                <Star size={12} fill="white" /> {t.coin}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lessons list + lesson flashcards + quiz                             */
/* ------------------------------------------------------------------ */
function LessonsScreen({ stats, openLesson }) {
  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-3">
        <h1 className="text-xl font-bold text-gray-800">HSK 1 darslari</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          60 ta dars &middot; {stats.completedLessons.length}/60 tugallandi
        </p>
      </div>
      <div className="px-5 grid grid-cols-1 gap-2.5">
        {LESSONS.map((l) => {
          const done = stats.completedLessons.includes(l.id);
          const locked = l.id > stats.completedLessons.length + 1;
          return (
            <button
              key={l.id}
              disabled={locked}
              onClick={() => openLesson(l.id)}
              className={`flex items-center gap-3 rounded-2xl p-3.5 border text-left ${
                locked
                  ? "bg-gray-50 border-gray-100 opacity-60"
                  : done
                  ? "bg-green-50 border-green-100"
                  : "bg-white border-gray-100 shadow-sm"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  done ? "bg-green-500 text-white" : locked ? "bg-gray-200 text-gray-400" : "bg-red-600 text-white"
                }`}
              >
                {locked ? <Lock size={16} /> : done ? <Check size={18} /> : l.id}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{l.title}</p>
                <p className="text-xs text-gray-400">
                  {l.subtitle} &middot; {l.words.length} so'z
                </p>
              </div>
              {!locked && <ChevronRight size={18} className="text-gray-300" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LessonDetail({ lesson, onBack, onFinish }) {
  const [step, setStep] = useState("cards"); // cards | quiz | result
  const [cardIdx, setCardIdx] = useState(0);
  const [quiz, setQuiz] = useState(() => buildQuiz(lesson.words));
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  const word = lesson.words[cardIdx];

  if (step === "cards") {
    return (
      <div className="min-h-full flex flex-col bg-white">
        <Header title={lesson.title} onBack={onBack} />
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="text-xs text-gray-400 mb-3">
            {cardIdx + 1} / {lesson.words.length}
          </div>
          <div className="w-full rounded-3xl p-10 flex flex-col items-center gap-3 bg-gradient-to-br from-red-50 to-orange-50 border border-red-100">
            <span className="text-6xl font-bold text-gray-800">{word.hanzi}</span>
            <span className="text-red-500 font-medium">{word.pinyin}</span>
            <span className="text-gray-500 text-sm mt-2">{word.uzbek}</span>
            <Volume2 size={20} className="text-gray-300 mt-2" />
          </div>
        </div>
        <div className="px-6 pb-8 flex gap-3">
          {cardIdx > 0 && (
            <button
              onClick={() => setCardIdx((i) => i - 1)}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-500 font-semibold"
            >
              Orqaga
            </button>
          )}
          <button
            onClick={() =>
              cardIdx < lesson.words.length - 1
                ? setCardIdx((i) => i + 1)
                : setStep("quiz")
            }
            className="flex-1 py-3 rounded-xl bg-red-600 text-white font-semibold"
          >
            {cardIdx < lesson.words.length - 1 ? "Keyingisi" : "Testni boshlash"}
          </button>
        </div>
      </div>
    );
  }

  if (step === "quiz") {
    const q = quiz[qIdx];
    const isLast = qIdx === quiz.length - 1;
    return (
      <div className="min-h-full flex flex-col bg-white">
        <Header title="Test" onBack={onBack} />
        <div className="px-6 pt-2 pb-1 text-xs text-gray-400">
          Savol {qIdx + 1} / {quiz.length}
        </div>
        <div className="px-6 mt-4">
          <div className="rounded-2xl bg-gray-50 py-8 flex flex-col items-center">
            <span className="text-4xl font-bold text-gray-800">{q.word.hanzi}</span>
            <span className="text-red-500 text-sm mt-1">{q.word.pinyin}</span>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            Bu so'zning ma'nosi qaysi?
          </p>
          <div className="mt-4 space-y-2.5">
            {q.options.map((opt) => {
              const isPicked = picked === opt.id;
              const isRight = opt.id === q.answerId;
              const show = picked !== null;
              return (
                <button
                  key={opt.id}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(opt.id);
                    if (isRight) setCorrectCount((c) => c + 1);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border flex items-center justify-between ${
                    show && isRight
                      ? "border-green-400 bg-green-50"
                      : show && isPicked
                      ? "border-red-300 bg-red-50"
                      : "border-gray-200"
                  }`}
                >
                  <span className="text-gray-700 text-sm">{opt.uzbek}</span>
                  {show && isRight && <Check size={16} className="text-green-500" />}
                  {show && isPicked && !isRight && <X size={16} className="text-red-500" />}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-auto px-6 pb-8 pt-4">
          <button
            disabled={picked === null}
            onClick={() => {
              if (isLast) setStep("result");
              else {
                setQIdx((i) => i + 1);
                setPicked(null);
              }
            }}
            className="w-full py-3 rounded-xl bg-red-600 text-white font-semibold disabled:opacity-30"
          >
            {isLast ? "Yakunlash" : "Davom etish"}
          </button>
        </div>
      </div>
    );
  }

  // result
  const pointsEarned = correctCount * 10;
  return (
    <div className="min-h-full flex flex-col items-center justify-center px-8 bg-white text-center">
      <img src={DRAGON_IMG} alt="China Town" className="w-20 h-20 rounded-full mb-4 shadow-lg" />
      <h2 className="text-xl font-bold text-gray-800">Dars yakunlandi!</h2>
      <p className="text-gray-400 text-sm mt-1">
        {correctCount} / {quiz.length} to'g'ri javob
      </p>
      <div className="mt-6 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-5 py-2.5">
        <Star size={16} className="text-amber-500" fill="#f59e0b" />
        <span className="font-semibold text-amber-700 text-sm">
          +{pointsEarned} ball
        </span>
      </div>
      <button
        onClick={() => onFinish(lesson.id, pointsEarned)}
        className="mt-10 w-full py-3 rounded-xl bg-red-600 text-white font-semibold"
      >
        Darslarga qaytish
      </button>
    </div>
  );
}

function Header({ title, onBack }) {
  return (
    <div className="flex items-center gap-3 px-5 pt-6 pb-2">
      <button onClick={onBack} className="p-1 -ml-1">
        <ArrowLeft size={20} className="text-gray-600" />
      </button>
      <h2 className="font-bold text-gray-800">{title}</h2>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Progress screen                                                     */
/* ------------------------------------------------------------------ */
function ProgressScreen({ stats }) {
  const totalLessons = 60;
  const lessonPct = (stats.completedLessons.length / totalLessons) * 40;
  const todayPct = Math.min(lessonPct, 40);
  const rows = [
    { label: "Bugun", pct: todayPct, of: 40, icon: "📅" },
    { label: "Yakuniy imtihon", pct: 0, of: 30, icon: "📝" },
    { label: "Speaking", pct: 0, of: 20, icon: "🗣" },
    { label: "Davomat", pct: 0, of: 10, icon: "✅" },
  ];
  const total = rows.reduce((s, r) => s + r.pct, 0);

  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-3">
        <h1 className="text-xl font-bold text-gray-800">Mening natijam</h1>
      </div>
      <div className="px-5">
        <div
          className="rounded-2xl p-5 text-white"
          style={{ background: "linear-gradient(135deg,#3b82f6,#1d4ed8)" }}
        >
          <p className="font-semibold">Umumiy ball: {total.toFixed(1)}%</p>
          <div className="h-2 bg-white/25 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-white rounded-full"
              style={{ width: `${total}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 text-xs">
            <span>C 60%</span>
            <span>B 75%</span>
            <span>A 90%</span>
          </div>
        </div>

        <div className="mt-3 space-y-3">
          {rows.map((r) => (
            <div
              key={r.label}
              className="rounded-2xl p-4"
              style={{ background: "linear-gradient(135deg,#60a5fa,#3b82f6)" }}
            >
              <div className="flex items-center gap-3 text-white">
                <div className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-base">
                  {r.icon}
                </div>
                <div>
                  <p className="font-bold">{r.pct.toFixed(1)}%</p>
                  <p className="text-xs text-white/80">{r.label}</p>
                </div>
              </div>
              <div className="h-1.5 bg-white/25 rounded-full mt-3 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${(r.pct / r.of) * 100}%` }}
                />
              </div>
              <p className="text-right text-white/80 text-[11px] mt-1">out of {r.of}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gifts screen                                                        */
/* ------------------------------------------------------------------ */
function GiftsScreen({ stats, redeem }) {
  const GIFT_COST = 1500;
  const canRedeem = stats.coins >= GIFT_COST && !stats.redeemed;
  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Sovg'alar</h1>
        <div className="flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-full">
          <Wallet size={14} className="text-blue-500" />
          <span className="text-sm font-bold text-blue-600">{stats.coins} coin</span>
        </div>
      </div>
      <div className="px-5">
        <p className="text-xs text-gray-400 mb-3">10 ball = 1 coin</p>
        <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 flex flex-col items-center text-white">
            <span className="text-5xl">📱</span>
            <p className="font-bold mt-2">Redmi Note 14</p>
            <p className="text-xs text-gray-300 mt-1">Bosh sovg'a</p>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Star size={14} className="text-amber-500" fill="#f59e0b" />
              <span className="font-bold text-gray-700 text-sm">{GIFT_COST} coin</span>
            </div>
            <button
              disabled={!canRedeem}
              onClick={redeem}
              className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                stats.redeemed
                  ? "bg-green-100 text-green-600"
                  : canRedeem
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {stats.redeemed ? "Yutib olindi ✓" : "Yutib olish"}
            </button>
          </div>
        </div>
        {!canRedeem && !stats.redeemed && (
          <p className="text-xs text-gray-400 mt-2 text-center">
            Yana {GIFT_COST - stats.coins} coin kerak
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Profile screen                                                      */
/* ------------------------------------------------------------------ */
function ProfileScreen({ user, stats }) {
  const today = new Date();
  const day = today.getDate();
  const isDebtor = day === 5;
  const balance = isDebtor ? -500000 : 0;
  const status = isDebtor ? "Qarzdor" : "Active";

  const rows = [
    { icon: Award, label: "Mening sertifikatlarim" },
    { icon: Lightbulb, label: "Takliflar" },
    { icon: MapPin, label: "Filiallar" },
  ];

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between px-5 pt-6">
        <h1 className="text-xl font-bold text-gray-800">Profil</h1>
        <Settings size={20} className="text-gray-400" />
      </div>

      <div className="flex flex-col items-center mt-4">
        <div className="relative">
          <DragonMark size={90} />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
            ID: {stats.studentId}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-4">
          <span className="font-bold text-gray-800">
            {user.ism} {user.familiya}
          </span>
          <BadgeCheck size={16} className="text-red-600" />
        </div>
        <span className="text-gray-400 text-sm">HSK 1</span>
      </div>

      <div className="px-5 mt-5">
        <div
          className="rounded-2xl p-4 flex items-center justify-between text-white"
          style={{
            background: isDebtor
              ? "linear-gradient(90deg,#ef4444,#b91c1c)"
              : "linear-gradient(90deg,#22c55e,#15803d)",
          }}
        >
          <div>
            <p className="font-bold text-lg">{balance.toLocaleString()} UZS</p>
            <p className="text-xs text-white/80">Oylik to'lov: 500 000 UZS</p>
          </div>
          <span className="bg-white/25 text-xs font-semibold px-3 py-1 rounded-full">
            {status}
          </span>
        </div>

        <div
          className="rounded-2xl p-4 mt-3 text-white"
          style={{ background: "linear-gradient(90deg,#f59e0b,#d97706)" }}
        >
          <p className="font-bold">Do'stlaringizni taklif qiling</p>
          <p className="text-xs text-white/85 mt-1">
            4 ta do'st taklif qiling va 1 oy bepul o'qing. Har bir taklif uchun 217 500 so'm bonus.
          </p>
        </div>

        <div className="mt-3 rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
          {rows.map(({ icon: Icon, label }) => (
            <button key={label} className="w-full flex items-center gap-3 px-4 py-3.5">
              <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                <Icon size={16} className="text-blue-500" />
              </div>
              <span className="flex-1 text-left text-sm font-medium text-gray-700">
                {label}
              </span>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="rounded-2xl border border-gray-100 p-4 flex flex-col items-center">
            <Wallet size={20} className="text-blue-500" />
            <p className="font-bold text-gray-800 mt-1">{stats.coins}</p>
            <p className="text-xs text-gray-400">Coins</p>
          </div>
          <div className="rounded-2xl border border-gray-100 p-4 flex flex-col items-center">
            <Star size={20} className="text-amber-500" />
            <p className="font-bold text-gray-800 mt-1">{stats.points}</p>
            <p className="text-xs text-gray-400">Points</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App root                                                             */
/* ------------------------------------------------------------------ */
const STORAGE_KEY = "chinatown:account";

export default function ChinaTownApp() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("home");
  const [openLessonId, setOpenLessonId] = useState(null);
  const [points, setPoints] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [redeemed, setRedeemed] = useState(false);

  // Load this device's saved account (if any) once, on first render.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        setUser(saved.user || null);
        setPoints(saved.points || 0);
        setCompletedLessons(saved.completedLessons || []);
        setRedeemed(!!saved.redeemed);
      }
    } catch (e) {
      // no saved account yet — registration screen will show
    } finally {
      setLoading(false);
    }
  }, []);

  // Persist on every change, once a user is registered.
  useEffect(() => {
    if (!user || loading) return;
    const payload = JSON.stringify({ user, points, completedLessons, redeemed });
    try {
      localStorage.setItem(STORAGE_KEY, payload);
    } catch (e) {
      // storage unavailable — silently ignore
    }
  }, [user, points, completedLessons, redeemed, loading]);

  const stats = useMemo(
    () => ({
      points,
      coins: Math.floor(points / 10) - (redeemed ? 1500 : 0),
      completedLessons,
      redeemed,
      studentId: 100000 + (user ? user.ism.length * 137 + user.familiya.length * 53 : 0),
    }),
    [points, completedLessons, redeemed, user]
  );

  if (loading) {
    return (
      <div className="w-full max-w-sm mx-auto min-h-[700px] bg-red-950 font-sans flex items-center justify-center">
        <img src={DRAGON_IMG} alt="China Town" className="w-16 h-16 rounded-full animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full max-w-sm mx-auto min-h-[700px] bg-red-950 font-sans">
        <LoginScreen onRegister={setUser} />
      </div>
    );
  }

  const lesson = openLessonId ? LESSONS.find((l) => l.id === openLessonId) : null;

  return (
    <div className="w-full max-w-sm mx-auto min-h-[700px] bg-gray-50 font-sans flex flex-col shadow-xl">
      <div className="flex-1 overflow-y-auto">
        {lesson ? (
          <LessonDetail
            lesson={lesson}
            onBack={() => setOpenLessonId(null)}
            onFinish={(id, earned) => {
              setPoints((p) => p + earned);
              setCompletedLessons((c) => (c.includes(id) ? c : [...c, id]));
              setOpenLessonId(null);
            }}
          />
        ) : tab === "home" ? (
          <HomeScreen user={user} stats={stats} lessons={LESSONS} openLesson={setOpenLessonId} />
        ) : tab === "lessons" ? (
          <LessonsScreen stats={stats} openLesson={setOpenLessonId} />
        ) : tab === "progress" ? (
          <ProgressScreen stats={stats} />
        ) : tab === "gifts" ? (
          <GiftsScreen stats={stats} redeem={() => setRedeemed(true)} />
        ) : (
          <ProfileScreen user={user} stats={stats} />
        )}
      </div>
      {!lesson && <BottomNav tab={tab} setTab={setTab} />}
    </div>
  );
}
