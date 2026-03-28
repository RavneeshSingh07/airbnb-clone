import { Wifi, Truck, Monitor, UserCheck, Dog, DoorOpen } from "lucide-react";

export default function Perks({ selected, onChange }) {
    function handleCbClick(ev) {
        const { checked, name } = ev.target;
        if (checked) {
            onChange([...selected, name]);
        } else {
            onChange([...selected.filter(selectedName => selectedName !== name)]);
        }
    }

    const perkList = [
        { name: 'wifi', icon: <Wifi size={24} />, label: 'Wifi' },
        { name: 'parking', icon: <Truck size={24} />, label: 'Free parking spot' },
        { name: 'tv', icon: <Monitor size={24} />, label: 'TV' },
        { name: 'radio', icon: <UserCheck size={24} />, label: 'Radio' },
        { name: 'pets', icon: <Dog size={24} />, label: 'Pets' },
        { name: 'entrance', icon: <DoorOpen size={24} />, label: 'Private entrance' },
    ];

    return (
        <div className="grid mt-2 gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {perkList.map(perk => (
                <label key={perk.name} className={`border border-gray-200 p-4 flex flex-col items-center gap-3 rounded-2xl cursor-pointer transition-all hover:border-primary/50 ${selected.includes(perk.name) ? 'bg-primary/5 border-primary shadow-sm' : 'hover:bg-gray-50'}`}>
                    <input type="checkbox" checked={selected.includes(perk.name)} name={perk.name} onChange={handleCbClick} className="hidden" />
                    <div className={selected.includes(perk.name) ? 'text-primary' : 'text-gray-600'}>
                        {perk.icon}
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider text-center ${selected.includes(perk.name) ? 'text-primary' : 'text-gray-500'}`}>
                        {perk.label}
                    </span>
                </label>
            ))}
        </div>
    );
}
