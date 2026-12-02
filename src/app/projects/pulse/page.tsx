import Navbar from "@/components/navbar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pulse",
  description: "Urgent pages from the people you trust",
};

export default function Pulse() {
  return (
    <div>
      <Navbar selectedMenuItem={2} />
      <section className="py-6 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Left side */}
          <div className="flex-shrink-0">
            <img
              src="/pulse.svg"
              alt="Pulse logo"
              className="w-60 h-60 rounded-xl mt-6 md:mt-0 object-cover shadow-md mb-4"
            />
          </div>
          {/* Right side */}
          <div>
            <section className="mb-6">
              <h2 className="text-4xl font-semibold mb-4">Pulse</h2>
              <p className="text-lg">
                Pulse is an urgent paging app for iOS and Android, made for the few people you trust most.<br/><br/>

                When something can't wait, someone you trust can send you a page that breaks through silent mode and Do Not Disturb. You respond, and they know you're on it.<br/><br/>

                <b>How it works:</b><br/>
                  - Connect with the people you trust<br/>
                  - They can page you when it's urgent<br/>
                  - You respond so they know you're on it<br/><br/>

                <b>Availability:</b><br/>
                Pulse is in internal testing (TestFlight and Google Play internal testing) for adults in Mexico. It isn't available in the App Store or Google Play yet.<br/>
              </p>
            </section>
            <section className="mb-6 flex flex-col items-left">
              <h2 className="text-4xl font-semibold mb-4">App information</h2>
              <a href="/projects/pulse/privacy-policy" className="text-green-500 hover:text-green-700 mb-4">
                Privacy policy
              </a>
              <a href="/projects/pulse/delete-account" className="text-green-500 hover:text-green-700 mb-4">
                Delete your account
              </a>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
