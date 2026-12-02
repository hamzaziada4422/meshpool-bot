import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Meshpool Bot не удалось запустить",
  "startup.failedBody":
    "{message}\n\nЛокальные данные не сброшены и не перезаписаны. Шаги восстановления — в руководстве по устранению неполадок.",
  "startup.archiveChangedTitle": "Файлы Meshpool Bot изменены",
  "startup.archiveChangedBody":
    "Другая программа изменила файл Meshpool Bot app.asar. Сейчас Meshpool Bot работает, но после выхода он больше не запустится.\n\nЧтобы исправить это, установите Meshpool Bot заново. Ваши локальные данные сохранятся.",
  "startup.archiveChangedDownload": "Скачать Meshpool Bot",
  "startup.filesDamagedBody":
    "Некоторые файлы Meshpool Bot повреждены или отсутствуют.\n\nЧтобы исправить это, установите Meshpool Bot заново. Ваши локальные данные сохранятся.",
  "startup.newerDataUpdatingTitle": "Обновление Meshpool Bot",
  "startup.newerDataUpdatingBody":
    "Более новая версия Meshpool Bot сохранила ваши данные. Meshpool Bot устанавливает последнюю версию и затем откроется снова.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataTitle": "Установите последнюю версию Meshpool Bot",
  "startup.newerDataBody":
    "Более новая версия Meshpool Bot сохранила ваши данные, и эта версия ({version}) не может их открыть. Установите последнюю версию, чтобы открыть данные.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataDownload": "Скачать Meshpool Bot",
  "startup.newerDataGuide": "Открыть руководство",
  "startup.newerDataQuit": "Выйти",
  "startup.newerDataLoopTitle": "Последняя версия Meshpool Bot не открылась",
  "startup.newerDataLoopBody":
    "Более новая версия Meshpool Bot сохранила ваши данные, и эта версия ({version}) не может их открыть. Meshpool Bot {loopVersion} несколько раз подряд останавливался до открытия, поэтому он не будет установлен снова.\n\nУстановите версию новее {loopVersion}, когда она появится. Чтобы получить помощь, откройте руководство.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataReleases": "Показать версии",
  "startup.recoveryWindowTitle": "Восстановление Meshpool Bot",
  "startup.recoveryTitle": "Meshpool Bot не открылся",
  "startup.recoveryBody": {
    one: "Meshpool Bot {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    few: "Meshpool Bot {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    many: "Meshpool Bot {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    other:
      "Meshpool Bot {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
  },
  "startup.recoveryHint":
    "Попробуйте снова или установите последнюю версию, которая открывалась. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryHintLatest":
    "Meshpool Bot не нашёл более раннюю версию, которая может открыть ваши данные. Попробуйте снова или установите последнюю версию. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryRetry": "Повторить",
  "startup.recoveryPreviousVersion": "Скачать прошлую версию",
  "startup.recoveryLatestVersion": "Скачать последнюю версию",
  "startup.recoveryExportDiagnostics": "Экспорт диагностики",
  "startup.recoveryOpenDataFolder": "Открыть папку данных",
  "startup.recoveryQuit": "Выйти",
  "startup.recoveryDiagnosticsSaved": "Файл диагностики сохранён.",
  "startup.recoveryActionFailed": "Meshpool Bot не удалось выполнить это действие.",
} as const satisfies PartialTranslation<typeof source>;
