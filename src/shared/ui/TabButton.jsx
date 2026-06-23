"use client";

const CustomTabs = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="flex items-center bg-black px-6">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`relative px-6 py-4 text-sm font-semibold uppercase transition-all
            ${
              activeTab === tab
                ? "text-white"
                : "text-gray-400 hover:text-white"
            }`}
        >
          {tab}

          {activeTab === tab && (
            <span className="absolute bottom-0 left-0 h-[2px] w-full bg-primary" />
          )}
        </button>
      ))}
    </div>
  );
};

export default CustomTabs;
