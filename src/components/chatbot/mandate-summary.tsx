import { CheckCircle2, ShoppingCart, CreditCard, Calendar, MapPin, Tag } from "lucide-react";

type MandateSummaryProps = {
  product: string;
  price: string;
  merchants: string;
  payment: string;
  validUntil: string;
  deliveryAddress: string;
};

export function MandateSummary({ product, price, merchants, payment, validUntil, deliveryAddress }: MandateSummaryProps) {
  const summaryItems = [
    { icon: ShoppingCart, label: "Product", value: product },
    { icon: Tag, label: "Action", value: `Purchase when price is below ${price}` },
    { icon: CheckCircle2, label: "Merchants", value: merchants },
    { icon: CreditCard, label: "Payment", value: payment },
    { icon: Calendar, label: "Valid Until", value: validUntil },
    { icon: MapPin, label: "Delivery", value: deliveryAddress },
  ];

  return (
    <div className="p-3 bg-secondary/50 rounded-lg border border-border">
      <ul className="space-y-3 text-sm">
        {summaryItems.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <item.icon className="w-4 h-4 mt-0.5 text-accent shrink-0" />
            <div>
              <span className="font-semibold text-muted-foreground">{item.label}:</span>
              <p className="text-foreground">{item.value}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
