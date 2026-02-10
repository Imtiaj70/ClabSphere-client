// Pricing.jsx
import React from "react";
import Container from "../../Pages/Shared/Container";
import { FiCheck } from "react-icons/fi";

const pricingPlans = [
  {
    id: 1,
    name: "Free",
    price: "$0",
    description: "Perfect to explore clubs and join free events.",
    features: [
      "Join up to 3 clubs",
      "Access to free events",
      "Basic community support",
      "Limited event notifications",
      "Public club directory access"
    ],
    buttonText: "Get Started Free",
    popular: false,
    ctaVariant: "outline"
  },
  {
    id: 2,
    name: "Standard",
    price: "$9.99",
    period: "/month",
    description: "Ideal for active members participating in paid events.",
    features: [
      "Join unlimited clubs",
      "Register for paid events",
      "Priority email support",
      "Access to premium content",
      "Advanced event filtering",
      "Early access to popular events",
      "Save favorite clubs"
    ],
    buttonText: "Start Free Trial",
    popular: true,
    highlightText: "Most Popular",
    trialDays: 7
  },
  {
    id: 3,
    name: "Premium",
    price: "$19.99",
    period: "/month",
    description: "Best for club managers or power members.",
    features: [
      "All Standard features",
      "Create & manage clubs",
      "Exclusive VIP events & workshops",
      "Dedicated 24/7 support",
      "Advanced analytics dashboard",
      "Custom club branding",
      "Bulk member management",
      "Event promotion tools"
    ],
    buttonText: "Go Premium",
    popular: false,
    ctaVariant: "primary"
  },
];

const Pricing = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" aria-labelledby="pricing-title">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Flexible Pricing
          </span>
          <h2 id="pricing-title" className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your Perfect Plan
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Join thousands of members who have found their community through our platform. 
            No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                plan.popular 
                  ? "shadow-2xl border-2 border-blue-500 transform md:scale-105" 
                  : "shadow-lg border border-gray-200"
              } bg-white overflow-hidden`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 inset-x-0">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-3 text-sm font-bold uppercase tracking-wide">
                    {plan.highlightText}
                  </div>
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                {/* Plan Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-500 ml-2">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  {/* Trial Info */}
                  {plan.trialDays && (
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4">
                      <p className="text-blue-700 text-sm font-medium">
                        ⭐ {plan.trialDays}-day free trial included
                      </p>
                    </div>
                  )}
                </div>

                {/* Features List */}
                <div className="mb-10">
                  <h4 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b">
                    What's included:
                  </h4>
                  <ul className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          plan.popular ? 'bg-blue-100' : 'bg-pink-50'
                        }`}>
                          <FiCheck className={`w-4 h-4 ${
                            plan.popular ? 'text-blue-600' : 'text-pink-500'
                          }`} />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl'
                      : plan.ctaVariant === 'outline'
                      ? 'border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                      : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg hover:shadow-xl'
                  }`}
                  aria-label={`Select ${plan.name} plan for ${plan.price} per month`}
                >
                  {plan.buttonText}
                </button>
              </div>

              {/* Subtle Accent */}
              <div className={`h-1 ${
                plan.popular ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gray-200'
              }`}></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">No Lock-in Contracts</h4>
              <p className="text-gray-600 text-sm">Cancel anytime, no questions asked</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">Secure Payments</h4>
              <p className="text-gray-600 text-sm">256-bit SSL encryption</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">24/7 Support</h4>
              <p className="text-gray-600 text-sm">Dedicated customer success team</p>
            </div>
          </div>
          
          <p className="text-center mt-8 text-gray-500 text-sm">
            All plans include access to our core features. Enterprise pricing available for large organizations.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Pricing;