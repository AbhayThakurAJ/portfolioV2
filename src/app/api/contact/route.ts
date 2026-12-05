import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_MAX_SUBMISSIONS = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

interface RateRecord {
  count: number;
  resetAt: number;
}

const contactIpLimit = new Map<string, RateRecord>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isContactRateLimited(ip: string): boolean {
  const now = Date.now();
  if (contactIpLimit.size > 500) {
    for (const [key, record] of contactIpLimit.entries()) {
      if (record.resetAt <= now) contactIpLimit.delete(key);
    }
  }

  const current = contactIpLimit.get(ip);
  if (!current || current.resetAt <= now) {
    contactIpLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_SUBMISSIONS) {
    return true;
  }

  current.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    if (isContactRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many messages sent recently. Please email abhayjeet1903@gmail.com directly.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      name?: unknown;
      email?: unknown;
      message?: unknown;
      companyWebsite?: unknown;
    };

    // Silent honeypot check against automated spam bots
    if (typeof body?.companyWebsite === "string" && body.companyWebsite.trim()) {
      return NextResponse.json(
        {
          ok: true,
          message: "Message sent! Abhayjeet will get back to you soon.",
        },
        { status: 200 }
      );
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 120) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid name (max 120 chars)." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 2000) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a message between 5 and 2000 characters.",
        },
        { status: 400 }
      );
    }

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

    console.info("[Portfolio Contact Submission]", {
      name,
      emailDomain: email.split("@")[1] || "unknown",
      messageLength: message.length,
      hasWeb3FormsKey: Boolean(web3FormsKey),
      receivedAt: new Date().toISOString(),
    });

    if (web3FormsKey) {
      try {
        const forwardRes = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `Portfolio inquiry from ${name}`,
            from_name: name,
            email,
            message,
          }),
        });

        if (forwardRes.ok) {
          return NextResponse.json(
            {
              ok: true,
              message: "Message sent! Abhayjeet will get back to you soon.",
            },
            { status: 200 }
          );
        }
      } catch {
        // Web3Forms free tier blocks server-side Node fetch via Cloudflare;
        // browser-side FormData submission completes delivery cleanly.
      }

      return NextResponse.json(
        {
          ok: true,
          clientRelay: true,
          web3AccessKey: web3FormsKey,
          message: "Sending via Web3Forms...",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Message received! For immediate replies, email abhayjeet1903@gmail.com or call +91 6396848534.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to process your request. Please email abhayjeet1903@gmail.com.",
      },
      { status: 400 }
    );
  }
}
