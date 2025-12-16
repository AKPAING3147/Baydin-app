import React from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function QuestionList({
    questions,
    searchTerm,
    setSearchTerm,
    onQuestionSelect,
    currentPage,
    itemsPerPage,
    paginate,
    totalPages,
    filteredQuestions
}) {
    // Questions Grid
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentQuestions = filteredQuestions.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Search Bar */}
            <div className="relative mb-10 max-w-2xl mx-auto">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-4 rounded-full border-none bg-white dark:bg-gray-800 shadow-lg ring-1 ring-gray-900/5 focus:ring-2 focus:ring-amber-500 text-lg placeholder:text-gray-400 text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 transition-all duration-300 ease-out focus:scale-[1.02]"
                    placeholder="မေးခွန်း ရှာရန်..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Questions Grid */}
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {currentQuestions.map((question) => (
                    <div
                        key={question.questionNo}
                        onClick={() => onQuestionSelect(question)}
                        className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-100 to-transparent dark:from-amber-900/20 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500"></div>

                        <div className="flex items-start space-x-4 relative z-10">
                            <div className="flex-shrink-0">
                                <span className="flex items-center justify-center h-12 w-12 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 font-bold text-xl rounded-full shadow-inner group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                                    {question.questionNo}
                                </span>
                            </div>
                            <div className="flex-1">
                                <p className="text-base font-medium text-gray-800 dark:text-gray-100 leading-relaxed group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
                                    {question.questionName}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredQuestions.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">
                        မေးခွန်း မတွေ့ရှိပါ
                    </p>
                </div>
            )}

            {/* Pagination Controls */}
            {filteredQuestions.length > itemsPerPage && (
                <div className="flex flex-col items-center justify-center mt-12 space-y-4">
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => paginate(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md text-gray-600 dark:text-gray-400 hover:text-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>

                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 px-4">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md text-gray-600 dark:text-gray-400 hover:text-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
