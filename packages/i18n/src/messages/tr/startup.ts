import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Meshpool Bot başlatılamadı",
  "startup.failedBody":
    "{message}\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı. Kurtarma adımları için sorun giderme kılavuzuna bakın.",
  "startup.archiveChangedTitle": "Meshpool Bot dosyaları değiştirildi",
  "startup.archiveChangedBody":
    "Başka bir program Meshpool Bot’un app.asar dosyasını değiştirdi. Meshpool Bot şu an çalışıyor, ancak kapattıktan sonra açılmayacak.\n\nOnarmak için Meshpool Bot’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.archiveChangedDownload": "Meshpool Bot’u indir",
  "startup.filesDamagedBody":
    "Bazı Meshpool Bot dosyaları hasarlı veya eksik.\n\nOnarmak için Meshpool Bot’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.newerDataUpdatingTitle": "Meshpool Bot güncelleniyor",
  "startup.newerDataUpdatingBody":
    "Meshpool Bot’un daha yeni bir sürümü verilerinizi kaydetti. Meshpool Bot en son sürümü yüklüyor ve ardından yeniden açılacak.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataTitle": "En son Meshpool Bot’u yükleyin",
  "startup.newerDataBody":
    "Meshpool Bot’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. Verilerinizi açmak için en son sürümü yükleyin.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataDownload": "Meshpool Bot’u indir",
  "startup.newerDataGuide": "Kılavuzu aç",
  "startup.newerDataQuit": "Çık",
  "startup.newerDataLoopTitle": "En son Meshpool Bot açılmadı",
  "startup.newerDataLoopBody":
    "Meshpool Bot’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. Meshpool Bot {loopVersion} art arda birkaç kez açılmadan durdu, bu yüzden yeniden yüklenmiyor.\n\n{loopVersion} sürümünden daha yeni bir sürüm çıktığında onu yükleyin. Yardım almak için kılavuzu açın.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataReleases": "Sürümleri göster",
  "startup.recoveryWindowTitle": "Meshpool Bot kurtarma",
  "startup.recoveryTitle": "Meshpool Bot açılmadı",
  "startup.recoveryBody": {
    one: "Meshpool Bot {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
    other:
      "Meshpool Bot {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  },
  "startup.recoveryHint":
    "Yeniden deneyin veya açılan son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryHintLatest":
    "Meshpool Bot verilerinizi açabilen daha eski bir sürüm bulamadı. Yeniden deneyin veya en son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryRetry": "Yeniden dene",
  "startup.recoveryPreviousVersion": "Önceki sürümü indir",
  "startup.recoveryLatestVersion": "En son sürümü indir",
  "startup.recoveryExportDiagnostics": "Tanılamayı dışa aktar",
  "startup.recoveryOpenDataFolder": "Veri klasörünü aç",
  "startup.recoveryQuit": "Çık",
  "startup.recoveryDiagnosticsSaved": "Tanılama dosyası kaydedildi.",
  "startup.recoveryActionFailed": "Meshpool Bot bu işlemi yapamadı.",
} as const satisfies PartialTranslation<typeof source>;
