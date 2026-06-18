import React, { useState } from "react";

const AcademicCalendar = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const events = [
    { date: "2024-01-10", event: "Term 1 Begins", type: "academic" },
    { date: "2024-01-26", event: "Republic Day Celebration", type: "holiday" },
    { date: "2024-02-15", event: "Mid-Term Exams Start", type: "exam" },
    { date: "2024-02-25", event: "Mid-Term Exams End", type: "exam" },
    { date: "2024-03-05", event: "Sports Day", type: "event" },
    { date: "2024-03-20", event: "Science Exhibition", type: "event" },
    { date: "2024-03-29", event: "Holi Break", type: "holiday" },
    { date: "2024-04-01", event: "Term 1 Ends", type: "academic" },
    { date: "2024-04-15", event: "Summer Break Begins", type: "holiday" },
    { date: "2024-05-01", event: "Summer Camp - Week 1", type: "event" },
    { date: "2024-05-08", event: "Summer Camp - Week 2", type: "event" },
    { date: "2024-06-15", event: "Summer Break Ends", type: "holiday" },
    { date: "2024-07-01", event: "Term 2 Begins", type: "academic" },
    { date: "2024-08-15", event: "Independence Day", type: "holiday" },
    { date: "2024-09-05", event: "Teachers' Day", type: "event" },
    { date: "2024-09-20", event: "Half-Yearly Exams", type: "exam" },
    { date: "2024-09-30", event: "Half-Yearly Exams End", type: "exam" },
    { date: "2024-10-02", event: "Gandhi Jayanti", type: "holiday" },
    { date: "2024-10-15", event: "Cultural Fest", type: "event" },
    { date: "2024-11-01", event: "Diwali Break", type: "holiday" },
    { date: "2024-11-15", event: "Parent-Teacher Meeting", type: "event" },
    { date: "2024-12-01", event: "Annual Exams Begin", type: "exam" },
    { date: "2024-12-15", event: "Annual Exams End", type: "exam" },
    { date: "2024-12-20", event: "Winter Break", type: "holiday" },
    { date: "2024-12-25", event: "Christmas Day", type: "holiday" },
    { date: "2024-12-31", event: "Term 2 Ends", type: "academic" },
  ];

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const getTypeColor = (type) => {
    switch (type) {
      case "exam": return "bg-red-100 border-red-300 text-red-700";
      case "holiday": return "bg-green-100 border-green-300 text-green-700";
      case "event": return "bg-purple-100 border-purple-300 text-purple-700";
      default: return "bg-blue-100 border-blue-300 text-blue-700";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "exam": return "📝";
      case "holiday": return "🎉";
      case "event": return "🎪";
      default: return "📚";
    }
  };

  const filteredEvents = events.filter((e) => {
    const month = parseInt(e.date.split("-")[1]) - 1;
    return month === selectedMonth;
  });

  return (
    <div className="base-container py-8 dark:text-dark-text transition-colors duration-200">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text mb-2">Academic Calendar</h1>
      <p className="text-gray-500 dark:text-dark-muted mb-6">Plan your academic year with our comprehensive calendar.</p>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {[
          { type: "academic", label: "Academic", color: "bg-blue-100" },
          { type: "exam", label: "Exams", color: "bg-red-100" },
          { type: "holiday", label: "Holidays", color: "bg-green-100" },
          { type: "event", label: "Events", color: "bg-purple-100" },
        ].map((item) => (
          <div key={item.type} className="flex items-center space-x-2">
            <div className={`w-4 h-4 rounded ${item.color}`}></div>
            <span className="text-sm text-gray-600 dark:text-dark-muted">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Month Selector */}
      <div className="flex items-center space-x-4 mb-6 overflow-x-auto pb-2">
        {months.map((month, index) => (
          <button
            key={month}
            onClick={() => setSelectedMonth(index)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedMonth === index
                ? "bg-green-600 text-white"
                : "bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-dark-muted hover:bg-gray-200 dark:hover:bg-dark-border"
            } ${index === new Date().getMonth() && selectedMonth !== index ? "ring-2 ring-green-300" : ""}`}
          >
            {month}
            {index === new Date().getMonth() && <span className="ml-1 text-xs">(Current)</span>}
          </button>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-4">{months[selectedMonth]} Events</h2>

      <div className="space-y-3">
        {filteredEvents.length > 0 ? filteredEvents.map((event, i) => (
          <div
            key={i}
            className={`flex items-center p-4 rounded-xl border-l-4 ${getTypeColor(event.type)} bg-white dark:bg-dark-card shadow-sm dark:shadow-gray-900/20`}
          >
            <div className="text-3xl mr-4">{getTypeIcon(event.type)}</div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 dark:text-dark-text">{event.event}</h3>
              <p className="text-sm text-gray-500 dark:text-dark-muted">
                {new Date(event.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${getTypeColor(event.type)}`}>
              {event.type}
            </span>
          </div>
        )) : (
          <div className="text-center text-gray-400 p-12">
            <div className="text-6xl mb-4">📅</div>
            <p className="text-xl">No events scheduled for {months[selectedMonth]}.</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="mt-8 bg-white dark:bg-dark-card rounded-xl shadow-md dark:shadow-gray-900/20 p-6 transition-colors duration-200">
        <h3 className="text-lg font-bold text-gray-800 dark:text-dark-text mb-4">Year at a Glance</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{events.filter(e => e.type === "academic").length}</div>
            <div className="text-sm text-gray-500">Academic Days</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{events.filter(e => e.type === "exam").length}</div>
            <div className="text-sm text-gray-500">Exams</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{events.filter(e => e.type === "holiday").length}</div>
            <div className="text-sm text-gray-500">Holidays</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{events.filter(e => e.type === "event").length}</div>
            <div className="text-sm text-gray-500">Events</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicCalendar;
