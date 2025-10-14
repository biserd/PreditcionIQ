import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Crown, ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SubscribeForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin,
      },
    });

    setIsProcessing(false);

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "You are now subscribed to Pro!",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        className="w-full" 
        disabled={!stripe || isProcessing}
        data-testid="button-subscribe-submit"
      >
        {isProcessing ? "Processing..." : "Subscribe to Pro - $29/month"}
      </Button>
    </form>
  );
};

export default function Subscribe() {
  const { user } = useAuth();
  const [clientSecret, setClientSecret] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiRequest("POST", "/api/get-or-create-subscription", {})
      .then((data: any) => {
        setClientSecret(data.clientSecret);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading || !clientSecret) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading"/>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" className="mb-8 gap-2" asChild data-testid="button-back">
          <a href="/">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </a>
        </Button>

        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Crown className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold" data-testid="text-subscribe-title">
                Upgrade to Pro
              </h1>
              <p className="text-muted-foreground">
                Unlock unlimited signals and advanced features
              </p>
            </div>
          </div>

          <div className="mb-8 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">What's included:</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• 10+ active signals (vs 3 on free)</li>
              <li>• Advanced alert triggers</li>
              <li>• SMS & push notifications</li>
              <li>• Historical data & charts</li>
              <li>• CSV/API export</li>
              <li>• Quiet hours settings</li>
            </ul>
          </div>

          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <SubscribeForm />
          </Elements>

          <p className="text-xs text-center text-muted-foreground mt-6">
            Secure payment processing by Stripe. Cancel anytime.
          </p>
        </Card>
      </div>
    </div>
  );
}
