'use strict';

const storySlug = '10-a-story-worth-telling-preintermediate';
const storyVideoId = 'Fxi4uYmCrPo';
const storyVideoUrl = `https://www.youtube.com/watch?v=${storyVideoId}`;
const storyPhotoUrl = 'https://images.pexels.com/photos/19943212/pexels-photo-19943212.jpeg?auto=compress&cs=tinysrgb&w=1100';
const storyAudio = [{
  id: 'the-blue-notebook',
  title: 'The blue notebook',
  parts: [
    {voice: 0, text: "Good evening. Railway lost property. How can I help?"},
    {voice: 1, text: "Hi. My name's Ben Reed. I'm calling to tell you that I got my notebook back. I reported it missing yesterday."},
    {voice: 0, text: "Oh, good. Let me update your report. Could you spell your surname, please?"},
    {voice: 1, text: "Of course. R, E, E, D. And the notebook had a dark blue cover. The woman at the desk wrote black on the form, but it looks black only when it's wet."},
    {voice: 0, text: "Thanks. Can you talk me through what happened? Start with your journey into town."},
    {voice: 1, text: "Well, I went to Millford to see my cousin. In the evening I planned to take the six fifteen train home. It was raining when I reached the station. As I was looking for my ticket, the train pulled away. Luckily, there was another one at six forty-five, so at first I wasn't too worried."},
    {voice: 0, text: "Where did you wait for the next train?"},
    {voice: 1, text: "In the station cafe. I'd already taken some photos with my cousin that afternoon, and I wanted to check them. I put the notebook beside my cup. Then I heard an announcement and hurried back to the platform. It was platform three. Earlier, the screen had shown platform two."},
    {voice: 0, text: "When did you notice the notebook was missing?"},
    {voice: 1, text: "On the train. I was looking through my bag for my headphones when I realised I'd left the notebook behind. At first I thought I'd dropped it outside, but then I remembered the table in the cafe."},
    {voice: 0, text: "Did you phone the cafe straight away?"},
    {voice: 1, text: "I tried, but my phone battery was flat. So after getting off the train, I went to the information desk at my home station. A member of staff took my details. I felt worried because the notebook had all my notes for a class presentation. I got home safely, but without the notebook."},
    {voice: 0, text: "And how did you get it back today?"},
    {voice: 1, text: "A cleaner had found it under the cafe table that evening and handed it in. This morning the cafe manager sent me an email. He said I could collect it from reception, next to the station entrance. I went back at eleven. I felt so relieved when I saw it, even though the cover was still a bit wet."},
    {voice: 0, text: "Excellent. I'll close the report. Is everything inside the notebook all right?"},
    {voice: 1, text: "Yes, even the notes. In the end I gave my presentation this afternoon. It went better than I expected. Next time, I'll check the table before I leave!"}
  ],
  notes: [
    ['Surname: ___', ['reed'], 'R, E, E, D.', 'Reed. Имя Ben уже известно; спрашивают написание фамилии.'],
    ['Notebook cover colour: ___', ['blue'], 'the notebook had a dark blue cover', 'Blue. Black — ошибочная запись на бланке; в поле нужен один цвет.'],
    ['Train Ben actually took: ___ p.m.', ['6:45', '6.45'], 'another one at six forty-five', '6:45. 6:15 — поезд, на который он опоздал.'],
    ['Place Ben waited: the station ___', ['cafe', 'café'], 'In the station cafe.', 'Café. На платформу он вышел позже.'],
    ['Final platform number: ___', ['3', 'three'], 'It was platform three.', '3. На табло раньше стояла цифра 2.'],
    ['What he was looking for in his bag: ___', ['headphones'], 'looking through my bag for my headphones', 'Headphones. Он заметил пропажу блокнота, пока искал наушники.'],
    ['Where he reported the loss: the information ___', ['desk'], 'I went to the information desk', 'Desk. Он не дозвонился в кафе и обратился к сотруднику на своей станции.'],
    ['Person who found it: a ___', ['cleaner'], 'A cleaner had found it', 'Cleaner. Менеджер написал письмо, но нашёл блокнот уборщик.'],
    ['Collection point: ___', ['reception'], 'collect it from reception', 'Reception. Вход указан как ориентир рядом со стойкой.'],
    ['Ben’s class activity that afternoon: a ___', ['presentation'], 'I gave my presentation this afternoon.', 'Presentation. В конце Ben говорит, что выступил с презентацией.']
  ]
}];

const storyReading = [
  ['A', 'Last spring, a small library in Northgate started a project called The Journey Home. The idea came from a box of old photographs. Each picture showed a place in town, but most had no date or name on the back. Staff wanted to find out why those places mattered to people. They invited local residents to bring a picture and record a short memory about a journey they would never forget.'],
  ['B', 'At first, the team thought stories about long trips would be the most interesting. However, many recordings were about ordinary journeys. In one, a woman described missing a bus and walking home with a neighbour she had never spoken to before. In another, a man remembered waiting on a platform while snow was falling. The team decided to keep everyday memories because they showed how familiar places could become important in unexpected ways.'],
  ['C', 'The first version of the exhibition arranged stories by date. During a trial visit, several people said it was difficult to imagine where each event had happened. So the library put up a large map. It marked each place with a number and gave visitors a short recording to listen to. Every recording also had a written version. People could follow the map in any order, even though the events inside each recording were told in order.'],
  ['D', 'One school used the recordings in a writing project. Pupils first drew a four-part plan: the setting, the problem, the action and the result. They then wrote a short story about their own experience. Some pupils added a detail about the weather or a sound they remembered. Their teacher said the plan helped readers follow the events. The school did not record whether pupils spent more or less time writing than in earlier projects.'],
  ['E', 'In the end, the library kept a smaller version of the exhibition after the original event closed. It added a quiet listening corner and invited residents to share one new story each month. The staff had expected the project to be mainly about transport. It became a way to notice the people and decisions that can turn an ordinary journey into a memorable one.']
];

