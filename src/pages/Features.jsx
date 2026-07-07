
import PageHeader from "../component/PageHeader";

const Features = () => {
    return (
        <>
            <PageHeader title="Features" bgImage="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" />
            <section className="py-20 bg-gray-50 flex items-center justify-center min-h-screen">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Why Choose Us</h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Discover the amazing features that make our platform unique and user-friendly. We are committed to providing the best experience for our customers.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                            <div className="text-3xl mb-4 text-blue-500">🚀</div>
                            <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
                            <p className="text-gray-600">Experience lightning-fast speeds with our optimized platform.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                            <div className="text-3xl mb-4 text-green-500">🔒</div>
                            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
                            <p className="text-gray-600">Your transactions are safe with our top-notch security protocols.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                            <div className="text-3xl mb-4 text-purple-500">🎧</div>
                            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                            <p className="text-gray-600">Our dedicated support team is always here to help you.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Features;
