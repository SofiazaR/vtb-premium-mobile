from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    Preformatted,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


OUT = Path(__file__).with_name("vtb-css-screen-spec.pdf")

pdfmetrics.registerFont(TTFont("Arial", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", r"C:\Windows\Fonts\arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Consolas", r"C:\Windows\Fonts\consola.ttf"))

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="DocTitle",
        fontName="Arial-Bold",
        fontSize=22,
        leading=27,
        textColor=colors.HexColor("#071B35"),
        spaceAfter=10,
    )
)
styles.add(
    ParagraphStyle(
        name="H1x",
        fontName="Arial-Bold",
        fontSize=16,
        leading=20,
        textColor=colors.HexColor("#071B35"),
        spaceBefore=12,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="Bodyx",
        fontName="Arial",
        fontSize=10.5,
        leading=14.5,
        textColor=colors.HexColor("#172B45"),
        spaceAfter=5,
    )
)
styles.add(
    ParagraphStyle(
        name="Smallx",
        fontName="Arial",
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#607089"),
        spaceAfter=4,
    )
)
styles.add(
    ParagraphStyle(
        name="Codex",
        fontName="Consolas",
        fontSize=7.7,
        leading=9.4,
        textColor=colors.HexColor("#071B35"),
        backColor=colors.HexColor("#F3F8FE"),
        borderPadding=6,
        spaceBefore=4,
        spaceAfter=8,
    )
)


