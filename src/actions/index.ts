"server";

export type SubscribeInput = {
  email?: string;
  attachment?: File | null;
};

export async function subscribe(input: SubscribeInput) {
  const email = typeof input?.email === "string" ? input.email.trim() : "";
  const attachment = input?.attachment instanceof File ? input.attachment : null;

  return {
    ok: true,
    email: email || null,
    attachmentName: attachment?.name ?? null,
    message: email
      ? `Subscription received for ${email}${attachment ? ` with ${attachment.name}.` : "."}`
      : "No email was provided.",
  };
}
