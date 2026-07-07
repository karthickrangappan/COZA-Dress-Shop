import React from 'react';
import defaultImg from "../assets/images/bg-01.jpg";

const PageHeader = ({ title, imgpg, bgImage }) => {

    return (
        <section className="relative w-full mt-16">
            <img
                src={imgpg || bgImage || defaultImg}
                alt={title}
                className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[320px] xl:h-[360px] object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-widest text-center">
                    {title}
                </h1>
            </div>
        </section>
    );
};

export default PageHeader;