SCREEN_CSS = [
    (
        "Общие токены темы",
        "Все экраны используют одну систему переменных: светлая тема ВТБ, приглушенные границы, синий акцент и белые карточки. Темная тема работает через те же переменные.",
        """
:root {
  --t-bg: #F3F7FC;
  --t-surface: #FFFFFF;
  --t-surface-2: #E8F1FF;
  --t-text: #071B35;
  --t-muted: #607089;
  --t-border: rgba(7, 27, 53, 0.10);
  --t-border-hi: rgba(0, 119, 255, 0.22);
  --t-overlay: rgba(0, 119, 255, 0.08);
  --t-header: rgba(243, 247, 252, 0.94);
  --t-track: rgba(7, 27, 53, 0.10);
  --accent: #4A90D9;
  --accent-strong: #0077FF;
  --danger: #EF4444;
  --success: #34C759;
}

.theme-dark {
  --t-bg: #07162E;
  --t-surface: #0A1E3D;
  --t-surface-2: #102B55;
  --t-text: #FFFFFF;
  --t-muted: #94A9C9;
  --t-border: #224066;
  --t-border-hi: rgba(255, 255, 255, 0.13);
  --t-overlay: rgba(255, 255, 255, 0.06);
  --t-header: rgba(7, 22, 46, 0.94);
  --t-track: rgba(0, 0, 0, 0.45);
}
""",
    ),
    (
        "Общий контейнер приложения",
        "Мобильная область фиксируется как экран шириной до 440 px. Все страницы строятся колонкой, с мягким фоном и карточками 16 px.",
        """
.app-shell {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  background: #DCE8F8;
  font-family: "SF Pro Display", Arial, sans-serif;
}

.mobile-frame {
  width: 100%;
  max-width: 440px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: var(--t-bg);
  color: var(--t-text);
  box-shadow: 0 24px 80px rgba(7, 27, 53, 0.22);
}

.screen {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px 12px 96px;
  background: var(--t-bg);
}

.card {
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  border-radius: 16px;
  padding: 16px;
}
""",
    ),
    (
        "Главный экран",
        "Главный экран показывает статус, быстрые сценарии, доступные лимиты, выгоду и менеджера. Карточки компактные, чтобы первый экран не выглядел как лендинг.",
        """
.dashboard-screen {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 16px 12px 96px;
  background: var(--t-bg);
}

.dashboard-header {
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.status-card {
  min-height: 166px;
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 16px;
}

.progress-bar {
  height: 8px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--t-track);
}

.progress-bar__fill {
  height: 100%;
  width: 78%;
  border-radius: 6px;
  background: linear-gradient(90deg, #4A90D9 0%, rgba(74,144,217,0) 100%);
}

.quick-scenarios {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.limit-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.limit-card {
  min-height: 114px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
}
""",
    ),
    (
        "Экран статуса",
        "Экран статуса объясняет текущий уровень, прогресс до Прайм+ и условия сохранения. Сравнение сделано таблицей без лишних декоративных блоков.",
        """
.status-screen {
  padding: 16px 12px 32px;
  background: var(--t-bg);
}

.screen-header {
  height: 24px;
  display: grid;
  grid-template-columns: 24px 1fr 24px;
  align-items: center;
}

.screen-title {
  text-align: center;
  font-size: 20px;
  line-height: 24px;
  font-weight: 700;
  color: var(--t-text);
}

.identity-card,
.level-card,
.status-progress-card,
.comparison-card {
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  border-radius: 16px;
  padding: 16px;
}

.condition-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.condition-item {
  height: 50px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  border: 1px solid var(--t-border-hi);
  border-radius: 16px;
}

.condition-item--disabled {
  background: var(--t-bg);
  color: var(--t-muted);
}

.comparison-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  row-gap: 18px;
  column-gap: 12px;
}
""",
    ),
    (
        "Каталог привилегий",
        "Каталог — это список привилегий с горизонтальными фильтрами. Недоступные на текущем уровне привилегии, например Фитмост, показываются серыми.",
        """
.privileges-catalog {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 16px 12px 32px;
  background: var(--t-bg);
}

.filter-row {
  display: flex;
  gap: 9px;
  overflow-x: auto;
  scrollbar-width: none;
}

.filter-chip {
  height: 35px;
  padding: 8px 12px;
  border-radius: 16px;
  border: 1px solid var(--t-border-hi);
  color: var(--t-text);
  background: transparent;
  white-space: nowrap;
}

.filter-chip--active {
  background: #4A90D9;
  border-color: #4A90D9;
  color: #1D3959;
}

.privilege-row {
  height: 76px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
}

.privilege-row--locked {
  background: var(--t-surface-2);
}

.privilege-row--locked .privilege-title,
.privilege-row--locked .privilege-limit,
.privilege-row--locked .privilege-icon {
  color: var(--t-muted);
}
""",
    ),
    (
        "Карточка бизнес-залов",
        "Детальный экран бизнес-залов показывает, что лимит закончился, объясняет условия и предлагает перейти на Прайм+ для большего количества проходов.",
        """
.benefit-detail-screen {
  min-height: 100%;
  padding-bottom: 128px;
  background: var(--t-bg);
}

.detail-hero {
  padding: 20px 12px 16px;
  text-align: center;
}

.detail-icon-card {
  width: 96px;
  height: 89px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
}

.limit-status-card {
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 16px;
}

.limit-warning {
  text-align: center;
  padding: 12px;
  border-radius: 16px;
  border: 1px solid var(--danger);
  background: rgba(239, 68, 68, 0.14);
}

.timeline-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.fixed-cta {
  position: fixed;
  left: 50%;
  bottom: 0;
  width: 100%;
  max-width: 440px;
  transform: translateX(-50%);
  padding: 32px 20px 20px;
  background: linear-gradient(to top, var(--t-bg) 60%, rgba(0,0,0,0));
}

.primary-button {
  height: 56px;
  width: 100%;
  border: 0;
  border-radius: 16px;
  background: #0077FF;
  color: #FFFFFF;
  font-weight: 600;
}
""",
    ),
    (
        "Карточка Доктис",
        "Доктис оформлен как отдельный медицинский сервис: остаток обращений, состав программы, способы записи и важные условия.",
        """
.doctis-screen .service-counter {
  display: flex;
  justify-content: space-between;
  padding: 0 8px;
  font-size: 12px;
}

.doctis-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.doctis-feature {
  min-height: 128px;
  border-radius: 16px;
  border: 1px solid var(--t-border);
  background: var(--t-surface-2);
  padding: 12px;
}

.doctis-feature__icon {
  width: 32px;
  height: 32px;
  border-radius: 12px;
  background: var(--t-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
}

.booking-step {
  display: flex;
  align-items: center;
  gap: 12px;
}

.booking-step__number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #4A90D9;
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 700;
}
""",
    ),
    (
        "Карточка Фитмост",
        "Фитмост — отдельная Prime+-only привилегия. В Привилегии карточка серая, на детальном экране явно показано условие Прайм+ от 15 млн ₽ и 120 баллов в год.",
        """
.fitmost-row {
  background: var(--t-surface-2);
  border: 1px solid var(--t-border-hi);
  color: var(--t-muted);
}

.fitmost-detail .availability-card {
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 16px;
}

.fitmost-detail .availability-progress {
  height: 8px;
  border-radius: 6px;
  background: var(--t-track);
}

.fitmost-detail .availability-progress__fill {
  width: 0%;
  height: 100%;
  border-radius: 6px;
  background: linear-gradient(90deg, #4A90D9, transparent);
}

.fitmost-detail .condition-item:first-child {
  color: var(--t-muted);
}
""",
    ),
    (
        "Экран менеджера",
        "Экран менеджера строится как профиль: крупная фотография, имя, блок задач, режим работы и две кнопки связи.",
        """
.manager-screen {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 12px 24px;
  gap: 24px;
  background: var(--t-bg);
}

.manager-profile {
  min-height: 470px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 64px;
}

.manager-avatar {
  width: 120px;
  height: 120px;
  border-radius: 73px;
  object-fit: cover;
  border: 5px solid rgba(74, 144, 217, 0.45);
}

.manager-help-card,
.manager-hours-card {
  background: var(--t-surface);
  border-radius: 16px;
  padding: 20px;
}

.manager-action-row {
  display: grid;
  grid-template-columns: 1fr 76px;
  gap: 12px;
}

.manager-call-button {
  height: 48px;
  border-radius: 16px;
  background: #4A90D9;
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 600;
}
""",
    ),
    (
        "Экран выгоды",
        "Выгода показывает накопленную экономию, диаграмму/столбики и список начислений. Блок лимитов кэшбэка оформлен в общей карточной системе, без отдельного визуального языка.",
        """
.benefits-screen {
  padding: 16px 12px 96px;
  background: var(--t-bg);
}

.benefit-summary-card {
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 16px;
}

.savings-bars {
  height: 43px;
  display: flex;
  align-items: flex-end;
  gap: 4px;
}

.savings-bar {
  width: 28px;
  border-radius: 5px 5px 0 0;
  background: #DFECFF;
}

.savings-bar--active {
  background: #4A90D9;
}

.cashback-limit-card {
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 16px;
}
""",
    ),
    (
        "Настройки и нижняя навигация",
        "Настройки управляют темой, а нижняя навигация видна на главных разделах и скрыта на детальных сценариях.",
        """
.settings-screen {
  min-height: 100%;
  padding: 16px 12px 96px;
  background: var(--t-bg);
}

.settings-row {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 16px;
  background: var(--t-surface);
  border: 1px solid var(--t-border-hi);
  padding: 0 16px;
}

.bottom-nav {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 72px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: var(--t-nav);
  border-top: 1px solid var(--t-border);
}

.bottom-nav__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--t-muted);
}

.bottom-nav__item--active {
  color: #4A90D9;
}
""",
    ),
]


