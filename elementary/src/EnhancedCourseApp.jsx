import { useMemo, useState } from 'react'
import { lessons } from './lessons.js'
import { grammarQuizzes, readingExtras } from './practiceData.js'

const tabs = [
  ['vocabulary', 'Vocabulary', '8–10 мин'],
  ['grammar', 'Grammar', '8–10 мин'],
  ['reading', 'Reading', '8–10 мин'],
  ['speaking', 'Speaking', '5–7 мин'],
  ['writing', 'Writing', '8–10 мин'],
]

function BoardsLink() {
  return <a className="boards-link" href={`${import.meta.env.BASE_URL}boards/index.html`}>Уроки на досках</a>
}

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5)

function Vocabulary({ lesson }) {
  const [mode, setMode] = useState('list')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)

  const quizWords = lesson.vocabulary.slice(0, 8)
  const currentQuizWord = quizWords[quizIndex]
  const choices = useMemo(() => {
    if (!currentQuizWord) return []
    const wrong = shuffle(lesson.vocabulary.filter((item) => item[1] !== currentQuizWord[1])).slice(0, 3)
    return shuffle([currentQuizWord, ...wrong]).map((item) => item[1])
  }, [lesson.id, quizIndex, mode])

  const nextCard = () => {
    setFlipped(false)
    setCardIndex((index) => (index + 1) % lesson.vocabulary.length)
  }

  const choose = (answer) => {
    if (selected !== null) return
    setSelected(answer)
    if (answer === currentQuizWord[1]) setScore((value) => value + 1)
  }

  const nextQuiz = () => {
    if (quizIndex < quizWords.length - 1) {
      setQuizIndex((index) => index + 1)
      setSelected(null)
    } else {
      setMode('result')
    }
  }

  const restartQuiz = () => {
    setQuizIndex(0)
    setScore(0)
    setSelected(null)
    setMode('quiz')
  }

  return (
    <section className="learning-section section-vocabulary">
      <SectionTitle number="01" title="Vocabulary" description="Сначала изучите слова в контексте, затем закрепите их на карточках и в тесте." time="8–10 минут" />
      <div className="mode-switch">
        <button className={mode === 'list' ? 'active' : ''} onClick={() => setMode('list')}>Список</button>
        <button className={mode === 'cards' ? 'active' : ''} onClick={() => setMode('cards')}>Карточки</button>
        <button className={mode === 'quiz' || mode === 'result' ? 'active' : ''} onClick={restartQuiz}>Квиз</button>
      </div>

      {mode === 'list' && (
        <div className="vocabulary-grid">
          {lesson.vocabulary.map(([word, translation, example], index) => (
            <article className="word-item" key={`${word}-${index}`}>
              <span className="word-count">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{word}</h3><p className="translation">{translation}</p><p className="example">{example}</p></div>
            </article>
          ))}
        </div>
      )}

      {mode === 'cards' && (
        <div className="trainer-area">
          <p className="trainer-progress">Карточка {cardIndex + 1} из {lesson.vocabulary.length}</p>
          <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((value) => !value)}>
            <span className="flashcard-front"><small>English</small><strong>{lesson.vocabulary[cardIndex][0]}</strong><em>Нажмите, чтобы перевернуть</em></span>
            <span className="flashcard-back"><small>Перевод</small><strong>{lesson.vocabulary[cardIndex][1]}</strong><em>{lesson.vocabulary[cardIndex][2]}</em></span>
          </button>
          <button className="action-button blue" onClick={nextCard}>Следующая карточка</button>
        </div>
      )}

      {mode === 'quiz' && (
        <QuizShell progress={`${quizIndex + 1} / ${quizWords.length}`} label="Выберите перевод" question={currentQuizWord[0]}>
          <div className="option-grid">
            {choices.map((choice) => {
              const state = selected === null ? '' : choice === currentQuizWord[1] ? 'correct' : choice === selected ? 'wrong' : 'muted'
              return <button className={state} key={choice} onClick={() => choose(choice)}>{choice}</button>
            })}
          </div>
          {selected !== null && <Feedback correct={selected === currentQuizWord[1]} answer={currentQuizWord[1]} onNext={nextQuiz} final={quizIndex === quizWords.length - 1} />}
        </QuizShell>
      )}

      {mode === 'result' && <ResultCard score={score} total={quizWords.length} onRestart={restartQuiz} />}
    </section>
  )
}

