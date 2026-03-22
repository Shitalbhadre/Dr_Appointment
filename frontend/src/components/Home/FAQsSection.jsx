import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

import doctorConfig from "../../config/doctorConfig";

function FAQsSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = doctorConfig.faqs.list;

    const toggleFAQ = (index) => {
        if (openIndex === index) {
            setOpenIndex(null); // close if same clicked
        } else {
            setOpenIndex(index); // open new one
        }
    };

    return (
        <section className="white py-2">
            <div className="w-3/4 mx-auto px-4 ">

                {/* Title */}
                <p className="text-orange-500 uppercase font-bold text-lg text-center mb-4">
                    {doctorConfig.faqs.titleSmall}
                </p>

                <h2 className="text-5xl font-semibold text-center mb-12">
                    {doctorConfig.faqs.titleMain}
                </h2>

                {/* FAQ List */}
                <div className="">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-gray-100 rounded-lg shadow">

                            {/* Question */}
                            <button
                                onClick={() => toggleFAQ(index)}
                                className={`w-full flex justify-between items-center p-5 text-left font-medium transition-all duration-300 bg-gray-300
                                ${openIndex === index
                                        ? "bg-black text-white"
                                        : "bg-white hover:bg-gray-900 hover:text-white"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-orange-500 text-lg">{'>'}</span>
                                    <span>{faq.question}</span>
                                </div>

                                {openIndex === index ? <FaMinus /> : <FaPlus />}
                            </button>

                            {/* Answer */}
                            <div
                                className={`overflow-hidden text-lg bg-white transition-all duration-500 ${openIndex === index ? "max-h-40 p-5" : "max-h-0"
                                    }`}
                            >
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default FAQsSection;