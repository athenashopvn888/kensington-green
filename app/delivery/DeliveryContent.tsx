"use client";

import DeliveryCatalog from "./DeliveryCatalog";
import IdVerificationChat from "./IdVerificationChat";
import "./delivery-experience.css";

type DeliveryContentProps = {
  initialProducts?: unknown;
};

export default function DeliveryContent({ initialProducts }: DeliveryContentProps) {
  return (
    <div className="qlc-delivery-scope">
      <DeliveryCatalog initialProducts={initialProducts} />
      <IdVerificationChat />
    </div>
  );
}
