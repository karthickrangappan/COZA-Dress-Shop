
import { useShop } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../component/PageHeader";
import toast from "react-hot-toast";

const Checkout = () => {
    const { cart, placeOrder, user } = useShop();
    const navigate = useNavigate();

    // 🧮 Total price
    const total = cart.reduce((acc, item) => {
        const price = parseFloat(item.price.replace("₹", ""));
        return acc + price * item.qty;
    }, 0);

    const [paymentMethod, setPaymentMethod] = useState("cod");

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
    });

    // ✅ Prefill user info
    useEffect(() => {
        if (user) {
            setForm((prev) => ({
                ...prev,
                name: user.name || "",
                email: user.email || "",
            }));
        }
    }, [user]);

    // ✏️ Handle form input
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ✅ Validation
    const validateForm = () => {
        const phoneRegex = /^[0-9]{10}$/;
        const pincodeRegex = /^[0-9]{6}$/;

        if (
            !form.name ||
            !form.email ||
            !form.phone ||
            !form.address ||
            !form.city ||
            !form.pincode
        ) {
            toast.error("Please fill all address details");
            return false;
        }

        if (!phoneRegex.test(form.phone)) {
            toast.error("Enter valid 10-digit phone number");
            return false;
        }

        if (!pincodeRegex.test(form.pincode)) {
            toast.error("Enter valid 6-digit pincode");
            return false;
        }

        if (!cart.length) {
            toast.error("Cart is empty");
            return false;
        }

        return true;
    };

    // 🚚 COD Order
    const handleCOD = () => {
        if (!validateForm()) return;

        placeOrder({
            customer: form,
            paymentType: "COD",
            paymentId: "COD",
            status: "Pending",
            items: cart,
            total: total
        });

        toast.success("Order placed successfully 🚚 (Cash on Delivery)");

        setTimeout(() => navigate("/"), 300); // Navigate to home or orders if created
    };

    // 💳 Load Razorpay script
    const loadRazorpay = () =>
        new Promise((resolve) => {
            if (window.Razorpay) return resolve(true);

            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });

    // 💰 Razorpay Payment
    const handleRazorpay = async () => {
        if (!validateForm()) return;

        const isLoaded = await loadRazorpay();

        if (!isLoaded) {
            toast.error("Razorpay SDK failed to load");
            return;
        }

        const options = {
            key: "rzp_test_2ORD27rb7vGhwj",
            amount: total * 100,
            currency: "INR",
            name: "Coza Store",
            description: "Order Payment",

            handler: function (response) {
                placeOrder({
                    customer: form,
                    paymentType: "Razorpay",
                    paymentId: response.razorpay_payment_id,
                    status: "Paid",
                    items: cart,
                    total: total
                });

                toast.success("Payment successful ✅");
                setTimeout(() => navigate("/"), 300);
            },

            modal: {
                ondismiss: () => toast.error("Payment cancelled ❌"),
            },

            prefill: {
                name: form.name,
                email: form.email,
                contact: form.phone,
            },

            theme: {
                color: "orange",
            },
        };

        const razor = new window.Razorpay(options);
        razor.open();
    };

    return (
        <>
            <PageHeader title="Checkout" />

            {/* 🛒 CHECKOUT CONTENT */}
            <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">

                {/* 📍 ADDRESS FORM */}
                <div className="bg-white shadow p-6 rounded">
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>

                    <div className="space-y-3">
                        <input
                            name="name"
                            value={form.name}
                            placeholder="Full Name"
                            onChange={handleChange}
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            name="email"
                            value={form.email}
                            placeholder="Email Address"
                            onChange={handleChange}
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            name="phone"
                            value={form.phone}
                            placeholder="Phone Number"
                            onChange={handleChange}
                            className="w-full border rounded px-3 py-2"
                        />
                        <textarea
                            name="address"
                            value={form.address}
                            placeholder="Address"
                            onChange={handleChange}
                            rows="3"
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            name="city"
                            value={form.city}
                            placeholder="City"
                            onChange={handleChange}
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            name="pincode"
                            value={form.pincode}
                            placeholder="Pincode"
                            onChange={handleChange}
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>

                    {/* 💳 PAYMENT METHOD */}
                    <h3 className="font-semibold mt-6 mb-2">Payment Method</h3>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                value="razorpay"
                                checked={paymentMethod === "razorpay"}
                                onChange={() => setPaymentMethod("razorpay")}
                            />
                            Pay Online (Razorpay)
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                value="cod"
                                checked={paymentMethod === "cod"}
                                onChange={() => setPaymentMethod("cod")}
                            />
                            Cash on Delivery
                        </label>
                    </div>
                </div>

                {/* 🧾 ORDER SUMMARY */}
                <div className="bg-white shadow p-6 rounded h-fit">
                    <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                    {cart.map((item) => {
                        const price = parseFloat(item.price.replace("₹", ""));
                        return (
                            <div key={item.id} className="flex justify-between mb-2 border-b pb-2 last:border-0 text-sm">
                                <span>
                                    {item.name} × {item.qty}
                                </span>
                                <span>₹{(price * item.qty).toFixed(2)}</span>
                            </div>
                        );
                    })}

                    <hr className="my-3" />

                    <div className="flex justify-between font-bold text-lg mb-4">
                        <span>Total:</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>

                    {paymentMethod === "razorpay" ? (
                        <button
                            onClick={handleRazorpay}
                            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition font-medium"
                        >
                            Pay with Razorpay (₹{total.toFixed(2)})
                        </button>
                    ) : (
                        <button
                            onClick={handleCOD}
                            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition font-medium"
                        >
                            Place Order (COD)
                        </button>
                    )}
                </div>

            </div>
        </>
    );
};

export default Checkout;
