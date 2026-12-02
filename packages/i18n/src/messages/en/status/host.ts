import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
  "status.host.registered": "Registered this Meshpool Bot for WebRTC access.",
  "status.host.keyRotated": "Server key changed. Paired devices stay paired.",
  "status.host.identityUpdated": "Server identity updated.",
  "status.host.starting": "Starting the WebRTC host…",
  "status.host.ready": "This Meshpool Bot is ready for WebRTC connections.",
  "status.host.signalLost": "Other devices cannot reach this Meshpool Bot now. It connects again.",
  "status.host.stopping": "Making this Meshpool Bot private…",
  "status.host.private": "This Meshpool Bot is private.",
  "status.host.removed": "This Meshpool Bot was removed from your account. Publish it again to share it.",
});
