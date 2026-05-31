import { useState } from "react";

const SLIDES = [
  {
    id: 0,
    label: "Intro",
  },
  {
    id: 1,
    label: "Проблема",
  },
  {
    id: 2,
    label: "Решение",
  },
  {
    id: 3,
    label: "Функции",
  },
  {
    id: 4,
    label: "Vs конкуренты",
  },
  {
    id: 5,
    label: "Монетизация",
  },
  {
    id: 6,
    label: "Pitch",
  },
];

const colors = {
  primary: "#FF6B35",
  primaryLight: "#FFF0E8",
  teal: "#4ECDC4",
  tealLight: "#E8FAF9",
  yellow: "#FFE66D",
  bg: "#F8F9FA",
  white: "#FFFFFF",
  dark: "#1A1A2E",
  muted: "#6C757D",
  success: "#2ECC71",
  border: "#E9ECEF",
};

const styles = {
  app: {
    fontFamily: "'Nunito', 'Segoe UI', sans-serif",
    background: colors.bg,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "0",
  },
  nav: {
    width: "100%",
    background: colors.white,
    borderBottom: `1px solid ${colors.border}`,
    display: "flex",
    justifyContent: "center",
    gap: "4px",
    padding: "10px 16px",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    flexWrap: "wrap",
  },
  navBtn: (active) => ({
    padding: "6px 14px",
    borderRadius: "20px",
    border: "none",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    background: active ? colors.primary : "transparent",
    color: active ? colors.white : colors.muted,
    transition: "all 0.2s",
    fontFamily: "inherit",
  }),
  slide: {
    width: "100%",
    maxWidth: "780px",
    padding: "32px 20px 48px",
  },
  card: {
    background: colors.white,
    borderRadius: "20px",
    padding: "28px",
    border: `1px solid ${colors.border}`,
    marginBottom: "16px",
  },
  tag: (bg, color) => ({
    display: "inline-block",
    background: bg,
    color: color,
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 700,
    marginBottom: "12px",
  }),
  h1: {
    fontSize: "clamp(36px, 8vw, 68px)",
    fontWeight: 900,
    color: colors.dark,
    margin: "0 0 8px",
    lineHeight: 1.1,
    fontFamily: "'Space Grotesk', sans-serif",
  },
  h2: {
    fontSize: "clamp(22px, 5vw, 32px)",
    fontWeight: 800,
    color: colors.dark,
    margin: "0 0 20px",
    fontFamily: "'Space Grotesk', sans-serif",
  },
  h3: {
    fontSize: "18px",
    fontWeight: 700,
    color: colors.dark,
    margin: "0 0 8px",
  },
  p: {
    fontSize: "15px",
    color: colors.muted,
    lineHeight: 1.7,
    margin: "0 0 12px",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
    marginBottom: "16px",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "16px",
  },
  prevNext: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "32px",
    gap: "12px",
  },
  btn: (variant) => ({
    padding: "12px 28px",
    borderRadius: "12px",
    border: "none",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    background: variant === "primary" ? colors.primary : colors.white,
    color: variant === "primary" ? colors.white : colors.muted,
    border: variant === "primary" ? "none" : `1px solid ${colors.border}`,
    transition: "all 0.2s",
    flex: 1,
    maxWidth: "180px",
  }),
  accent: {
    color: colors.primary,
  },
  tealAccent: {
    color: colors.teal,
  },
  divider: {
    height: "1px",
    background: colors.border,
    margin: "20px 0",
  },
  bigStat: {
    fontSize: "40px",
    fontWeight: 900,
    color: colors.primary,
    lineHeight: 1,
    fontFamily: "'Space Grotesk', sans-serif",
  },
  pill: (bg) => ({
    background: bg,
    borderRadius: "16px",
    padding: "20px 24px",
    marginBottom: "0",
  }),
  progressBar: (pct, color) => ({
    height: "8px",
    borderRadius: "4px",
    background: colors.border,
    overflow: "hidden",
    position: "relative",
    marginTop: "8px",
  }),
  progressFill: (pct, color) => ({
    height: "100%",
    width: `${pct}%`,
    background: color || colors.primary,
    borderRadius: "4px",
    transition: "width 0.6s ease",
  }),
};

