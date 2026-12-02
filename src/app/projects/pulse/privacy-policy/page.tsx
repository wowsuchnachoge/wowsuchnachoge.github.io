import Navbar from "@/components/navbar";
import Placeholder from "@/components/placeholder";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Pulse",
  description: "How the Pulse app collects, uses and deletes your information",
};

export default function PulsePrivacyPolicy() {
  return (
    <div>
      <Navbar selectedMenuItem={2} />
      <section className="py-6 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4">Privacy Policy - Pulse</h2>
        <p className="text-lg mb-4">
          <b>Last updated:</b> December 1, 2026<br/><br/>

          Pulse (“the App”) is a mobile app for iOS and Android that lets you send an urgent page to a small group of
          trusted people and see whether they received it and how they responded. Pulse is developed and operated by
          Ignacio Hernández. This Privacy Policy explains what information Pulse collects, how it is used, who
          processes it, how long it is kept and how you can delete it.
        </p>
        <p className="text-lg mb-4">
          <b>Test version.</b> Pulse is currently available only to invited testers through Apple TestFlight and
          Google Play internal testing. It is intended for adults (18 or older) in Mexico. It is not a medical device,
          is not for use in hospitals or clinics, and does not replace emergency services. In an emergency, call 911.
        </p>

        <h2 className="text-2xl font-semibold mb-4">1. Information we collect</h2>
        <ul className="text-lg mb-4 space-y-2">
          <li>
            - <b>Account:</b> your email address and password. Sign-in is handled by Amazon Cognito; your password is
            not stored in Pulse’s own database.
          </li>
          <li>
            - <b>Profile:</b> a display name that people you connect with can see, and a private profile with your
            full name and, if you choose, your sex and date of birth. Only you can see your private profile.
          </li>
          <li>
            - <b>Trusted connections:</b> invitations you create or accept, who has agreed to receive pages from whom,
            removals and blocks, and the groups you create and their members.
          </li>
          <li>
            - <b>Pages and test pages:</b> who sent each page, the exact people it was sent to, when it was sent,
            whether it reached each person’s phone, whether they opened it, their response and when the page was
            closed. Pages do not contain a written message.
          </li>
          <li>
            - <b>Device and notification data:</b> an identifier for the app installation, the phone’s platform, its
            push notification token, whether notifications and urgent alerts are allowed on it, and when it last
            connected.
          </li>
          <li>
            - <b>Security records:</b> sign-in session records and records of requests sent to the server, used to
            keep your account secure and to prevent a page from being sent twice.
          </li>
          <li>
            - <b>Technical logs:</b> service logs and metrics used to run and fix the service. They are designed to
            exclude passwords, push tokens, email addresses, names, sex and dates of birth.
          </li>
        </ul>
        <p className="text-lg mb-4">
          Pulse does not access your location or your phone’s contacts, does not show ads, and does not include
          advertising, analytics or crash-reporting tools.
        </p>
        <p className="text-lg mb-4">
          <b>On your phone:</b> Pulse keeps your sign-in credentials in your phone’s secure storage and an encrypted
          record of the pages requested from that phone, so an interrupted request can be checked safely. Removing the
          app from the phone removes this local data, but it does not delete your account.
        </p>

        <h2 className="text-2xl font-semibold mb-4">2. How we use the information</h2>
        <ul className="text-lg mb-4">
          <li>- Create and secure your account and let you sign in</li>
          <li>- Connect you with the people you choose and keep their consent up to date</li>
          <li>- Deliver pages and test pages, and show their delivery status and responses</li>
          <li>- Send account emails such as email verification and password recovery</li>
          <li>- Prevent misuse, and operate, monitor and fix the service</li>
        </ul>
        <p className="text-lg mb-4">
          We do not sell your information and do not use it for advertising.
        </p>

        <h2 className="text-2xl font-semibold mb-4">3. Who can see your information</h2>
        <p className="text-lg mb-4">
          People you are connected with can see your display name. The people included in a page can see who sent it,
          who it was sent to, and its delivery status and responses. Your email address and private profile are not
          shown to other users.
        </p>

        <h2 className="text-2xl font-semibold mb-4">4. Service providers</h2>
        <p className="text-lg mb-4">
          Pulse uses the following providers to run the service:
        </p>
        <ul className="text-lg mb-4 space-y-2">
          <li>
            - <b>Amazon Web Services (AWS):</b> hosting, database, sign-in (Amazon Cognito) and account emails such as
            verification and password-recovery codes. Region: <Placeholder>AWS region to be confirmed by the
            owner</Placeholder>.
          </li>
          <li>
            - <b>Apple Push Notification service:</b> delivers pages to iPhones.
          </li>
          <li>
            - <b>Google Firebase Cloud Messaging:</b> delivers pages to Android phones.
          </li>
        </ul>
        <p className="text-lg mb-4">
          Notifications sent through Apple and Google contain technical identifiers and, on iPhone, a generic alert
          such as “Open the app to view a page”. They do not include names or page details. These providers may
          process information outside Mexico, including in the United States, under their own privacy policies.
          Apple and Google also process information when you install the test version through TestFlight or Google
          Play.
        </p>

        <h2 className="text-2xl font-semibold mb-4">5. How long we keep information</h2>
        <ul className="text-lg mb-4 space-y-2">
          <li>
            - <b>Pages and test pages:</b> available in the app for 30 days after they are created. After that they
            are no longer shown and are removed from the active database by automatic expiry.
          </li>
          <li>
            - <b>Account, profile, connections, groups and devices:</b> kept while your account exists, until you
            remove them or your account is deleted.
          </li>
          <li>
            - <b>Security records:</b> expire automatically after the period they are needed for.
          </li>
          <li>
            - <b>Technical logs:</b> kept for 14 days.
          </li>
          <li>
            - <b>Backups:</b> the database keeps restorable backups for up to 35 days. Information deleted from the
            active database can remain in these backups for up to 35 days after deletion, after which it is removed
            as the backups expire. Backups are encrypted and access to them is restricted.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">6. Deleting your account</h2>
        <p className="text-lg mb-4">
          Deleting your account in the app is not available in this test version yet. You can request deletion as
          explained on the{" "}
          <a href="/projects/pulse/delete-account" className="text-green-500 hover:text-green-700">
            Pulse account deletion page
          </a>
          , which also describes what is deleted and what may be kept for a limited time.
        </p>

        <h2 className="text-2xl font-semibold mb-4">7. Security</h2>
        <p className="text-lg mb-4">
          Information is encrypted in transit and at rest on AWS. The record of page requests on your phone is stored
          in an encrypted database. No method of transmission or storage is completely secure, but we work to protect
          your information.
        </p>

        <h2 className="text-2xl font-semibold mb-4">8. Your rights</h2>
        <p className="text-lg mb-4">
          You can ask to access, correct or delete your personal information, or object to its use, by contacting us
          at the address below. You can change your display name and private profile in the app at any time.
        </p>

        <h2 className="text-2xl font-semibold mb-4">9. Age requirement</h2>
        <p className="text-lg mb-4">
          Pulse is for adults only. It is not intended for anyone under 18, and we do not knowingly collect
          information from them.
        </p>

        <h2 className="text-2xl font-semibold mb-4">10. Changes to this policy</h2>
        <p className="text-lg mb-4">
          We will update this page when Pulse’s data practices change and revise the “Last updated” date above.
        </p>

        <h2 className="text-2xl font-semibold mb-4">11. Contact</h2>
        <p className="text-lg mb-4">
          For privacy questions or requests, contact: <Placeholder>Pulse support contact to be provided by the
          owner</Placeholder>
        </p>
      </section>
    </div>
  );
}
