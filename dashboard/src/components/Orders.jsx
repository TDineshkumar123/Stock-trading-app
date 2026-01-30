import "./Orders.css";

const Orders = () => {
  const orders = [
    {
      id: 1,
      symbol: "INFY",
      qty: 10,
      price: 1555.45,
      type: "BUY",
      status: "Completed",
    },
    {
      id: 2,
      symbol: "TCS",
      qty: 5,
      price: 3194.8,
      type: "SELL",
      status: "Completed",
    },
  ];

  return (
    <div className="orders-page">
      <h3 className="orders-title">Orders</h3>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Instrument</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Avg. price</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="align-left">{order.symbol}</td>
              <td className={order.type === "BUY" ? "buy" : "sell"}>
                {order.type}
              </td>
              <td>{order.qty}</td>
              <td>{order.price}</td>
              <td className="status">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;