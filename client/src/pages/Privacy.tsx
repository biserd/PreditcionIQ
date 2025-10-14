import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | PredictIQ</title>
        <meta name="description" content="PredictIQ's privacy policy - Learn how we collect, use, and protect your personal information." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-8" data-testid="text-page-title">Privacy Policy</h1>
            
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-6">
              <p className="text-muted-foreground text-sm">
                Last Updated: October 14, 2024
              </p>

              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
                <p>
                  We collect information you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Account information (email address, password)</li>
                  <li>Payment information processed securely through Stripe</li>
                  <li>Usage data and preferences</li>
                  <li>Alert preferences and notification settings</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
                <p>
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Send you prediction market signals and alerts</li>
                  <li>Process your subscription payments</li>
                  <li>Communicate with you about updates and features</li>
                  <li>Ensure security and prevent fraud</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Data Sharing and Disclosure</h2>
                <p>
                  We do not sell your personal information. We may share your information with:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Service providers (Stripe for payments, email services for notifications)</li>
                  <li>Affiliate partners when you click through our links (anonymous tracking data only)</li>
                  <li>Law enforcement when required by law</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
                <p>
                  We implement industry-standard security measures to protect your information, including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Encrypted password storage using bcrypt</li>
                  <li>Secure session management</li>
                  <li>HTTPS encryption for all data transmission</li>
                  <li>Regular security audits</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. Your Rights</h2>
                <p>
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your account and data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Export your data</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Cookies and Tracking</h2>
                <p>
                  We use cookies and similar technologies to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Maintain your session and preferences</li>
                  <li>Analyze usage patterns</li>
                  <li>Track affiliate referrals</li>
                  <li>Remember your theme preference</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Third-Party Services</h2>
                <p>
                  Our service integrates with:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Polymarket (prediction market data)</li>
                  <li>Polygon.io (stock and ETF pricing)</li>
                  <li>Stripe (payment processing)</li>
                  <li>Robinhood (affiliate links)</li>
                </ul>
                <p className="mt-2">
                  Each service has its own privacy policy, and we encourage you to review them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Changes to This Policy</h2>
                <p>
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
                <p>
                  If you have any questions about this privacy policy, please contact us at privacy@predictiq.com
                </p>
              </section>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