function Grammar({ lesson }) {
  const questions = grammarQuizzes[lesson.id]
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const score = questions.reduce((sum, question, index) => sum + (answers[index] === question[2] ? 1 : 0), 0)

  const reset = () => {
    setAnswers({})
    setChecked(false)
  }

  return (
    <section className="learning-section section-grammar">
      <SectionTitle number="02" title="Grammar" description={lesson.grammar.intro} time="8–10 минут" />
      <div className="grammar-list">
        {lesson.grammar.rules.map(([title, explanation, examples], index) => (
          <article className="grammar-card" key={title}>
            <span className="pastel-label">Правило {index + 1}</span>
            <h3>{title}</h3><p>{explanation}</p>
            <div className="examples">{examples.map((example) => <span key={example}>{example}</span>)}</div>
          </article>
        ))}
      </div>
      <div className="practice-block">
        <div className="practice-heading"><div><span className="pastel-label">Проверка</span><h3>Grammar quiz</h3></div><span>{questions.length} вопросов</span></div>
        {questions.map(([question, options, correctIndex, explanation], questionIndex) => (
          <article className="test-question" key={question}>
            <h4><span>{questionIndex + 1}</span>{question}</h4>
            <div className="test-options">
              {options.map((option, optionIndex) => {
                const isSelected = answers[questionIndex] === optionIndex
                let state = isSelected ? 'selected' : ''
                if (checked && optionIndex === correctIndex) state = 'correct'
                if (checked && isSelected && optionIndex !== correctIndex) state = 'wrong'
                return <button className={state} onClick={() => !checked && setAnswers({ ...answers, [questionIndex]: optionIndex })} key={option}>{option}</button>
              })}
            </div>
            {checked && <p className="explanation">{explanation}</p>}
          </article>
        ))}
        {!checked ? (
          <button className="action-button green" disabled={Object.keys(answers).length !== questions.length} onClick={() => setChecked(true)}>Проверить ответы</button>
        ) : (
          <div className="quiz-summary"><strong>{score} из {questions.length}</strong><span>{score === questions.length ? 'Отлично!' : 'Посмотрите объяснения и попробуйте ещё раз.'}</span><button onClick={reset}>Пройти снова</button></div>
        )}
      </div>
    </section>
  )
}

function Reading({ lesson }) {
  const [answers, setAnswers] = useState({})
  const paragraphs = [lesson.reading.text, ...readingExtras[lesson.id]]
  const answered = Object.values(answers).filter((answer) => answer.trim()).length

  return (
    <section className="learning-section section-reading">
      <SectionTitle number="03" title="Reading" description="Прочитайте текст дважды: сначала для общего смысла, затем найдите доказательства для каждого ответа." time="8–10 минут" />
      <article className="reading-card">
        <div className="reading-meta"><span>Oxford-style reading</span><span>Elementary+</span></div>
        <h3>{lesson.reading.title}</h3>
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>
      <div className="reading-work">
        <div className="practice-heading"><div><span className="pastel-label">Работа с текстом</span><h3>Comprehension</h3></div><span>{answered} / {lesson.reading.tasks.length} заполнено</span></div>
        {lesson.reading.tasks.map((task, index) => (
          <label className="written-answer" key={task}>
            <span><b>{index + 1}</b>{task}</span>
            <textarea value={answers[index] || ''} onChange={(event) => setAnswers({ ...answers, [index]: event.target.value })} placeholder="Напишите ответ и короткое доказательство из текста…" />
          </label>
        ))}
        <details className="answers-reveal"><summary>Сверить с ответами</summary><ol>{lesson.reading.answers.map((answer) => <li key={answer}>{answer}</li>)}</ol></details>
      </div>
    </section>
  )
}

