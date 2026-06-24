"use client";

export default function CheckoutForm() {
  return (
    <form className="max-w-lg mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Checkout</h2>

      <input placeholder="Full Name" className="input" />
      <input placeholder="Email" className="input" />
      <input placeholder="Address" className="input" />

      <button className="w-full bg-black text-white py-2 rounded-lg">
        Pay Now
      </button>
    </form>
  );
}