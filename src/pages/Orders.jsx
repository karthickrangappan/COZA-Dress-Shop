
import { useShop } from "../context/ShopContext";
import { Link } from "react-router-dom";
import PageHeader from "../component/PageHeader";

export default function Orders() {
    const { orders } = useShop();

    return (
        <>
            <PageHeader title="My Orders" />
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-md">
                        <p className="text-lg text-gray-500 mb-4">You have no orders yet.</p>
                        <Link
                            to="/product"
                            className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline text-lg"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="border p-6 rounded-lg shadow-sm bg-white">
                                <div className="flex justify-between items-center mb-4 border-b pb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order ID: <span className="font-medium text-gray-800">#{order.id}</span></p>
                                        <p className="text-sm text-gray-500">Date: <span className="font-medium text-gray-800">{order.date}</span></p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                        <p className="font-bold text-lg mt-1">₹{order.total?.toFixed(2) || '0.00'}</p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h4 className="font-semibold mb-2 text-gray-700">Items:</h4>
                                    <ul className="divide-y divide-gray-100">
                                        {order.items.map((item, index) => {
                                            const price = parseFloat(item.price.replace("₹", ""));
                                            return (
                                                <li key={index} className="py-2 flex justify-between text-sm">
                                                    <span className="text-gray-600">{item.name} x {item.qty}</span>
                                                    <span className="font-medium text-gray-800">₹{(price * item.qty).toFixed(2)}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                <div className="bg-gray-50 p-3 rounded text-sm text-gray-600">
                                    <p><span className="font-medium">Shipping to:</span> {order.customer.name}, {order.customer.address}, {order.customer.city} - {order.customer.pincode}</p>
                                    <p><span className="font-medium">Payment:</span> {order.paymentType} ({order.paymentId})</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
