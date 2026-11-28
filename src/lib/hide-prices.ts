/**
 * Prices are only shown to admins. These helpers strip price data from
 * anything returned to customers or the public, so prices can't be read
 * from API responses either.
 */

type WithPrice = { price?: unknown };

export function withoutPrice<T extends WithPrice>(product: T): Omit<T, "price"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { price, ...rest } = product;
  return rest;
}

const MONEY = /\$\s?\d[\d,]*(?:\.\d+)?/;

type AuditLike = {
  action?: string;
  description?: string;
  oldValue?: string | null;
  newValue?: string | null;
};

type OrderLike = {
  totalAmount?: unknown;
  items?: Array<{ priceAtTime?: unknown; product?: WithPrice | null }>;
  auditLogs?: AuditLike[];
};

/** Remove totals, line prices and money amounts in the history log. */
export function orderWithoutPrices<T extends OrderLike>(order: T) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { totalAmount, items, auditLogs, ...rest } = order;
  return {
    ...rest,
    ...(items && {
      items: items.map((item) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { priceAtTime, product, ...itemRest } = item;
        return { ...itemRest, ...(product && { product: withoutPrice(product) }) };
      }),
    }),
    ...(auditLogs && {
      auditLogs: auditLogs
        .filter((log) => log.action !== "total_changed")
        .map((log) => ({
          ...log,
          description: log.description
            ?.replace(/\.?\s*Total:\s*\$[\d,]+(?:\.\d+)?/g, "")
            .trim(),
          oldValue: log.oldValue && MONEY.test(log.oldValue) ? null : log.oldValue,
          newValue: log.newValue && MONEY.test(log.newValue) ? null : log.newValue,
        })),
    }),
  };
}
