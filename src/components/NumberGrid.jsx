import React from 'react';

export default function NumberGrid({
    selectedQuestion,
    numberList,
    onNumberSelect,
    onBack
}) {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
            <div className="bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 mb-8">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6 text-center tracking-tight">
                    {selectedQuestion.questionName}
                </h2>
                <div className="grid grid-cols-9 gap-2">
                    {numberList.map((num, index) => (
                        <button
                            key={index}
                            onClick={() => onNumberSelect(num)}
                            className="aspect-square flex items-center justify-center text-sm font-medium rounded-md bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-900 hover:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-900 transition-colors duration-200"
                        >
                            {num}
                        </button>
                    ))}
                </div>
            </div>
            <div className="text-center">
                <button
                    onClick={onBack}
                    className="px-6 py-2.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 text-sm font-medium rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                    နောက်သို့
                </button>
            </div>
        </div>
    );
}
