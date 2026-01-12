import { ReactNode } from "react";

interface SummaryCardProps {
    icon: ReactNode;
    title: string;
    value: string;
    iconBgColor?: string;
}

export default function SummaryCard({ icon, title, value, iconBgColor = "bg-[linear-gradient(135deg,#6359E8_0%,#110028_100%)]" }: SummaryCardProps) {
    return (
        <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl shadow-sm flex items-center gap-6 min-w-[250px] transition-colors">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl ${iconBgColor}`}>
                {icon}
            </div>
            <div>
                <h3 className="text-[#110028] dark:text-gray-200 font-bold text-lg">{title}</h3>
                <p className="text-[#110028] dark:text-white font-bold text-2xl mt-1">{value}</p>
            </div>
        </div>
    );
}
