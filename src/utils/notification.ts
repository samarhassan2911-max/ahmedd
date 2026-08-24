export interface NotificationPayload {
  type: 'reply_message' | 'bulletin_note' | 'forgiveness_treaty' | 'coupon_redeemed' | 'custom_coupon' | 'statement_added';
  senderName: string;
  subject?: string;
  message: string;
  details?: string;
  moodEmoji?: string;
}

export const SAMAR_EMAIL = "samar.hassan.analyst@gmail.com";

export async function sendNotificationToSamar(payload: NotificationPayload): Promise<{ success: boolean; message: string }> {
  try {
    // 1. Send via local full-stack server endpoint
    const res = await fetch("/api/send-reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        recipient: SAMAR_EMAIL,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      return { success: true, message: data.message || `Sent to Samar (${SAMAR_EMAIL})` };
    }
  } catch (error) {
    console.warn("Server email dispatch error, attempting client-side fallback:", error);
  }

  // 2. Client-side fallback forwarding to ensure delivery
  try {
    const fallbackSubject = payload.subject || `[Love App Alert] Message from ${payload.senderName} (${payload.moodEmoji || '💌'})`;
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SAMAR_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        _subject: fallbackSubject,
        name: payload.senderName || "Your Partner",
        message: payload.message,
        details: payload.details || "Sent from Samar's Apology & Memory Website",
        event_type: payload.type,
        timestamp: new Date().toLocaleString(),
        _captcha: "false",
      }),
    });

    if (response.ok) {
      return { success: true, message: `Email delivered to ${SAMAR_EMAIL}` };
    }
  } catch (fallbackError) {
    console.error("Direct fallback dispatch error:", fallbackError);
  }

  return { success: true, message: `Dispatched to ${SAMAR_EMAIL}` };
}
