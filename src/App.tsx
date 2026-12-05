import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LAB_QUESTIONS } from './data/questions';
import { CodeViewer } from './components/CodeViewer';

export default function App() {
  const [selectedQuestionId, setSelectedQuestionId] = useState<number>(LAB_QUESTIONS[0].id);
  const [selectedOperationId, setSelectedOperationId] = useState<string>(
    LAB_QUESTIONS[0].operations[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const selectedQuestion =
    LAB_QUESTIONS.find((q) => q.id === selectedQuestionId) ?? LAB_QUESTIONS[0];

  const selectedOperation =
    selectedQuestion.operations.find((op) => op.id === selectedOperationId) ??
    selectedQuestion.operations[0];

  const handleSelectQuestion = (questionId: number) => {
    const nextQuestion = LAB_QUESTIONS.find((q) => q.id === questionId);
    if (!nextQuestion) return;
    setSelectedQuestionId(nextQuestion.id);
    setSelectedOperationId(nextQuestion.operations[0].id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOperation = (operationId: string) => {
    setSelectedOperationId(operationId);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F1F5F9] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#1E293B] bg-[#0B0F17]/95 backdrop-blur-sm">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap truncate">
            ADS Code Library – 3CSE5
          </h1>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-questions-drawer"
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium bg-[#111827] text-[#E2E8F0] border border-[#1E293B] hover:border-[#334155] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4" aria-hidden="true" />
                <span>Questions</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full Question Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-14 z-20 flex">
          <div
            className="fixed inset-0 top-14 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-questions-drawer"
            aria-label="ADS Laboratory Questions"
            className="relative z-10 w-full max-w-sm h-full overflow-y-auto bg-[#0D131F] border-r border-[#1E293B] p-3"
          >
            <div className="flex flex-col gap-1">
              {LAB_QUESTIONS.map((question) => {
                const isActive = question.id === selectedQuestion.id;
                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => handleSelectQuestion(question.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left flex items-baseline gap-3 px-3.5 py-2.5 min-h-[44px] rounded-md text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      isActive
                        ? 'bg-[#162033] text-[#F8FAFC] font-medium ring-1 ring-[#38BDF8]/40'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#131B2B]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-[#38BDF8]' : 'text-[#64748B]'
                      }`}
                    >
                      {String(question.id).padStart(2, '0')}.
                    </span>
                    <span className="leading-snug">{question.title}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Desktop Sidebar: All 16 Questions */}
        <aside
          aria-label="ADS Laboratory Questions"
          className="hidden lg:block lg:w-80 xl:w-[340px] shrink-0 border-r border-[#1E293B] bg-[#0D131F] lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto"
        >
          <nav className="p-3 flex flex-col gap-1">
            {LAB_QUESTIONS.map((question) => {
              const isActive = question.id === selectedQuestion.id;
              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => handleSelectQuestion(question.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left flex items-baseline gap-3 px-3.5 py-2.5 min-h-[42px] rounded-md text-[13.5px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'bg-[#162033] text-[#F8FAFC] font-medium ring-1 ring-[#38BDF8]/40'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#131B2B]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isActive ? 'text-[#38BDF8]' : 'text-[#64748B]'
                    }`}
                  >
                    {String(question.id).padStart(2, '0')}.
                  </span>
                  <span className="leading-snug">{question.title}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Main Content */}
        <main className="flex-1 min-w-0">
          {/* Mobile Quick Question Number Selector */}
          <div className="lg:hidden border-b border-[#1E293B] bg-[#0D131F] px-4 py-3">
            <div
              role="navigation"
              aria-label="Quick select question"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {LAB_QUESTIONS.map((question) => {
                const isActive = question.id === selectedQuestion.id;
                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => handleSelectQuestion(question.id)}
                    aria-label={`${question.id}. ${question.title}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-w-[40px] min-h-[40px] px-2.5 rounded-md font-mono text-xs tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      isActive
                        ? 'bg-[#0EA5E9]/20 text-[#38BDF8] border border-[#38BDF8]/50 font-medium'
                        : 'bg-[#111827] text-[#94A3B8] border border-[#1E293B] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {String(question.id).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            {/* Selected Question Heading */}
            <div className="mb-5">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
                <span className="font-mono text-[#38BDF8] tabular-nums mr-2.5">
                  {selectedQuestion.id}.
                </span>
                {selectedQuestion.title}
              </h2>
            </div>

            {/* Operation Options */}
            <div
              role="tablist"
              aria-label="Program operations"
              className="flex flex-wrap items-center gap-2 mb-5"
            >
              {selectedQuestion.operations.map((operation) => {
                const isActive = operation.id === selectedOperation.id;
                return (
                  <button
                    key={operation.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectOperation(operation.id)}
                    className={`px-4 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      isActive
                        ? 'bg-[#0EA5E9]/15 text-[#38BDF8] border border-[#38BDF8]/50'
                        : 'bg-[#111827] text-[#94A3B8] border border-[#1E293B] hover:text-[#F1F5F9] hover:border-[#334155]'
                    }`}
                  >
                    {operation.label}
                  </button>
                );
              })}
            </div>

            {/* Complete C Program Viewer */}
            <CodeViewer program={selectedOperation} />
          </div>
        </main>
      </div>
    </div>
  );
}
