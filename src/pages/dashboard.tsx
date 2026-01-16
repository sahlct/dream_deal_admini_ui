// import React from "react";
import {
  MapPin,
  CheckCircle2,
//   ChevronRight,
//   Wallet,
  Users,
//   Activity,
  Star,
  Headphones,
  Watch,
  Gift,
  Smartphone,
  Laptop,
  ChevronDown,
  Trophy,
  ArrowUpRight,
  Check,
  Crown,
  UsersRound,
} from "lucide-react";

/* --- 1. Top Left Profile Card --- */
const ProfileCard = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=200&h=200&q=80"
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
            />
            <span className="absolute bottom-0 right-0 bg-lime-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold border-2 border-white">
              Active
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 text-lime-500">
              <MapPin size={12} />
              <span>Malappuram</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">William John</h2>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="text-gray-400 text-xs">#124KL2</span>
              <span className="flex items-center gap-1 bg-green-50 text-green-600 px-1.5 py-0.5 rounded-full text-[10px] font-medium border border-green-100">
                <CheckCircle2 size={10} /> Agreement Verified
              </span>
              <span className="flex items-center gap-1 bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full text-[10px] font-medium border border-blue-100">
                <CheckCircle2 size={10} /> KYC Verified
              </span>
            </div>
            <div className="mt-2">
              <span className=" flex items-center gap-1 bg-yellow-50 text-yellow-700 text-[10px] px-2 py-0.5 rounded-full border border-yellow-100 font-medium w-fit">
                <Star size={10} />
                <span>Promoting Partner</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 w-full md:w-auto">
          <button className="flex items-center gap-1 text-lime-600 text-xs font-semibold bg-lime-50 px-3 py-1.5 rounded-full hover:bg-lime-100 transition hover:border-lime-500">
            View ID Card <ArrowUpRight size={12} />
          </button>
          <div className="text-right">
            <div className="text-3xl font-medium text-gray-800">₹3,885.50</div>
          </div>
          <button className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-medium text-sm px-10 tracking-wide py-2 mt-2 rounded-full shadow-sm transition w-full md:w-auto hover:border-lime-600">
            Withdraw
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 ">
        <div className="flex flex-col items-center">
          <p className="text-lime-500 text-md font-medium mb-1 text-start">
            Total Income
          </p>
          <p className="text-3xl font-semibold text-gray-800">₹3,885.50</p>
        </div>
        <div className="border-l border-gray-100 md:pl-6 flex flex-col items-center">
          <p className="text-lime-500 text-md font-medium mb-1">
            Direct Income
          </p>
          <p className="text-3xl font-semibold text-gray-800">₹3,885.50</p>
        </div>
        <div className="border-l border-gray-100 md:pl-6 flex flex-col items-center">
          <p className="text-lime-500 text-md font-medium mb-1">Customers</p>
          <p className="text-3xl font-semibold text-gray-800">520</p>
        </div>
      </div>
    </div>
  );
};

/* --- 2. Middle Left Stats Row --- */
const StatsRow = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-6">
      <div>
        <p className="text-lime-500 text-md font-medium">Passive Income</p>
        <p className="text-2xl font-bold text-gray-800">₹0.00</p>
      </div>
      <div className="md:border-l border-gray-100 md:pl-6">
        <p className="text-lime-500 text-md font-medium">Collections</p>
        <p className="text-2xl font-bold text-gray-800">#13</p>
      </div>
      <div className="md:border-l border-gray-100 md:pl-6">
        <p className="text-lime-500 text-md font-medium">New Registration</p>
        <p className="text-2xl font-bold text-gray-800">94</p>
      </div>
      <div className="md:border-l border-gray-100 md:pl-6">
        <p className="text-lime-500 text-md font-medium">Activities</p>
        <p className="text-2xl font-bold text-gray-800">8</p>
      </div>
    </div>
  );
};

