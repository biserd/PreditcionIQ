import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | PredictIQ</title>
        <meta name="description" content="PredictIQ's terms of service - Read our terms and conditions for using the platform." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-8" data-testid="text-page-title">Terms of Service</h1>
            
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-6">
              <p className="text-muted-foreground text-sm">
                Last Updated: October 14, 2024
              </p>

              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing or using PredictIQ, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Service Description</h2>
                <p>
                  PredictIQ provides informational signals derived from prediction market data and equity market analysis. Our service includes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Real-time prediction market probabilities</li>
                  <li>Mapped stock and ETF ticker correlations</li>
                  <li>Alert notifications for significant changes</li>
                  <li>Affiliate links to brokerage platforms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Not Investment Advice</h2>
                <p className="font-semibold text-destructive">
                  IMPORTANT: PredictIQ is for informational purposes only and does not constitute investment advice, financial advice, trading advice, or any other sort of advice.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>We are not a registered investment advisor or broker-dealer</li>
                  <li>All content is provided "as is" without warranties</li>
                  <li>You are solely responsible for your investment decisions</li>
                  <li>Past performance does not guarantee future results</li>
                  <li>Trading involves substantial risk of loss</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. User Accounts</h2>
                <p>
                  To access certain features, you must create an account. You agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain the security of your password</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. Subscription and Billing</h2>
                <p>
                  PredictIQ offers both free and paid subscription tiers:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Free tier: Limited to 3 active signals</li>
                  <li>Pro tier: $29/month, billed monthly via Stripe</li>
                  <li>Subscriptions auto-renew unless cancelled</li>
                  <li>Cancellations take effect at the end of the billing period</li>
                  <li>No refunds for partial months</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Affiliate Disclosure</h2>
                <p>
                  PredictIQ contains affiliate links to brokerage platforms. We may earn a commission when you click these links and open an account or execute trades. This does not affect the price you pay.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Data Accuracy</h2>
                <p>
                  While we strive for accuracy, we cannot guarantee:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Real-time accuracy of prediction market probabilities</li>
                  <li>Accuracy of stock/ETF prices (subject to third-party API availability)</li>
                  <li>Continuous service availability</li>
                  <li>Error-free operation</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Prohibited Conduct</h2>
                <p>
                  You agree not to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the service for any illegal purpose</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Scrape, copy, or resell our data without permission</li>
                  <li>Share your account credentials with others</li>
                  <li>Circumvent any subscription tier limitations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Intellectual Property</h2>
                <p>
                  All content, features, and functionality of PredictIQ are owned by us and protected by copyright, trademark, and other laws. You may not reproduce, distribute, or create derivative works without our written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
                <p className="font-semibold">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, PREDICTIQ SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Termination</h2>
                <p>
                  We may terminate or suspend your account at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or our business.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. We will notify users of material changes via email or through the service. Continued use after changes constitutes acceptance.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">13. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to conflict of law principles.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">14. Contact Information</h2>
                <p>
                  For questions about these Terms, please contact us at legal@predictiq.com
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
