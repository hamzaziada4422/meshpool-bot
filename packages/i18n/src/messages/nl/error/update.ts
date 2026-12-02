import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Updates zijn beschikbaar in geïnstalleerde desktopbuilds.",
  "error.update.notReady": "Er is geen update klaar om te installeren.",
  "error.update.restartFailed": "Meshpool Bot kon niet herstarten om de update te installeren.",
  "error.update.downloadStalled": "De download van de update reageert niet meer. Probeer het opnieuw.",
  "error.update.installFailed":
    "Kan de update niet installeren. Stop Meshpool Bot, open het opnieuw en probeer het nog eens.",
  "error.update.notInstalled":
    "Bij de laatste herstart is de update niet geïnstalleerd. Start opnieuw om het nog eens te proberen.",
  "error.update.downloadFailed": "Kan de update niet downloaden. Probeer het opnieuw.",
  "error.update.signatureNotConfirmed":
    "Meshpool Bot kan de update niet verifiëren. Probeer het opnieuw. Blijft deze fout terugkomen, download Meshpool Bot dan via openbot.run/download.",
  "error.update.checkFailed": "Kan niet controleren op updates. Probeer het opnieuw.",
  "error.update.checkStalled": "De controle op updates reageert niet meer. Probeer het opnieuw.",
  "error.update.checkOffline":
    "Kan de updateservice niet bereiken. Controleer je internetverbinding en probeer het opnieuw.",
  "error.update.checkUnavailable":
    "De updateservice reageerde niet. Meshpool Bot probeert het over een paar minuten zelf opnieuw.",
  "error.update.checkNoRelease":
    "Er is geen gepubliceerde update gevonden voor dit platform. Meshpool Bot probeert het over een paar minuten zelf opnieuw.",
  "error.update.managedByNix": "Nix installeert updates voor deze kopie va Meshpool Bot. Werk hem bij met Nix.",
  "error.update.managedByHost":
    "Updates op deze Mac worden door de host geïnstalleerd. De update blijft klaarstaan tot het onderhoud van de host draait.",
  "error.update.siblingSession":
    "Er draait nog een andere Meshpool Bot-sessie vanuit deze app. Stop Meshpool Bot eerst in alle andere macOS-gebruikersaccounts en installeer de update dan opnieuw.",
  "error.update.siblingSessionSameAccount":
    "Er draait nog een ander Meshpool Bot-proces in dit gebruikersaccount. Stop het en installeer de update dan opnieuw.",
  "error.update.siblingCheckFailed":
    "Kan andere Meshpool Bot-sessies niet controleren. Probeer het opnieuw voordat je installeert.",
  "error.update.readOnlyLocation":
    "Meshpool Bot kan vanaf deze locatie geen updates installeren. Sluit Meshpool Bot af. Sleep Meshpool Bot in de Finder naar de map Apps (staat het er al, sleep het er dan uit en weer in). Open Meshpool Bot daarna en installeer de update opnieuw.",
  "error.update.appImageMissing":
    "Meshpool Bot kan de update niet installeren, omdat het AppImage-bestand is verplaatst, hernoemd of vervangen. Sluit Meshpool Bot af en open het AppImage-bestand opnieuw.",
  "error.update.appImageReadOnly":
    "Meshpool Bot kan geen updates installeren in de map van het AppImage-bestand. Sluit Meshpool Bot af, verplaats het AppImage-bestand naar een map in je thuismap, open het en installeer de update opnieuw.",
  "error.update.remoteDisabled": "Updates door serverbeheerders staan uit op deze computer.",
  "error.update.restartStarted": "Meshpool Bot herstart al om de update te installeren.",
  "error.update.alreadyRestarting": "Meshpool Bot herstart al.",
} as const satisfies PartialTranslation<typeof source>;
