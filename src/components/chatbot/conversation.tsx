import { MandateSummary } from './mandate-summary';
import { PurchaseNotification } from './purchase-notification';

export type Message = {
  id: string;
  sender: 'AGENT' | 'JOHN';
  text?: string;
  component?: React.FC<any>;
  componentProps?: any;
};

export type UserAction = {
  text: string;
  next: string;
};

interface Step {
  agent: {
    messages: (string | { component: React.FC<any>; props?: any })[];
    options?: UserAction[];
    delay?: number;
  };
  user?: {
    message: string;
  };
}

export const script: Record<string, Step> = {
  init: {
    agent: {
      messages: ["Please let me know if you need help with anything else!"],
      options: [{ text: "I want to buy the new Samsung Galaxy S24...", next: 's24_inquiry' }],
      delay: 500,
    },
  },
  s24_inquiry: {
    user: {
      message: "I want to buy the new Samsung Galaxy S24 for mom, but I'm waiting for the price to drop. Can you keep an eye out for me?",
    },
    agent: {
      messages: [
        "Absolutely. I can do more than just watch. I can set up a secure Autonomous Purchase Mandate. This means you can tell me the exact conditions, and I will automatically complete the purchase for you the moment they are met. Would you like to set one up?",
      ],
      options: [
        { text: "Yes, that sounds perfect.", next: 'setup_mandate' }
      ],
    },
  },
  setup_mandate: {
    user: {
      message: "Yes, that sounds perfect. What do you need from me?",
    },
    agent: {
      messages: [
        "Great. Let's get the details. First, which exact model are you looking for? Please specify the storage and color.",
      ],
      options: [
        { text: "The Samsung Galaxy S24, 256GB in Onyx Black.", next: 'model_details' },
      ]
    },
  },
  model_details: {
    user: {
      message: "The Samsung Galaxy S24, 256GB in Onyx Black.",
    },
    agent: {
      messages: [
        "Got it. Now for the most important part: what is the maximum effective price you're willing to pay? I will only execute the purchase if the final price—after all discounts and offers—is below this amount.",
      ],
       options: [
        { text: "Set trigger price at INR 25,000.", next: 'trigger_price' },
      ]
    },
  },
  trigger_price: {
    user: {
      message: "Let's set the trigger price at INR 25,000.",
    },
    agent: {
      messages: [
        "Perfect. I will only buy if the final cost is less than INR 25,000. Which of our partner stores should I monitor? I recommend Croma, Reliance Digital, and Flipkart (official sellers only) for the best deals.",
      ],
      options: [
        { text: "Yes, those three are fine.", next: 'stores_confirm' },
      ]
    },
  },
  stores_confirm: {
    user: {
      message: "Yes, those three are fine.",
    },
    agent: {
      messages: [
        "Excellent. Now for the payment terms using your Cymbal Finserv Insta EMI Card. I will default to a No Cost EMI plan. What is your preferred tenure? I can set a range, for example, 9 to 12 months.",
      ],
      options: [
        { text: "12-month No Cost EMI plan only.", next: 'emi_details' },
      ]
    },
  },
  emi_details: {
    user: {
      message: "Let's stick to a 12-month No Cost EMI plan only.",
    },
    agent: {
      messages: [
        "Understood. 12 months, No Cost EMI only. Finally, how long should this mandate be active? It can be for a month, three months, or until the end of the year.",
      ],
       options: [
        { text: "Active until Dec 31st, 2025.", next: 'mandate_duration' },
      ]
    },
  },
  mandate_duration: {
    user: {
      message: "Let's keep it active until the end of this year, December 31st, 2025.",
    },
    agent: {
      messages: [
        "Let's confirm your mandate. Please review before I lock it in:",
        { 
          component: MandateSummary,
          props: {
            product: "Samsung Galaxy S24, 256GB, Onyx Black",
            price: "INR 25,000",
            merchants: "Croma, Reliance Digital, Amazon (Official Sellers)",
            payment: "Bajaj Insta EMI Card, 12-month No Cost EMI only",
            validUntil: "December 31, 2025",
            deliveryAddress: "To your registered address in BKC, Mumbai"
          }
        },
        "Is all this correct?"
      ],
      options: [
        { text: "Yes, everything looks perfect. Go for it.", next: 'mandate_confirm' },
      ]
    },
  },
  mandate_confirm: {
    user: {
      message: "Yes, everything looks perfect. Go for it.",
    },
    agent: {
      messages: [
        { component: () => <span className="text-4xl animate-in fade-in-0 zoom-in-50 duration-500">🔒</span> },
        "Your Autonomous Purchase Mandate is now active! I'll be monitoring 24/7 and will notify you the moment I make the purchase on your behalf. You can relax and I'll handle the rest."
      ],
      options: [{ text: "auto", next: 'purchase_notification' }],
    },
  },
  purchase_notification: {
    agent: {
       messages: [
         {
          component: PurchaseNotification,
          props: {
            product: "Samsung Galaxy S24 (256GB, Onyx Black)",
            merchant: "Reliance Digital",
            price: "INR24,799 (Diwali Flash Sale Price)",
            emi: "INR2,067/month for 12 months (No Cost EMI)",
            delivery: "Expected this Thursday, October 30th"
          }
         }
       ],
       options: [{ text: "Protect my new phone", next: 'cross_sell' }],
       delay: 2000,
    }
  },
  cross_sell: {
    user: {
      message: "Protect my new phone"
    },
    agent: {
      messages: [
        "Hi JOHN, now that your new Samsung S24 is on its way, I recommend protecting it.",
        "Bajaj's Mobile Protection Plan covers screen damage, liquid damage, and theft for just INR 399/month.",
        "Would you like to add this plan? It can be seamlessly added to your existing EMI. Just reply YES."
      ],
      options: [{ text: "Yes", next: 'cross_sell_confirm' }],
    }
  },
  cross_sell_confirm: {
    user: {
      message: "Yes"
    },
    agent: {
      messages: [
        "Excellent choice. Your device is now protected. The updated EMI details are in your dashboard. Wishing your mom a lot of happiness with her new phone!"
      ],
      options: [{ text: "Start Over", next: 'init' }]
    }
  }
};
