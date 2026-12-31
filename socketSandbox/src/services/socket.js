import { io } from "socket.io-client";

export default function createConnection(serverURL) {
  let url;

  try {
    url = new URL(serverURL.trim());
  } catch {
    throw new Error("Invalid URL");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Invalid Protocol");
  }

  const socket = io(url.origin, {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 10000,
  });

  return socket;
}