const storyWords = [
  [
    ['at first', 'поначалу, сначала', 'At first I felt calm. Позже чувство изменилось.'],
    ['first / then', 'сперва / затем', 'First we checked the map. Then we called a friend.'],
    ['after that', 'после этого', 'After that, we went back to the station.'],
    ['a few minutes later', 'через несколько минут', 'A few minutes later, a bus arrived.'],
    ['in the end', 'в итоге', 'In the end, we got home safely.'],
    ['finally', 'наконец / последним шагом', 'Finally, we found the right platform.'],
    ['luckily / fortunately', 'к счастью', 'Luckily, the driver waited for us.'],
    ['unfortunately', 'к сожалению', 'Unfortunately, the ticket office was closed.'],
    ['all of a sudden', 'вдруг', 'All of a sudden, the lights went out.'],
    ['by the time', 'к тому времени как', 'By the time I arrived, the train had left.'],
    ['meanwhile', 'тем временем', 'I looked for my ticket. Meanwhile, Sara checked the platform.'],
    ['it turned out that…', 'оказалось, что…', 'It turned out that we had the wrong address.'],
    ['feel relieved', 'почувствовать облегчение', 'I felt relieved when I saw my bag.'],
    ['get home safely', 'благополучно добраться домой', 'We got home safely just before midnight.']
  ],
  [
    ['set off', 'отправиться в путь', 'We set off just after breakfast.'],
    ['be on the way to', 'быть по дороге в / к', 'I was on my way to the station.'],
    ['miss the last train', 'опоздать на последний поезд', 'I missed the last train by two minutes.'],
    ['pull away', 'тронуться с места', 'The train pulled away as we reached the platform.'],
    ['get on / get off', 'сесть в транспорт / выйти', 'We got off at the wrong stop.'],
    ['get lost', 'заблудиться', 'We got lost on the way back.'],
    ['take the wrong turn', 'повернуть не туда', 'We took the wrong turn near the library.'],
    ['leave something behind', 'оставить, забыть вещь', 'I left my notebook behind in the café.'],
    ['look through a bag', 'просмотреть содержимое сумки', 'She was looking through her bag for a key.'],
    ['hand something in', 'сдать найденную вещь', 'A cleaner handed the notebook in.'],
    ['ask for directions', 'спросить дорогу', 'We asked a shop worker for directions.'],
    ['my battery was flat', 'мой аккумулятор разрядился', 'I couldn’t call because my battery was flat.'],
    ['come up with a plan', 'придумать план', 'We came up with a plan to share a taxi.'],
    ['end up somewhere', 'в итоге оказаться где-то', 'We ended up in a village we had never visited.'],
    ['laugh about it later', 'потом посмеяться над этим', 'We were nervous then, but we laughed about it later.'],
    ['a journey worth remembering', 'поездка, которую стоит запомнить', 'It was a short journey worth remembering.']
  ]
];

const storyEssay = [
  ['Introduction', 'Some people think that travel stories should include only good experiences. I disagree with this view. Difficult moments often make a story more interesting and can teach other people something useful. However, it is important to describe these moments fairly and explain how the situation ended.', 'Автор переформулирует утверждение и сразу говорит I disagree. В конце введения намечены польза истории и условие, что её нужно рассказать честно.'],
  ['Body 1 · what difficulty adds to a story', 'First, a problem gives a story a clear point. Readers want to know what happened next and how the people involved reacted. For example, a friend once missed the last bus while she was visiting a small town. She asked for help at a café, and a member of staff showed her where to find a taxi. She got home safely. The story was memorable because it showed how a stranger helped when her plans changed. A simple list of places she visited would have told us much less about her experience.', 'Тезис абзаца — проблема создаёт развитие. Затем автор объясняет, почему читателю хочется дослушать, и показывает это на одном примере. Missed и asked ведут сюжет, was visiting задаёт фон. Последняя фраза связывает пример с центральной мыслью.'],
  ['Body 2 · what a reader can learn', 'Second, sharing a difficult experience can help other travellers prepare. If someone explains why they missed a connection, readers may remember to check the last departure time or carry the address of their hotel on paper. This advice is more useful when the story gives enough detail about the place and the people involved. Of course, a bad experience on one day does not mean that a place is always difficult to visit. A good story makes this clear and avoids blaming everyone for one event.', 'Вторая причина отличается от первой: здесь история помогает подготовиться. Условное предложение показывает возможную пользу. Последние две фразы уточняют границу аргумента: один случай нельзя обобщать на всех.'],
  ['Conclusion', 'In conclusion, travel stories should be honest about enjoyable and difficult moments. When the writer explains the problem and its result clearly, readers can enjoy the story and learn from the experience.', 'Вывод возвращает к вопросу и собирает две причины — интерес и польза. Нового примера в последнем абзаце нет.']
];

const storyTask1Model = `The table compares the numbers of enquiries about four types of lost property at a railway station in March and August. The figures refer to enquiries rather than to objects that staff found or returned.

Overall, more enquiries were recorded in August than in March. Bags were the most common type of item in both months, and the number of enquiries increased in every category except the one relating to umbrellas. Books and notebooks remained the smallest category.

In March, passengers made 24 enquiries about bags, compared with 14 about phones. By August, these figures had risen to 36 and 22 respectively. The increase was therefore larger for bags, at 12 enquiries, than it was for phones, at eight.

The two smaller categories followed different patterns. Enquiries about umbrellas fell from 18 to 10, while those about books and notebooks rose slightly from six to eight. The total increased by 14, from 62 in March to 76 in August.`;
