// One default for the browser and server Pusher clients, so they never
// end up on different clusters.
export const PUSHER_CLUSTER = process.env.NEXT_PUBLIC_PUSHER_CLUSTER || "ap1";
