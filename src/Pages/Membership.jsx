import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";
import { useNavigate } from "react-router";
import axios from "axios";
import { FiCheckCircle, FiAward, FiTrendingUp } from "react-icons/fi";


const Membership = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handlePayment = async () => {
    if (!user) return alert("Please login first!");

    try {
      const res = await axios.post("http://localhost:5000/create-checkout-session", {
        email: user.email,
        userId: user._id,
      });
      window.location.href = res.data.url;
    } catch (error) {
      console.error("Stripe session error:", error);
      alert("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="flex justify-center items-center mt-16 px-4">
      <div className="w-full max-w-lg bg-black text-white rounded-2xl shadow-lg p-8 border border-[#5EEAD4]">

        {/* Title */}
        <h2 className="text-3xl font-extrabold mb-4 text-center text-[#5EEAD4]">
          Become a Gold Member
        </h2>

        {/* Features */}
        <ul className="space-y-3 mb-8 text-gray-200">
          <li className="flex items-center gap-3">
            <FiCheckCircle className="text-[#5EEAD4] text-lg" />
            Post <span className="font-semibold text-[#5EEAD4]">unlimited content</span> (more than 5)
          </li>

          <li className="flex items-center gap-3">
            <FiAward className="text-[#5EEAD4] text-lg" />
            Get the <span className="text-[#5EEAD4] font-semibold">Gold Badge</span>
          </li>

          <li className="flex items-center gap-3">
            <FiTrendingUp className="text-[#5EEAD4] text-lg" />
            Priority in <span className="text-[#5EEAD4] font-semibold">search results</span>
          </li>
        </ul>


        {/* CTA */}
        <div className="text-center">
          <button
            onClick={handlePayment}
            className="w-full py-3 rounded-lg bg-[#5EEAD4] text-black font-bold text-lg hover:bg-white hover:text-black border-2 border-[#5EEAD4] transition-all duration-300"
          >
            Pay ৳500 to Join Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Membership;
