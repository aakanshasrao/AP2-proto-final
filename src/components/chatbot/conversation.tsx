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
      messages: ["Hello! I'm the Cymbal Finance assistant. How can I help you today?"],
      delay: 500,
    }
  },
};
