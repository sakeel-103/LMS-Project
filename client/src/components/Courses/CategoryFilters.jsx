import React from 'react';

const CategoryFilters = ({ selectedCategory, setSelectedCategory, categories }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                Explore by Category
            </h2>
            <div className="flex flex-wrap gap-3 mb-8 w-full category-buttons">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-1 shadow-sm ${selectedCategory === category
                            ? 'bg-teal-600 text-white shadow-md'
                            : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-100'
                            }`}
                        aria-current={selectedCategory === category ? 'true' : 'false'}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilters;