import AppStoreButtons from "@/components/app_store_buttons";
import { KNC_AS_URL, KNC_GP_URL } from "@/components/constants";
import Navbar from "@/components/navbar";
import ScreenshotGallery from "@/components/screenshot_gallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knots & Chaos",
  description: "Not your usual tic-tac-toe",
};

const knc_images = [
  '/1stScreen.png',
  '/2ndScreen.png',
  '/3rdScreen.png',
  '/4thScreen.png',
];

export default function KNC() {
  return (
    <div>
      <Navbar selectedMenuItem={2} />
      <section className="py-6 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Left side */}
          <div className="flex-shrink-0">
            <img
              src="/knc.png"
              alt="Knots & Chaos logo"
              className="w-60 h-60 rounded-xl mt-6 md:mt-0 object-cover shadow-md mb-4"
            />
            <AppStoreButtons appStoreUrl={KNC_AS_URL} googlePlayUrl={KNC_GP_URL} buttonHeight="h-9" />
          </div>
          {/* Right side */}
          <div>
            <section className="mb-6">
              <h2 className="text-4xl font-semibold mb-4">❌ Knots & Chaos ⭕️</h2>
              <p className="text-lg">
                Welcome to Knots & Chaos, a reinvented take on the classic Xs and Os — faster, more competitive, and stylishly chaotic enough to distract you from your existential doomscrolling.<br/><br/>

                This isn't your usual tic-tac-toe... This is a strategy game to have fun, waste time beautifully, and to humble your friends with sharp moves.<br/><br/>

                <b>Are you in for the challenge?</b><br/><br/>

                <b>Perfect For:</b><br/>
                  - Friendly rivalries with actual consequences<br/>
                  - Feeling competitive without a 3-hour commitment<br/>
                  - Nostalgia with attitude and just enough ego fuel<br/><br/>

                <b>Features:</b><br/>
                  - Local or online 1v1 matches<br/>
                  - Reward system: win matches, earn XP<br/>
                  - Designed for short sessions and casual games<br/>
                  - No elite rankings. Just fun and flair.<br/>
              </p>
            </section>
            <ScreenshotGallery images={knc_images} />
            <section className="mb-6 flex flex-col items-left">
              <h2 className="text-4xl font-semibold mb-4">App information</h2>
              <a href="/projects/knc/privacy-policy" className="text-green-500 hover:text-green-700 mb-4">
                Privacy policy
              </a>
              <a href="/projects/knc/terms-and-conditions" className="text-green-500 hover:text-green-700 mb-4">
                Terms & conditions
              </a>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}