/* --- 3. Highlight Banner (James Elizabeth) --- */
const HighlightBanner = () => {
  return (
    <div className="bg-gradient-to-r from-orange-200 to-orange-300 rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[220px]">
      <div className="z-10 max-w-lg">
        <p className="text-yellow-500 font-semibold text-md tracking-wider mb-2 uppercase">
          Highest Earners of the Month
        </p>
        <h2 className="text-4xl font-bold text-gray-900 mb-3">
          James Elizabeth
        </h2>
        <p className="text-gray-800 text-sm mb-6 max-w-md leading-relaxed">
          Outstanding performance this week with exceptional dedication and
          consistency.
        </p>

        <div className="flex items-center gap-4">
          {/* Trophy Icon Placeholder */}
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
            <Trophy size={24} fill="currentColor" />
          </div>
          <div>
            <p className="text-gray-700 text-md font-medium">Weekly Earnings</p>
            <p className="text-3xl font-bold text-gray-900">₹ 84,500</p>
          </div>
        </div>
      </div>

      {/* Image Circle with Border */}
      <div className="relative mt-6 md:mt-0">
        <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-[6px] border-orange-400 overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            alt="James Elizabeth"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

/* --- 4. Bottom Left Top Earners List --- */
const TopEarnersList = () => {
  const earners = [
    {
      name: "William John",
      id: "#14548",
      rank: 1,
      color: "bg-lime-500",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&fit=facearea&facepad=2&w=200&h=200&q=80",
    },
    {
      name: "Alice",
      id: "#24248",
      rank: 2,
      color: "bg-lime-400",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&fit=facearea&facepad=2&w=200&h=200&q=80",
    },
    {
      name: "John George",
      id: "#96548",
      rank: 3,
      color: "bg-lime-300",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&fit=facearea&facepad=2&w=200&h=200&q=80",
    },
  ];

  return (
    <div className="md:col-span-3 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Trophy size={16} className="text-lime-500" />
        <h3 className="font-semibold text-gray-700">
          Highest Earners of the month
        </h3>
      </div>

      <div className="flex justify-between items-end px-2">
        {earners.map((earner) => (
          <div key={earner.id} className="flex flex-col items-center">
            <div className="relative mb-2">
              <img
                src={earner.img}
                alt={earner.name}
                className={`rounded-full object-cover border border-white shadow-md w-28 h-28`}
              />
              <div
                className={`absolute bottom-1 right-1 w-fit h-fit px-1 py-0.5 ${earner.color} text-white text-xs font-semibold flex items-center justify-center rounded-full border-2 border-white`}
              >
                {earner.rank === 1 ? "1st" : earner.rank === 2 ? "2nd" : "3rd"}
              </div>
            </div>
            <p className="text-sm font-bold text-gray-800 mt-1">
              {earner.name}
            </p>
            <p className="text-[10px] text-gray-500">{earner.id}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1 mt-6">
        <div className="w-2 h-2 bg-lime-500 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

/* --- 5. Payment Donut Chart --- */
const PaymentChart = () => {
  return (
    <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-700">Payment</h3>
        <div className="flex items-center justify-between gap-2 text-xs border border-gray-200 px-4 py-0.5 rounded-full text-gray-500 cursor-pointer">
          <span>Last 7 Days</span>
          <ChevronDown size={14} />
        </div>
      </div>

      <div className="relative w-40 h-40 mx-auto">
        {/* CSS Donut Chart using conic-gradient */}
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "conic-gradient(#facc15 0% 20%, #a3e635 16% 100%)",
          }}
        ></div>
        {/* Inner White Circle */}
        <div className="absolute inset-6 bg-white rounded-full flex flex-col items-center justify-center z-10">
          <span className="text-gray-500 text-[10px] font-medium uppercase">
            Total
          </span>
          <span className="text-gray-900 font-bold text-sm">3,56,146</span>
        </div>
        {/* Labels on Chart (Simulated via absolute positioning for the image look) */}
        <div className="absolute top-4 right-6 text-sm text-white font-semibold">
          16%
        </div>
        <div className="absolute bottom-4 left-7 text-sm text-white font-semibold">
          84%
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-lime-500 rounded-sm"></div>
          <span className="text-[10px] text-gray-500 font-medium">
            Success 2,99,163
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-yellow-400 rounded-sm"></div>
          <span className="text-[10px] text-gray-500 font-medium">
            Pending 56,983.36
          </span>
        </div>
      </div>
    </div>
  );
};

/* --- 6. Right Side - Smart Purchase Plan --- */
const SmartPurchasePlan = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800 text-xl">
          Smart Purchase Plan
        </h3>
        <ChevronDown size={16} className="text-gray-400" />
      </div>
      <div className="bg-gray-50 rounded-full px-2 py-1 mb-4 w-fit">
        <p className="text-xs text-gray-500 font-medium text-center">
          01 Dec 2025 To 01 Aug 2027
        </p>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm text-gray-500 mb-1">Emi Done :</p>
          <p className="text-sm text-gray-500">Total Budget :</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-lime-500 mb-1">0/24</p>
          <p className="text-sm font-semibold text-gray-800">₹26000</p>
        </div>
      </div>
    </div>
  );
};

/* --- 7. Right Side - Rewards Timeline --- */
const Rewards = () => {
  const steps = [
    {
      icon: Headphones,
      title: "headphone",
      sub: "100 Customers",
      active: true,
      color: "bg-orange-400",
    },
    {
      icon: Watch,
      title: "Smart Watch",
      sub: "500 Customers",
      active: true,
      color: "bg-orange-400",
    },
    {
      icon: Gift,
      title: "AirPods",
      sub: "1000 Customers",
      active: false,
      color: "bg-gray-100",
    }, // Using Gift for generic box
    {
      icon: Smartphone,
      title: "Android Phone",
      sub: "2000 Customers",
      active: false,
      color: "bg-orange-100",
    },
    {
      icon: Laptop,
      title: "Laptop",
      sub: "10000 Customers",
      active: false,
      color: "bg-orange-100",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-800 mb-6 text-lg">Rewards</h3>

      <div className="relative pl-2">
        {/* Vertical Line */}
        <div className="absolute left-[19px] top-2 bottom-6 w-[2px] bg-orange-100 z-0"></div>
        {/* Active Line Segment overlay */}
        <div className="absolute left-[19px] top-2 h-[100px] w-[2px] bg-orange-400 z-0"></div>

        <div className="space-y-4 relative z-10">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 border-white shadow-sm ${
                  step.active
                    ? "bg-orange-400 text-white"
                    : "bg-orange-50 text-orange-300"
                }`}
              >
                {idx < 2 && <Check size={16} className="absolute text-white" />}
                {idx === 4 && (
                  <div className="absolute text-yellow-400">
                    {" "}
                    <Crown size={16} />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div
                className={`flex-1 flex items-center justify-between p-3 rounded-xl ${
                  step.active
                    ? "bg-gradient-to-r from-orange-300 to-orange-200"
                    : "bg-orange-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-gray-800 opacity-80">
                    <step.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      {step.title}
                    </p>
                    <p className="text-[10px] mt-1 text-gray-600 flex items-center gap-1 bg-orange-50/40 rounded-full px-1.5 py-0.5">
                      <Users size={8} /> {step.sub}
                    </p>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center bg-white ${
                    step.active ? "text-orange-400" : "hidden"
                  }`}
                >
                  <Check size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* --- 8. Right Side - Levels Timeline --- */
const Levels = () => {
  const levels = [
    { title: "Promoter", sub: "100 Customers", active: true },
    { title: "Main Promoter", sub: "500+ Customers", active: true },
    { title: "Promoter Lead", sub: "1000 Customers", active: false },
    { title: "Promoter Director", sub: "2000 Customers", active: false },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-800 mb-6">Level</h3>

      <div className="relative pl-2">
        <div className="absolute left-[14px] top-2 bottom-10 w-[2px] bg-lime-100 z-0"></div>
        <div className="absolute left-[14px] top-2 h-[75px] w-[2px] bg-lime-500 z-0"></div>

        <div className="space-y-6 relative z-10">
          {levels.map((lvl, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div
                className={`w-4 h-4 rounded-full border-2 border-white shadow-sm mt-1 shrink-0 ${
                  lvl.active
                    ? "bg-lime-500"
                    : idx === 3
                    ? "bg-transparent text-lime-500"
                    : "bg-lime-100"
                }`}
              >
                {idx === 3 && (
                  <div className="text-[10px] -mt-1 -ml-0.5">
                    <Crown size={12} />
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{lvl.title}</p>
                <span className="inline-flex items-center gap-1 bg-lime-50 text-lime-700 text-[10px] px-2 py-0.5 rounded-full border border-lime-100 mt-1">
                  <Users size={8} /> {lvl.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Overview = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 w-full max-w-sm">
      {/* Title */}
      <h3 className="font-semibold text-gray-800 mb-4">Over View</h3>

      {/* Stats */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Total Earnings:</span>
          <span className="font-semibold text-gray-800">₹3,885.50</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Total Collections:</span>
          <span className="font-semibold text-gray-800">22</span>
        </div>
      </div>

      {/* Highlight Row */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-lime-50 px-4 py-2">
        <div className="flex items-center gap-2 text-lime-600 text-sm font-medium">
          {/* <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-lime-100"> */}
          <UsersRound size={16} />
          {/* </span> */}
          Team Strength
        </div>

        <span className="font-semibold text-gray-800">32</span>
      </div>
    </div>
  );
};

/* --- MAIN COMPONENT --- */
export default function Dashboard() {
  return (
    <div className=" min-h-screen font-sans text-gray-800">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-7 gap-6">
        {/* Left Column (Spans 2 on desktop) */}
        <div className="xl:col-span-5 space-y-6">
          <ProfileCard />
          <StatsRow />
          <HighlightBanner />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <TopEarnersList />
            <PaymentChart />
          </div>
        </div>

        {/* Right Column (Spans 1 on desktop) */}
        <div className="xl:col-span-2 space-y-6">
          <SmartPurchasePlan />
          <Rewards />
          <Levels />

          {/* Overview stub to match bottom of image */}
          <Overview />
        </div>
      </div>
    </div>
  );
}
