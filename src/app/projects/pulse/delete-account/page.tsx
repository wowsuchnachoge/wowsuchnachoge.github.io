import Navbar from "@/components/navbar";
import Placeholder from "@/components/placeholder";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete your account - Pulse",
  description: "How to request deletion of your Pulse account and what is deleted",
};

export default function PulseDeleteAccount() {
  return (
    <div>
      <Navbar selectedMenuItem={2} />
      <section className="py-6 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4">Delete your account - Pulse</h2>
        <p className="text-lg mb-4">
          <b>Last updated:</b> December 1, 2026<br/><br/>

          This page explains how to request deletion of your account in Pulse, the urgent paging app developed by
          Ignacio Hernández, and what happens to your information.
        </p>

        <h2 className="text-2xl font-semibold mb-4">1. How to request deletion</h2>
        <p className="text-lg mb-4">
          Deleting your account in the app is not available in this test version yet (Settings &gt; Delete account
          explains this). Until it is, request deletion this way:
        </p>
        <ul className="text-lg mb-4 space-y-2">
          <li>
            - Send a message to <Placeholder>Pulse support contact to be provided by the owner</Placeholder> with the
            subject “Delete my Pulse account”.
          </li>
          <li>
            - Send it from the email address you use to sign in to Pulse, so we can confirm the account is yours. We
            may ask you to confirm the request before deleting anything.
          </li>
          <li>
            - We will reply to confirm when your account has been deleted. <Placeholder>deletion completion time to be
            approved by the owner</Placeholder>
          </li>
        </ul>
        <p className="text-lg mb-4">
          Removing the app from your phone does not delete your account.
        </p>

        <h2 className="text-2xl font-semibold mb-4">2. What is deleted</h2>
        <ul className="text-lg mb-4">
          <li>- Your account, email address and sign-in details</li>
          <li>- Your display name and private profile (full name, sex and date of birth)</li>
          <li>- Your trusted connections, invitations and groups</li>
          <li>- Your registered phones and their push notification tokens</li>
          <li>- Your sign-in sessions</li>
        </ul>
        <p className="text-lg mb-4">
          Once your account is deleted you can no longer sign in, and nobody can send pages to you through Pulse.
          Pages and test pages you sent or received are removed no later than the end of their 30-day retention
          period.
        </p>

        <h2 className="text-2xl font-semibold mb-4">3. What may be kept for a limited time</h2>
        <ul className="text-lg mb-4 space-y-2">
          <li>
            - <b>Backups:</b> the database keeps restorable backups for up to 35 days. Your information can remain in
            these encrypted, access-restricted backups for up to 35 days after it is deleted, after which it is
            removed as the backups expire.
          </li>
          <li>
            - <b>Technical logs:</b> service logs, designed to exclude names, email addresses and other profile
            details, are kept for 14 days.
          </li>
          <li>
            - <b>On your phone:</b> sign-in details and the encrypted record of pages requested from that phone stay
            on that phone until you remove the app.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">4. More information</h2>
        <p className="text-lg mb-4">
          See the{" "}
          <a href="/projects/pulse/privacy-policy" className="text-green-500 hover:text-green-700">
            Pulse privacy policy
          </a>{" "}
          for the full list of information Pulse collects and how it is used.
        </p>
      </section>
    </div>
  );
}
