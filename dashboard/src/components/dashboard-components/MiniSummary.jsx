import React from "react";
import {
  Wallet,
  PackageCheck,
  TrendingUp,
  AlertTriangle,
  BarChart4,
  UserPlus,
} from "lucide-react";
import { useSelector } from "react-redux";

const MiniSummary = () => {
  const { topSellingProducts, lowStockProducts, revenueGrowth, newUserThisMonth, currentMonthSales, orderStatusCounts } = useSelector((state) => state.admin);

  let totalOrders = 0;
  if (orderStatusCounts) {
    totalOrders = Object.values(orderStatusCounts).reduce((acc, count) => acc + count, 0);
  }

  const summary = [
    {
      text: "Total Sales this Month",
      subText: `This month's sales: Rs. ${Math.round(currentMonthSales || 0)}`,
      icon: <Wallet className="text-green-600" />,
    },
    {
      text: "Top Selling Products",
      subText: topSellingProducts && topSellingProducts.length > 0 
        ? `Best Seller: ${topSellingProducts[0]?.name} (${topSellingProducts[0]?.total_sold} sold)`
        : "No products sold yet",
      icon: <TrendingUp className="text-emerald-600" />
    },
    {
      text: "Low Stock Products",
      subText: `${lowStockProducts || 0} products running low in stock`,
      icon: <AlertTriangle className="text-red-600" />
    },
    {
      text: "Revenue Growth Rate",
      subText: revenueGrowth 
        ? `Revenue ${revenueGrowth.includes("+") ? "up" : "down"} by ${revenueGrowth} compared to last month`
        : "No revenue data available",
      icon: <BarChart4 className="text-purple-600" />
    },
    {
      text: "New Customers This Month",
      subText: `New customers joined: ${newUserThisMonth || 0}`,
      icon: <UserPlus className="text-yellow-600" />
    }
  ]


  return <>
  <div className="bg-white rounded-xl p-6 shadow-md">
    <h2 className="text-lg font-semibold mb-2">Summary</h2>
    <p className="text-sm text-gray-500 mb-4">Summary of key metrics for the current month</p>
    <div className="space-y-4">
      {summary.map((item, index) => {
        return (
          <div key={index} className="flex items-center space-x-3">
            {item.icon}
            <div>
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-gray-500">{item.subText}</p>
            </div>
          </div>
        )
      })}
    </div>
  </div>
  
  
  </>;
};

export default MiniSummary;
