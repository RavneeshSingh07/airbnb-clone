import { Home, Ticket, Bell } from "lucide-react";

const TABS = [
    {
        key: "homes",
        label: "Homes",
        Icon: Home,
        isNew: false,
    },
    {
        key: "experiences",
        label: "Experiences",
        Icon: Ticket,
        isNew: true,
    },
    {
        key: "services",
        label: "Services",
        Icon: Bell,
        isNew: true,
    },
];

export default function TabNav({ activeTab, onChange }) {
    return (
        <div className="bg-white border-b border-gray-100 sticky top-[73px] z-40">
            
            {/* FULL WIDTH */}
            <div className="w-full px-6 md:px-10">
                
                {/* CENTERED ITEMS */}
                <div className="flex items-center justify-center gap-10 w-full overflow-x-auto scrollbar-hide">
                    
                    {TABS.map(({ key, label, Icon, isNew }) => {
                        const isActive = activeTab === key;

                        return (
                            <button
                                key={key}
                                onClick={() => onChange(key)}
                                className={`relative flex flex-col items-center gap-1.5 py-4 px-6 text-xs font-semibold whitespace-nowrap transition-all shrink-0
                                    border-b-2 group
                                    ${isActive
                                        ? "border-gray-800 text-gray-800"
                                        : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
                                    }`}
                            >
                                <div className="relative">
                                    <Icon
                                        size={22}
                                        strokeWidth={isActive ? 2 : 1.5}
                                        className={`transition-colors ${
                                            isActive
                                                ? "text-gray-800"
                                                : "text-gray-400 group-hover:text-gray-700"
                                        }`}
                                    />

                                    {isNew && (
                                        <span className="absolute -top-2 -right-4 bg-primary text-white text-[8px] font-bold px-1 py-0.5 rounded-full leading-none tracking-wide">
                                            NEW
                                        </span>
                                    )}
                                </div>

                                <span>{label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}