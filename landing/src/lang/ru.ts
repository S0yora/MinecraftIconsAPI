import type { Translations } from ".";

const ru: Translations = {
    hero: {
        title: "Minecraft",
        accent: "Icons API",
        desc: "Бесплатное API, которое возвращает текстуру любого предмета или блока Minecraft как PNG-иконку с разрешением до 256×256 пикселей",
        textures: "текстур",
        loading: "Загрузка...",
    },
    search: {
        placeholder: "Поиск предметов, блоков... (diamond, stone, sword)",
        showing: (n, total) =>
            `Показано ${n} из ${total} иконок`,
        found: (count, q) => {
            const w =
                count % 10 === 1 && count % 100 !== 11
                    ? "результат"
                    : count % 10 >= 2 &&
                        count % 10 <= 4 &&
                        (count % 100 < 10 || count % 100 >= 20)
                      ? "результата"
                      : "результатов";
            return `Найдено ${count} ${w} по запросу «${q}»`;
        },
        browseAll: (count) => `Показать все ${count.toLocaleString()} иконок`,
        collapse: "Свернуть",
    },
    docs: {
        howTitle: "Как использовать",
        howDesc:
            "Отправьте GET-запрос с именем предмета. API вернёт PNG-изображение, увеличенное методом ближайшего соседа для сохранения пиксельного стиля.",
        howHtml: "Используйте прямо в HTML:",
        commentDefault: "# Получить иконку в размере по умолчанию (128px)",
        commentSize: "# Указать свой размер (16-256)",
        endpointsTitle: "Эндпоинты",
        sizeTitle: "Параметр size",
        sizeDesc:
            "Все оригинальные текстуры — 16×16. Параметр size масштабирует их от 16 до 256 пикселей (по умолчанию 128). Интерполяция методом ближайшего соседа сохраняет пиксельную эстетику.",
    },
    endpoints: [
        {
            path: "/icon/{name}?size=128",
            desc: "Получить иконку по имени. Возвращает PNG.",
        },
        {
            path: "/icons",
            desc: "Список всех доступных иконок. Возвращает JSON.",
        },
        {
            path: "/icons?search=diamond",
            desc: "Поиск иконок по подстроке имени.",
        },
        {
            path: "/api",
            desc: "Информация API — версия, кол-во иконок. JSON.",
        },
    ],
    modal: {
        clickToCopy: "нажмите на URL для копирования",
        copied: "Скопировано!",
    },
    footer: {
        copyright:
            "Текстуры © Mojang Studios / Microsoft. Этот API неофициальный и не связан с Mojang.",
        madeBy: "Создал",
        github: "GitHub",
    },
};

export default ru;