function Speaking({ lesson }) {
  const [done, setDone] = useState([])
  const toggle = (index) => setDone((items) => items.includes(index) ? items.filter((item) => item !== index) : [...items, index])

  return (
    <section className="learning-section section-speaking">
      <SectionTitle number="04" title="Speaking" description="Отвечайте вслух 30–45 секунд. Шаблон открывайте только после собственной попытки." time="5–7 минут" />
      <div className="speaking-progress"><span style={{ width: `${done.length / lesson.speaking.length * 100}%` }} /><p>{done.length} из {lesson.speaking.length} ответов готовы</p></div>
      <div className="speaking-list">
        {lesson.speaking.map(([question, answer], index) => (
          <article className={`speaking-card ${done.includes(index) ? 'done' : ''}`} key={question}>
            <div className="speaking-top"><span>{index + 1}</span><button onClick={() => toggle(index)}>{done.includes(index) ? '✓ Готово' : 'Отметить ответ'}</button></div>
            <h3>{question}</h3>
            <ul><li>Дайте прямой ответ.</li><li>Добавьте одну деталь.</li><li>Объясните причину с because.</li></ul>
            <details className="hint-box"><summary>Показать модель ответа</summary><p>{answer}</p></details>
          </article>
        ))}
      </div>
    </section>
  )
}