function Slide0() {
  return (
    <div style={styles.slide}>
      <div style={{ textAlign: "center", padding: "40px 0 20px" }}>
        <div style={{ fontSize: "80px", marginBottom: "16px" }}>🤙</div>
        <h1 style={{ ...styles.h1, textAlign: "center" }}>
          <span style={styles.accent}>Pinky</span>
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 3vw, 22px)",
            color: colors.muted,
            maxWidth: "500px",
            margin: "0 auto 32px",
            lineHeight: 1.5,
          }}
        >
          Ставь условия, держи слово — с семьёй и друзьями
        </p>
        <div
          style={{
            display: "inline-flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["👨‍👩‍👧 Семья", "👫 Друзья", "🏆 Награды", "⚡ Баллы"].map((t) => (
            <span
              key={t}
              style={{
                background: colors.primaryLight,
                color: colors.primary,
                padding: "8px 18px",
                borderRadius: "20px",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ ...styles.card, background: colors.dark, marginTop: "32px" }}>
        <p
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "14px",
            margin: "0 0 8px",
            textAlign: "center",
          }}
        >
          Хакатон 2026 · Тема: Entertainment Summer Activity
        </p>
        <p
          style={{
            color: colors.white,
            fontSize: "18px",
            fontWeight: 700,
            margin: 0,
            textAlign: "center",
          }}
        >
          🏖️ Как сделать лето продуктивным и интересным?
        </p>
      </div>
    </div>
  );
}

function Slide1() {
  return (
    <div style={styles.slide}>
      <span style={styles.tag(colors.primaryLight, colors.primary)}>
        😩 Проблема
      </span>
      <h2 style={styles.h2}>Летом скучно. Дети ничего не делают.</h2>

      <div style={styles.grid2}>
        {[
          {
            emoji: "📱",
            title: "Телефон 24/7",
            text: "Дети сидят в телефоне всё лето — никакой мотивации выйти на улицу или сделать что-то полезное",
          },
          {
            emoji: "😤",
            title: "Конфликты в семье",
            text: "«Уберись в комнате» превращается в скандал. Нет системы, нет мотивации, нет честности",
          },
          {
            emoji: "🤷",
            title: "Нет обязательств",
            text: "Друзья кидают слова на ветер — «поспорим на шаурму» или «если сдашь — угощу» никто не фиксирует",
          },
          {
            emoji: "💰",
            title: "Карманные деньги просто так",
            text: "Деньги дают без условий — у ребёнка нет понимания что за всё нужно отвечать",
          },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              ...styles.card,
              display: "flex",
              gap: "14px",
              marginBottom: 0,
            }}
          >
            <div style={{ fontSize: "32px", flexShrink: 0 }}>{item.emoji}</div>
            <div>
              <p style={{ ...styles.h3, marginBottom: "6px" }}>{item.title}</p>
              <p style={{ ...styles.p, marginBottom: 0 }}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          ...styles.card,
          background: "#FFF5E6",
          border: `1px solid #FFD9B3`,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "16px",
            color: "#7A4100",
            fontWeight: 600,
          }}
        >
          💡 Нет единой платформы где семья и друзья могут ставить друг другу
          условия честно, прозрачно и с мотивацией их выполнять
        </p>
      </div>
    </div>
  );
}

