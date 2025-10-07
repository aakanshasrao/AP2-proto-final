import { PartyPopper, Package, Repeat, CalendarCheck } from "lucide-react";

type PurchaseNotificationProps = {
  product: string;
  merchant: string;
  price: string;
  emi: string;
  delivery: string;
};

export function PurchaseNotification({ product, merchant, price, emi, delivery }: PurchaseNotificationProps) {
  const notificationItems = [
    { icon: Package, label: product },
    { icon: null, label: `Merchant: ${merchant}` },
    { icon: null, label: `Final Price: ${price}` },
    { icon: Repeat, label: `Your EMI: ${emi}` },
    { icon: CalendarCheck, label: `Delivery: ${delivery}` },
  ];

  return (
    <div>
      <h3 className="text-base font-semibold font-headline flex items-center gap-2 mb-2">
        <PartyPopper className="text-amber-500" />
        Good morning, JOHN!
      </h3>
      <p className="mb-4">I have great news. Your purchase mandate has been successfully executed.</p>
      <div className="p-3 bg-secondary/50 rounded-lg border border-border space-y-2">
        {notificationItems.map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            {item.icon && <item.icon className="w-4 h-4 text-accent shrink-0" />}
            <span className={!item.icon ? 'pl-6' : ''}>{item.label}</span>
          </div>
        ))}
      </div>
       <p className="mt-3 text-xs text-muted-foreground">You can view the full, verifiable transaction receipt and audit trail here: [Secure Link]</p>
    </div>
  );
}
