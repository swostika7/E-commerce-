import React from "react";

const product = [
  {
    img: "/assets/check1.png",
    name: "Dates Value Check Pouch",
    newprice: "$120.25",
    oldprice: "$123.25",
  },
  {
    img: "/assets/check2.png",
    name: "Smoked Honey Spiced Nuts",
    newprice: "$120.25",
    oldprice: "$123.25",
  },
];

function Checkout() {

  const handleSubmit = (event) => {
    event.preventDefault();

  
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    console.log("Form Submitted:", data);
    alert(`Order placed for ${data.firstName}!`);
  };
  return (
    <div>
      {/* Header Banner */}
      <header className="bg-red-500 text-white p-4 flex justify-between items-center px-10">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <p className="text-sm">Home - Checkout</p>
      </header>

      <div className="flex space-x-4 p-5">
        {/* summary  */}
        <div className="max-w-md">
          <div className="border border-gray-400 p-2">
            <h1 className="font-semibold">Summary</h1>
            <div className="flex justify-between items-center gap-11.5 text-gray-400">
              <p>Sub Total</p>
              <p>$80.00</p>
            </div>
            <div className="flex justify-between items-center gap-11.5 text-gray-400">
              <p>Sub Total</p>
              <p>$80.00</p>
            </div>
            <br />
            <hr className="text-gray-400" />
            <br />
            {/* total amount  */}
            <div className="font-semibold flex justify-between items-center">
              <h2>Total Amount</h2>
              <p>$80.00</p>
            </div>
            {/* mapping  */}
            {product.map((items, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 pt-4">
                <div>
                  <img src={items.img} />
                </div>
                <div className="col-span-3">
                  <h4 className="font-semibold">{items.name}</h4>
                  <p>⭐⭐⭐⭐⭐</p>
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-green-500">
                      {items.newprice}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      {items.oldprice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery method  */}
          <div className=" bg-white p-6 rounded-md shadow">
            {/* Title */}
            <h2 className="text-lg font-semibold mb-1">Delivery Method</h2>
            <p className="text-sm text-gray-500 mb-4">
              Please select the preferred shipping method to use on this order.
            </p>

            {/* Options */}
            <div className="space-y-3 mb-4">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  defaultChecked
                  className="accent-red-500"
                />
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-gray-500">Rate - $0.00</p>
                </div>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  className="accent-red-500"
                />
                <div>
                  <p className="font-medium">Flat Rate</p>
                  <p className="text-sm text-gray-500">Rate - $5.00</p>
                </div>
              </label>
            </div>

            {/* Comment Box */}
            <div>
              <p className="font-medium mb-2">Add Comments About Your Order</p>
              <textarea
                className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                rows="3"
              />
            </div>
          </div>

          {/* Payment Method  */}

          <div className="max-w-md bg-white p-6 rounded-md shadow mb-6">
            <h2 className="text-lg font-semibold mb-1">Payment Method</h2>
            <p className="text-sm text-gray-500 mb-4">
              Please select the preferred payment method to use on this order.
            </p>

            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  defaultChecked
                  className="accent-red-500"
                />
                <span>Cash On Delivery</span>
              </label>

              <label className="flex items-center gap-3 text-gray-500">
                <input type="radio" name="payment" />
                <span>UPI</span>
              </label>

              <label className="flex items-center gap-3 text-gray-500">
                <input type="radio" name="payment" />
                <span>Bank Transfer</span>
              </label>
            </div>
          </div>

          {/* Payment Through */}
          <div className="max-w-md bg-white p-6 rounded-md shadow">
            <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

            <div className="">
              <img src="/assets/payement.png" alt="Visa" className=" rounded p-1" />
            </div>
          </div>
        </div>
        <br />

        {/* right side  */}
        <div className="">
          <div className=" max-w-2xl bg-white p-6 rounded-md shadow">
            {/* New Customer */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-2">New Customer</h2>
              <p className="text-sm text-gray-500 mb-4">Checkout Options</p>

              <div className="flex gap-6 mb-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="customer"
                    defaultChecked
                    className="accent-red-500"
                  />
                  <span>Register Account</span>
                </label>

                <label className="flex items-center gap-2 text-gray-500">
                  <input type="radio" name="customer" />
                  <span>Guest Account</span>
                </label>
              </div>

              <p className="text-sm text-gray-500 mb-4 max-w-xl">
                By creating an account you will be able to shop faster, be up to
                date on an order's status, and keep track of the orders you have
                previously made.
              </p>

              <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600">
                Continue
              </button>
            </div>

            {/* Divider */}
            <hr className="mb-8" />

            {/* Returning Customer */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Returning Customer</h2>

              <div className="mb-4">
                <label className="block text-sm mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="flex items-center gap-4">
                <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600">
                  Login
                </button>

                <a href="#" className="text-sm text-red-500 hover:underline">
                  Forgot Password?
                </a>
              </div>
            </div>
          </div>
          {/* Billing Details  */}
          <div className="flex justify-center items-center min-h-screen p-4">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-sm border border-gray-200"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Billing Details
              </h2>

              {/* Radio Options */}
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Checkout Options
                </p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input
                      type="radio"
                      name="addressOption"
                      value="existing"
                      className="accent-red-500"
                    />
                    I want to use an existing address
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input
                      type="radio"
                      name="addressOption"
                      value="new"
                      defaultChecked
                      className="accent-red-500"
                    />
                    I want to use new address
                  </label>
                </div>
              </div>

              {/* Names  */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">
                    First Name*
                  </label>
                  <input
                    required
                    name="firstName"
                    placeholder="Enter your first name"
                    className="border border-gray-300 p-2 rounded focus:outline-none focus:border-red-500"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">
                    Last Name*
                  </label>
                  <input
                    required
                    name="lastName"
                    placeholder="Enter your last name"
                    className="border border-gray-300 p-2 rounded focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Address*/}
              <div className="flex flex-col mb-4">
                <label className="text-sm mb-1 text-gray-700">Address</label>
                <input
                  name="address"
                  placeholder="Address Line 1"
                  className="border border-gray-300 p-2 rounded focus:outline-none focus:border-red-500"
                />
              </div>

              {/* City & Post Code */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">City *</label>
                  <select
                    name="city"
                    className="border border-gray-300 p-2 rounded bg-white"
                  >
                    <option value="">City</option>
                    <option value="london">London</option>
                    <option value="paris">Paris</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">
                    Post Code
                  </label>
                  <input
                    name="postCode"
                    placeholder="Post Code"
                    className="border border-gray-300 p-2 rounded focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Country & State */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">
                    Country *
                  </label>
                  <select
                    name="country"
                    className="border border-gray-300 p-2 rounded bg-white"
                  >
                    <option value="">Country</option>
                    <option value="uk">United Kingdom</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-sm mb-1 text-gray-700">
                    Region State
                  </label>
                  <select
                    name="region"
                    className="border border-gray-300 p-2 rounded bg-white"
                  >
                    <option value="">Region/State</option>
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded font-medium transition-colors"
                >
                  Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
