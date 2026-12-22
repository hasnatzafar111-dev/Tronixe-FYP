import React, { useEffect, useState } from "react";
import { formatNumber } from "../../lib/helper";
import { useSelector } from "react-redux";

const Stats = () => {
  const [revenueChange, setRevenueChange] = useState("");

  const {
    totalUsersCount,
    todayRevenue,
    yesterdayRevenue,
    totalRevenueAllTime,
  } = useSelector((state) => state.admin);

  useEffect(() => {
    let change = yesterdayRevenue === 0 ? 100 : ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100;
    const revenueChangeText = `${change >= 0 ? "+" : "-"}${change.toFixed(
      2
    )}% than yesterday`;
    setRevenueChange(revenueChangeText);
  }, [todayRevenue, yesterdayRevenue]);

  const stats = [
    {
      title: "Today's Revenue",
      value: `Rs. ${formatNumber(todayRevenue)}`,
      change: revenueChange,
    },
    {
      title: "Total Users",
      value: totalUsersCount || 0,
      change: null,
    },
    {
      title: "All Time Revenue",
      value: `Rs. ${formatNumber(totalRevenueAllTime)}`,
      change: null,
    },
  ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-sm text-gray-500">{stat.title}</div>
            <div className="text-xl font-semibold">{stat.value}</div>
            {stat.change && (
              <div className={`text-sm ${stat.change.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                {stat.change}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Stats;