function Slide2() {
  const [active, setActive] = useState(0);
  const examples = [
    {
      from: "👨‍💼 Папа",
      to: "👧 Айгерим",
      condition: "Убери комнату до пятницы",
      reward: "500 сом 💰",
      tag: "Задание",
      tagColor: colors.primary,
    },
    {
      from: "👧 Айгерим",
      to: "👨‍💼 Папа",
      condition: "Купи AirPods",
      reward: "Буду бегать по утрам месяц 🏃",
      tag: "Обмен",
      tagColor: colors.teal,
    },
    {
      from: "🧑 Серик",
      to: "👧 Айгерим",
      condition: "Займёшь 1-е место на турнире",
      reward: "Шаурма от меня 🌯",
      tag: "Вызов",
      tagColor: "#9B59B6",
    },
  ];

  return (
    <div style={styles.slide}>
      <span style={styles.tag(colors.tealLight, colors.teal)}>✅ Решение</span>
      <h2 style={styles.h2}>
        Pinky — платформа взаимных условий
      </h2>

      <div style={{ ...styles.card, padding: "0", overflow: "hidden", marginBottom: "16px" }}>
        <div
          style={{
            display: "flex",
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          {examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                flex: 1,
                padding: "14px 8px",
                border: "none",
                background: active === i ? colors.primaryLight : "transparent",
                color: active === i ? colors.primary : colors.muted,
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
                borderBottom:
                  active === i ? `2px solid ${colors.primary}` : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {ex.tag}
            </button>
          ))}
        </div>
        <div style={{ padding: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <span style={{ fontSize: "24px" }}>{examples[active].from}</span>
            <span style={{ color: colors.muted, fontSize: "20px" }}>→</span>
            <span style={{ fontSize: "24px" }}>{examples[active].to}</span>
          </div>
          <div
            style={{
              background: colors.bg,
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "12px",
            }}
          >
            <p
              style={{
                fontSize: "13px",
                color: colors.muted,
                margin: "0 0 4px",
              }}
            >
              Условие:
            </p>
            <p
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: colors.dark,
                margin: 0,
              }}
            >
              {examples[active].condition}
            </p>
          </div>
          <div
            style={{
              background: colors.primaryLight,
              borderRadius: "12px",
              padding: "16px",
            }}
          >
            <p
              style={{
                fontSize: "13px",
                color: colors.primary,
                margin: "0 0 4px",
                fontWeight: 600,
              }}
            >
              Награда:
            </p>
            <p
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: colors.primary,
                margin: 0,
              }}
            >
              {examples[active].reward}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.grid3}>
        {[
          { emoji: "👥", title: "Добавь людей", text: "Семья, друзья — по @нику или QR" },
          { emoji: "📋", title: "Ставь условие", text: "Задание, Обмен, Вызов или Цель" },
          { emoji: "🎉", title: "Получай награду", text: "Деньги, поездка, еда + Pinky Points" },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              ...styles.card,
              textAlign: "center",
              marginBottom: 0,
            }}
          >
            <div style={{ fontSize: "36px", marginBottom: "8px" }}>{item.emoji}</div>
            <p style={{ ...styles.h3, textAlign: "center" }}>{item.title}</p>
            <p style={{ ...styles.p, marginBottom: 0, textAlign: "center", fontSize: "13px" }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Slide3() {
  return (
    <div style={styles.slide}>
      <span style={styles.tag("#E8F5E9", "#2E7D32")}>⚡ Функционал</span>
      <h2 style={styles.h2}>Всё что нужно — внутри</h2>

      <div style={styles.grid2}>
        {[
          {
            emoji: "🔗",
            title: "Связи и роли",
            items: [
              "Добавить по @никнейму или QR",
              "Роль задаёшь сам: «мой папа», «лучший друг Серик»",
              "Принять / Отклонить / Заблокировать",
              "Семейный круг — отдельная группа",
            ],
          },
          {
            emoji: "📊",
            title: "Статусы условий",
            items: [
              "⏳ Ожидает принятия",
              "🔵 В процессе",
              "🔍 На проверке (загрузи фото)",
              "✅ Выполнено / ❌ Не выполнено",
            ],
          },
          {
            emoji: "🪙",
            title: "Pinky Points",
            items: [
              "За каждое выполненное условие",
              "Серии дней подряд — бонус ×2",
              "Уровни: Новичок → Легенда → Pinky Master",
              "Тратишь в Pinky Store на аватарки и купоны",
            ],
          },
          {
            emoji: "🛡️",
            title: "Доверие и честность",
            items: [
              "Репутация — % выполненных условий",
              "Фото / видео как доказательство",
              "Спор — голосование друзей",
              "История всех договоров",
            ],
          },
        ].map((block) => (
          <div key={block.title} style={{ ...styles.card, marginBottom: 0 }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>{block.emoji}</div>
            <p style={styles.h3}>{block.title}</p>
            <ul style={{ margin: 0, padding: "0 0 0 18px" }}>
              {block.items.map((item) => (
                <li
                  key={item}
                  style={{
                    fontSize: "13px",
                    color: colors.muted,
                    marginBottom: "6px",
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Slide4() {
  const rows = [
    { feature: "Взаимные условия (ребёнок ↔ родитель)", us: true, mbank: false, other: false },
    { feature: "Условия между друзьями", us: true, mbank: false, other: false },
    { feature: "Нефинансовые награды (поездка, еда, привилегия)", us: true, mbank: false, other: false },
    { feature: "Pinky Points + геймификация", us: true, mbank: false, other: false },
    { feature: "Добавление любых людей (не только семья)", us: true, mbank: false, other: false },
    { feature: "Доказательство выполнения (фото/видео)", us: true, mbank: false, other: false },
    { feature: "Работает без банковского счёта", us: true, mbank: false, other: true },
    { feature: "Финансовые операции (перевод денег)", us: false, mbank: true, other: false },
  ];

  return (
    <div style={styles.slide}>
      <span style={styles.tag("#EDE7F6", "#6A1B9A")}>🆚 Конкуренты</span>
      <h2 style={styles.h2}>Почему именно Pinky?</h2>

      <div style={{ ...styles.card, padding: "0", overflow: "hidden", marginBottom: "20px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ background: colors.bg }}>
              <th
                style={{
                  padding: "14px 16px",
                  textAlign: "left",
                  color: colors.muted,
                  fontWeight: 600,
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Функция
              </th>
              <th
                style={{
                  padding: "14px 12px",
                  textAlign: "center",
                  color: colors.primary,
                  fontWeight: 800,
                  fontSize: "13px",
                  background: colors.primaryLight,
                }}
              >
                🤙 Pinky
              </th>
              <th
                style={{
                  padding: "14px 12px",
                  textAlign: "center",
                  color: colors.muted,
                  fontWeight: 600,
                  fontSize: "13px",
                }}
              >
                mBank Junior
              </th>
              <th
                style={{
                  padding: "14px 12px",
                  textAlign: "center",
                  color: colors.muted,
                  fontWeight: 600,
                  fontSize: "13px",
                }}
              >
                Аналоги
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.feature}
                style={{
                  borderTop: `1px solid ${colors.border}`,
                  background: i % 2 === 0 ? colors.white : colors.bg,
                }}
              >
                <td style={{ padding: "12px 16px", color: colors.dark, fontSize: "13px" }}>
                  {row.feature}
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    background: row.us ? "#E8F5E9" : "#FFEBEE",
                    fontSize: "16px",
                  }}
                >
                  {row.us ? "✅" : "❌"}
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "16px",
                  }}
                >
                  {row.mbank ? "✅" : "❌"}
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "16px",
                  }}
                >
                  {row.other ? "✅" : "❌"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.grid3}>
        {[
          { label: "Проще", value: "Нет банка", desc: "Не нужен счёт — просто зарегистрируйся" },
          { label: "Шире", value: "Любые люди", desc: "Семья, друзья, одноклассники — все внутри" },
          { label: "Интереснее", value: "Геймификация", desc: "Баллы, уровни, стрики — хочется играть" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              ...styles.card,
              textAlign: "center",
              marginBottom: 0,
              border: `2px solid ${colors.primary}`,
            }}
          >
            <span style={styles.tag(colors.primaryLight, colors.primary)}>{item.label}</span>
            <p style={{ ...styles.h3, color: colors.primary, margin: "4px 0 6px" }}>
              {item.value}
            </p>
            <p style={{ ...styles.p, margin: 0, fontSize: "13px" }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Slide5() {
  return (
    <div style={styles.slide}>
      <span style={styles.tag("#E3F2FD", "#1565C0")}>💰 Монетизация</span>
      <h2 style={styles.h2}>Три источника дохода</h2>

      <div style={styles.grid2}>
        <div style={{ ...styles.card, marginBottom: 0, border: `2px solid ${colors.primary}` }}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>📺</div>
          <p style={styles.h3}>Реклама в ленте</p>
          <p style={{ ...styles.p, fontSize: "13px" }}>
            Нативные баннеры между условиями. Локальный бизнес — кафе, магазины,
            сервисы — платят за размещение в ленте пользователей Бишкека
          </p>
          <div
            style={{
              background: colors.bg,
              borderRadius: "10px",
              padding: "10px 14px",
              fontSize: "13px",
              color: colors.muted,
            }}
          >
            Пример: баннер KFC прямо в ленте условий
          </div>
        </div>

        <div style={{ ...styles.card, marginBottom: 0, border: `2px solid ${colors.teal}` }}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>⭐</div>
          <p style={styles.h3}>Pinky Premium — 100 сом/мес</p>
          <ul style={{ margin: 0, padding: "0 0 0 18px" }}>
            {[
              "Без рекламы",
              "Неограниченные активные условия (бесплатно: 5)",
              "Аналитика для родителей",
              "Кастомные темы",
              "Семейный план — скидка 30%",
            ].map((item) => (
              <li
                key={item}
                style={{
                  fontSize: "13px",
                  color: colors.muted,
                  marginBottom: "6px",
                  lineHeight: 1.5,
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ ...styles.card, marginTop: "0" }}>
        <div style={{ fontSize: "32px", marginBottom: "10px" }}>🤝</div>
        <p style={styles.h3}>Бренд-партнёрства — Pinky Store</p>
        <p style={{ ...styles.p, fontSize: "14px" }}>
          Пользователи тратят Pinky Points на реальные купоны от брендов
        </p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "4px",
          }}
        >
          {[
            { brand: "🍗 KFC", deal: "500 PP → скидка 20%" },
            { brand: "🍕 Domino's", deal: "800 PP → купон 200 сом" },
            { brand: "☕ Coffee House", deal: "300 PP → бесплатный кофе" },
            { brand: "🏪 Beeline", deal: "1000 PP → доп. трафик" },
          ].map((item) => (
            <div
              key={item.brand}
              style={{
                background: colors.primaryLight,
                borderRadius: "10px",
                padding: "8px 14px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  fontWeight: 700,
                  color: colors.primary,
                }}
              >
                {item.brand}
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: colors.muted }}>
                {item.deal}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.grid3}>
        {[
          { label: "Покупка баллов", desc: "500 PP = 99 сом / 1500 PP = 249 сом", emoji: "🪙" },
          { label: "B2B для бизнеса", desc: "Бренды платят за свои челленджи в ленте", emoji: "🏢" },
          { label: "Масштаб", desc: "Модель работает в любом городе СНГ", emoji: "🌍" },
        ].map((item) => (
          <div key={item.label} style={{ ...styles.card, marginBottom: 0, textAlign: "center" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{item.emoji}</div>
            <p style={{ ...styles.h3, textAlign: "center", fontSize: "15px" }}>{item.label}</p>
            <p style={{ ...styles.p, margin: 0, fontSize: "12px", textAlign: "center" }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Slide6() {
  const script = [
    {
      time: "0:00–0:30",
      label: "Крючок",
      color: colors.primary,
      text: "«Лето. Ребёнок лежит. Телефон. Ничего не делает. Ты просишь убраться — скандал. Знакомо? Мы сделали приложение, которое это решает.»",
    },
    {
      time: "0:30–1:15",
      label: "Продукт",
      color: colors.teal,
      text: "«Pinky — это платформа взаимных условий. Папа ставит: убери комнату → 500 сом. Ребёнок ставит: купи AirPods → буду бегать каждое утро. Друг: выиграешь турнир → шаурма с меня. Всё прозрачно, есть дедлайн, фото-доказательство и статусы.»",
    },
    {
      time: "1:15–1:45",
      label: "Отличие",
      color: "#9B59B6",
      text: "«mBank Junior — только деньги, только родитель↔ребёнок. У нас — любые люди, любые награды, и главное: работает без банковского счёта. Проще, шире, интереснее.»",
    },
    {
      time: "1:45–2:20",
      label: "Геймификация",
      color: "#E67E22",
      text: "«Выполняешь условия — получаешь Pinky Points. Копишь — идёшь в Pinky Store. Там купоны от KFC, Coffee House, Beeline. Это не просто приложение — это игра в реальной жизни.»",
    },
    {
      time: "2:20–2:50",
      label: "Монетизация",
      color: "#27AE60",
      text: "«Реклама в ленте, Premium за 100 сом чтобы убрать рекламу, бренд-партнёрства. Модель масштабируется на весь СНГ.»",
    },
    {
      time: "2:50–3:00",
      label: "Завершение",
      color: colors.dark,
      text: "«Pinky — держи слово, получай награду. Спасибо!» 🤙",
    },
  ];

  return (
    <div style={styles.slide}>
      <span style={styles.tag("#F3E5F5", "#6A1B9A")}>🎤 Питч 3 мин</span>
      <h2 style={styles.h2}>Скрипт презентации</h2>

      {script.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: "14px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              flexShrink: 0,
              width: "80px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "block",
                background: item.color,
                color: colors.white,
                borderRadius: "8px",
                padding: "4px 6px",
                fontSize: "11px",
                fontWeight: 700,
                marginBottom: "4px",
              }}
            >
              {item.time}
            </span>
            <span
              style={{
                fontSize: "11px",
                color: item.color,
                fontWeight: 700,
              }}
            >
              {item.label}
            </span>
          </div>
          <div
            style={{
              ...styles.card,
              marginBottom: 0,
              flex: 1,
              padding: "14px 18px",
              borderLeft: `3px solid ${item.color}`,
              borderRadius: "0 12px 12px 0",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                color: colors.dark,
                lineHeight: 1.6,
                fontStyle: "italic",
              }}
            >
              {item.text}
            </p>
          </div>
        </div>
      ))}

      <div
        style={{
          ...styles.card,
          background: colors.dark,
          marginTop: "8px",
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "12px",
            margin: "0 0 6px",
            textAlign: "center",
          }}
        >
          Критерии которые мы закрываем
        </p>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            "✅ Problem & Idea",
            "✅ Functionality",
            "✅ Use of AI",
            "✅ Design & UX",
            "✅ WOW Factor",
          ].map((c) => (
            <span
              key={c}
              style={{
                background: "rgba(255,255,255,0.1)",
                color: colors.white,
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const SLIDE_COMPONENTS = [Slide0, Slide1, Slide2, Slide3, Slide4, Slide5, Slide6];

export default function PinkyPitch() {
  const [current, setCurrent] = useState(0);
  const SlideComponent = SLIDE_COMPONENTS[current];

  return (
    <div style={styles.app}>
      <link
        href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Space+Grotesk:wght@700;800;900&display=swap"
        rel="stylesheet"
      />
      <nav style={styles.nav}>
        {SLIDES.map((s) => (
          <button
            key={s.id}
            onClick={() => setCurrent(s.id)}
            style={styles.navBtn(current === s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <SlideComponent />

      <div
        style={{
          width: "100%",
          maxWidth: "780px",
          padding: "0 20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          style={styles.btn("secondary")}
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
        >
          ← Назад
        </button>
        <span style={{ color: colors.muted, fontSize: "13px", fontWeight: 600 }}>
          {current + 1} / {SLIDES.length}
        </span>
        <button
          style={styles.btn("primary")}
          onClick={() => setCurrent(Math.min(SLIDES.length - 1, current + 1))}
          disabled={current === SLIDES.length - 1}
        >
          Далее →
        </button>
      </div>
    </div>
  );
}