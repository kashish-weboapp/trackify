import React from 'react'
import { FiChevronDown } from 'react-icons/fi'

const FilterSelect = ({ options = [], value, onChange, className }) => {
  const mergedSelectClasses = `
    ${className || ""} 
    appearance-none 
    truncate 
    cursor-pointer 
    focus:outline-none 
    focus:ring-2 
    focus:ring-blue-500/20 
    focus:border-blue-500 
    hover:border-gray-400 
    transition-all 
    duration-200
  `.trim().replace(/\s+/g, ' ')

  return (
    <div className="relative inline-block w-fit max-w-full group">
      <select 
        className={mergedSelectClasses} 
        value={value} 
        onChange={onChange}
        style={{ paddingRight: '2.5rem', textOverflow: 'ellipsis' }}
      >
        {options?.map((option) => (
          <option key={option.value} value={option.value} className="bg-white text-gray-900">
            {option.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-gray-400 transition-colors group-hover:text-gray-600">
        <FiChevronDown className="w-4 h-4" />
      </div>
    </div>
  )
}

export default FilterSelect