def build_pdf() -> None:
    story = [
        Paragraph("CSS-спецификация экранов ВТБ Premium", styles["DocTitle"]),
        Paragraph(
            "Документ описывает визуальную структуру экранов прототипа через CSS: сетки, карточки, темы, состояния и ключевые компоненты. Формат рассчитан на передачу дизайнеру, разработчику или для вставки в проектную документацию.",
            styles["Bodyx"],
        ),
        Spacer(1, 6),
    ]

    meta = [
        ["Проект", "VTB Premium Mobile Prototype"],
        ["Ширина макета", "до 440 px"],
        ["Основная тема", "светлая: #F3F7FC, карточки #FFFFFF, акцент #4A90D9"],
        ["Темная тема", "через те же CSS custom properties"],
        ["Состояния", "активно, недоступно на текущем уровне, лимит закончился, Prime+-only"],
    ]
    table = Table(meta, colWidths=[38 * mm, 125 * mm])
    table.setStyle(
        TableStyle(
            [
                ("FONT", (0, 0), (-1, -1), "Arial", 9),
                ("FONT", (0, 0), (0, -1), "Arial-Bold", 9),
                ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#071B35")),
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F3F8FE")),
                ("GRID", (0, 0), (-1, -1), 0.25, colors.HexColor("#DFECFF")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    story += [table, Spacer(1, 10)]

    for index, (title, description, code) in enumerate(SCREEN_CSS):
        story.append(Paragraph(title, styles["H1x"]))
        story.append(Paragraph(description, styles["Bodyx"]))
        lines = code.strip("\n").splitlines()
        for start in range(0, len(lines), 34):
            chunk = "\n".join(lines[start : start + 34])
            story.append(Preformatted(chunk, styles["Codex"], maxLineLength=86))
        if index in {1, 4, 7}:
            story.append(PageBreak())

    story.append(Paragraph("Примечание по использованию", styles["H1x"]))
    story.append(
        Paragraph(
            "Эти CSS-блоки являются спецификацией интерфейса, а не полной заменой Tailwind-классов в проекте. Их можно использовать как основу для документации, передачи в Figma, ревью визуальной системы или ручной верстки экранов.",
            styles["Bodyx"],
        )
    )
    story.append(
        Paragraph(
            "Для недоступных привилегий используется модификатор --locked. Для сценариев с исчерпанным лимитом используется warning-блок с красной рамкой. Для Prime+-only привилегий прогресс оставляется пустым, а значение лимита берется из условий Прайм+.",
            styles["Smallx"],
        )
    )

    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        rightMargin=16 * mm,
        leftMargin=16 * mm,
        topMargin=14 * mm,
        bottomMargin=14 * mm,
    )
    doc.build(story)


if __name__ == "__main__":
    build_pdf()
    print(OUT)
