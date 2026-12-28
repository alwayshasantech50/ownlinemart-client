export const formatAdminMoney = (amount, currency = "BDT") => {
  if (amount == null || !Number.isFinite(Number(amount))) {
    return "—";
  }

  const prefix = currency === "BDT" ? "৳" : `${currency} `;

  return `${prefix}${(Number(amount) / 100).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatAdminDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

export const formatAdminStatus = (status) => {
  return status ? String(status).replaceAll("_", " ") : "No record";
};

const statusColors = {
  paid: "bg-emerald-100 text-emerald-700",
  verified: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  review_required: "bg-orange-100 text-orange-700",
  failed: "bg-red-100 text-red-700",
  initiation_failed: "bg-red-100 text-red-700",
  initiation_unknown: "bg-amber-100 text-amber-700",
  cancelled: "bg-slate-200 text-slate-700",
  initializing: "bg-blue-100 text-blue-700",
  session_created: "bg-violet-100 text-violet-700",
};

export const AdminStatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        statusColors[status] || "bg-base-300 text-base-content/70"
      }`}
    >
      {formatAdminStatus(status)}
    </span>
  );
};

export const AdminStatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconStyle = "bg-primary/10 text-primary",
}) => {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-base-content/70">{title}</p>

        {Icon && (
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
          >
            <Icon size={22} />
          </div>
        )}
      </div>

      <h3 className="mt-4 break-words text-2xl font-extrabold">{value}</h3>

      {description && (
        <p className="mt-2 text-xs text-base-content/60">{description}</p>
      )}
    </div>
  );
};

