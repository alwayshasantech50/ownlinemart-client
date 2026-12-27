export const formatSellerMoney = (amountInPaisa = 0) => {
  return `৳${(Number(amountInPaisa) / 100).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatSalesDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

export const SalesStatCard = ({ title, value, description, icon: Icon }) => {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-base-content/70">{title}</p>

        {Icon && (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon size={21} />
          </div>
        )}
      </div>

      <h3 className="mt-3 break-words text-2xl font-extrabold">{value}</h3>

      {description && (
        <p className="mt-2 text-xs text-base-content/60">{description}</p>
      )}
    </div>
  );
};

export const MonthlyEarningsChart = ({ monthly = [] }) => {
  const maximum = Math.max(
    1,
    ...monthly.map((item) => item.earningsInPaisa || 0),
  );

  return (
    <section className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
      <h2 className="text-lg font-bold">Monthly earnings</h2>

      <p className="mt-1 text-sm text-base-content/60">
        Recorded seller earnings over the last six months.
      </p>

      <div className="mt-7 grid grid-cols-3 gap-5 sm:grid-cols-6 sm:gap-3">
        {monthly.map((item) => {
          const percentage = (item.earningsInPaisa / maximum) * 100;

          const month = new Date(
            `${item.month}-01T00:00:00Z`,
          ).toLocaleDateString("en-GB", {
            month: "short",
            year: "2-digit",
            timeZone: "UTC",
          });

          return (
            <div key={item.month} className="min-w-0 text-center">
              <p className="mb-3 break-words text-xs font-semibold">
                {formatSellerMoney(item.earningsInPaisa)}
              </p>

              <div className="flex h-40 items-end justify-center overflow-hidden rounded-xl bg-base-200">
                <div
                  data-overview-chart-bar
                  title={formatSellerMoney(item.earningsInPaisa)}
                  className="w-3/5 rounded-t-lg bg-primary transition-all duration-500"
                  style={{
                    height: `${percentage}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-xs text-base-content/70">{month}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export const SalesTable = ({ sales = [] }) => {
  if (sales.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-base-300 px-5 py-12 text-center">
        <p className="font-semibold">No sales found</p>

        <p className="mt-2 text-sm text-base-content/60">
          Verified purchases of your products will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table min-w-[800px]">
        <thead>
          <tr>
            <th>Product</th>
            <th>Order</th>
            <th>Date</th>
            <th>Quantity</th>
            <th>Gross sale</th>
            <th>Commission</th>
            <th>Earnings</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((sale) => (
            <tr key={`${sale.orderId}-${sale.productId}`}>
              <td>
                <div className="flex items-center gap-3">
                  {sale.thumbnail && (
                    <img
                      src={sale.thumbnail}
                      alt={sale.productName}
                      className="h-12 w-16 shrink-0 rounded-lg object-cover"
                      loading="lazy"
                    />
                  )}

                  <div>
                    <p className="font-semibold">{sale.productName}</p>

                    <p className="mt-1 text-xs text-base-content/60">
                      {sale.categoryName}
                    </p>
                  </div>
                </div>
              </td>

              <td title={sale.orderId} className="whitespace-nowrap text-xs">
                #{String(sale.orderId).slice(-8)}
              </td>

              <td className="whitespace-nowrap">
                {formatSalesDate(sale.paidAt)}
              </td>

              <td>{sale.quantity}</td>

              <td className="whitespace-nowrap">
                {formatSellerMoney(sale.grossInPaisa)}
              </td>

              <td className="whitespace-nowrap text-base-content/60">
                {formatSellerMoney(sale.commissionInPaisa)}
              </td>

              <td className="whitespace-nowrap font-bold text-success">
                {formatSellerMoney(sale.earningsInPaisa)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
