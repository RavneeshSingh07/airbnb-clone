import { useState } from 'react';
import {
    format, addMonths, subMonths, startOfMonth, endOfMonth,
    eachDayOfInterval, isSameMonth, isSameDay, isWithinInterval,
    isBefore, isAfter, startOfWeek, endOfWeek, isToday
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function MonthCalendar({ monthDate, checkIn, checkOut, hoverDate, onDayClick, onDayHover }) {
    const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start, end });
    const today = new Date();

    const isInRange = (day) => {
        if (checkIn && checkOut) return isWithinInterval(day, { start: checkIn, end: checkOut });
        if (checkIn && hoverDate && isAfter(hoverDate, checkIn)) return isWithinInterval(day, { start: checkIn, end: hoverDate });
        return false;
    };

    const isRangeStart = (day) => checkIn && isSameDay(day, checkIn);
    const isRangeEnd = (day) => checkOut && isSameDay(day, checkOut);
    const isPast = (day) => isBefore(day, today) && !isToday(day);

    return (
        <div className="w-full">
            <div className="text-center font-semibold text-base mb-4">
                {format(monthDate, 'MMMM yyyy')}
            </div>
            <div className="grid grid-cols-7 mb-2">
                {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                    <div key={d} className="text-center text-xs text-gray-400 font-semibold py-1">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7">
                {days.map((day, i) => {
                    const inRange = isInRange(day);
                    const rangeStart = isRangeStart(day);
                    const rangeEnd = isRangeEnd(day);
                    const past = isPast(day);
                    const sameMonth = isSameMonth(day, monthDate);
                    const selected = rangeStart || rangeEnd;

                    let dayClass = 'relative flex items-center justify-center h-10 text-sm cursor-pointer select-none transition-colors ';

                    if (!sameMonth || past) {
                        dayClass += ' text-gray-300 cursor-default pointer-events-none';
                    } else if (selected) {
                        dayClass += ' text-white font-bold z-10';
                    } else if (inRange) {
                        dayClass += ' text-gray-900 font-medium';
                    } else {
                        dayClass += ' text-gray-800 hover:rounded-full hover:bg-gray-100 font-normal';
                    }

                    return (
                        <div
                            key={i}
                            className={`relative flex items-center justify-center h-10 ${!sameMonth || past ? '' : 'cursor-pointer'}`}
                            onMouseEnter={() => !past && sameMonth && onDayHover(day)}
                            onClick={() => !past && sameMonth && onDayClick(day)}
                        >
                            {/* Range background */}
                            {inRange && !rangeStart && !rangeEnd && (
                                <div className="absolute inset-y-0 inset-x-0 bg-rose-50" />
                            )}
                            {rangeStart && checkOut && (
                                <div className="absolute inset-y-0 left-1/2 right-0 bg-rose-50" />
                            )}
                            {rangeEnd && checkIn && !isSameDay(checkIn, checkOut) && (
                                <div className="absolute inset-y-0 left-0 right-1/2 bg-rose-50" />
                            )}
                            {/* Day circle */}
                            <div className={`relative z-10 w-10 h-10 flex items-center justify-center text-sm transition-all
                                ${selected ? 'rounded-full bg-gray-900 text-white font-bold' : ''}
                                ${inRange && !selected ? 'text-gray-900' : ''}
                                ${isToday(day) && !selected ? 'font-bold underline' : ''}
                                ${!sameMonth || past ? 'text-gray-200' : ''}
                                ${!selected && !inRange && sameMonth && !past ? 'hover:rounded-full hover:bg-gray-200' : ''}
                            `}>
                                {format(day, 'd')}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function DatePicker({ checkIn, checkOut, onChange, onClose }) {
    const today = new Date();
    const [leftMonth, setLeftMonth] = useState(today);
    const rightMonth = addMonths(leftMonth, 1);
    const [hoverDate, setHoverDate] = useState(null);

    function handleDayClick(day) {
        if (!checkIn || (checkIn && checkOut)) {
            // Start new selection
            onChange({ checkIn: day, checkOut: null });
        } else {
            // Complete the range
            if (isBefore(day, checkIn)) {
                onChange({ checkIn: day, checkOut: null });
            } else {
                onChange({ checkIn, checkOut: day });
            }
        }
    }

    function prevMonth() { setLeftMonth(sub => subMonths(sub, 1)); }
    function nextMonth() { setLeftMonth(sub => addMonths(sub, 1)); }

    return (
        <div className="p-4">
            <div className="flex items-center justify-between mb-4">
                <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <ChevronLeft size={18} />
                </button>
                <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <ChevronRight size={18} />
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <MonthCalendar
                    monthDate={leftMonth}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    hoverDate={hoverDate}
                    onDayClick={handleDayClick}
                    onDayHover={setHoverDate}
                />
                <MonthCalendar
                    monthDate={rightMonth}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    hoverDate={hoverDate}
                    onDayClick={handleDayClick}
                    onDayHover={setHoverDate}
                />
            </div>
            {(checkIn || checkOut) && (
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <button
                        onClick={() => onChange({ checkIn: null, checkOut: null })}
                        className="text-sm font-semibold underline text-gray-600 hover:text-gray-900"
                    >
                        Clear dates
                    </button>
                    {checkIn && checkOut && (
                        <button
                            onClick={onClose}
                            className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-primary-dark transition-colors"
                        >
                            Done
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
