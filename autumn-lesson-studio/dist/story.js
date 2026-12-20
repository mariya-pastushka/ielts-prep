'use strict';

const storyNav = [
  'Начало', 'Слова: порядок', 'Слова: в дороге', 'Past Simple и Continuous',
  'Past Perfect и связки', 'Тест по грамматике', 'Практика истории', 'Читаем',
  'Задания Reading', 'Аудио: порядок событий', 'Видео BBC', 'Speaking Part 1',
  'Speaking Parts 2–3', 'Как писать эссе', 'Эссе с разбором', 'Writing Task 2',
  'Writing Task 1', 'Итог урока'
];

const storyNote = text => `<div class="event-note">${text}</div>`;
const storyHeading = (label, title) => `<div class="fashion-kicker">${label}</div><h2>${title}</h2>`;
const storyTimer = (label, seconds) => `<div class="fashion-timers"><div data-fashion-clock data-seconds="${seconds}"><span class="detail-label">${label}</span><output>${seconds / 60}:00</output><button type="button" class="small-btn" data-start-timer>Start</button><button type="button" class="small-btn" data-reset-timer>Reset</button></div></div>`;
const storySource = (slug, label) => `<a href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-${slug}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const storyPassage = `<div class="event-reading">${storyReading.map(([letter, paragraph]) => `<p><b>${letter}</b><br>${paragraph}</p>`).join('')}</div>`;
const storyEssayPrompt = 'Some people believe that travel stories should focus only on positive experiences. To what extent do you agree or disagree?';
const storyEssayLength = storyEssay.map(([, paragraph]) => paragraph).join(' ').split(/\s+/).length;

const storyTimeline = [
  ['Which sequence matches Ben’s story?', ['He went to the café → missed his first train → saw his cousin.','He saw his cousin → missed his first train → waited in the café.','He missed his first train → saw his cousin → went to the café.'], 1, 'Вначале Ben поехал к двоюродному брату или сестре. Вечером он опоздал на поезд 6:15, а затем ждал в кафе.'],
  ['When did Ben realise that the notebook was missing?', ['While he was waiting in the café','When he was already on the next train','After he arrived home'], 1, 'Он уже сидел в поезде и искал наушники, когда понял, что оставил блокнот.'],
  ['What happened before the manager emailed Ben?', ['A cleaner found the notebook.','Ben collected the notebook.','Ben gave his presentation.'], 0, 'Уборщик нашёл блокнот вечером. Письмо пришло следующим утром, до получения блокнота и презентации.'],
  ['How did the story end?', ['Ben found his notebook but missed the presentation.','Ben bought a new notebook and wrote new notes.','Ben collected the notebook and gave his presentation.'], 2, 'В одиннадцать он забрал блокнот, а после обеда выступил с презентацией.']
];

const storyGrammarQuiz = [
  ['I ___ for my ticket when the train pulled away.', ['looked', 'was looking', 'had looked'], 1, 'Поиск билета шёл в момент, когда поезд тронулся. Фон — was looking, событие — pulled away.'],
  ['First I checked the address. Then I ___ the station.', ['left', 'was leaving', 'had left'], 0, 'First и then уже показывают порядок. Два законченных действия — checked и left.'],
  ['By the time I reached the office, the meeting had already started. What happened first?', ['I reached the office.', 'The meeting started.', 'They happened at the same time.'], 1, 'Had started отмечает событие, которое произошло раньше reached.'],
  ['Which question asks about the background action?', ['What did you do next?', 'What were you doing when the train left?', 'What had you done before you left?'], 1, 'Were you doing спрашивает, что было в процессе в момент отправления поезда.'],
  ['We didn’t ___ the announcement.', ['heard', 'hearing', 'hear'], 2, 'После didn’t — начальная форма hear.'],
  ['The phone was ringing. I picked it up. Which action gives the background?', ['The phone was ringing.', 'I picked it up.', 'Both events happened earlier than the story.'], 0, 'Was ringing показывает процесс. Picked it up — следующее завершённое действие.'],
  ['She realised she ___ her ticket at home. Use the form that explicitly marks the earlier action.', ['was leaving', 'leaves', 'had left'], 2, 'Сначала она оставила билет, потом это поняла. Had + left делает время первого события явным.'],
  ['Which connector presents a change from an initial feeling?', ['At first', 'At the end of', 'After that'], 0, 'At first задаёт начальное состояние. Например: At first I felt worried, but later I relaxed.'],
  ['We bought our tickets online before we left home. Is Past Perfect necessary here?', ['Yes, both verbs need had.', 'No. Before already makes the order clear.', 'Yes, only left needs had.'], 1, 'Before уже связывает события во времени. Bought и left достаточно.'],
  ['Which sentence gives the result of a difficult journey?', ['At the end of the street, turn left.', 'At first, we waited at the stop.', 'In the end, we got home safely.'], 2, 'In the end значит «в итоге». At the end of относится к концу места или периода.']
];

const storyGrammarGaps = [
  ['While we ___ (wait) for the bus, it started raining.', ['were waiting'], 'We were waiting when it started raining.', 'We + were + waiting показывает фон.'],
  ['First Sara ___ (check) the address. Then she phoned the café.', ['checked'], 'Sara checked the address.', 'Законченный шаг в последовательности.'],
  ['I was tired because I ___ (miss) two buses before I finally got home. Use Past Perfect.', ['had missed'], 'I had missed two buses.', 'Два опоздания случились раньше момента, когда я добралась домой.'],
  ['Did you ___ (find) your ticket?', ['find'], 'Did you find your ticket?', 'Уже есть did, поэтому нужна начальная форма.'],
  ['When I opened my bag, I ___ (realise) there was no notebook inside.', ['realised', 'realized'], 'I realised there was no notebook inside.', 'Открыла сумку, затем поняла. Past Simple двигает историю.'],
  ['By the time he arrived, we ___ (leave) the café. Use Past Perfect.', ['had left'], 'We had left the café before he arrived.', 'Leave → left → left. С had нужен past participle.'],
  ['Complete the result: In the ___, we got home safely.', ['end'], 'In the end, we got home safely.', 'In the end вводит результат после нескольких событий.']
];

const storyReadingQuiz = [
  ['The project started after staff found a box of photographs.', ['TRUE','FALSE','NOT GIVEN'], 0, 'A: идея пришла из коробки старых снимков.'],
  ['The team included only stories about long journeys.', ['TRUE','FALSE','NOT GIVEN'], 1, 'B: команда сохранила записи об обычных поездках.'],
  ['The first exhibition arranged memories by location.', ['TRUE','FALSE','NOT GIVEN'], 1, 'C: сначала записи шли по датам. Карта появилась после пробного посещения.'],
  ['Visitors could also read the recordings.', ['TRUE','FALSE','NOT GIVEN'], 0, 'C: у каждой записи был письменный вариант.'],
  ['The pupils spent longer writing than in earlier projects.', ['TRUE','FALSE','NOT GIVEN'], 2, 'D: школа не измеряла это. По тексту нельзя определить, выросло время или сократилось.'],
  ['The library kept an exhibition after the original event ended.', ['TRUE','FALSE','NOT GIVEN'], 0, 'E: осталась уменьшенная версия выставки.']
];

const storyVideoQuiz = [
  ['What does Georgie do before taking the underground?', ['She takes a bus.', 'She walks to the station.', 'She drives to work.'], 1, 'Сначала она идёт до станции пешком. Автобус до метро нужен Neil.'],
  ['Which order describes Georgie’s journey after she reaches the station?', ['She takes one train, changes trains, then walks to work.', 'She walks to work, then takes two trains.', 'She takes one train and finishes the journey by bus.'], 0, 'Она садится в первый поезд, пересаживается на второй, а затем идёт до офиса.'],
  ['Why does Neil usually get a seat on the Tube?', ['He travels only at night.', 'He takes a special train.', 'He gets on at the first stop.'], 2, 'Neil садится на начальной станции, пока поезд ещё не переполнен.'],
  ['Who was with Neil on his long train journey?', ['Some friends', 'His colleagues from the office', 'He was alone'], 0, 'Он вспоминает поездку с друзьями.'],
  ['What made the long journey interesting to him?', ['He drove the train.', 'He saw the scenery change through the window.', 'The train arrived in a few minutes.'], 1, 'Neil описывает, как менялся пейзаж за окном. Поездка длилась около трёх дней.']
];

function storyPhoto() {
  return `<figure class="look-photo story-photo"><img src="${storyPhotoUrl}" alt="Освещённые железнодорожные платформы в дождь" loading="lazy" draggable="false"><figcaption>Дождливый вечер на станции <a href="https://www.pexels.com/photo/platforms-on-railway-station-in-rain-19943212/" target="_blank" rel="noopener noreferrer">Фото Pexels</a></figcaption></figure>`;
}

function storyPlayer(track) {
  return `<div class="ch-audio">
    <audio controls preload="metadata" src="audio/story/${track.id}.mp3" aria-label="${track.title}" data-transcript-on-end></audio>
    <label class="ch-speed">Скорость <input type="range" min="0.7" max="1.3" step="0.05" value="1" data-child-speed="${track.id}" aria-label="Скорость аудио The blue notebook"><output>1.00×</output></label>
    <p class="event-source">Авторский диалог озвучен двумя британскими нейроголосами. <a href="audio/story/${track.id}.mp3" target="_blank" rel="noopener noreferrer">Открыть MP3 отдельно</a></p>
    <button class="small-btn" data-child-transcript="${track.id}" aria-expanded="false" aria-controls="transcript-${track.id}" disabled>Транскрипция после прослушивания или проверки</button>
    <div id="transcript-${track.id}" class="ch-transcript" lang="en" hidden>
      ${track.parts.map(({voice,text}) => `<p><b>${voice === 0 ? 'Lost property' : 'Ben'}</b> · ${text}</p>`).join('')}
    </div>
  </div>`;
}

const storyPanels = [
  `${storyHeading('LESSON 10 · IELTS FOUNDATION · A2+ → B1','A story<br><em>worth telling.</em>')}
   <p class="lead">История, которую хочется рассказать</p>${storyPhoto()}
   <p>Иногда для хорошей истории достаточно обычной поездки, одной неожиданности и понятного финала. Здесь ты научишься слышать, <b>что было сначала</b>, <b>что изменило планы</b> и <b>чем всё закончилось</b>.</p>
   <div class="event-brief"><p><b>Грамматика</b> · Past Simple, Past Continuous и Past Perfect в контексте рассказа.</p><p><b>Vocabulary</b> · 30 сочетаний для описания событий, дороги и эмоций.</p><p><b>Итог</b> · восстановить порядок событий в аудио, затем рассказать свою историю за 1–2 минуты с ясным началом и концом.</p></div>
   <p>На двух занятиях начни со слов, грамматики и Reading, затем перейди к Listening и Speaking. Writing лучше выделить в отдельное занятие.</p>
   <div class="fashion-index"><button data-jump="story-1">Словарь</button><button data-jump="story-3">Грамматика</button><button data-jump="story-7">Reading</button><button data-jump="story-9">Listening</button><button data-jump="story-12">Speaking</button><button data-jump="story-13">Writing</button></div>
   <p class="event-source">Задания по ${'<a href="https://ielts.org/take-a-test/test-types/ielts-academic-test" target="_blank" rel="noopener noreferrer">формату IELTS Academic</a>'} адаптированы для Pre-Intermediate. Используй верхнее меню, чтобы перейти к зоне. Ответы и заметки живут до обновления страницы.</p>`,

  `${storyHeading('VOCABULARY · SEQUENCE & FEELINGS','Put events<br><em>in order.</em>')}${tripWords(storyWords[0])}
   ${storyNote('<b>First</b> — первый шаг. <b>At first</b> — начальная ситуация, которая часто меняется. <b>In the end</b> — результат, а <b>at the end of</b> — конец чего-то конкретного: at the end of the film.')}
   ${fashionQuiz([
     ['___ I was worried, but later I felt calmer.', ['At first','At the end of','Meanwhile of'],0,'At first задаёт начальное чувство и готовит противопоставление.'],
     ['We checked the timetable. ___, we bought our tickets.', ['After that','By the time of','At first but'],0,'After that связывает два последовательных действия.'],
     ['___ the journey, we thanked the driver.', ['In the end','At the end of','At first'],1,'Нужен конец конкретного периода: at the end of the journey.'],
     ['I found my keys in my pocket. I felt ___.', ['relieved','relief','relieving'],0,'Feel relieved — испытать облегчение. Relief — существительное.'],
     ['___, a friend offered us a lift, so we got home safely.', ['Unfortunately','Luckily','By the time'],1,'Luckily выражает положительную неожиданность.']
   ],'story-v-sequence')}`,

  `${storyHeading('VOCABULARY · A JOURNEY GOES WRONG','What happened<br><em>on the way?</em>')}${tripWords(storyWords[1])}
   ${fashionQuiz([
     ['I left my jacket on the train. I ___.',['left it behind','handed it in','got it off'],0,'Leave behind — забыть или оставить вещь. Hand in — сдать кому-то.'],
     ['We ___ two stops too early and had to walk.',['got off','set off the bus','missed'],0,'Get off — выйти из автобуса или поезда.'],
     ['I needed to call, but my battery was ___.',['flat','safely','missed'],0,'A flat battery — разряженный аккумулятор.'],
     ['We planned to go to the beach but ___ at a café.',['ended up','got off it','turned out that'],0,'End up + место — в итоге оказаться где-то.']
   ],'story-v-travel')}
   <h3>Проверь себя без списка</h3><p>Скажи по-английски: «повернули не туда», «забыли сумку», «спросили дорогу», «испытали облегчение» и «благополучно добрались домой». Соедини эти фразы в четыре предложения.</p>`,

  `${storyHeading('GRAMMAR · MAIN EVENTS AND BACKGROUND','The action<br><em>and the background.</em>')}
   <div class="ch-before-after"><div><b>Фон · Past Continuous</b><p>I was looking for my ticket.</p></div><div><b>Событие · Past Simple</b><p>The train pulled away.</p></div></div>
   ${tripRule('Past Simple для завершённых событий','В истории эта форма отвечает на «что произошло дальше?». С несколькими шагами Past Simple двигает рассказ вперёд.','subject + verb-ed / irregular past form','First we <b>left</b> home. Then we <b>caught</b> the bus. After that, we <b>walked</b> to the station.')} 
   ${tripRule('Отрицание и вопрос в Past Simple','Для обычных глаголов используем did. После него глагол возвращается в начальную форму. С be работают was и were.','didn’t + base verb · Did + subject + base verb?','I <b>didn’t hear</b> the announcement. <b>Did</b> you <b>hear</b> it? <b>Were</b> you at the station?')}
   ${tripRule('Past Continuous для действия в процессе','Эта форма показывает, что уже происходило в определённый момент. Точная длительность может быть неизвестна. Выбирай её, когда важен процесс, а не количество минут.','I / he / she / it was + -ing · you / we / they were + -ing','It <b>was raining</b> as we arrived. We <b>were waiting</b> when the announcement started. I <b>wasn’t listening</b>. What <b>were</b> you <b>doing</b>?')}
   ${tripRule('When и while связывают события','While часто вводит процесс. When может вводить и событие, и фоновый процесс — выбирай форму по смыслу. В первой части предложения после такой вводной части обычно ставится запятая.','While we were waiting, the train arrived.','<b>When</b> we left the café, it <b>was raining</b>. Сравни: When we left the café, it <b>started</b> to rain. В первом случае дождь уже шёл; во втором начался в этот момент.')}
   ${storyNote('<b>Быстрая проверка:</b> в <i>I heard a noise while I was waiting</i> форма heard сообщает о событии, а was waiting — о том, что шло в этот момент. Heard — неправильная форма hear. Для действий вроде know и want в таком рассказе обычно подходит Past Simple.')}`,

  `${storyHeading('GRAMMAR · EARLIER EVENTS','Before<br><em>that moment.</em>')}
   ${tripRule('Past Perfect показывает более раннее прошлое','Сравниваем два момента в прошлом. Past Perfect указывает на событие, которое уже произошло к более позднему моменту. Начни с одного ясного примера.','had + past participle · had left / had taken / had forgotten','When I got to the station, the train <b>had already left</b>. Сначала поезд ушёл, потом я пришла. Сравни: When I got to the station, the train <b>left</b>. Вторая версия помещает отправление в момент прихода или вскоре после него.')}
   ${tripRule('Как строятся отрицание и вопрос','Had одинаково для всех лиц. В отрицании добавляем not. В вопросе переносим had перед подлежащим. Используем третью форму глагола.','hadn’t + participle · Had + subject + participle?','I <b>hadn’t saved</b> the address before my phone died. <b>Had</b> you <b>saved</b> it? Go → went → <b>gone</b>; forget → forgot → <b>forgotten</b>.')}
   ${tripRule('Когда Past Simple достаточно','Если порядок уже понятен из before, after, first или then, часто достаточно Past Simple. Past Perfect полезен для возврата к более раннему событию после того, как рассказ уже дошёл до более позднего момента.','First I booked the ticket, then I packed my bag.','I realised I <b>had left</b> my bag at home. Сначала оставила сумку, затем поняла это. Но: We <b>booked</b> the tickets before we <b>left</b> home.')}
   ${tripRule('Used to вспоминает привычку','Конструкция из урока 9 подходит для старой привычки или состояния. Для одного случая используем Past Simple.','used to + base verb','I <b>used to take</b> the train every Friday. One Friday, I <b>missed</b> it. Первая фраза задаёт привычку, вторая — конкретный случай.')}
   <div class="story-steps"><p><b>1 · Setting</b> · I was travelling home.</p><p><b>2 · Problem</b> · I missed the train.</p><p><b>3 · Action</b> · Then I asked for help.</p><p><b>4 · Result</b> · In the end, I got home safely.</p></div>
   ${storyNote('Дополнительный шаг между 2 и 3: <i>I realised I had also left my ticket in the café.</i> Вставь его, только если эта деталь помогает понять, что случилось.')}`,

  `${storyHeading('GRAMMAR CHECK','Choose a tense<br><em>by its meaning.</em>')}<p>После проверки объясни, что обозначает каждый выбранный глагол: фон, событие или действие, которое произошло раньше.</p>${fashionQuiz(storyGrammarQuiz,'story-grammar')}`,

  `${storyHeading('GRAMMAR WORKSHOP','From sentences<br><em>to a story.</em>')}<p>Введи пропущенную форму. Если в условии указано Past Perfect, потренируй именно её.</p>${chInput(storyGrammarGaps,'story-gaps')}
   <h3>Собери историю из заметок</h3><p>Sunday evening · going home · bus cancelled · phone battery flat · café worker called a taxi · home safely. Напиши 5–7 предложений. Добавь <i>at first</i>, <i>luckily</i>, <i>after that</i> и <i>in the end</i>.</p>
   ${eventDraft('story-grammar-draft','Short story draft',50)}
   ${eventDetails('Возможный рассказ','<p>I was going home on Sunday evening when I found out that my bus had been cancelled. At first I wanted to call my sister, but my phone battery was flat. Luckily, someone in a café called a taxi for me. After that, I felt calmer. In the end, I got home safely and thanked the café worker the next day.</p><p>Was going — фон. Found out — событие. Had been cancelled показывает более раннюю отмену. Можно упростить: I found out that there was no bus.</p>')}`,

  `${storyHeading('IELTS READING · PRACTICE AT A2+ / B1','The journey<br><em>home.</em>')}<p>Просмотри текст за минуту. Почему авторы выставки изменили свой первоначальный план? Затем найди ключевые слова <i>photographs, date, map, writing project</i>.</p>${storyPassage}
   <p class="event-source">Trial visit · пробное посещение. Familiar · знакомый. Resident · житель. Recording · аудиозапись.</p><button class="small-btn wine-btn" data-jump="story-8">Открыть задания Reading</button>`,

  `${storyHeading('IELTS READING · EVIDENCE','Find the line.<br><em>Explain the answer.</em>')}<p><b>TRUE</b> — текст подтверждает. <b>FALSE</b> — в тексте сказано обратное. <b>NOT GIVEN</b> — нужного факта не хватает. Пример: если текст говорит «на карте были номера», вывод «номера были зелёными» — NOT GIVEN.</p>
   ${eventDetails('Открыть текст рядом с заданиями',storyPassage)}${fashionQuiz(storyReadingQuiz,'story-reading-tf')}
   <h3>Find the paragraph</h3>${fashionQuiz([
     ['An example of two people getting to know each other',['A','B','D'],1,'B: женщина пошла домой с соседом, с которым раньше не разговаривала.'],
     ['Feedback that led to a new way to display the stories',['A','C','E'],1,'C: посетителям было трудно представить места, поэтому появилась карта.'],
     ['A new routine for collecting memories after the exhibition',['B','D','E'],2,'E: библиотека приглашает поделиться новой историей каждый месяц.']
   ],'story-reading-matching')}
   <h3>Complete the notes</h3><p>Write <b>ONE WORD ONLY</b> from the text.</p>${chInput([
     ['Staff found old ___ without dates or names on most of them.',['photographs'],'The idea came from a box of old photographs.','A: в коробке были фотографии.'],
     ['Each place on the map had a ___.',['number'],'It marked each place with a number','C: места обозначили номерами.'],
     ['The pupils’ story plan ended with the ___.',['result'],'the setting, the problem, the action and the result','D: четвёртый элемент — результат.']
   ],'story-reading-gaps')}`, 

  `${storyHeading('IELTS LISTENING · PART 1 PRACTICE','The blue<br><em>notebook.</em>')}<p>Ben звонит в бюро находок. Сначала поймай ход истории: зачем он приехал, что потерял, кто нашёл вещь и что произошло в конце.</p>
   ${storyPlayer(storyAudio[0])}
   <h3>1 · Восстанови порядок событий</h3><p>Для первого прослушивания выпиши 4–5 ключевых слов и проверь последовательность. Это разминка перед заданиями IELTS.</p>${fashionQuiz(storyTimeline,'story-listen-order')}
   <h3>2 · Complete the incident notes</h3><p>Для тренировки в формате IELTS сначала просмотри пропуски, затем включи запись один раз на скорости 1×. Напиши <b>ONE WORD AND/OR A NUMBER</b> на ответ. Время записывай цифрами, например 6:30. В реальном IELTS записи звучат один раз.</p>${chInput(storyAudio[0].notes,'story-listen-notes')}
   ${storyNote('После проверки открой транскрипцию. Найди, чем отличаются первоначальный поезд и фактический, первая и окончательная платформы, человек, который нашёл блокнот, и человек, который написал письмо. Перескажи историю Ben пятью фразами.')}
   <p class="event-source">${storySource('listening','Официальный формат IELTS Listening')}</p>`,

  `${storyHeading('EVERYDAY LISTENING · BBC REAL EASY ENGLISH','A journey<br><em>in their own words.</em>')}<p>Neil и Georgie описывают дорогу на работу и вспоминают поездки. Сначала послушай, как Georgie соединяет шаги маршрута. Во второй половине разговора обрати внимание на короткую историю Neil о долгой поездке на поезде.</p>
   <div class="video-wrap fashion-video ch-video"><button class="video-placeholder" data-fashion-video data-video-id="${storyVideoId}" data-video-title="BBC Learning English — Talking about public transport"><span class="play-circle">▶</span><strong>Talking about public transport</strong><small>BBC LEARNING ENGLISH</small></button></div>
   <div class="event-linkbox"><a href="${storyVideoUrl}" target="_blank" rel="noopener noreferrer">Открыть на YouTube</a><button class="small-btn wine-btn" data-child-copy>Скопировать ссылку</button><label for="story-video-url">Ссылка для ученицы</label><input id="story-video-url" value="${storyVideoUrl}" readonly><output data-child-copy-status aria-live="polite"></output></div>
   <p><b>Перед просмотром:</b> commute — дорога на работу, change trains — пересесть, packed — переполненный. <b>После первого просмотра:</b> нарисуй схему маршрута Georgie. <b>После второго:</b> ответь на вопросы по разговору.</p>${fashionQuiz(storyVideoQuiz,'story-bbc-quiz')}
   <p>Перескажи один маршрут со словами <i>first</i>, <i>then</i>, <i>after that</i>. Затем расскажи, с кем ехал Neil и что ему запомнилось.</p><p class="event-source"><a href="https://downloads.bbc.co.uk/learningenglish/realeasyenglish/RealEasyEnglish_public_transport__transcript.pdf" target="_blank" rel="noopener noreferrer">Транскрипция BBC</a></p>`,

  `${storyHeading('IELTS SPEAKING · PART 1','Short answers<br><em>with a detail.</em>')}<p>В коротком разговоре ответь сразу, затем добавь одну причину или пример. Обычно достаточно двух-трёх связанных предложений.</p>
   ${storyNote('<b>Do you like travelling by train?</b><br>Yes, especially on short trips. I can look out of the window and read. Last month I took a train to visit a friend, and the journey was much more relaxing than driving.')}
   <h3>Потренируйтесь парами</h3><p>What kind of trips do you enjoy?<br>Do you usually plan your journeys?<br>When did you last use public transport?<br>Have you ever got lost in a new place?</p>
   <p>Партнёр задаёт один естественный вопрос по ответу: <i>Where were you going?</i> или <i>What happened next?</i> Меняйтесь ролями.</p>${eventChecks(['Я ответила на вопрос сразу','Я добавила одну конкретную деталь','Я задала вопрос по ответу собеседника'])}`,

  `${storyHeading('IELTS SPEAKING · PARTS 2 & 3','Tell it<br><em>from start to finish.</em>')}
   <div class="event-cue"><b>Describe a journey that did not go as planned.</b><p>You should say<br>where and when you were travelling<br>what went wrong<br>what you did next<br>and explain how you felt in the end.</p></div>
   <p>Подготовься 1 минуту. Говори 1–2 минуты. Запиши 4 опорных слова: <b>setting → problem → action → result</b>. К каждой опоре добавь одну деталь. Можно выбрать небольшое событие из своей жизни.</p>${fashionTimers}
   <label class="fashion-text-label" for="story-speaking-notes">Заметки для устного ответа</label><textarea id="story-speaking-notes" class="writing-box" placeholder="Place · problem · next step · feeling"></textarea>
   ${eventDetails('Один возможный ответ','<p>Last autumn I was travelling home after a friend’s birthday. It was quite late, and it was raining heavily. First, I walked to the bus stop near her house. Unfortunately, I had read the weekday timetable, and it was Sunday. The last bus had already left. At first I felt a bit lost because my phone battery was low. Luckily, a woman at the stop was going in the same direction. She showed me a taxi rank near the station. After that, I sent a quick message to my family and took a taxi. In the end, I got home safely and felt relieved. I still remember the kindness of the woman at the bus stop. Now I always check the day on the timetable before I leave.</p>')}
   <h3>Part 3 · от истории к общему вопросу</h3><p>Why do people enjoy telling stories about difficult journeys?<br>What can a city do to help visitors when their plans change?<br>How has technology changed the way people prepare for trips?</p>
   <p><b>Opinion → reason → example.</b> <i>I think signs are still important because a phone can run out of power. For example, a simple map at a station helps people find a bus without using the internet.</i></p>
   ${eventChecks(['В начале ясно, где и когда это было','События идут в понятном порядке','В финале есть результат и чувство','Я использовала связки и не читала готовый текст'])}<p class="event-source">${storySource('speaking','Официальный формат IELTS Speaking')}</p>`,

  `${storyHeading('IELTS ACADEMIC WRITING · TASK 2','From a question<br><em>to an argument.</em>')}
   <div class="event-cue"><b>${storyEssayPrompt}</b></div>
   ${tripRule('1 · Определи, что именно спрашивают','Тема — рассказы о поездках. Утверждение — стоит рассказывать только о положительном. Ответь, согласна ли ты и в какой степени. Можно ввести ограничение, сохраняя ясную позицию.','topic → claim → position','I disagree because difficult moments can make a story interesting and help other travellers.')} 
   ${tripRule('2 · Выбери две разные причины','Один основной абзац развивает одну мысль. Первая причина может объяснять, что делает рассказ интересным. Вторая — какую пользу он принесёт читателю.','Body 1: an interesting story · Body 2: useful advice','Пропущенный автобус создаёт вопрос «как героиня добралась домой?». Урок на будущее — проверять время последнего рейса. Эти идеи можно развить отдельно.')}
   ${tripRule('3 · Развивай, а не перечисляй','Сначала заяви мысль. Затем объясни, почему она верна. Дай конкретный пример и свяжи его с тезисом.','point → explanation → example → link','Travel stories can help people prepare. A story about a missed connection shows what can happen when a timetable changes. For example, travellers may decide to check the final departure time in advance.')}
   ${tripRule('4 · Выбери время по задаче предложения','Общий аргумент обычно в Present Simple. В конкретной прошлой истории можно сочетать фон и последовательность. Past Perfect пригодится, если нужно вернуться к более раннему событию.','People learn from stories. · I was waiting when the bus left.','I lost my way because I <b>had saved</b> the wrong address. Достаточно одной короткой прошлой истории, если она доказывает мысль.')}
   ${tripRule('5 · Закрой вопрос в выводе','Перефразируй свою позицию и собери две причины. Новый пример лучше оставить в основном абзаце.','In conclusion, … because …','In conclusion, honest stories about travel can entertain readers and help them prepare for their own trips.')}
   <p><b>Четыре критерия:</b> Task Response — ясный ответ с аргументами. Coherence and Cohesion — понятный порядок и связь идей. Lexical Resource — точные слова по теме. Grammatical Range and Accuracy — разнообразные понятные конструкции.</p>
   <p class="event-source">Task 2 — минимум 250 слов, на него обычно отводят около 40 минут из 60. ${storySource('writing','Требования IELTS Academic Writing')}</p>`,

  `${storyHeading('WRITING · COMPLETE MODEL','An essay<br><em>you can follow.</em>')}<p>${storyEssayPrompt}</p><p>Прочитай образец на ${storyEssayLength} слов. В каждом абзаце найди его главную мысль, затем открой комментарий.</p>
   ${storyEssay.map(([label, paragraph, explanation]) => `<section class="ch-model"><h3>${label}</h3><p lang="en">${paragraph}</p>${eventDetails('Открыть разбор абзаца',`<p>${explanation}</p>`)}</section>`).join('')}
   ${fashionQuiz([
     ['Which sentence states the writer’s position directly?',['I disagree with this view.','She got home safely.','The last bus had left.'],0,'I disagree отвечает на вопрос напрямую. Остальные фразы — детали примеров.'],
     ['Why does the first main paragraph include a missed bus?',['To list all means of transport','To show how a difficulty can make a story memorable','To explain how to buy a ticket'],1,'Проблема и помощь незнакомца придают истории развитие и смысл.'],
     ['What new idea is developed in the second main paragraph?',['Bad experiences can help readers prepare.','All journeys should take place by train.','A stranger is always helpful.'],0,'Второй аргумент — практическая польза читателю.'],
     ['What does the conclusion do?',['Introduces a third reason','Repeats the example in full','Restates the view and the two main benefits'],2,'Вывод возвращает к позиции и кратко связывает интерес и пользу.']
   ],'story-essay-check')}`,

  `${storyHeading('WRITING · YOUR TASK 2','Make a point.<br><em>Give a reason.</em>')}
   <h3>Сначала один абзац</h3><p>Развей мысль <i>Learning to deal with small travel problems can make people more confident</i>. Объясни почему, придумай один пример и свяжи его с тезисом. Ориентир 70–100 слов.</p>${eventDraft('story-body-draft','Тренировочный абзац',70)}
   ${eventDetails('Возможное развитие мысли','<p>Small travel problems can help people become more confident. If a bus is cancelled, travellers need to find information and choose another route. They may have to speak to someone they do not know. For example, when I missed a bus in a new town, I asked a shop worker for directions and found another stop. The next time I travelled alone, I knew I could ask for help and make a plan.</p>')}
   <h3>Полное задание · минимум 250 слов</h3><div class="event-cue"><b>Young people can learn useful skills by taking short trips without their families.</b><p>To what extent do you agree or disagree? Give reasons for your answer and include relevant examples from your own knowledge or experience.</p></div>
   <p>В плане запиши позицию, две причины и один пример. Оставь время на вычитку. Используй конструкции из урока там, где прошлый пример поддерживает твой аргумент.</p>${storyTimer('TASK 2 · MINUTES',2400)}${eventDraft('story-essay-draft','Полное эссе',250)}
   ${eventChecks(['Позиция ясна уже во введении','Каждый основной абзац развивает отдельную причину','Пример связан с тезисом','Вывод отвечает на вопрос','Я проверила форму глаголов и связки'])}`,

  `${storyHeading('IELTS ACADEMIC WRITING · TASK 1','From a table<br><em>to an overview.</em>')}
   <div class="event-cue"><b>The table shows the number of enquiries about lost property at a train station in March and August.</b><p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p></div>
   <table class="event-table"><caption>Учебные данные · количество обращений</caption><thead><tr><th scope="col">Item</th><th scope="col">March</th><th scope="col">August</th></tr></thead><tbody><tr><th scope="row">Bags</th><td>24</td><td>36</td></tr><tr><th scope="row">Phones</th><td>14</td><td>22</td></tr><tr><th scope="row">Umbrellas</th><td>18</td><td>10</td></tr><tr><th scope="row">Books and notebooks</th><td>6</td><td>8</td></tr><tr><th scope="row">Total</th><td>62</td><td>76</td></tr></tbody></table>
   <p><b>Introduction</b> · перефразируй тему и единицы. <b>Overview</b> · общий рост, самые частые обращения и исключение. <b>Details</b> · сравни важные цифры, сгруппировав похожие изменения. Таблица показывает обращения. Причины и число возвращённых вещей в ней отсутствуют.</p>
   ${fashionQuiz([
     ['Which overview matches the table?',['All groups rose and phones were highest.','Total enquiries rose, and bags were highest in both months.','The number of returned items fell.'],1,'Увеличилось общее число обращений, а сумки лидировали оба месяца.'],
     ['Which category was the exception to the general increase?',['Umbrellas','Books and notebooks','Phones'],0,'Показатель по зонтикам снизился с 18 до 10.']
   ],'story-report-check')}
   <p>Напиши минимум 150 слов. Поставь таймер на 20 минут. Сначала создай свой обзор, затем сравни его с образцом.</p>${storyTimer('TASK 1 · MINUTES',1200)}${eventDraft('story-report-draft','Твой отчёт',150)}
   ${eventDetails('Открыть образец отчёта',storyTask1Model.split('\n\n').map(p=>`<p lang="en">${p}</p>`).join(''))}`,

  `${storyHeading('LESSON OUTCOME','A clear beginning.<br><em>A clear ending.</em>')}
   <p>Сначала по памяти восстанови историю Ben в четырёх шагах. Затем выбери свою историю и расскажи её за 1–2 минуты. Слушатель записывает по одному слову на каждый шаг и пересказывает события в том же порядке.</p>
   ${fashionQuiz([
     ['Which form explicitly points to an earlier event in the past?',['was leaving','had left','leaves'],1,'Had left обозначает, что уход случился до другого момента в прошлом.'],
     ['What marks the result of the story?',['In the end, I got home safely.','At first, I was worried.','While I was waiting…'],0,'In the end вводит итог.'],
     ['The writer gives no evidence either way. What is the IELTS Reading answer?',['TRUE','FALSE','NOT GIVEN'],2,'При отсутствии информации нельзя выбрать ни TRUE, ни FALSE.'],
     ['What makes a personal example useful in Task 2?',['It takes up a full page.','It supports one of the reasons in the essay.','It uses only Past Perfect.'],1,'Пример нужен, чтобы читателю было понятнее, как работает аргумент.']
   ],'story-exit')}
   ${eventChecks(['Я могу восстановить последовательность на слух','Я обозначила место и время','Рассказала, что изменилось и что я сделала','Объяснила, чем всё закончилось и как я себя чувствовала','Уложилась в 1–2 минуты'])}
   <p>Для следующей встречи запиши рассказ на телефон, прослушай его и найди одно место, где полезно уточнить порядок. Скопируй черновики перед обновлением доски.</p>`
];


const storyZones = storyPanels.map((content, index) => ({
  id: `story-${index}`,
  title: storyNav[index],
  x: 100 + (index % 4) * 960,
  y: 100 + Math.floor(index / 4) * 6900,
  cls: `fashion-frame trip-frame event-frame ch-frame story-frame${index === 0 ? ' story-cover' : ''}`,
  content
}));
