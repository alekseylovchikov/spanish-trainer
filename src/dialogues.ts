export type Dialogue = {
  title: string
  subtitle: string
  setting: string
  turns: { speaker: string; spanish: string; russian: string }[]
  phrases: { spanish: string; russian: string; note: string }[]
}

export const dialogues: Dialogue[] = [
  {
    title: 'Давайте познакомимся', subtitle: 'Приветствие, имя и прощание', setting: 'Два новых знакомых встретились в Буэнос-Айресе.',
    turns: [
      { speaker: 'Ana', spanish: '¡Hola! ¿Cómo te llamas?', russian: 'Привет! Как тебя зовут?' },
      { speaker: 'Tomás', spanish: 'Me llamo Tomás. ¿Y vos?', russian: 'Меня зовут Томас. А тебя?' },
      { speaker: 'Ana', spanish: 'Soy Ana. Mucho gusto.', russian: 'Я Ана. Очень приятно.' },
      { speaker: 'Tomás', spanish: 'Igualmente. ¿De dónde sos?', russian: 'Взаимно. Откуда ты?' },
      { speaker: 'Ana', spanish: 'Soy de Buenos Aires. ¿Y vos?', russian: 'Я из Буэнос-Айреса. А ты?' },
      { speaker: 'Tomás', spanish: 'Soy de México. ¡Hasta luego!', russian: 'Я из Мексики. До скорого!' },
      { speaker: 'Ana', spanish: '¡Nos vemos!', russian: 'Увидимся!' },
    ],
    phrases: [
      { spanish: '¿Cómo te llamas?', russian: 'Как тебя зовут?', note: 'Дословно: «Как ты называешься?»' },
      { spanish: '¿De dónde sos?', russian: 'Откуда ты?', note: 'Аргентинское vos + форма ser sos. В других странах часто говорят ¿De dónde eres?' },
      { spanish: 'Igualmente', russian: 'Взаимно', note: 'Уместный ответ на Mucho gusto («Очень приятно»).' },
    ],
  },
  {
    title: 'О себе', subtitle: 'Имя, страна и занятие', setting: 'Короткий разговор на первом уроке испанского.',
    turns: [
      { speaker: 'Lucía', spanish: '¡Hola! Soy Lucía. ¿Cómo te llamas?', russian: 'Привет! Я Лусия. Как тебя зовут?' },
      { speaker: 'Mateo', spanish: 'Me llamo Mateo. Soy de Argentina.', russian: 'Меня зовут Матео. Я из Аргентины.' },
      { speaker: 'Lucía', spanish: '¡Qué bueno! Yo también soy argentina.', russian: 'Как здорово! Я тоже аргентинка.' },
      { speaker: 'Mateo', spanish: '¿Sos estudiante?', russian: 'Ты студент?' },
      { speaker: 'Lucía', spanish: 'Sí, soy estudiante. ¿Y vos?', russian: 'Да, я студентка. А ты?' },
      { speaker: 'Mateo', spanish: 'Soy profesor.', russian: 'Я преподаватель.' },
    ],
    phrases: [
      { spanish: 'Yo también', russian: 'Я тоже', note: 'También ставится перед глаголом или после подлежащего: Yo también soy…' },
      { spanish: 'Soy estudiante', russian: 'Я студент / студентка', note: 'После soy название профессии или занятия обычно употребляется без un / una.' },
      { spanish: '¿Sos…?', russian: 'Ты…?', note: 'Форма вопроса с vos, распространённая в Аргентине.' },
    ],
  },
  {
    title: 'Мой город', subtitle: 'Описываем место и прилагательные', setting: 'Друзья рассказывают о городе, в котором живут.',
    turns: [
      { speaker: 'Sofía', spanish: '¿Cómo es tu ciudad?', russian: 'Какой твой город?' },
      { speaker: 'Nico', spanish: 'Mi ciudad es grande y bonita.', russian: 'Мой город большой и красивый.' },
      { speaker: 'Sofía', spanish: '¿Las calles son limpias?', russian: 'Улицы чистые?' },
      { speaker: 'Nico', spanish: 'Sí, son limpias. Los parques son muy grandes.', russian: 'Да, они чистые. Парки очень большие.' },
      { speaker: 'Sofía', spanish: '¡Qué lindo! ¿Y tu barrio?', russian: 'Как здорово! А твой район?' },
      { speaker: 'Nico', spanish: 'Mi barrio es tranquilo y seguro.', russian: 'Мой район спокойный и безопасный.' },
    ],
    phrases: [
      { spanish: '¿Cómo es…?', russian: 'Какой / какая…?', note: 'Вопрос о характеристике: ¿Cómo es tu ciudad? — «Какой твой город?»' },
      { spanish: 'Las calles son limpias', russian: 'Улицы чистые', note: 'Calles — женский род, множественное число, поэтому limpias.' },
      { spanish: 'Los parques son grandes', russian: 'Парки большие', note: 'Grande во множественном числе становится grandes; окончание не меняется по роду.' },
    ],
  },
  {
    title: 'В кафе', subtitle: 'Простая просьба и заказ', setting: 'Заказываем напиток и благодарим.',
    turns: [
      { speaker: 'Camarera', spanish: '¡Hola! ¿Qué querés tomar?', russian: 'Здравствуйте! Что хотите выпить?' },
      { speaker: 'Cliente', spanish: 'Un café, por favor.', russian: 'Кофе, пожалуйста.' },
      { speaker: 'Camarera', spanish: '¿Algo más?', russian: 'Что-нибудь ещё?' },
      { speaker: 'Cliente', spanish: 'No, gracias. ¿Cuánto es?', russian: 'Нет, спасибо. Сколько с меня?' },
      { speaker: 'Camarera', spanish: 'Son mil pesos.', russian: 'Тысяча песо.' },
      { speaker: 'Cliente', spanish: 'Aquí tiene. ¡Gracias!', russian: 'Вот, пожалуйста. Спасибо!' },
      { speaker: 'Camarera', spanish: '¡De nada!', russian: 'Не за что!' },
    ],
    phrases: [
      { spanish: '¿Qué querés…?', russian: 'Что ты хочешь…?', note: 'Аргентинская форма vos от querer («хотеть»). В ней используется окончание -és.' },
      { spanish: 'por favor', russian: 'пожалуйста', note: 'Вежливое слово при просьбе или заказе.' },
      { spanish: '¿Cuánto es?', russian: 'Сколько стоит? / Сколько с меня?', note: 'Универсальный вопрос о цене или сумме к оплате.' },
      { spanish: 'De nada', russian: 'Не за что', note: 'Ответ на Gracias («Спасибо»).' },
    ],
  },
  {
    title: 'Свободное время', subtitle: 'Увлечения и планы', setting: 'Друзья обсуждают, чем любят заниматься.',
    turns: [
      { speaker: 'Lola', spanish: '¿Qué te gusta hacer en tu tiempo libre?', russian: 'Что тебе нравится делать в свободное время?' },
      { speaker: 'Marcos', spanish: 'Me gusta leer y escuchar música. ¿Y a vos?', russian: 'Мне нравится читать и слушать музыку. А тебе?' },
      { speaker: 'Lola', spanish: 'Me encanta correr al aire libre, pero hoy estoy cansada.', russian: 'Я обожаю бегать на свежем воздухе, но сегодня я устала.' },
      { speaker: 'Marcos', spanish: '¿Querés ir al cine esta tarde?', russian: 'Хочешь пойти в кино сегодня днём / вечером?' },
      { speaker: 'Lola', spanish: '¡Sí! Después podemos cenar juntos.', russian: 'Да! Потом мы можем поужинать вместе.' },
    ],
    phrases: [
      { spanish: '¿Qué te gusta hacer?', russian: 'Что тебе нравится делать?', note: 'После gustar действие ставим в инфинитиве: Me gusta leer — «Мне нравится читать».' },
      { spanish: 'Me encanta', russian: 'Я обожаю', note: 'Более сильное выражение, чем me gusta («мне нравится»).' },
      { spanish: 'al aire libre', russian: 'на свежем воздухе', note: 'Например: correr al aire libre — бегать на свежем воздухе.' },
      { spanish: 'estoy cansada', russian: 'я устала', note: 'Состояние через estar. Говорящий выбирает окончание -o или -a.' },
    ],
  },
  {
    title: 'Где мои вещи?', subtitle: 'Спрашиваем, где что лежит', setting: 'Ана не может найти ключи и просит брата помочь.',
    turns: [
      { speaker: 'Ana', spanish: '¿Dónde están mis llaves?', russian: 'Где мои ключи?' },
      { speaker: 'Leo', spanish: 'Están encima de la mesa, al lado del libro.', russian: 'Они на столе, рядом с книгой.' },
      { speaker: 'Ana', spanish: 'No las veo. ¿Hay algo encima de la silla?', russian: 'Я их не вижу. На стуле что-нибудь есть?' },
      { speaker: 'Leo', spanish: 'Sí, hay una mochila. Tus llaves están dentro de la mochila.', russian: 'Да, там рюкзак. Твои ключи внутри рюкзака.' },
      { speaker: 'Ana', spanish: '¡Ah, sí! ¿Y dónde está mi teléfono?', russian: 'Ах, да! А где мой телефон?' },
      { speaker: 'Leo', spanish: 'Está debajo del sofá.', russian: 'Он под диваном.' },
      { speaker: 'Ana', spanish: '¡Gracias por ayudarme!', russian: 'Спасибо, что помог мне!' },
      { speaker: 'Leo', spanish: '¡De nada!', russian: 'Не за что!' },
    ],
    phrases: [
      { spanish: '¿Dónde están…?', russian: 'Где находятся…?', note: 'Используем estar и форму множественного числа, если предметов несколько: las llaves están.' },
      { spanish: '¿Dónde está…?', russian: 'Где находится…?', note: 'Для одного предмета: el teléfono está.' },
      { spanish: 'Hay una mochila.', russian: 'Там есть рюкзак.', note: 'Hay сообщает, что предмет есть / имеется. Форма hay не меняется по числу.' },
      { spanish: 'encima de / dentro de / debajo de', russian: 'на / внутри / под', note: 'Предлоги места. Перед существительным сохраняем de: debajo del sofá = debajo de + el sofá.' },
    ],
  },
  {
    title: 'На кассе в магазине', subtitle: 'Оплачиваем покупки и просим чек', setting: 'Покупатель расплачивается за продукты в супермаркете.',
    turns: [
      { speaker: 'Cajera', spanish: 'Hola. ¿Encontraste todo lo que buscabas?', russian: 'Здравствуйте. Вы нашли всё, что искали?' },
      { speaker: 'Cliente', spanish: 'Sí, gracias. ¿Cuánto es en total?', russian: 'Да, спасибо. Сколько всего?' },
      { speaker: 'Cajera', spanish: 'Son doce mil quinientos pesos.', russian: 'С вас двенадцать тысяч пятьсот песо.' },
      { speaker: 'Cliente', spanish: '¿Puedo pagar con tarjeta?', russian: 'Можно оплатить картой?' },
      { speaker: 'Cajera', spanish: 'Sí, claro. ¿Querés una bolsa?', russian: 'Да, конечно. Вам нужен пакет?' },
      { speaker: 'Cliente', spanish: 'No, gracias. Tengo una bolsa. ¿Me das el recibo, por favor?', russian: 'Нет, спасибо. У меня есть пакет. Дадите мне чек, пожалуйста?' },
      { speaker: 'Cajera', spanish: 'Sí, aquí tenés. ¡Muchas gracias!', russian: 'Да, вот, пожалуйста. Большое спасибо!' },
      { speaker: 'Cliente', spanish: 'Gracias. ¡Hasta luego!', russian: 'Спасибо. До свидания!' },
    ],
    phrases: [
      { spanish: '¿Cuánto es en total?', russian: 'Сколько всего?', note: 'Вопрос о полной сумме покупки. Также можно спросить ¿Cuánto tengo que pagar? — «Сколько мне нужно заплатить?»' },
      { spanish: '¿Puedo pagar con tarjeta?', russian: 'Можно оплатить картой?', note: 'Puedo — «могу / можно мне»; con tarjeta — «картой».' },
      { spanish: '¿Querés una bolsa?', russian: 'Тебе нужен пакет?', note: 'Аргентинская форма с vos: querés. Во многих странах скажут ¿Quieres una bolsa?' },
      { spanish: '¿Me das el recibo?', russian: 'Дашь мне чек?', note: 'Вежливая просьба в знакомом обращении vos. Recibo — чек / квитанция.' },
      { spanish: 'Son doce mil quinientos pesos.', russian: 'С вас 12 500 песо.', note: 'Цены часто называют с глаголом ser: son… pesos. 12 500 — doce mil quinientos.' },
    ],
  },
]
