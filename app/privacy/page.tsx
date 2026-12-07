// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>
      
      <p>
        This site is run by Deep Fried Fungi (Elliot Jost, Bikun Liang and Dmytro Lashtabeha) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA (These are able to apply because the site collects personal information from users in Alberta and operates in a manner that falls under their jurisdiction.).
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>We collect the following personal information when you sign in and send a review:</p>
        <ul className="list-disc pl-5">
          <li>Your name and email address (for identification and communication purposes)</li>
          <li>The content of your review (to display on the site and for analysis)</li>
          <li>Information stored in your browser&apos;s cookies (for session management)</li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>We collect this information to provide you with a personalized experience, improve our services, and communicate with you about your account and reviews.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>The information you provide is stored in our database and accessible to authorized personnel only. Reviews are also sent to Azure AI Language (Microsoft) for sentiment analysis.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>We keep your personal information for as long as your account is active and for a reasonable period after your account is deactivated, unless a longer retention period is required by law.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>You can access, update, or delete your personal information at any time by contacting me Elliot Jost at Elliot.Jost@edu.sait.ca. You also have the right to withdraw your consent to the processing of your personal information.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>If you have concerns about the handling of your personal information, please contact me at Elliot.Jost@edu.sait.ca. And we will work to resolve any issues.</p>
      </section>
    </main>
  );
}
