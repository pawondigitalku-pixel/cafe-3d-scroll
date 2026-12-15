import "server-only";

/**
 * Adaptor payload webhook Lynk.id.
 * PENTING: cocokkan nama kolom dengan dokumentasi/contoh webhook resmi di dasbor Lynk.id
 * sebelum rilis. Parser ini sengaja defensif dan menolak payload yang tidak jelas statusnya.
 */
export interface PurchaseEvent {
  orderRef: string;
  email: string;
  paid: boolean;
  productRef?: string;
}

function pick(obj: unknown, paths: string[]): unknown {
  for (const p of paths) {
    let cur: unknown = obj;
    for (const k of p.split(".")) {
      if (cur && typeof cur === "object" && k in (cur as object)) cur = (cur as Record<string, unknown>)[k];
      else {
        cur = undefined;
        break;
      }
    }
    if (cur !== undefined && cur !== null && cur !== "") return cur;
  }
  return undefined;
}

const PAID = new Set(["paid", "success", "successful", "settlement", "completed", "complete", "lunas"]);

export function parseLynkPayload(body: unknown): PurchaseEvent | null {
  const orderRef = pick(body, ["data.order_id", "data.orderId", "data.invoice_id", "order_id", "orderId", "invoice_id", "data.id", "id"]);
  const rawEmail = pick(body, ["data.customer.email", "data.buyer.email", "data.email", "customer.email", "buyer_email", "email"]);
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : undefined;
  const status = pick(body, ["data.status", "data.payment_status", "status", "payment_status", "event"]);
  const productRef = pick(body, ["data.product.id", "data.product_id", "product_id", "data.product.name"]);
  if (typeof orderRef !== "string" && typeof orderRef !== "number") return null;
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const s = String(status ?? "").toLowerCase().replace(/^order\./, "");
  return {
    orderRef: String(orderRef).slice(0, 128),
    email: email.slice(0, 254),
    paid: PAID.has(s),
    productRef: productRef === undefined ? undefined : String(productRef).slice(0, 128),
  };
}
