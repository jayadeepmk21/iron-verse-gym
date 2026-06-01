import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;

// Initialize Resend only if key is present to avoid build crashes
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

interface EmailPayload {
    name: string;
    email: string;
    phone: string;
    fitnessGoal: string;
    package?: string;
    amount?: string;
    utr?: string;
}

/**
 * Sends a premium HTML confirmation email to the applicant.
 */
export async function sendConfirmationEmail(name: string, email: string) {
    if (!resend) {
        console.warn("Resend API Key missing. Email not sent.");
        return false;
    }

    try {
        const { data, error } = await resend.emails.send({
            from: "IRON VERSE <access@ironverse.com>", // You will need to verify this domain in Resend dashboard
            // For testing without domain, use: "onboarding@resend.dev"
            to: [email],
            subject: "Your IRON VERSE Application Has Been Received",
            html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background-color: #050505; color: #ffffff; padding: 40px; border: 1px solid #1a1a1a;">
          <h1 style="text-transform: uppercase; letter-spacing: 2px; font-size: 24px; margin-bottom: 20px; color: #ffffff;">Iron Verse</h1>
          
          <p style="color: #888888; font-size: 14px; line-height: 1.6;">Hello ${name},</p>
          
          <p style="color: #cccccc; font-size: 16px; line-height: 1.6;">Your application to access <strong>IRON VERSE</strong> has been securely logged in our system.</p>
          
          <p style="color: #888888; font-size: 14px; line-height: 1.6;">Our team reviews every profile carefully to ensure alignment with our performance standards. Due to limited capacity, we process new memberships in batches.</p>
          
          <div style="margin: 30px 0; padding: 20px; background-color: #1a1a1a; border-left: 2px solid #D4FF00;">
            <p style="margin: 0; color: #ffffff; font-size: 14px;"><strong>Next Steps:</strong> You will receive a status update within 48 hours.</p>
          </div>

          <p style="color: #888888; font-size: 12px; margin-top: 40px; border-top: 1px solid #1a1a1a; padding-top: 20px;">
            This is an automated system message.<br>
            Please do not reply directly to this email.
          </p>
        </div>
      `,
        });

        if (error) {
            console.error("Resend Client Error:", error);
            return false;
        }

        return true;
    } catch (e) {
        console.error("Email System Error:", e);
        return false;
    }
}

/**
 * Sends an alert to the Admin about a new applicant.
 */
export async function sendAdminAlert(applicant: EmailPayload) {
    if (!resend || !ADMIN_EMAIL) return false;

    try {
        await resend.emails.send({
            from: "IRON VERSE SYSTEM <system@ironverse.com>", // Or "onboarding@resend.dev"
            to: [ADMIN_EMAIL],
            subject: `[NEW APPLICANT] ${applicant.name}`,
            html: `
        <div style="font-family: monospace; background-color: #f4f4f4; padding: 20px;">
          <h2>New Application Protocol Initiated</h2>
          <ul>
            <li><strong>Name:</strong> ${applicant.name}</li>
            <li><strong>Email:</strong> ${applicant.email}</li>
            <li><strong>Phone:</strong> ${applicant.phone}</li>
            <li><strong>Goal:</strong> ${applicant.fitnessGoal}</li>
            ${applicant.package ? `<li><strong>Package:</strong> ${applicant.package}</li>` : ""}
            ${applicant.amount ? `<li><strong>Amount:</strong> ${applicant.amount}</li>` : ""}
            ${applicant.utr ? `<li><strong>UTR/Txn ID:</strong> ${applicant.utr}</li>` : ""}
          </ul>
          <p>Login to Admin Dashboard to review.</p>
        </div>
      `,
        });
        return true;
    } catch (e) {
        console.error("Admin Alert Error:", e);
        return false;
    }
}