export const AdminStatusPanel = ({ title, statuses = {} }) => {
  const rowColors = {
    paid: "hover:bg-success/10 active:bg-success/20",
    verified: "hover:bg-success/10 active:bg-success/20",
    pending: "hover:bg-warning/10 active:bg-warning/20",
    review_required: "hover:bg-orange-500/10 active:bg-orange-500/20",
    failed: "hover:bg-error/10 active:bg-error/20",
    initiation_failed: "hover:bg-error/10 active:bg-error/20",
    cancelled: "hover:bg-base-300/70 active:bg-base-300",
    session_created: "hover:bg-primary/10 active:bg-primary/20",
  };

  return (
    <section className="rounded-2xl border border-base-300 bg-base-100 p-5">
      <h2 className="text-lg font-bold">{title}</h2>

      <div className="mt-5 space-y-3">
        {Object.entries(statuses).map(([status, count]) => (
          <div
            key={status}
            className={`flex items-center justify-between gap-3 rounded-xl bg-base-200 p-3.5 transition-colors duration-300 ${
              rowColors[status] || "hover:bg-primary/5"
            }`}
          >
            <span className="text-sm font-medium capitalize">
              {formatAdminStatus(status)}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm font-bold ${
                statusColors[status] || "bg-base-300 text-base-content/70"
              }`}
            >
              {count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export const AdminRevenueChart = ({ monthly = [], currency = "BDT" }) => {
  const maximum = Math.max(
    1,
    ...monthly.map((item) => item.grossInPaisa || 0),
    ...monthly.map((item) => item.platformCommissionInPaisa || 0),
  );

  return (
    <section className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold">Monthly revenue</h2>

          <p className="mt-1 text-sm text-base-content/60">
            Verified sandbox sales over the last six months.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-xs">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-primary" />
            Gross sales
          </span>

          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-emerald-500" />
            Commission
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-3">
        {monthly.map((item) => {
          const grossHeight = (item.grossInPaisa / maximum) * 100;

          const commissionHeight =
            (item.platformCommissionInPaisa / maximum) * 100;

          const month = new Date(
            `${item.month}-01T00:00:00Z`,
          ).toLocaleDateString("en-GB", {
            month: "short",
            year: "2-digit",
            timeZone: "UTC",
          });

          return (
            <div key={item.month} className="min-w-0 text-center">
              <p className="mb-3 break-words text-xs font-bold text-primary">
                {formatAdminMoney(item.grossInPaisa, currency)}
              </p>

              <div className="flex h-40 items-end justify-center gap-1 overflow-hidden rounded-xl bg-base-200 px-2">
                <div
                  data-overview-chart-bar
                  title={`Gross sales: ${formatAdminMoney(
                    item.grossInPaisa,
                    currency,
                  )}`}
                  className="w-1/3 rounded-t-md bg-primary"
                  style={{
                    height: `${grossHeight}%`,
                  }}
                />

                <div
                  data-overview-chart-bar
                  title={`Commission: ${formatAdminMoney(
                    item.platformCommissionInPaisa,
                    currency,
                  )}`}
                  className="w-1/3 rounded-t-md bg-emerald-500"
                  style={{
                    height: `${commissionHeight}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-xs font-medium">{month}</p>

              <p className="mt-1 break-words text-xs text-emerald-600">
                {formatAdminMoney(item.platformCommissionInPaisa, currency)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export const AdminOrdersTable = ({ orders = [] }) => {
  if (orders.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-base-content/60">
        No orders found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table min-w-[1000px]">
        <thead>
          <tr>
            <th>Order / Transaction</th>
            <th>Buyer</th>
            <th>Products</th>
            <th>Total</th>
            <th>Commission</th>
            <th>Seller earnings</th>
            <th>Order status</th>
            <th>Payment status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr
              key={order.orderId}
              className="transition-colors duration-200 hover:bg-primary/5"
            >
              <td>
                <p className="whitespace-nowrap text-xs font-semibold">
                  {order.transactionId}
                </p>

                <p className="mt-1 whitespace-nowrap text-xs text-base-content/60">
                  {order.orderId}
                </p>

                <p className="mt-1 text-xs text-base-content/60">
                  {formatAdminDate(order.createdAt)}
                </p>
              </td>

              <td className="min-w-32">{order.buyerName || "—"}</td>

              <td className="min-w-44">
                <details>
                  <summary className="cursor-pointer font-semibold text-primary">
                    {order.totalProducts} products
                  </summary>

                  <div className="mt-3 space-y-3">
                    {(order.items || []).map((item) => (
                      <div
                        key={item.productId}
                        className="rounded-lg bg-base-200 p-3"
                      >
                        <p className="text-xs font-bold">{item.name}</p>

                        <p className="mt-1 text-xs text-base-content/60">
                          By {item.sellerName}
                        </p>

                        <p className="mt-1 text-xs font-semibold text-primary">
                          {formatAdminMoney(
                            item.grossSaleInPaisa,
                            order.currency,
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              </td>

              <td className="whitespace-nowrap font-bold">
                {formatAdminMoney(order.totalInPaisa, order.currency)}
              </td>

              <td className="whitespace-nowrap">
                {formatAdminMoney(
                  order.platformCommissionInPaisa,
                  order.currency,
                )}
              </td>

              <td className="whitespace-nowrap">
                {formatAdminMoney(order.sellerEarningsInPaisa, order.currency)}
              </td>

              <td>
                <AdminStatusBadge status={order.status} />
              </td>

              <td>
                <AdminStatusBadge status={order.paymentStatus} />

                {order.paymentStatus && !order.paymentMatchesOrder && (
                  <p className="mt-2 text-xs font-bold text-error">
                    Record mismatch
                  </p>
                )}

                {order.status === "paid" &&
                  order.paymentStatus !== "verified" && (
                    <p className="mt-2 text-xs font-bold text-warning">
                      Requires investigation
                    </p>
                  )}

                {order.activeCheckout && (
                  <p className="mt-2 text-xs text-warning">Active checkout</p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const AdminPaymentsTable = ({ payments = [] }) => {
  if (payments.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-base-content/60">
        No payments found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table min-w-[1000px]">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Buyer</th>
            <th>Amount</th>
            <th>Gateway</th>
            <th>Payment status</th>
            <th>Gateway status / Risk</th>
            <th>Order status</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr
              key={payment.paymentId}
              className="transition-colors duration-200 hover:bg-primary/5"
            >
              <td>
                <p className="whitespace-nowrap text-xs font-semibold">
                  {payment.transactionId}
                </p>

                <p className="mt-1 whitespace-nowrap text-xs text-base-content/60">
                  Order: {payment.orderId}
                </p>

                <p className="mt-1 text-xs text-base-content/60">
                  {formatAdminDate(payment.createdAt)}
                </p>
              </td>

              <td className="min-w-32">{payment.buyerName || "—"}</td>

              <td className="whitespace-nowrap font-bold">
                {formatAdminMoney(payment.amountInPaisa, payment.currency)}
              </td>

              <td>
                <p className="font-semibold uppercase">
                  {payment.gateway || "—"}
                </p>

                <p className="mt-1 text-xs capitalize text-base-content/60">
                  {payment.environment || "Unknown"}
                </p>
              </td>

              <td>
                <AdminStatusBadge status={payment.status} />
              </td>

              <td>
                <p className="text-xs font-semibold">
                  {payment.gatewayStatus || "—"}
                </p>

                <p
                  className={`mt-2 text-xs ${
                    String(payment.riskLevel) === "1"
                      ? "font-bold text-error"
                      : "text-base-content/60"
                  }`}
                >
                  Risk level: {payment.riskLevel ?? "—"}
                </p>
              </td>

              <td>
                <AdminStatusBadge status={payment.orderStatus} />

                {!payment.orderMatchesPayment && (
                  <p className="mt-2 text-xs font-bold text-error">
                    Record mismatch
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
