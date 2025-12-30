"use client";
import React, { useState, useEffect } from 'react';
import baydinData from '@/data/MinTheinKha.LatHtaukBayDin.json';

// Import sub-components
import QuestionList from './QuestionList';
import NumberGrid from './NumberGrid';
import ResultDisplay from './ResultDisplay';
import HiMomEasterEgg from './HiMomEasterEgg';

export default function Baydin() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const questions = baydinData.questions;
  const numberList = baydinData.numberList;
  const answers = baydinData.answers;

  const burmeseToEnglishDetails = {
    '၁': 1, '၂': 2, '၃': 3, '၄': 4, '၅': 5,
    '၆': 6, '၇': 7, '၈': 8, '၉': 9, '၁၀': 10
  };

  const handleQuestionSelect = (question) => {
    setSelectedQuestion(question);
    setSearchTerm(''); // Clear search when a question is selected
  };

  const handleNumberSelect = (burmeseNumber) => {
    const answerNo = burmeseToEnglishDetails[burmeseNumber];
    const result = answers.find(
      (ans) => ans.questionNo === selectedQuestion.questionNo && ans.answerNo === answerNo
    );
    setSelectedAnswer(result);
  };

  const resetSelection = () => {
    setSelectedQuestion(null);
    setSelectedAnswer(null);
    setCurrentPage(1);
  };

  // Filter questions
  const filteredQuestions = questions.filter((q) =>
    q.questionName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.questionNo.toString().includes(searchTerm)
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage);

  // Reset page when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-black py-10 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-500">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 dark:from-amber-400 dark:to-orange-500 mb-4 cursor-pointer hover:scale-105 transition-transform duration-300 drop-shadow-sm"
            onClick={resetSelection}
          >
            လက်ထောက်ဗေဒင်
          </h1>
          <h3 className='text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 dark:from-amber-400 dark:to-orange-500 mb-4 cursor-pointer hover:scale-105 transition-transform duration-300 drop-shadow-sm'>Hi MOM</h3>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-medium">
            {!selectedQuestion
              ? "သိလိုသော မေးခွန်းကို ရွေးချယ်ပါ"
              : !selectedAnswer
                ? "ကံစမ်းမည့် ဂဏန်းတစ်လုံး ရွေးပါ"
                : "ဟောကိန်းရလဒ်"}
          </p>
        </div>

        {/* View 1: Question List with Pagination */}
        {!selectedQuestion && (
          <QuestionList
            questions={questions}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onQuestionSelect={handleQuestionSelect}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            paginate={paginate}
            totalPages={totalPages}
            filteredQuestions={filteredQuestions}
          />
        )}

        {/* View 2: Number Grid */}
        {selectedQuestion && !selectedAnswer && (
          <NumberGrid
            selectedQuestion={selectedQuestion}
            numberList={numberList}
            onNumberSelect={handleNumberSelect}
            onBack={() => setSelectedQuestion(null)}
          />
        )}

        {/* View 3: Result */}
        {selectedAnswer && (
          <ResultDisplay
            selectedQuestion={selectedQuestion}
            selectedAnswer={selectedAnswer}
            onReset={resetSelection}
          />
        )}

      </div>

      {/* Easter Egg */}
      <HiMomEasterEgg />

      {/* Footer */}
      <footer className="mt-16 text-center text-sm text-gray-500 dark:text-gray-400 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
        <p>
          Made by{' '}
          <a
            href="https://github.com/AKPAING3147"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 hover:underline transition-colors"
          >
            AKPAING
          </a>
        </p>
      </footer>
    </div>
  );
}
