import { CheckCircle, X } from "lucide-react";

const ReceiptModal = ({ isOpen, onClose, receipt }) => {
  if (!isOpen || !receipt) return null;

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };


  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-lg md:max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl p-4 sm:p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-green-100 rounded-full mb-2">
            <CheckCircle size={20} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Order Confirmed!
          </h2>
          <p className="text-gray-600">
            Thank you for your purchase. Your order has been successfully
            placed.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
          
          <div className="text-center mb-2 border-b border-gray-300">
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-mono text-lg font-bold text-gray-800 bg-white px-4 py-2 rounded-lg inline-block">
              {receipt.orderId}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Customer Details
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="font-semibold text-gray-800">
                  {receipt.customerInfo.name}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {receipt.customerInfo.email}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Order Date
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-800">{formatDate(receipt.timestamp)}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-600 mb-2">
              Order Items
            </p>
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px]">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="text-left p-2 text-sm font-semibold text-gray-700">
                        Item
                      </th>
                      <th className="text-center p-2 text-sm font-semibold text-gray-700">
                        Qty
                      </th>
                      <th className="text-right p-2 text-sm font-semibold text-gray-700">
                        Price
                      </th>
                      <th className="text-right p-2 text-sm font-semibold text-gray-700">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {receipt.items.map((item, index) => (
                      <tr key={index}>
                        <td className="p-3 text-gray-800">{item.name}</td>
                        <td className="p-3 text-center text-gray-600">
                          {item.quantity}
                        </td>
                        <td className="p-3 text-right text-gray-600">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="p-3 text-right font-semibold text-gray-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        <div className="bg-green-500 rounded-lg p-2">
            <div className="flex justify-between items-center text-white">
              <span className="text-lg font-semibold">Total Paid</span>
              <span className="text-2xl font-bold">
                ${receipt.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div> 

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary bg-blue-400 hover:bg-blue-500"
          >
            Continue Shopping
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-red-200 hover:bg-red-400 rounded-full transition-colors"
        >
          <X size={20} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
};

export default ReceiptModal;