function Writing({ lesson }) {
  const [text, setText] = useState('')
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const target = lesson.id === 8 ? 100 : 70

  return (
    <section className="learning-section section-writing">
      <SectionTitle number="05" title="Writing" description="Сначала составьте план, затем напишите текст и проверьте его по чек-листу." time="8–10 минут" />
      <div className="writing-layout">
        <article className="writing-brief">
          <span className="pastel-label">Your task</span><h3>{lesson.writing.task}</h3>
          <h4>Checklist</h4><ul>{lesson.writing.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
          <details className="hint-box"><summary>Открыть шаблон</summary><pre>{lesson.writing.template}</pre></details>
        </article>
        <div className="writing-workspace">
          <div><span>Черновик</span><strong className={wordCount >= target ? 'target-done' : ''}>{wordCount} / {target} слов</strong></div>
          <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Начните писать здесь…" />
          <p>{wordCount >= target ? 'Минимальный объём выполнен. Проверьте текст по чек-листу.' : `Добавьте ещё ${target - wordCount} слов.`}</p>
        </div>
      </div>
    </section>
  )
}

function SectionTitle({ number, title, description, time }) {
  return <div className="section-heading"><span className="section-number">{number}</span><div><div className="title-row"><h2>{title}</h2><span>{time}</span></div><p>{description}</p></div></div>
}

function QuizShell({ progress, label, question, children }) {
  return <div className="quiz-shell"><div className="quiz-meta"><span>{label}</span><span>{progress}</span></div><h3>{question}</h3>{children}</div>
}

function Feedback({ correct, answer, onNext, final }) {
  return <div className={`feedback ${correct ? 'success' : 'error'}`}><div><strong>{correct ? 'Правильно!' : 'Пока нет'}</strong><span>{correct ? 'Отлично, слово запомнилось.' : `Правильный ответ: ${answer}`}</span></div><button onClick={onNext}>{final ? 'Посмотреть результат' : 'Следующий вопрос'}</button></div>
}

function ResultCard({ score, total, onRestart }) {
  return <div className="result-card"><span>Квиз завершён</span><strong>{score} / {total}</strong><p>{score >= total * .75 ? 'Хороший результат! Можно переходить к Grammar.' : 'Повторите карточки и попробуйте ещё раз.'}</p><button className="action-button yellow" onClick={onRestart}>Пройти ещё раз</button></div>
}

function LessonPage({ lesson, onBack }) {
  const [activeTab, setActiveTab] = useState('vocabulary')
  const [completed, setCompleted] = useState([])
  const activeIndex = tabs.findIndex(([id]) => id === activeTab)
  const toggleComplete = () => setCompleted((items) => items.includes(activeTab) ? items.filter((item) => item !== activeTab) : [...items, activeTab])

  return (
    <main className={`course-page lesson-theme theme-${lesson.id}`}>
      <header className="lesson-hero">
        <div className="lesson-top-links"><button className="back-link" onClick={onBack}>← Все уроки</button><BoardsLink /></div>
        <div className="lesson-kicker">Elementary · Урок {lesson.id} из 8 · 35–45 минут</div>
        <h1>{lesson.title}</h1><p>{lesson.result}</p>
        <div className="lesson-progress"><div><span style={{ width: `${completed.length / tabs.length * 100}%` }} /></div><strong>{completed.length} / {tabs.length} разделов</strong></div>
      </header>
      <nav className="lesson-tabs" aria-label="Разделы урока">
        {tabs.map(([id, label, time]) => <button className={activeTab === id ? 'active' : ''} onClick={() => setActiveTab(id)} key={id}><span>{completed.includes(id) ? '✓' : String(tabs.findIndex(([tabId]) => tabId === id) + 1).padStart(2, '0')}</span><b>{label}</b><small>{time}</small></button>)}
      </nav>
      <div className="lesson-content">
        {activeTab === 'vocabulary' && <Vocabulary key={`${lesson.id}-vocab`} lesson={lesson} />}
        {activeTab === 'grammar' && <Grammar key={`${lesson.id}-grammar`} lesson={lesson} />}
        {activeTab === 'reading' && <Reading key={`${lesson.id}-reading`} lesson={lesson} />}
        {activeTab === 'speaking' && <Speaking key={`${lesson.id}-speaking`} lesson={lesson} />}
        {activeTab === 'writing' && <Writing key={`${lesson.id}-writing`} lesson={lesson} />}
        <footer className="section-footer">
          <button className={completed.includes(activeTab) ? 'completed' : ''} onClick={toggleComplete}>{completed.includes(activeTab) ? '✓ Раздел выполнен' : 'Отметить раздел выполненным'}</button>
          {activeIndex < tabs.length - 1 && <button onClick={() => setActiveTab(tabs[activeIndex + 1][0])}>Следующий раздел →</button>}
        </footer>
      </div>
    </main>
  )
}

export default function EnhancedCourseApp() {
  const [selectedLesson, setSelectedLesson] = useState(null)
  if (selectedLesson) return <LessonPage lesson={selectedLesson} onBack={() => setSelectedLesson(null)} />

  return (
    <main className="course-page home-page">
      <header className="course-hero">
        <div className="hero-cloud pink-cloud" /><div className="hero-cloud blue-cloud" /><div className="hero-cloud green-cloud" />
        <span className="brand-label">Школа Maricurplu</span>
        <h1>Elementary</h1>
        <p>Полноценные уроки английского с теорией, тренажёрами и практикой всех навыков.</p>
        <div className="course-facts"><span>8 уроков</span><span>35–45 минут каждый</span><span>Elementary → Pre-Intermediate</span></div>
        <BoardsLink />
      </header>
      <section className="lessons-section">
        <div className="list-heading"><div><span>Программа курса</span><h2>Выберите урок</h2></div><p>В каждом уроке: слова, грамматика, чтение, устная практика, письмо и автоматические тесты.</p></div>
        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <button className={`lesson-card lesson-${lesson.id}`} key={lesson.id} onClick={() => setSelectedLesson(lesson)}>
              <span className="lesson-index">{String(lesson.id).padStart(2, '0')}</span>
              <span className="lesson-card-copy"><strong>{lesson.title}</strong><small>{lesson.result}</small><em>5 разделов · 35–45 мин</em></span>
              <span className="open-icon">→</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}
