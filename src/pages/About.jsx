
import PageHeader from "../component/PageHeader";

const About = () => {
    return (
        <>
            <PageHeader title="About Us" bgImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" />
            <section className="py-20 bg-gray-50 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="About Us" className="rounded-lg shadow-lg w-full" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                        <p className="text-lg text-gray-600 mb-4">
                            Welcome to Coza Store, your number one source for all things fashion. We're dedicated to giving you the very best of clothing, with a focus on quality, uniqueness, and customer service.
                        </p>
                        <p className="text-lg text-gray-600 mb-6">
                            Founded in 2024, Coza Store has come a long way from its beginnings. When we first started out, our passion for eco-friendly fashion drove us to do tons of research so that Coza Store can offer you the world's most advanced sustainable fashion.
                        </p>
                        <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">Learn More</button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
