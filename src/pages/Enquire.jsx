import React from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { toast, Toaster } from "react-hot-toast";
import { products } from "../data/products";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const Enquire = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data Submitted: ", data);
    // Simulate API Call
    toast.success(
      "Your enquiry has been submitted successfully! We will contact you soon.",
      {
        duration: 5000,
        position: "top-center",
      },
    );
    reset(); // Clear form
  };

  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral pt-24 pb-16">
      <Helmet>
        <title>Enquire Now | Precision Control Instruments Instruments</title>
        <meta
          name="description"
          content="Request a quote or enquire about Precision Control Instruments's power conditioning equipment."
        />
      </Helmet>

      <Toaster />

      <div className="container mx-auto px-4 max-w-4xl">
        <AnimatedSection className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-primary text-white p-8 md:p-12 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Request a Quote
            </h1>
            <p className="text-primary-light">
              Fill out the form below and our technical team will get back to
              you with the best solution.
            </p>
          </div>

          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Details Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register("phone", {
                      required: "Phone number is required",
                    })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    placeholder="+91-XXXXXXXXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register("email", {
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email format",
                      },
                    })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    placeholder="john@company.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company / Address
                  </label>
                  <input
                    {...register("address")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    placeholder="Your Company Location"
                  />
                </div>
              </div>

              {/* Product Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product of Interest *
                </label>
                <select
                  {...register("product", {
                    required: "Please select a product",
                  })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-white"
                >
                  <option value="">-- Select a Product --</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="Other">Other / Not Sure</option>
                </select>
                {errors.product && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.product.message}
                  </p>
                )}
              </div>

              {/* Technical Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-xl border border-gray-100">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Phase
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="Single Phase"
                        {...register("phase")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">
                        Single Phase
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="3 Phase"
                        {...register("phase")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">3 Phase</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Cooling Type
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="Air Cooled"
                        {...register("cooling")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">Air Cooled</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="Oil Cooled"
                        {...register("cooling")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">Oil Cooled</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Load Type
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="Balanced"
                        {...register("loadType")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">Balanced</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="Unbalanced"
                        {...register("loadType")}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-gray-600 text-sm">Unbalanced</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Comments */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Additional Comments / Capacity (kVA)
                </label>
                <textarea
                  {...register("comments")}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow resize-none"
                  placeholder="Please specify capacity or any custom requirements..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-light text-white font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </AnimatedSection>
      </div>
    </PageTransition>
  );
};

export default Enquire;
