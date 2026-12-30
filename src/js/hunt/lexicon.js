// English and Russian are selected at paint time. A save never contains
// translated story text or a string that will be inserted as player HTML.
const tales=[
  ["Два отпечатка","Two prints",
   "Рано утром у верстака нашлись следы. Две длинные лапы впереди, две короткие позади. Узнаешь зайца? Принеси первый снимок.",
   "Two long prints up front, two small ones at the back. A hare crossed the yard before sunrise. Follow the tracks and take your first picture."],
  ["Рыжая тропа","Russet trail",
   "Лисица унесла рукавицу егеря. Поищи у корней сосны. Здесь всегда можно оставить ружьё в чехле и взять камеру.",
   "A fox took the warden’s glove. Look under the pines. You can always leave the rifle in its case and bring a camera."],
  ["Чужая петля","A stranger’s snare",
   "Рукавица нашлась в кустах. А под ней блеснула проволока с двумя узлами. В лесу кто-то ставит петли. Выручи зайца.",
   "The glove turned up in a thicket, lying on two knots of wire. Someone is setting snares here. Help the hare."],
  ["Пересвист","A call in return",
   "Лес притих. Только изредка за елями слышен свист. Повтори его. В этих местах так перекликаются серебристые лисицы.",
   "The wood has fallen silent. A whistle still rises from the firs now and then. Echo the silver fox’s call."],
  ["Вода по колено","Knee deep",
   "След оборвался у затопленной переправы. Кабаны прошли здесь совсем недавно. Они знают сухой переход через пойму.",
   "The trail ends at a flooded crossing. A boar passed this way just now. It knows a dry way across the marsh."],
  ["Камышовый рог","Reed horn",
   "Тропа вывела к протоке. На том берегу трубит олень. Ответь в полый стебель камыша, пока ветер не переменился.",
   "A stag is calling across a narrow channel. Blow through a hollow reed and answer before the wind turns."],
  ["Чёрный ил","Black silt",
   "В иле отпечатался раздвоенный след с двумя маленькими точками по бокам. Веди запись, где кормятся кабаны.",
   "Cloven prints in the mud show two small marks off to the sides. Find out where the boars feed."],
  ["Крепче корня","Stronger than roots",
   "У воды раздался треск. Лось выворотил целый куст вместе с силком. Сними проволоку и проследи, куда он уйдёт.",
   "Branches crack by the water. A moose has torn out a whole shrub with a wire loop still attached. Set it free and watch where it goes."],
  ["На перевале","Over the pass",
   "Лось вывел нас к горному проходу. Стаю давно здесь не видели. Попробуй снять волка на фоне скал.",
   "The moose led us to a mountain pass. Nobody has seen the pack here in ages. Try to photograph a wolf among the crags."],
  ["Каменная осыпь","Loose stone",
   "Узкий проход завалило щебнем. Даже бык ступает здесь тихо. Поглядывай на траву, ветер в ущелье часто меняется.",
   "Shale covers the narrow pass. Even a wild bull walks softly here. Watch the grass. Wind in the gorge likes to turn."],
  ["У старой вехи","The old post",
   "На вехе сохранилась зарубка егеря, а рядом натянут трос. Олень зацепился за петлю. Начни с узла, который тянет сильнее.",
   "A warden’s notch survives on the post. A stag is tangled in a line beside it. Trace the cord and start with the knot under tension."],
  ["Эхо ущелья","Gorge echo",
   "Солнце садится. Ветер донёс короткий зов со стороны зимовья. Ответь в том же порядке и узнай, кто идёт следом.",
   "Sunset. A short call carries from the winter lodge. Answer in the same order and find out who is following."],
  ["Первый наст","First crust",
   "Снег за ночь спрятал все петли. Лисица оставила на насте две цепочки следов. Куда ведут носки лап?",
   "Snow buried the wire overnight. Two lines of fox prints cross the crust. Which way do the toes point?"],
  ["Тёмные ивы","Dark willows",
   "Лоси грызут ивовую кору у ручья. Отпечатки в снегу заметны издалека, но хруст шагов тоже слышно за версту.",
   "Moose strip willow bark along the brook. Snow makes tracks easy to spot, but every crunch carries a long way."],
  ["За стаей","Following the pack",
   "Волки обошли зимовье по кругу. Найди место, где стая разделилась. На светлом снегу особенно пригодится плащ.",
   "The wolves circled the lodge. Find where the pack split. A cloak comes in handy against bright snow."],
  ["Под снегом","Under the snow",
   "Над сугробом торчат обломки изгороди. Слышишь быка за ней? Повтори четыре сигнала, чтобы он вышел на просеку.",
   "A broken fence peeks above a drift. Can you hear the bull behind it? Echo all four calls to bring it out."],
  ["Обратный след","Tracks in reverse",
   "Оленье стадо дважды пересекло просеку. Отдели свежий след от вчерашнего и проверь направление.",
   "The herd crossed the clearing twice. Tell the newest prints from yesterday’s, then check their direction."],
  ["Северный зов","Northern call",
   "На снегу оборванная петля. Помнишь лося из поймы? Если он жив и добрался до зимовья, то отзовётся.",
   "There is a broken loop in the snow. Remember the moose from the marsh? If it reached the lodge it will answer."],
  ["Последний силок","The last snare",
   "За изгородью осталась последняя петля. Освободи быка. Я соберу проволоку, а ты проверь, может ли он идти.",
   "The last snare lies beyond the fence. Free the bull. I’ll coil up the wire while you check if it can walk."],
  ["Тропа открыта","An open trail",
   "Мы расчистили путь от бора до зимовья. Впереди мелькнул светлый хвост. Подкрадись и сними вожака на память.",
   "The way from the pines to the lodge is clear. A pale tail just slipped past the trees. Creep close for a portrait of the pack leader."]
];
const zones=[["Сосновый бор","Pine wood"],["Пойма","The marsh"],["Перевал","The pass"],["Зимовье","Winter lodge"]];
const tasks={hunt:["Охота","Hunt"],look:["Наблюдение","Observe"],rescue:["Спасение","Rescue"],call:["Перекличка","Echo"]};
const ranks=[
  ["Новичок","Rookie"],["Разведчик","Scout"],["Знаток следов","Tracker"],["Тихий шаг","Silent steps"],
  ["Проводник","Guide"],["Егерь","Warden"],["Хранитель троп","Trail keeper"],["Легенда тайги","Taiga legend"]
];
const species={
  hare:["Заяц","Hare","Два длинных прыжковых отпечатка впереди.","Two long hind prints land in front."],
  fox:["Лисица","Fox","Узкая лапа. Средние пальцы выступают вперёд.","Narrow paw, middle toes well forward."],
  boar:["Кабан","Boar","Широкое копыто с двумя точками по краям.","Broad hoof with two dots at its sides."],
  deer:["Олень","Stag","Два острых клина образуют сердечко.","Two pointed halves make a heart."],
  wolf:["Волк","Wolf","Крупная подушечка и четыре пальца с когтями.","Large pad and four toes with claws."],
  moose:["Лось","Moose","Длинные половинки с просветом посередине.","Long split hoof with a gap in the middle."],
  bull:["Лесной бык","Wild bull","Тяжёлые округлые половинки почти смыкаются.","Heavy round hoof halves, almost touching."]
};
const tips={
  kind:["Другой зверь. Сравни след с образцом.","Wrong species. Match the print to the sample."],
  age:["В эту ямку уже нападали листья.","Leaves have settled in this older print."],
  heading:["Эти следы ведут назад. Посмотри на носки.","Those prints lead back. Look at the toes."],
  echo:["Зов оборвался. Начни с первого звука.","The call faded. Start at the first note."],
  knot:["Пустая нить. Веди взглядом от кольца.","Loose end. Trace the line from the ring."],
  frame:["В этом окошке пусто.","That frame is empty."],
  early:["Мимо. Плавно сведи метку с центром.","Missed. Wait for the centre."],
  lure:["Зверь идёт на звук. Дыши ровно.","It heard your call. Breathe slowly."],
  scent:["Чутьё подсказывает путь.","Your instinct shows the way."],
  bird:["Ворон нашёл путь.","The raven spotted a way."],
  trail:["Верно. Ищи следующую пару.","Right. Look for another pair."],
  there:["Зверь близко. Проверь ветер.","Close now. Check the wind."],
  risky:["Здесь зверь чует тебя. Не шуми.","It can smell you here. Stay quiet."],
  perfect:["Ветер уносит запах. Хорошее место.","Your scent drifts away. Good spot."],
  turn:["Ветер переменился!","The wind turned!"],
  back:["Можно подойти ещё раз.","Try approaching again."],
  one:["Один узел снят. Остался второй.","One down. Follow the second cord."],
  free:["Свободен! Сделай снимок.","Free! Take a picture."],
  called:["Зверь отозвался!","It answered!"]
};
export function words(w) {
  return {
    zone:i=>w(...zones[i]),role:i=>w(...ranks[i]),job:key=>w(...tasks[key]),
    animal:key=>w(...species[key]),fact:key=>w(...species[key].slice(2)),
    title:d=>d.special?w("Поручение","Request")+" · "+w(...species[d.kind]):w(...tales[d.key]),
    story:d=>d.special?w(...species[d.kind].slice(2)):w(...tales[d.key].slice(2)),
    hint:k=>tips[k]?w(...tips[k]):""
  };
}
