import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Pracuję nad tym…",
  "status.messaging.queued": "Oczekiwanie na zakończenie wcześniejszego żądania. Odpowiedź pojawi się tutaj.",
  "status.messaging.busy": "Czeka zbyt wiele żądań. Spróbuj ponownie później.",
  "status.messaging.failed": "Meshpool Bot nie mógł dokończyć tego żądania. Szczegóły są na hoście Meshpool Bot.",
  "status.messaging.noAnswer": "Meshpool Bot zakończył pracę bez odpowiedzi tekstowej.",
  "status.messaging.noAgent": "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Slack Orchestrator w Meshpool Bot.",
  "status.messaging.delegated": "Członek zespołu nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedBehindOtherWork":
    "Członek zespołu zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedTo": "Członek zespołu {agent} nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedToBusy":
    "Członek zespołu {agent} zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.stopped": "Zatrzymano.",
  "status.messaging.stop": "Zatrzymaj",
  "status.messaging.approvalTitle": "Meshpool Bot prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalTitleTeammate": "Członek zespołu {agent} prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalCommand": "Uruchomienie polecenia",
  "status.messaging.approvalFileChange": "Zmiana plików",
  "status.messaging.approvalPermissions": "Dodatkowe uprawnienia",
  "status.messaging.approve": "Zatwierdź",
  "status.messaging.deny": "Odrzuć",
  "status.messaging.approvedBy": "Zatwierdzone przez: {user}.",
  "status.messaging.deniedBy": "Odrzucone przez: {user}.",
  "status.messaging.answeredOnHost": "Odpowiedziano na hoście Meshpool Bot.",
  "status.messaging.requestInactive": "To żądanie nie jest już aktywne.",
  "status.messaging.onlyRequester": "Tylko {user} może to zrobić. Może też odpowiedzieć host Meshpool Bot.",
  "status.messaging.hostOnly": "Na to żądanie może odpowiedzieć tylko host Meshpool Bot.",
  "status.messaging.filesSkipped": "Niektóre pliki nie zostały wysłane: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Odpowiada w Slacku i pyta zespół",
  "status.messaging.discordNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Discord Orchestrator w Meshpool Bot.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Odpowiada na Discordzie i pyta zespół",
  "status.messaging.integrationsSection": "Integracje",
  "status.messaging.signInReceived": "Meshpool Bot otrzymał instalację Slack. Możesz zamknąć tę kartę.",
  "status.messaging.signInUnknown":
    "Meshpool Bot nie rozpoczął tej instalacji Slack. Rozpocznij ją ponownie w Meshpool Bot.",
  "status.messaging.telegramNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. W Meshpool Bot otwórz Marketplace > Aplikacje > Telegram i kliknij Dodaj agenta.",
  "status.messaging.telegramLinked":
    "Meshpool Bot jest połączony z tym czatem. Oznacz {bot} lub odpowiedz na wiadomość Meshpool Bot, aby zapytać agentów.",
  "status.messaging.telegramNotLinked":
    "Meshpool Bot nie jest połączony z tym czatem. Aby go połączyć, otwórz aplikację Meshpool Bot, przejdź do Marketplace → Aplikacje → Telegram i wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkTaken":
    "Inne konto Meshpool Bot jest połączone z tym czatem. Aby połączyć go z Twoim Meshpool Bot, najpierw odłącz go na tamtym koncie: Marketplace → Aplikacje → Telegram → „Odłącz”.",
  "status.messaging.telegramLinkLimit":
    "Ten serwer Meshpool Bot ma maksymalną liczbę czatów Telegram. Aby połączyć ten czat, odłącz inny czat w Meshpool Bot: Marketplace → Aplikacje → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Ten link wygasł lub został już użyty. W Meshpool Bot przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Otwórz czat prywatny” lub „Dodaj do grupy”.",
  "status.messaging.telegramLinkFailed":
    "Meshpool Bot nie mógł połączyć tego czatu. Poczekaj kilka minut. Następnie w Meshpool Bot przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkRefusedGroup":
    "Meshpool Bot nie mógł połączyć tej grupy. Możliwe przyczyny: link wygasł, serwer Meshpool Bot ma maksymalną liczbę czatów albo inne konto Meshpool Bot jest połączone z tą grupą. W Meshpool Bot przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Dodaj do grupy”.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Odpowiada w Telegramie i pyta zespół",
  "status.messaging.whatsappNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. Dodaj WhatsApp Orchestrator w Meshpool Bot.",
  "status.messaging.whatsappApprovalMenu": "Odpowiedz 1, aby zatwierdzić, lub 2, aby odrzucić.",
  "status.messaging.whatsappStopMenu": "Odpowiedz „stop”, aby zatrzymać.",
  "status.messaging.whatsappPairingCode":
    "Ten numer odpowiada tylko osobom, którym pozwolił właściciel. Przekaż właścicielowi ten kod: {code}",
  "status.messaging.whatsappPairingApproved": "Możesz teraz wysyłać prośby na ten numer.",
  "status.messaging.whatsappOwnChat": "Wiadomość do siebie",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Meshpool Bot jest połączony*\n\nNapisz tutaj, aby poprosić swoich agentów. WhatsApp Orchestrator odpowiada albo przekazuje pracę właściwemu agentowi.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Meshpool Bot jest połączony*\n\nOsoby, na które pozwolisz w Meshpool Bot, mogą już pisać na ten numer. Nowa osoba dostaje kod: zatwierdź go w Meshpool Bot w sekcji Prośby.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappOtherOpenBot":
    "Z tym numerem WhatsApp jest połączony inny Meshpool Bot, więc możesz dostać dwie odpowiedzi. Aby to naprawić, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj Meshpool Bot, którego nie używasz.",
  "status.messaging.whatsappPaused":
    "Meshpool Bot przestał tu odpowiadać na 10 minut: w krótkim czasie przyszło za dużo wiadomości. Jeśli z tym numerem jest połączony inny Meshpool Bot, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj Meshpool Bot, którego nie używasz.",
  "status.messaging.whatsappNotDelivered": "WhatsApp nie przyjął tej odpowiedzi, więc ta osoba jej nie dostała.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp nie przyjął całej tej odpowiedzi, więc ta osoba dostała tylko jej część.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Odpowiada w WhatsApp i pyta zespół",
} as const satisfies PartialTranslation<typeof source>;
