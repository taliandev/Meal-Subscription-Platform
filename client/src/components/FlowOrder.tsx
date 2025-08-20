import React from "react";
import { CheckSquare, ChefHat, Truck, Microwave } from "lucide-react";

export const FlowOrder = () => {
  const steps = [
    {
      icon: CheckSquare,
      title: "Chọn gói ăn",
      desc: "Chọn gói ăn phù hợp với nhu cầu của bạn và điền thông tin giao hàng."
    },
    {
      icon: ChefHat,
      title: "Đối tác của nền tảng nấu",
      desc: "Được nấu dựa trên nguyên liệu tươi ngon và môi trường đã được kiểm định."
    },
    {
      icon: Truck,
      title: "Giao hàng",
      desc: "Đội ngũ giao hàng của FreshMeal sẽ giao tận nơi phần ăn đến cho bạn."
    },
    {
      icon: Microwave,
      title: "Thưởng thức",
      desc: "Không cần shopping hay bếp núc, chỉ cần hâm nóng và thưởng thức."
    }
  ];

  return (
    <div className="flex flex-col items-center bg-green-50 py-12 px-4">
      <h2 className="text-xl md:text-3xl font-bold mb-8">Quy trình đặt món</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-7xl">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={index}
              className="flex flex-col p-6 bg-white rounded-xl shadow-sm border border-green-100"
            >
              <Icon className="mb-4 text-green-700" size={28} />
              <h3 className="text-base md:text-lg font-semibold mb-2">
                {step.title}
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
