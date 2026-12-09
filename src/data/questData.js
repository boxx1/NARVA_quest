/**
 * Complete 11-stage quest data for "Kuldse Kure Saladus / Тайна Золотого Журавля".
 * All stage codes strictly match docs/SPEC.md.
 * Artifact names, roles, and historical contexts match docs/NARRATIVE_ELEMENTS.md & docs/ASSETS_AND_3D.md.
 * Route riddles and progression cues follow docs/STORY.md.
 */

export const QUEST_STAGES = [
  {
    step: 1,
    code: 'kurg-gate',
    artifactId: 'lantern',
    pointNumber: 1,
    ru: {
      stageTitle: 'Врата Часовщика',
      artifactName: 'Волшебный Фонарь Часовщика',
      location: 'Арочные ворота в цоколе заднего фасада Ратуши (Стокгольмская пл.)',
      riddle:
        'Встань на синие волны Стокгольмской площади и посмотри на задний фасад красной Ратуши. Прямо под шпилем Золотого Журавля, между двумя окнами в железных решётках, прячутся серые арочные ворота с рядами заклёпок. Начни поиски оттуда!',
      discoveryStory:
        'Ты у входа в старинные сводчатые подвалы Ратуши (1668–1671 гг.). Веками за этими толстыми стенами хранили городские запасы и винные бочки. Волшебный фонарь зажёгся — пора шагнуть на площадь!',
      mechanismRole:
        'Разгоняет зимнюю темноту внутри башни и размывает границу между реальным и магическим мирами — только в его свете видны следы остальных деталей, ушедших в другую реальность.',
      historicalContext:
        'Приключение начинается прямо под шпилем Золотого Журавля, у старинных сводчатых подвалов Ратуши (1668–1671 гг.). За этими серыми воротами с заклёпками веками хранили городские запасы — именно здесь, в полумраке старой мастерской, часовщик оставил свой фонарь.',
    },
    et: {
      stageTitle: 'Kellassepa Väravad',
      artifactName: 'Kellassepa Võlulatern',
      location: 'Kaarväravad raekoja tagafassaadi soklis (Stockholmi plats)',
      riddle:
        'Astu Stockholmi platsi sinistele lainetele ja vaata punase raekoja tagafassaadi. Otse Kuldse Kure tornitipu all, kahe trellitatud akna vahel, peidavad end neetidega kaetud hallid kaarväravad. Alusta otsingut sealt!',
      discoveryStory:
        'Seisad raekoja vanade võlvkeldrite (1668–1671) sissepääsu ees. Sajandeid hoiti nende paksude müüride taga linna varusid ja veinivaate. Võlulatern süttis — aeg on astuda platsile!',
      mechanismRole:
        'Hajutab tornis valitseva talvepimeduse ja avab piiri päris- ning võlumaailma vahel — vaid selle valguses ilmuvad nähtavale ülejäänud kadunud detailide jäljed.',
      historicalContext:
        'Seiklus algab otse Kuldse Kure tornitipu alt, raekoja 1668.–1671. aasta võlvkeldrite juurest. Nende hallide neetidega väravate taga hoiti sajandeid linna varusid — just siia jättis kellassepp oma võlulaterna.',
    },
    en: {
      stageTitle: 'The Clockmaker’s Gate',
      artifactName: 'Clockmaker’s Magic Lantern',
      location: 'Arched basement gate at the rear of the Town Hall (Stockholm Square)',
      riddle:
        'Stand on the blue waves of Stockholm Square and look at the rear facade of the red Town Hall. Right beneath the Golden Crane spire, between two iron-barred windows, hide grey arched gates studded with rivets. Begin your search there!',
      discoveryStory:
        'You stand before the Town Hall’s vaulted cellars (1668–1671). For centuries, city supplies and wine barrels were kept behind these thick walls. The Magic Lantern is lit — step out onto the square!',
      mechanismRole:
        'Dispels the winter darkness inside the clock tower and blurs the boundary between the real and magical realms, revealing traces of the remaining missing parts.',
      historicalContext:
        'The journey begins directly below the Golden Crane spire, at the 1668–1671 vaulted cellars of the Town Hall. Behind these riveted grey gates the city stored its provisions — and in this dim old workshop the clockmaker left his lantern.',
    },
  },
  {
    step: 2,
    code: 'kurg-ice',
    artifactId: 'lens',
    pointNumber: 2,
    ru: {
      stageTitle: 'Застывший свет',
      artifactName: 'Стеклянная Линза Времени',
      location: 'Световой фонтан в центре Стокгольмской площади',
      riddle:
        'Отойди от стены Ратуши в центр синей площади. Зимой вода спит подо льдом, но среди камней бьёт фонтан, который не боится мороза — вместо капель в нём застыли сотни огней.',
      discoveryStory:
        'Стокгольмская площадь напоминает о шведском периоде Нарвы XVII века, когда была построена Ратуша, а синие линии плитки символизируют речные волны. Линза поймала зимний свет и встала на место!',
      mechanismRole:
        'Оптический экран циферблата. Преломляет магию внутри часов и делает видимым сам ток времени — без неё стрелки двигались бы вслепую, а миг полуночи расплывался бы в тумане.',
      historicalContext:
        'Зимой вода спит подо льдом, но на Стокгольмской площади бьёт фонтан из застывшего света, а синие линии плитки напоминают речные волны. Хрустальная линза вбирает это чистое зимнее сияние, превращая искру в точную оптику циферблата.',
    },
    et: {
      stageTitle: 'Jäätunud Valgus',
      artifactName: 'Klaasist Ajalääts',
      location: 'Valguspurskkaev Stockholmi platsi keskel',
      riddle:
        'Astu raekoja müürist eemale sinise platsi keskele. Talvel magab vesi jää all, kuid kivide vahel purskab purskkaev, mis ei karda pakast — veepiiskade asemel säravad seal sajad tuled.',
      discoveryStory:
        'Stockholmi plats meenutab 17. sajandi Rootsi aega, mil Narva raekoda ehitati, ning sinised plaadiribad kujutavad jõelaineid. Ajalääts püüdis talvevalguse kinni ja klõpsatas paika!',
      mechanismRole:
        'Sihverplaadi optiline ekraan. Murrab kella sees peituvat maagiat ja muudab aja kulgemise nähtavaks — ilma selleta liiguksid osutid pimesi.',
      historicalContext:
        'Talvel puhkab vesi jää all, ent Stockholmi platsil särab valguspurskkaev ja sinised jooned meenutavad Narva jõe laineid. Kristalllääts kogub endasse selle puhta talvise helgi.',
    },
    en: {
      stageTitle: 'Frozen Light',
      artifactName: 'Crystal Lens of Time',
      location: 'Light fountain in the center of Stockholm Square',
      riddle:
        'Step away from the Town Hall wall into the center of the blue square. In winter, water sleeps beneath the ice, yet among the stones rises a fountain unafraid of frost — hundreds of glowing lights frozen in place of droplets.',
      discoveryStory:
        'Stockholm Square recalls 17th-century Swedish Narva, when the Town Hall was built, while the blue stone lines evoke river waves. The lens has captured the winter light and clicked into place!',
      mechanismRole:
        'The optical shield of the clock face. It refracts the magic inside the mechanism and makes the flow of time visible — without it, the hands would move blind.',
      historicalContext:
        'While real water sleeps beneath winter ice, this fountain of frozen light shines in Stockholm Square amid blue wave-like paving. The crystal lens gathers that crisp winter glow to focus the clock face.',
    },
  },
  {
    step: 3,
    code: 'kurg-iron',
    artifactId: 'spring',
    pointNumber: 4,
    ru: {
      stageTitle: 'Потайная дверь',
      artifactName: 'Спиральная Стальная Пружина',
      location: 'Чёрная кованая дверь в боковом цоколе Ратуши',
      riddle:
        'Вернись к боковой стене Ратуши. Спустись за железную ограду вдоль серого цоколя — там, в белой каменной раме, спит чёрная кованая дверь, перекрещённая стальными лентами.',
      discoveryStory:
        'Эта массивная дверь с коваными петлями и крестообразными полосами выглядит как настоящий вход в сокровищницу старого часовщика. Пружина сжата и готова дать ход всему механизму!',
      mechanismRole:
        'Главный двигатель механики. Накапливает упругое напряжение в стальных витках и равномерно отдаёт его шестерням — именно она заставляет часы непрерывно идти.',
      historicalContext:
        'Узкая чёрная дверь в белой каменной раме, перекрещённая стальными лентами и спрятанная за железной оградой ниже уровня площади, выглядит как тайный вход в подземелье. Под стать её кованому железу здесь хранится самая сильная деталь часов.',
    },
    et: {
      stageTitle: 'Salauks',
      artifactName: 'Spiraalne Terasvedru',
      location: 'Must sepistatud uks raekoja külgmises soklis',
      riddle:
        'Pöördu tagasi raekoja külgseina juurde. Astu raudpiirde taha halli sokli äärde — seal, valges kiviraamis, uinub teraslintidega risti kinnitatud must sepisuks.',
      discoveryStory:
        'See massiivne sepishingede ja ristuvate raudribadega uks näeb välja nagu vana kellassepa aardekambri sissepääs. Terasvedru on pingul ja valmis kogu mehhanismi käima lükkama!',
      mechanismRole:
        'Mehhanismi peamine mootor. Kogub teraskeerdudesse elastse pinge ja jagab seda ühtlaselt hammasratastele, et kell püsivalt käiks.',
      historicalContext:
        'Kitsas must uks valges kiviraamis, peidetud raudpiirde taha platsist madalamale, meenutab salajast maa-alust sissepääsu. Just siin peitus kella kõige tugevam ja sitkem detail.',
    },
    en: {
      stageTitle: 'The Secret Door',
      artifactName: 'Coiled Steel Mainspring',
      location: 'Black wrought-iron door in the side plinth of the Town Hall',
      riddle:
        'Return to the side wall of the Town Hall. Step behind the iron railing along the grey stone plinth — there, set in a white stone frame, sleeps a black wrought-iron door crisscrossed with steel bands.',
      discoveryStory:
        'With its heavy forged hinges and iron cross-straps, this door looks straight out of a master clockmaker’s vault. The mainspring is wound tight and ready to power the entire clock!',
      mechanismRole:
        'The primary mechanical engine. It stores elastic tension in its blued-steel coils and feeds steady torque to the gears so the clock keeps running.',
      historicalContext:
        'Tucked below square level behind an iron railing, this narrow black door in a white stone frame resembles a hidden dungeon entrance — a fitting vault for the strongest part of the clockwork.',
    },
  },
  {
    step: 4,
    code: 'kurg-arch',
    artifactId: 'frame',
    pointNumber: 3,
    ru: {
      stageTitle: 'Портал веков',
      artifactName: 'Резной Каменный Корпус',
      location: 'Каменная арка между Ратушей и Нарвским колледжем',
      riddle:
        'Пройди несколько шагов вперёд. Между красной стеной прошлого и белым крылом будущего стоит старинная каменная арка. Ворота давно исчезли, но в камне всё ещё торчат железные петли.',
      discoveryStory:
        'В этой арке сходятся сразу две эпохи: старинная каменная кладка XVII века и смелый современный козырёк Нарвского колледжа. Каменный корпус стал прочной основой всего механизма!',
      mechanismRole:
        'Несущий каркас, который объединяет все узлы в единую конструкцию и защищает хрупкое сердце часов от нарвских ветров.',
      historicalContext:
        'Старинная каменная арка XVII века с торчащими железными петлями от исчезнувших ворот — настоящий портал между прошлым (барочной Ратушей) и настоящим (современным Колледжем). В миниатюре она становится прочным каменным телом наших часов.',
    },
    et: {
      stageTitle: 'Sajandite Portaal',
      artifactName: 'Nikerdatud Kivikorpus (Raam)',
      location: 'Kivikaar raekoja ja Narva kolledži vahel',
      riddle:
        'Astu mõned sammud edasi. Mineviku punase seina ja tuleviku valge tiiva vahel seisab vana kivikaar. Väravad on ammu kadunud, kuid kivist turritavad endiselt välja raudhinged.',
      discoveryStory:
        'Selles kaares kohtuvad kaks ajastut: 17. sajandi kivimüür ja Narva kolledži julge tänapäevane varikatus. Kiviraam ühendab nüüd kõik kelladetailid üheks tervikuks!',
      mechanismRole:
        'Kandev raamistik, mis hoiab kõiki osi koos ja kaitseb kella õrna südant Narva talvetuulte eest.',
      historicalContext:
        '17. sajandi kivikaar koos vanade väravahingedega on ehtne värav barokse raekoja ja moodsa kolledži vahel. Miniatuuris saab sellest meie kellamehhanismi kindel kivist kere.',
    },
    en: {
      stageTitle: 'Portal of Centuries',
      artifactName: 'Carved Stone Frame',
      location: 'Stone arch between the Town Hall and Narva College',
      riddle:
        'Walk a few paces forward. Between the red wall of the past and the white wing of the future stands an old stone arch. Its gates vanished long ago, yet iron hinge pins still jut out from the stone.',
      discoveryStory:
        'Two eras meet in this arch: 17th-century stonework and the bold modern canopy of Narva College. The carved stone frame now anchors every piece of our clockwork!',
      mechanismRole:
        'The structural body that unites every component into one sturdy frame and shields the delicate heart of the clock from Narva’s winter winds.',
      historicalContext:
        'This 17th-century stone arch with protruding iron hinges bridges the Baroque Town Hall and the contemporary College. In miniature, it forms the solid limestone housing of our clock.',
    },
  },
  {
    step: 5,
    code: 'kurg-lion',
    artifactId: 'hands',
    pointNumber: 5,
    ru: {
      stageTitle: 'Страж крыльца',
      artifactName: 'Золотые Стрелки',
      location: 'Львиный фонтанчик под парадной лестницей Ратуши',
      riddle:
        'Выйди на Ратушную площадь и подними взгляд к часам на красном фронтоне, а затем опусти его в самый низ — под две каменные лестницы. В глубокой нише дремлет каменный страж.',
      discoveryStory:
        'Над тобой выстроилась главная ось Ратуши: каменный лев внизу, три аллегорические статуи на портале (Справедливость, Мудрость и Умеренность), остановившиеся часы и шпиль с Журавлём. Пора заглянуть внутрь и согреться!',
      mechanismRole:
        'Главные указатели на фасаде Ратуши — именно по их ходу весь город узнает, что время снова запущено.',
      historicalContext:
        'Если встать перед каменным львом и поднять голову, выстраивается главная вертикаль квеста: страж-лев внизу, три аллегорические статуи на портале (Справедливость, Мудрость и Умеренность), часы на фронтоне и шпиль Журавля. Лев бережно хранил стрелки прямо под циферблатом.',
    },
    et: {
      stageTitle: 'Trepi Valvur',
      artifactName: 'Kuldsed Osutid',
      location: 'Lõvipurskkaev raekoja esitrepi all',
      riddle:
        'Tule Raekoja platsile, tõsta pilk punasel viilul olevatele kelladele ja langeta see siis päris alla — kahe kivitrepiharu vahele. Sügavas nišis tukub kivist valvur.',
      discoveryStory:
        'Sinu kohal joonistub välja raekoja peatelg: kivilõvi all, kolm allegoorilist kuju portaalil (Õiglus, Tarkus ja Mõõdukus), seiskunud kell ja Kurega tornitipp. Aeg on tuppa sooja astuda!',
      mechanismRole:
        'Peamised ajanäitajad raekoja fassaadil — just nende liikumisest saab kogu linn teada, et aeg on taas käima läinud.',
      historicalContext:
        'Kivilõvi ees seistes ja üles vaadates avaneb kogu raekoja vertikaal: lõvi all, Õigluse, Tarkuse ja Mõõdukuse kujud portaalil, kell viilul ja Kuldne Kurg tipus. Lõvi hoidis osuteid otse sihverplaadi all.',
    },
    en: {
      stageTitle: 'Guardian of the Steps',
      artifactName: 'Golden Clock Hands',
      location: 'Lion fountain niche beneath the Town Hall front staircase',
      riddle:
        'Step onto Town Hall Square and look up at the clock on the red gable, then lower your gaze all the way down — beneath the twin stone staircases. In a deep niche dozes a stone guardian.',
      discoveryStory:
        'Above you aligns the Town Hall’s grand axis: the stone lion below, three allegorical statues on the portal (Justice, Wisdom, and Temperance), the frozen clock, and the Crane spire. Time to step inside and warm up!',
      mechanismRole:
        'The chief pointers on the Town Hall facade — by their sweep the entire city will know that time is running once more.',
      historicalContext:
        'Standing before the stone lion and looking upward reveals the vertical axis of the quest: guardian lion, portal statues of Justice, Wisdom, and Temperance, gable clock, and the Golden Crane spire. The lion kept the hands safe right beneath the dial.',
    },
  },
  {
    step: 6,
    code: 'kurg-hall',
    artifactId: 'pendulum',
    pointNumber: 11,
    ru: {
      stageTitle: 'Тайник под лестницей',
      artifactName: 'Маятник Журавля',
      location: 'Холл Ратуши, под деревянной лестницей (тёплая пауза)',
      riddle:
        'Поднимись по парадной лестнице и войди в тёплый холл Ратуши. Полюбуйся золотыми узорами на потолочных балках, а затем загляни за нарядную ёлку — прямо под деревянную лестницу среди массивных столбов.',
      discoveryStory:
        'Ты в самом сердце Ратуши! Посмотри на расписной балочный потолок и резные витые перила — их бережно восстановили реставраторы. (Секрет: если заметишь в этом зале ещё один QR-код у картин, не спеши — его время придёт в финале!)',
      mechanismRole:
        'Стабилизатор ритма. Задаёт точный шаг «тик-так», не давая спиральной пружине раскрутиться слишком быстро, чтобы часы не спешили и не отставали ни на секунду.',
      historicalContext:
        'Игроки впервые заходят внутрь тёплой Ратуши — под знаменитый расписной балочный потолок и резную лестницу. В самом сердце здания, в тишине за ёлкой, скрывался маятник с образом Золотого Журавля.',
    },
    et: {
      stageTitle: 'Peidik Trepi All',
      artifactName: 'Kuldse Kure Pendel',
      location: 'Raekoja fuajee, puutrepi all (soe vahepeatus)',
      riddle:
        'Tõuse esitrepist üles ja astu sooja raekoja fuajeesse. Imetle kuldseid mustreid laetaladel ning piilu siis piduliku jõulukuuse taha — otse puidust trepi alla massiivsete sammaste vahele.',
      discoveryStory:
        'Oled raekoja südames! Vaata maalitud talalage ja nikerdatud keerdpiirdeid — restauraatorid on need hoolega taastanud. (Väike saladus: kui märkad saalis veel üht QR-koodi piltide juures, ära kiirusta — selle aeg tuleb finaalis!)',
      mechanismRole:
        'Rütmi tasakaalustaja. Määrab täpse «tikk-takk» sammu ega lase terasvedrul liiga kiiresti lahti keerduda.',
      historicalContext:
        'See on mängu keskpunkt ja soe peatuspaik raekoja maalitud talalae ning nikerdatud trepi all. Just siin, kuuse taga vaikuses, peitus Kuldse Kure kujutisega pendel.',
    },
    en: {
      stageTitle: 'Hideaway Under the Stairs',
      artifactName: 'Golden Crane Pendulum',
      location: 'Town Hall foyer, beneath the wooden staircase (warm stop)',
      riddle:
        'Climb the front stairs and step into the warm Town Hall foyer. Admire the gilded patterns on the ceiling beams, then peek behind the festive Christmas tree — right beneath the wooden staircase among the sturdy columns.',
      discoveryStory:
        'You’re in the very heart of the Town Hall! Look up at the painted beam ceiling and carved spiral balustrades carefully restored by craftsmen. (Secret: if you spot another QR code by the framed prints on the wall, hold off — its turn comes at the finale!)',
      mechanismRole:
        'The rhythm stabilizer. It sets an exact tick-tock beat, keeping the coiled mainspring from unwinding too quickly so the clock never loses or gains a second.',
      historicalContext:
        'Halfway through the quest, explorers step inside the warm Town Hall beneath its famous painted beams and carved staircase. Tucked quietly behind the tree waited the pendulum bearing the Golden Crane.',
    },
  },
  {
    step: 7,
    code: 'kurg-echo',
    artifactId: 'gong',
    pointNumber: 9,
    ru: {
      stageTitle: 'Дом-отпечаток',
      artifactName: 'Биржевой Гонг (Резонатор Боя)',
      location: 'Вход в Нарвский колледж (Raekoja plats 2)',
      riddle:
        'Выходи обратно на площадь и иди к белому зданию напротив. У этого дома узоры-ракушки над арками не выступают наружу, а словно вдавлены внутрь камня. Пройди между двух флагов к стеклянному входу с цифрой 2.',
      discoveryStory:
        'Фасад Нарвского колледжа — это архитектурный «слепок» разрушенной в войну Нарвской биржи XVII века. Всё, что раньше выступало наружу, здесь вдавлено внутрь, как отпечаток в снегу.',
      mechanismRole:
        'Голос часов. Принимает удар молоточка и разносит чистый медный бой по всей площади, отсчитывая новый час.',
      historicalContext:
        'Белый фасад колледжа — это «слепок» старинной Нарвской биржи XVII века: её узоры-ракушки вдавлены внутрь стены, словно акустические чаши. Когда-то на бирже ударом в гонг купцы скрепляли удачные сделки — теперь его звон скрепит ход городского времени.',
    },
    et: {
      stageTitle: 'Jäljendimaja',
      artifactName: 'Börsigong (Kellalöögi Resonaator)',
      location: 'Narva kolledži sissepääs (Raekoja plats 2)',
      riddle:
        'Astu tagasi platsile ja mine vastas asuva valge hoone juurde. Selle maja kaarte kohal olevad merekarbimustrid ei ulatu välja, vaid on justkui kivi sisse vajutatud. Kõnni kahe lipu vahelt klaasist sissepääsuni numbriga 2.',
      discoveryStory:
        'Narva kolledži fassaad on sõjas hävinud 17. sajandi Narva börsihoone arhitektuurne «jäljend». Kõik, mis varem ulatus väljapoole, on siin sissepoole vajutatud nagu jälg lumes.',
      mechanismRole:
        'Kella hääl. Võtab vastu haamri löögi ja kannab selge vaskse kellaheli üle kogu platsi, kuulutades uut tundi.',
      historicalContext:
        'Kolledži valge fassaad on vana Narva börsihoone jäljend: selle sissevajutatud merekarbimustrid meenutavad akustilisi kausse. Kunagi kinnitasid kaupmehed siin gongilöögiga tehinguid — nüüd kinnitab selle helin linna aja.',
    },
    en: {
      stageTitle: 'The Imprint House',
      artifactName: 'Exchange Gong (Chime Resonator)',
      location: 'Narva College entrance (Raekoja plats 2)',
      riddle:
        'Head back out onto the square toward the white building opposite. Above its arches, the seashell ornaments do not protrude outward — they are pressed inward like reliefs in stone. Walk between the two flags to the glass entrance marked 2.',
      discoveryStory:
        'Narva College’s facade is an architectural negative cast of the 17th-century Narva Stock Exchange destroyed in WWII. Everything that once projected outward is indented inward like a footprint in snow.',
      mechanismRole:
        'The voice of the clock. It receives the hammer’s strike and sends a clear copper chime ringing across the entire square on the hour.',
      historicalContext:
        'The white College facade echoes the historic 17th-century Narva Exchange, with sunken scallop-shell motifs shaped like acoustic bowls. Merchants once struck a gong here to seal good bargains — now its chime seals the city’s time.',
    },
  },
  {
    step: 8,
    code: 'kurg-step',
    artifactId: 'weight',
    pointNumber: 10,
    ru: {
      stageTitle: 'Граница старого города',
      artifactName: 'Тяжёлая Гранитная Гирька',
      location: 'Гранитные ступени и решётка у южного края Колледжа',
      riddle:
        'Пройди вдоль белой стены на самый край площади, откуда видны сразу и Колледж, и вся Ратуша, и ёлка. У железных прутьев, охраняющих спуск под землю, лежат две тяжёлые неровные ступени из серого гранита.',
      discoveryStory:
        'Под брусчаткой всей этой площади скрыт культурный слой старой Нарвы и подземная галерея колледжа. Отсюда открывается лучший вид на всю сцену нашего приключения!',
      mechanismRole:
        'Противовес и источник постоянной тяги. Тянет цепочку вниз и поддерживает плавное качание маятника без сбоев и остановок.',
      historicalContext:
        'Грубо обтёсанные массивные гранитные блоки у спуска в подземную галерею напоминают древний фундамент старого города. Отсюда видна вся сцена квеста — Колледж, Ратуша и ёлка, — а тяжесть гранита даёт механизму устойчивый ход.',
    },
    et: {
      stageTitle: 'Vanalinna Piir',
      artifactName: 'Raske Graniitviht',
      location: 'Graniitastmed ja võre kolledži lõunaservas',
      riddle:
        'Kõnni mööda valget seina platsi kõige äärmisse serva, kust paistavad korraga nii kolledž, kogu raekoda kui ka kuusk. Maa-alust laskumist valvavate raudvarbade kõrval lamavad kaks rasket ebaühtlast hallist graniidist astet.',
      discoveryStory:
        'Selle platsi sillutise all peituvad vana Narva kultuurikiht ja kolledži maa-alune galerii. Siit avaneb parim vaade kogu meie seikluse lavale!',
      mechanismRole:
        'Vastukaal ja püsiva tõmbejõu allikas. Tõmbab ketti allapoole ning hoiab pendli kiikumise ühtlasena ilma ühegi tõrketa.',
      historicalContext:
        'Tahumatud graniitplokid maa-aluse galerii juures meenutavad vana linna iidset vundamenti. Siit avaneb panoraam kogu platsile ning graniidi raskus annab mehhanismile kindla sammu.',
    },
    en: {
      stageTitle: 'Edge of the Old Town',
      artifactName: 'Heavy Granite Weight',
      location: 'Granite steps and iron grate at the southern edge of the College',
      riddle:
        'Follow the white wall to the very edge of the square, where the College, the entire Town Hall, and the Christmas tree all come into view. Beside the iron bars guarding the descent below ground lie two heavy, rough-hewn grey granite steps.',
      discoveryStory:
        'Beneath this square’s cobblestones lie the historic layers of Old Narva and the College’s underground gallery. From here you get the finest panoramic view of our whole adventure!',
      mechanismRole:
        'Counterweight and source of steady pull. It draws the chain downward to keep the pendulum swinging smoothly without faltering.',
      historicalContext:
        'Rough-hewn granite blocks beside the underground gallery entrance recall the ancient foundations of Old Narva. Their solid weight lends steady momentum to the clockwork.',
    },
  },
  {
    step: 9,
    code: 'kurg-tree',
    artifactId: 'star',
    pointNumber: 8,
    ru: {
      stageTitle: 'Рождественская звезда',
      artifactName: 'Звёздный Реактор (Кристалл-Звезда)',
      location: 'Главная городская рождественская ёлка (центр площади)',
      riddle:
        'Шагни к центру полукруглой площади — к главной хранительнице праздника. На её макушке горит звезда, а среди золотых снежинок на нижних ветвях спрятана одна необычная игрушка.',
      discoveryStory:
        'Традиции ставить рождественскую ёлку на Ратушной площади в наших краях больше 500 лет. Звёздный Реактор зарядил механизм теплом праздника — осталось всего два шага!',
      mechanismRole:
        'Энергетическое ядро системы. Преобразует звёздную магию в стабильный поток энергии и питает весь часовой механизм.',
      historicalContext:
        'Главную ёлку ставят в наших краях уже больше 500 лет. За столетия праздников она стала живым накопителем: среди её огней и снежинок собралось достаточно тепла от радости горожан, чтобы снова запустить часы.',
    },
    et: {
      stageTitle: 'Jõulutäht',
      artifactName: 'Tähereaktor (Kristalltäht)',
      location: 'Linna peamine jõulukuusk (platsi keskel)',
      riddle:
        'Astu poolringikujulise platsi keskele — pühade peamise hoidja juurde. Tema ladvas särab täht, ent alumistel okstel kuldsete lumehelveste vahel peidab end üks eriline ehe.',
      discoveryStory:
        'Raekoja platsile jõulukuuse püstitamise traditsioon on meie mail üle 500 aasta vana. Tähereaktor laadis mehhanismi pühadesoojusega — jäänud on veel vaid kaks sammu!',
      mechanismRole:
        'Süsteemi energiasüda. Muudab tähemaagia stabiilseks energiavooks ja toidab kogu kellamehhanismi.',
      historicalContext:
        'Üle 500 aasta pikkune jõulukuuse traditsioon on kogunud tulede ja lumehelveste sekka linnarahva pühaderõõmu — sellest soojusest piisab, et vanad kellad taas äratada.',
    },
    en: {
      stageTitle: 'The Christmas Star',
      artifactName: 'Star Reactor (Crystal Star)',
      location: 'Main city Christmas tree (center of the square)',
      riddle:
        'Walk to the center of the semicircular square — to the tall keeper of the holiday. A star glows at its peak, while among the golden snowflakes on its lower boughs hides one unusual ornament.',
      discoveryStory:
        'The tradition of raising a Christmas tree on town hall squares in this region is over 500 years old. The Star Reactor has charged the clockwork with festive warmth — only two stops left!',
      mechanismRole:
        'The energy core of the system. It channels starlight magic into a steady stream of power that energizes every gear in the clock.',
      historicalContext:
        'For more than five centuries, winter trees have stood on Baltic town squares. Among its lights and snowflakes, generations of festive joy have gathered enough warmth to wake the clock again.',
    },
  },
  {
    step: 10,
    code: 'kurg-fish',
    artifactId: 'fishes',
    pointNumber: 6,
    ru: {
      stageTitle: 'Символ реки',
      artifactName: 'Две Золотые Рыбки',
      location: 'Каменные рыбы у фасада Ратуши',
      riddle:
        'Обернись к Ратуше и подойди к её фасаду чуть правее парадной лестницы. На гербе Нарвы они плывут в реке, но две каменные фигуры вынырнули прямо на тёмную брусчатку.',
      discoveryStory:
        'Это два хариуса — главный символ герба Нарвы, напоминающий о богатой реке и рыбном промысле. Но знаешь ли ты, что когда-то на гербе города была всего одна рыба? Ответ ждёт тебя в тепле!',
      mechanismRole:
        'Парный зубчатый привод. Вращаются навстречу друг другу и плавно передают крутящий момент от пружины и реактора к стрелкам, словно непрерывное течение реки Нарвы.',
      historicalContext:
        'Две каменные рыбы на брусчатке — это хариусы с герба Нарвы, символ богатой реки. Они изогнуты навстречу друг другу, образуя замкнутый круг, как часовые колёса. Именно здесь рождается загадка к финалу: почему когда-то на гербе была одна рыба, а потом их стало две?',
    },
    et: {
      stageTitle: 'Jõe Sümbol',
      artifactName: 'Kaks Kuldkala',
      location: 'Kivikalad raekoja fassaadi ees',
      riddle:
        'Pööra nägu raekoja poole ja astu esitrepist veidi paremale fassaadi ette. Narva vapil ujuvad nad jões, kuid kaks kivikuju on kerkinud otse tumedale sillutisele.',
      discoveryStory:
        'Need on kaks harjust — Narva vapi põhisümbol, mis meenutab rikast jõge ja kalapüüki. Kuid kas teadsid, et kunagi oli linna vapil vaid üks kala? Vastus ootab sind soojas!',
      mechanismRole:
        'Paarishammasratas. Kalad pöörlevad teineteise järel ringis ning kannavad jõu vedrust ja reaktorist sujuvalt osutitele, otsekui Narva jõe katkematu vool.',
      historicalContext:
        'Kaks kivikala sillutisel on Narva vapi harjused — rikka jõe sümbol. Nad kaarduvad teineteise poole nagu kellaratas ning juhatavad finaalimõistatuseni: miks oli vapil kunagi üks kala ja hiljem kaks?',
    },
    en: {
      stageTitle: 'Symbol of the River',
      artifactName: 'Two Golden Fishes',
      location: 'Stone fish sculptures by the Town Hall facade',
      riddle:
        'Turn back toward the Town Hall and walk just to the right of the grand staircase. On Narva’s coat of arms they swim in the river, yet two carved stone figures have surfaced right onto the dark cobblestones.',
      discoveryStory:
        'These are two graylings — the signature emblem of Narva’s coat of arms, celebrating its bountiful river. Yet did you know the city’s emblem once showed only a single fish? The answer awaits indoors in the warmth!',
      mechanismRole:
        'A twin gear drive. Swimming head-to-tail along a brass toothed ring, they smoothly transfer torque from the spring and reactor to the hands like the unbroken flow of the Narva River.',
      historicalContext:
        'The two stone fish on the cobblestones depict the graylings from Narva’s coat of arms. Curved into a circle like a clock gear, they set up the final mystery: why did the city once bear one fish, and later two?',
    },
  },
  {
    step: 11,
    code: 'kurg-seal',
    artifactId: 'seal',
    pointNumber: 12,
    ru: {
      stageTitle: 'Печать времени — ФИНАЛ',
      artifactName: 'Большая Печать Нарвы',
      location: 'Три исторические печати на правой стене холла Ратуши',
      riddle:
        'Вернись в тёплый холл Ратуши и подойди к правой стене, где в рамах висят три круглых стража времени. Найди печать, где под короной плывёт одна рыба, и ту, где их уже две.',
      discoveryStory:
        'Поздравляем! Ты собрал все 11 деталей! Большая Печать Нарвы встаёт в замок постамента, Биржевой Гонг отбивает 12:00, и часы Золотого Журавля снова идут!',
      mechanismRole:
        'Финальный ключ-замок. Блокирует корпус в рабочем положении, замыкает энергетический контур и официально запускает городские часы.',
      historicalContext:
        'Триумфальное возвращение в тепло к трём историческим печатям на стене холла: 1385 г. (одна рыба под короной), 1426 г. (печать Ливонского ордена с клеверным крестом) и 1585 г. (герб короля Иоганна III с двумя рыбами, мечом, саблей и пушечными ядрами).',
    },
    et: {
      stageTitle: 'Aja Pitser — FINAAL',
      artifactName: 'Narva Suur Pitser',
      location: 'Kolm ajaloolist pitserit raekoja fuajee paremal seinal',
      riddle:
        'Tule tagasi sooja raekoja fuajeesse ja astu parema seina äärde, kus raamides ripuvad kolm ümmargust aja valvurit. Leia pitser, millel ujub krooni all üks kala, ja see, millel on neid juba kaks.',
      discoveryStory:
        'Palju õnne! Kogusid kokku kõik 11 detaili! Narva Suur Pitser lukustub alusesse, Börsigong lööb 12:00 ja Kuldse Kure kell käib taas!',
      mechanismRole:
        'Finaalne võti-lukk. Lukustab korpuse tööasendisse, sulgeb energiaringi ja käivitab pidulikult linna kellad.',
      historicalContext:
        'Pidulik tagasipöördumine sooja fuajeesse kolme ajaloolise pitseri juurde: 1385 (üks kala krooni all), 1426 (Liivi ordu pitser ristikheinaristiga) ja 1585 (kuningas Johan III vapp kahe kala, mõõga, saabli ja kahurikuulidega).',
    },
    en: {
      stageTitle: 'Seal of Time — FINALE',
      artifactName: 'Great Seal of Narva',
      location: 'Three historical seals on the right wall of the Town Hall foyer',
      riddle:
        'Return into the warm Town Hall foyer and approach the right-hand wall, where three circular guardians of time hang in frames. Find the seal with one fish beneath a crown, and the one that already holds two.',
      discoveryStory:
        'Congratulations! You have gathered all 11 parts! The Great Seal of Narva locks into the pedestal, the Exchange Gong strikes 12:00, and the Golden Crane’s clock ticks once again!',
      mechanismRole:
        'The final locking key. It secures the stone frame, completes the energy circuit, and officially starts the city clock.',
      historicalContext:
        'A triumphant return to the warm foyer and the three framed seals: 1385 (one fish beneath a crown), 1426 (Livonian Order seal with clover cross), and 1585 (King John III’s arms with two fish, sword, sabre, and cannonballs).',
    },
  },
];

export const TOTAL_STAGES = QUEST_STAGES.length;

export function getStageByStep(step) {
  return QUEST_STAGES.find((s) => s.step === step) || null;
}

export function getStageByCode(code) {
  if (!code) return null;
  const normalized = String(code).trim().toLowerCase();
  return QUEST_STAGES.find((s) => s.code === normalized) || null;
}

export function getStageLocalized(stage, lang) {
  if (!stage) return null;
  return stage[lang] || stage.en || stage.ru;
}
