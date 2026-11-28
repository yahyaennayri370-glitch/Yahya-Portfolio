import { NextResponse } from "next/server";

const RECIPIENT_EMAIL = "yahyaennayri370@gmail.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const mailSubject = subject
      ? `[Portfolio] ${subject}`
      : `[Portfolio] New message from ${name}`;

    // Option 1: Use Resend if RESEND_API_KEY is configured in .env.local
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: mailSubject,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return NextResponse.json(
          { error: `Email delivery failed: ${errText}` },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Option 2: Zero-config delivery directly to yahyaennayri370@gmail.com via FormSubmit
    const origin = req.headers.get("origin") || "http://localhost:3000";
    const referer = req.headers.get("referer") || `${origin}/`;

    const formRes = await fetch(
      `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: referer,
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: mailSubject,
          message,
          _template: "table",
        }),
      }
    );

    const formData = (await formRes.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    const isSuccess =
      formRes.ok &&
      (formData?.success === true || formData?.success === "true");

    if (!isSuccess) {
      const needsActivation = formData?.message
        ?.toLowerCase()
        .includes("activation");

      return NextResponse.json(
        {
          error: needsActivation
            ? "Activation requise : ouvrez yahyaennayri370@gmail.com (vérifiez aussi les Spams) et cliquez sur le lien « Activate Form » envoyé par FormSubmit, puis réessayez."
            : formData?.message ||
              "L'envoi a échoué pour le moment. Veuillez réessayer.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
