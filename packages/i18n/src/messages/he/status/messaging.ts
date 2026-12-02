import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "עובד על זה…",
  "status.messaging.queued": "בהמתנה לסיום בקשה קודמת. התשובה תגיע לכאן.",
  "status.messaging.busy": "יותר מדי בקשות ממתינות. אפשר לנסות שוב מאוחר יותר.",
  "status.messaging.failed": "Meshpool Bot לא הצליח לסיים את הבקשה הזו. הפרטים נמצאים במארח Meshpool Bot.",
  "status.messaging.noAnswer": "Meshpool Bot סיים בלי תשובה כתובה.",
  "status.messaging.noAgent": "עדיין אין סוכן שיכול לענות כאן. יש להוסיף את Slack Orchestrator ב-Meshpool Bot.",
  "status.messaging.delegated": "חבר צוות עובד על זה. התשובה תגיע לכאן.",
  "status.messaging.delegatedBehindOtherWork":
    "חבר צוות יתחיל לעבוד על זה אחרי שיסיים את העבודה הנוכחית. התשובה תגיע לכאן.",
  "status.messaging.delegatedTo": "חבר הצוות {agent} עובד על זה. התשובה תגיע לכאן.",
  "status.messaging.delegatedToBusy":
    "חבר הצוות {agent} יתחיל לעבוד על זה אחרי שיסיים את העבודה הנוכחית. התשובה תגיע לכאן.",
  "status.messaging.stopped": "נעצר.",
  "status.messaging.stop": "עצירה",
  "status.messaging.approvalTitle": "Meshpool Bot מבקש אישור כדי להמשיך.",
  "status.messaging.approvalTitleTeammate": "חבר הצוות {agent} מבקש אישור כדי להמשיך.",
  "status.messaging.approvalCommand": "הרצת פקודה",
  "status.messaging.approvalFileChange": "שינוי קבצים",
  "status.messaging.approvalPermissions": "קבלת הרשאות נוספות",
  "status.messaging.approve": "אישור",
  "status.messaging.deny": "דחייה",
  "status.messaging.approvedBy": "אושר על ידי {user}.",
  "status.messaging.deniedBy": "נדחה על ידי {user}.",
  "status.messaging.answeredOnHost": "נענה במארח Meshpool Bot.",
  "status.messaging.requestInactive": "הבקשה הזו כבר אינה פעילה.",
  "status.messaging.onlyRequester": "רק {user} יכול לבצע זאת. אפשר גם לענות במארח Meshpool Bot.",
  "status.messaging.hostOnly": "רק מארח Meshpool Bot יכול לענות על הבקשה הזו.",
  "status.messaging.filesSkipped": "חלק מהקבצים לא נשלחו: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "עונה ב-Slack ושואל את הצוות",
  "status.messaging.discordNoAgent":
    "עדיין אין סוכן שיכול לענות כאן. יש להוסיף את Discord Orchestrator ב-Meshpool Bot.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "עונה ב-Discord ושואל את הצוות",
  "status.messaging.integrationsSection": "שילובים",
  "status.messaging.signInReceived": "Meshpool Bot קיבל את התקנת Slack. אפשר לסגור את הלשונית הזו.",
  "status.messaging.signInUnknown": "Meshpool Bot לא התחיל את התקנת Slack הזו. יש להתחיל אותה שוב ב-Meshpool Bot.",
  "status.messaging.telegramNoAgent":
    "עדיין אין סוכן שיכול לענות כאן. ב-Meshpool Bot, יש לפתוח את חנות > אפליקציות > Telegram וללחוץ על הוספת סוכן.",
  "status.messaging.telegramLinked":
    "Meshpool Bot מחובר לצ'אט הזה. אפשר לתייג את {bot} או להשיב להודעה של Meshpool Bot כדי לשאול את הסוכנים.",
  "status.messaging.telegramNotLinked":
    "Meshpool Bot לא מחובר לצ'אט הזה. כדי לחבר אותו, יש לפתוח את אפליקציית Meshpool Bot, לעבור אל חנות ← אפליקציות ← Telegram ולבחור „הוספה לקבוצה” או „פתיחת צ'אט ישיר”.",
  "status.messaging.telegramLinkTaken":
    "חשבון Meshpool Bot אחר מחובר לצ'אט הזה. כדי לחבר אותו ל-Meshpool Bot שלך, קודם יש לנתק אותו בחשבון האחר: חנות ← אפליקציות ← Telegram ← „ניתוק”.",
  "status.messaging.telegramLinkLimit":
    "בשרת Meshpool Bot הזה יש את המספר המרבי של צ'אטים ב-Telegram. כדי לחבר את הצ'אט הזה, יש לנתק צ'אט אחר ב-Meshpool Bot: חנות ← אפליקציות ← Telegram.",
  "status.messaging.telegramLinkExpired":
    "תוקף הקישור הזה פג או שכבר השתמשו בו. ב-Meshpool Bot יש לעבור אל חנות ← אפליקציות ← Telegram ולבחור שוב „פתיחת צ'אט ישיר” או „הוספה לקבוצה”.",
  "status.messaging.telegramLinkFailed":
    "ל-Meshpool Bot לא הצליח לחבר את הצ'אט הזה. יש להמתין כמה דקות, ואז ב-Meshpool Bot לעבור אל חנות ← אפליקציות ← Telegram ולבחור שוב „הוספה לקבוצה” או „פתיחת צ'אט ישיר”.",
  "status.messaging.telegramLinkRefusedGroup":
    "ל-Meshpool Bot לא הצליח לחבר את הקבוצה הזו. סיבות אפשריות: תוקף הקישור פג, בשרת Meshpool Bot יש את המספר המרבי של צ'אטים, או שחשבון Meshpool Bot אחר מחובר לקבוצה הזו. ב-Meshpool Bot יש לעבור אל חנות ← אפליקציות ← Telegram ולבחור שוב „הוספה לקבוצה”.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "עונה ב-Telegram ושואל את הצוות",
  "status.messaging.whatsappNoAgent":
    "עדיין אין סוכן שיכול לענות כאן. יש להוסיף את WhatsApp Orchestrator ב-Meshpool Bot.",
  "status.messaging.whatsappApprovalMenu": "יש להשיב 1 לאישור או 2 לדחייה.",
  "status.messaging.whatsappStopMenu": "יש להשיב stop כדי לעצור.",
  "status.messaging.whatsappPairingCode":
    "המספר הזה עונה רק לאנשים שהבעלים שלו אישר. יש לתת לבעלים את הקוד הזה: {code}",
  "status.messaging.whatsappPairingApproved": "אפשר לשלוח עכשיו בקשות למספר הזה.",
  "status.messaging.whatsappOwnChat": "הודעה לעצמך",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Meshpool Bot מחובר*\n\nאפשר לכתוב כאן כדי לשאול את הסוכנים. WhatsApp Orchestrator עונה, או מעביר את העבודה לסוכן המתאים.\n\nיש לשלוח *stop* כדי לעצור בקשה.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Meshpool Bot מחובר*\n\nהאנשים שאישרת ב-Meshpool Bot יכולים עכשיו לכתוב למספר הזה. אדם חדש מקבל קוד: יש לאשר אותו ב-Meshpool Bot תחת בקשות.\n\nיש לשלוח *stop* כדי לעצור בקשה.",
  "status.messaging.whatsappOtherOpenBot":
    "Meshpool Bot נוסף מקושר למספר הוואטסאפ הזה, ולכן ייתכן שיתקבלו שתי תשובות. כדי לתקן זאת, יש לפתוח את 'מכשירים מקושרים' בוואטסאפ בטלפון ולהתנתק מה-Meshpool Bot שאינו בשימוש.",
  "status.messaging.whatsappPaused":
    "Meshpool Bot הפסיק לענות כאן למשך 10 דקות: הגיעו יותר מדי הודעות בזמן קצר. אם Meshpool Bot נוסף מקושר למספר הזה, יש לפתוח את 'מכשירים מקושרים' בוואטסאפ בטלפון ולהתנתק מה-Meshpool Bot שאינו בשימוש.",
  "status.messaging.whatsappNotDelivered": "וואטסאפ לא קיבל את התשובה הזו, ולכן האדם לא קיבל אותה.",
  "status.messaging.whatsappPartlyDelivered": "וואטסאפ לא קיבל את כל התשובה הזו, ולכן האדם קיבל רק חלק ממנה.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "עונה ב-WhatsApp ושואל את הצוות",
} as const satisfies PartialTranslation<typeof source>;
