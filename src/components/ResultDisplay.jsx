import React from 'react';

export default function ResultDisplay({
    selectedQuestion,
    selectedAnswer,
    onReset
}) {
    return (
        <div className="animate-in fade-in zoom-in duration-700 max-w-3xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500"></div>

                <div className="p-10 md:p-14 text-center space-y-8">
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">မေးခွန်း</h3>
                        <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white leading-relaxed">
                            {selectedQuestion.questionName}
                        </p>
                    </div>

                    <div className="py-10 border-t border-b border-gray-100 dark:border-gray-700 relative">
                        <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 px-4 text-gray-400 dark:text-gray-600">✦</span>

                        <h3 className="text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-6">အဖြေ</h3>
                        <p className="text-3xl md:text-4xl font-serif text-gray-900 dark:text-amber-100 leading-relaxed drop-shadow-sm">
                            {selectedAnswer.answerResult}
                        </p>

                        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white dark:bg-gray-800 px-4 text-gray-400 dark:text-gray-600">✦</span>
                    </div>

                    <button
                        onClick={onReset}
                        className="group relative inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-600 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative flex items-center gap-2">
                            နောက်တစ်ကြိမ် မေးမည်
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
