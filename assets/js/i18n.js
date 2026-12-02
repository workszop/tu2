// ─── Translations ───
// Flat dictionary: T[lang][key]. English page content lives in the HTML itself
// (elements marked with data-i18n="key"), so T.en only holds strings that are
// rendered by site.js (drawer, footer, cookie banner). T.pl holds everything.
// Lookup order in t(key): T[lang] → T.en → text captured from the HTML.

const FORBES_URL = 'https://www.forbes.com/sites/bernardmarr/2020/08/14/how-to-identify-the-best-ai-opportunities-for-your-business--in-2-simple-steps/?';

const T = {
  en: {
    'chrome.skip': 'Skip to content',
    'chrome.menuOpen': 'Open navigation',
    'chrome.menuClose': 'Close navigation',
    'chrome.language': 'Language',
    'chrome.siteNav': 'Site',
    'footer.tagline': 'High-end ultrasound scanners for veterinary practices.',
    'footer.address': 'Lublin, Poland',
    'footer.hours': 'Monday–Friday, 9 am–5 pm',
    'footer.connect': 'Connect with us',
    'footer.copyright': 'Copyright © 2021 vet-eye - All Rights Reserved.',
    'cookie.title': 'This website uses cookies.',
    'cookie.text': 'We use cookies to analyze website traffic and optimize your website experience. If you accept, your data will be aggregated with all other user data.',
    'cookie.decline': 'Decline',
    'cookie.accept': 'Accept',
  },

  pl: {
    // ─── Shared chrome ───
    'chrome.skip': 'Przejdź do treści',
    'chrome.menuOpen': 'Otwórz menu',
    'chrome.menuClose': 'Zamknij menu',
    'chrome.language': 'Język',
    'chrome.siteNav': 'Strona',
    'nav.home': 'Start',
    'nav.products': 'Produkty',
    'nav.ultrasonography': 'Ultrasonografia',
    'nav.technology': 'Technologia',
    'nav.company': 'Firma',
    'nav.contact': 'Kontakt',
    'footer.address': 'Lublin, Polska',
    'footer.hours': 'Poniedziałek – piątek: 9:00–17:00',
    'footer.connect': 'Znajdź nas w sieci',
    'footer.copyright': 'Copyright © 2021 vet-eye – Wszelkie prawa zastrzeżone.',
    'cta.quote': 'Poproś o wycenę',
    'img.dogUltrasound': 'Badanie USG brzucha psa przy wsparciu asystentki',
    'img.probe': 'Dłoń w rękawiczce przykłada głowicę USG do wygolonego brzucha psa',
    'img.scanRoom': 'Gabinet weterynaryjny z aparatem USG i wyściełanym stołem',
    'cta.title': 'Dobierzemy ultrasonograf do Twojej lecznicy',
    'cta.text': 'Napisz, jakie zwierzęta badasz i jak pracujesz. Odpowiadamy w ciągu 48 godzin.',
    'footer.tagline': 'Wysokiej klasy ultrasonografy dla lecznic weterynaryjnych.',
    'stats.sites': 'lokalizacje',
    'stats.employees': 'pracowników',
    'stats.clinics': 'lecznic weterynaryjnych codziennie korzysta z naszego sprzętu',
    'cookie.title': 'Ta strona używa plików cookie.',
    'cookie.text': 'Używamy plików cookie, żeby analizować ruch na stronie i dopasowywać ją do Twoich potrzeb. Jeśli zaakceptujesz pliki cookie, Twoje dane zostaną połączone z danymi pozostałych użytkowników.',
    'cookie.decline': 'Odrzuć',
    'cookie.accept': 'Akceptuj',

    // ─── Home ───
    'home.metaTitle': 'vet-eye | Ultrasonografy weterynaryjne',
    'home.metaDesc': 'vet-eye projektuje i produkuje wysokiej klasy ultrasonografy dla lecznic weterynaryjnych. Codziennie pracuje na nich ponad 10 000 lecznic.',
    'home.title': 'Liczy się to, co w środku.',
    'home.intro': 'Ultrasonografy vet-eye pokazują lekarzowi weterynarii to, czego nie widać na stole zabiegowym. Sami je projektujemy i produkujemy, a codziennie pracuje na nich ponad 10 000 lecznic.',
    'home.eyebrow': 'USG weterynaryjne',
    'home.productsTitle': 'Ultrasonograf dopasowany do Twojej pracy',
    'home.statsTitle': 'Sprzęt, na którym lecznice pracują codziennie',
    'tile.proKey': 'Nasz najostrzejszy obraz, gotowy do badania w niecałe 25 sekund',
    'tile.portable': 'Obraz z najwyższej półki, który zabierzesz wszędzie',
    'tile.pro70': 'W pełni cyfrowy, skonfigurowany pod Twoją lecznicę',
    'home.ctaProducts': 'Zobacz produkty',

    // ─── Products ───
    'products.metaTitle': 'Produkty | vet-eye',
    'products.metaDesc': 'Ultrasonografy weterynaryjne: vet pro-key 75, vet portable 15 i vet pro 70.',
    'products.title': 'Ultrasonografy stworzone dla lecznic weterynaryjnych',
    'products.lead': 'Trzy przenośne aparaty i jeden cel: obraz, któremu możesz zaufać, gdziekolwiek jest pacjent.',
    'products.proKey': `<p><strong>vet pro-key 75</strong> daje najostrzejszy obraz w naszej ofercie, a przy tym jest trwały, niezawodny i łatwy do utrzymania w czystości.</p>
<ul>
  <li>Pracuje na opcjonalnym stojaku albo bez niego</li>
  <li>Szerokokątny wyświetlacz z powłoką antyrefleksyjną jest czytelny przy każdym oświetleniu</li>
  <li>Najczęściej używane funkcje masz zawsze pod ręką, a gładzik z przyciskiem wyboru ułatwia precyzyjną nawigację</li>
  <li>Niskoprofilowe przyciski z wyczuwalnym klikiem łatwo wytrzeć do czysta</li>
  <li>Silikonowa klawiatura uszczelniona aż do krawędzi nie przepuszcza płynów i łatwo ją zdezynfekować</li>
  <li>Gotowy do badania w mniej niż 25 sekund od zimnego startu</li>
</ul>`,
    'products.portable': '<p><strong>vet portable 15</strong> to obraz z najwyższej półki w aparacie, który łatwo zabrać na każdą wizytę. Zaprojektowaliśmy go z myślą o jak najwyższej skuteczności diagnostycznej, gdziekolwiek jest pacjent.</p>',
    'products.pro70': '<p><strong>vet pro 70</strong> jest przenośny, w pełni cyfrowy i sterowany programowo, więc dopasujesz go do swojej lecznicy. Wybierasz konfigurację i zestaw funkcji, a aparat wyświetla obrazy wysokiej rozdzielczości w czasie rzeczywistym.</p>',

    // ─── Ultrasonography ───
    'ultrasonography.metaTitle': 'Ultrasonografia | vet-eye',
    'ultrasonography.metaDesc': 'Czym jest USG w weterynarii, do czego służy i czy opłaca się lecznicy.',
    'ultrasonography.title': 'Co pokazuje USG i dlaczego się opłaca',
    'ultrasonography.body': `<p>Badanie ultrasonograficzne (USG, sonografia) polega na skierowaniu na wybraną część ciała fal dźwiękowych o wysokiej częstotliwości, dzięki czemu powstaje obraz wnętrza ciała. W badaniu USG nie używa się promieniowania jonizującego (rentgenowskiego). Obraz powstaje w czasie rzeczywistym, więc widać na nim budowę i ruch narządów wewnętrznych, a także krew płynącą w naczyniach. Badanie można wykonać przy minimalnym unieruchomieniu zwierzęcia lub po lekkiej sedacji.</p>
<h3>Co widać w USG jamy brzusznej</h3>
<p>USG jamy brzusznej pozwala ocenić:</p>
<ul>
  <li>nerki</li>
  <li>wątrobę</li>
  <li>pęcherzyk żółciowy</li>
  <li>trzustkę</li>
  <li>śledzionę</li>
  <li>naczynia krwionośne jamy brzusznej</li>
</ul>
<p>Pod kontrolą USG lekarze weterynarii wprowadzają też cienką igłę w zmienioną chorobowo tkankę, żeby pobrać materiał do biopsji.</p>
<h3>Co pomaga rozpoznać</h3>
<ul>
  <li>ból brzucha</li>
  <li>zapalenie trzustki</li>
  <li>powiększenie narządu jamy brzusznej</li>
  <li>kamienie w nerkach lub pęcherzu moczowym</li>
  <li>zespolenia wrotno-oboczne</li>
</ul>
<p>W biopsji igłowej pobiera się z narządu próbkę komórek do badań laboratoryjnych.</p>`,
    'ultrasonography.learnTitle': 'Zasada działania',
    'ultrasonography.learnText': 'Na stronie o technologii wyjaśniamy, jak działa obrazowanie ultrasonograficzne.',
    'ultrasonography.learnButton': 'Czytaj o technologii',
    'ultrasonography.worthTitle': 'Czy USG się opłaca?',
    'ultrasonography.worthBody': `<p>W ostatnich latach USG stało się w weterynarii standardem. Lecznice inwestują w ultrasonograf najczęściej z tych powodów:</p>
<ul>
  <li>postęp technologiczny</li>
  <li>ceny przystępne dla lekarzy i dla właścicieli zwierząt</li>
  <li>niższe koszty diagnostyki</li>
  <li>nowe zastosowania diagnostyczne i nisze specjalistyczne</li>
  <li>więcej pacjentów ze skierowań</li>
</ul>
<h3>Jak rozwinęła się technologia</h3>
<p>Dzisiejsze ultrasonografy weterynaryjne są łatwiejsze w obsłudze, mają wyższą rozdzielczość i lepszy kontrast obrazu. Można na nich wiarygodnie uwidocznić mniejsze narządy i dostrzec subtelniejsze zmiany, a diagnozę postawić szybciej i łatwiej, niż było to do pomyślenia jeszcze 5 lat temu. Automatyczna optymalizacja obrazu zdejmuje z lekarzy i techników weterynarii żmudne ustawianie aparatu, więc mogą skupić się na szybszej i trafniejszej diagnozie.</p>
<h3>Ile kosztuje ultrasonograf</h3>
<p>Ultrasonograf weterynaryjny z podstawowym zestawem głowic kosztuje średnio od 18 000 do 30 000 dolarów. Cena zależy od tego, czy aparat jest przenośny, czy stacjonarny, od liczby i rodzaju głowic oraz od dodatkowych funkcji oprogramowania, na przykład wbudowanych modułów, które podpowiadają na bieżąco w trakcie badania.</p>
<p>To duży wydatek i wielu lekarzy się przed nim waha. Najnowsze dane Uniwersytetu Illinois i American Animal Hospital Association (AAHA) pokazują jednak, że w większości lecznic USG od razu zaczyna przynosić przychód.</p>
<h3>Ile przynosi badanie</h3>
<p>Stawka za badanie USG zależy od konkretnej procedury, ale nawet przy ostrożnych szacunkach większość lecznic zaczyna na nim zarabiać od razu. AAHA przeanalizowała dane z 2015 roku i wyliczyła, że średnia cena badania jamy brzusznej wynosi:</p>
<ul>
  <li>275 dolarów w dużych miastach</li>
  <li>231 dolarów w miasteczkach</li>
  <li>121 dolarów na terenach wiejskich</li>
</ul>
<p>Nowsze badanie Wydziału Medycyny Weterynaryjnej Uniwersytetu Illinois w Urbana-Champaign szacuje średni koszt badania jamy brzusznej w latach 2016–2017 na 260 dolarów. Kwota ta nie obejmuje przychodów z innych badań USG, takich jak diagnostyka ciąży, echokardiografia czy cystocenteza.</p>
<p>Przy takim koszcie sprzętu inwestycja zwraca się zwykle przy 5–6 badaniach miesięcznie.</p>
<h3>Rozwój lecznicy</h3>
<p><strong>Więcej klientów z polecenia</strong><br>Właściciele zwierząt ufają lekarzowi, który pracuje najnowocześniejszymi metodami. USG ma tyle zastosowań, że okazji do wyjaśnienia, jak działa i co daje ich zwierzęciu, nie zabraknie. Zadowoleni klienci polecają lecznicę znajomym, rodzinie i współpracownikom.</p>
<p><strong>Wyspecjalizowane nisze</strong><br>USG jest niezbędne w opiece nad zwierzętami w ogrodach zoologicznych, ssakami morskimi, końmi i przeżuwaczami. Z przenośnym ultrasonografem możesz oferować usługi także w tych niszach.</p>
<h3>Wniosek</h3>
<p>Większości lekarzy weterynarii USG od razu podnosi przychody i nawet przy ostrożnych szacunkach zakup ultrasonografu to rozsądna inwestycja. Lecznica, która oferuje USG, zyskuje nowe źródła przychodu, a do tego lojalnych klientów i polecenia.</p>`,

    // ─── Technology ───
    'technology.metaTitle': 'Technologia | vet-eye',
    'technology.metaDesc': 'Jak działa ultrasonografia: prezentacja B, głowice i częstotliwość, dopplerowskie obrazowanie przepływów, ograniczenia metody i typowe badania.',
    'technology.title': 'Technologia',
    'technology.articleTitle': 'Jak działa ultrasonografia',
    'technology.lead': 'Od impulsu dźwięku do ruchomego obrazu i od szarej tkanki do przepływu krwi pokazanego w kolorze.',
    'technology.intro': '<p>Ultrasonografia to druga najczęściej stosowana metoda obrazowania w praktyce weterynaryjnej. Wykorzystuje fale ultradźwiękowe o częstotliwości 1,5–15 megaherców (MHz), a obraz struktur ciała powstaje na podstawie układu ech odbitych od badanych tkanek i narządów.</p>',
    'technology.fact1Num': '1,5–15 MHz',
    'technology.fact1Label': 'zakres częstotliwości w diagnostyce USG',
    'technology.fact2Num': 'ok. 24 cm',
    'technology.fact2Label': 'głębokość, którą pokazuje większość aparatów',
    'technology.fact3Num': '1540 m/s',
    'technology.fact3Label': 'prędkość dźwięku w tkankach miękkich',
    'technology.formTitle': 'Jak powstaje obraz',
    'technology.formText': '<p>Obraz można wyświetlać w kilku formatach. Najbardziej znany, i to on daje właściwy obraz anatomiczny, to prezentacja B (B-mode) w skali szarości. Wiązkę dźwięku wytwarza głowica przyłożona do ciała zwierzęcia i sprzężona z nim akustycznie za pomocą żelu. Głowica wysyła w głąb ciała ultrakrótki impuls dźwięku, po czym przełącza się w tryb odbioru.</p><p>Echa powstają tam, gdzie wiązka zmienia prędkość, czyli przy przejściu z tkanki o jednej gęstości do tkanki o innej gęstości, nawet jeśli zmiana zachodzi na poziomie niemal mikroskopowym. Im większa zmiana prędkości, tym silniejsze echo. Niewielka część tych ech wraca do głowicy, która zamienia ich energię z powrotem na impulsy elektryczne rejestrowane przez komputer ultrasonografu.</p><p>Zapisywane są: siła echa, czas, po jakim echo wróciło od wysłania impulsu, oraz kierunek wysłanej wiązki. Z informacji z wielu ech aparat tworzy obraz, który odpowiada wyglądowi tkanek przeciętych w tej samej płaszczyźnie na preparacie anatomicznym.</p>',
    'technology.realTitle': 'Obraz w czasie rzeczywistym',
    'technology.realText': '<p>W nowoczesnych aparatach wiązka przemiata ciało wiele razy na sekundę, dzięki czemu powstaje dynamiczny obraz w czasie rzeczywistym, zmieniający się wraz z ruchem głowicy. Taki obraz łatwiej zinterpretować, a badający może prowadzić głowicę tak długo, aż uzyska zadowalający obraz.</p><p>Obraz można wtedy zamrozić i zapisać w formacie cyfrowym, także jako krótki fragment badania w czasie rzeczywistym. Podobnie jak w radiografii i innych systemach obrazowania medycznego, przyjętym formatem cyfrowych obrazów USG jest standard DICOM.</p>',
    'technology.scanCaption': 'Obraz na ekranie aparatu.',
    'technology.probeTitle': 'Głowice i częstotliwość',
    'technology.probeText': '<p>Od głowicy zależy, co zobaczy badający. Głowica liniowa daje prostokątny obraz i pracuje na wyższych częstotliwościach, więc służy do struktur położonych płytko pod skórą. Głowica konweksowa rozkłada wiązkę w wachlarz, który obejmuje jamę brzuszną. Głowica sektorowa (phased array) ma małe czoło, mieści się między żebrami i służy do badania serca.</p><p>Wybór częstotliwości to kompromis. Tkanka szybciej pochłania wysokie częstotliwości, mniej więcej 0,5 decybela na centymetr na każdy megaherc, więc wiązka o wysokiej częstotliwości słabnie wcześniej. Krótsza fala pokazuje za to drobniejsze szczegóły. Małych pacjentów i struktury blisko powierzchni bada się na wysokich częstotliwościach. Duże psy i głęboko położone narządy wymagają niższych.</p>',
    'img.probes': 'Głowice USG obok siebie: liniowa, konweksowa i sektorowa',
    'chart.depthTitle': 'Wyższa częstotliwość sięga płycej',
    'chart.depthSub': 'Głębokość, na którą użytecznie sięga wiązka, w centymetrach',
    'chart.waveTitle': 'Wyższa częstotliwość pokazuje drobniejsze szczegóły',
    'chart.waveSub': 'Długość fali w tkance miękkiej, w milimetrach',
    'chart.freqAxis': 'Częstotliwość głowicy (MHz)',
    'chart.freqNote': 'Obliczone dla tkanki miękkiej: tłumienie 0,5 dB na cm na MHz, zapas 60 dB na drogę w głąb i z powrotem, prędkość dźwięku 1540 m/s. Rzeczywiste wartości zależą od tkanki i aparatu.',
    'technology.flowEyebrow': 'USG dopplerowskie',
    'technology.flowTitle': 'Jak zobaczyć przepływ krwi',
    'technology.flowText': '<p>Prezentacja B pokazuje, gdzie leżą tkanki. USG dopplerowskie dodaje to, co się przez nie przemieszcza. Echa odbite od poruszających się krwinek wracają z nieco inną częstotliwością niż wysłana: wyższą, gdy krew płynie w stronę głowicy, i niższą, gdy się od niej oddala. To przesunięcie dopplerowskie jest proporcjonalne do prędkości krwi, więc aparat może przeliczyć je na prędkość i kierunek przepływu.</p><p>Na obrazie kolorowym przepływ w stronę głowicy zwyczajowo oznacza się na czerwono, a przepływ od głowicy na niebiesko. Kolory opisują kierunek względem głowicy. Nie odróżniają tętnic od żył.</p>',
    'dg.title': 'Jak powstaje przesunięcie dopplerowskie',
    'dg.probe': 'Głowica',
    'dg.beam': 'Wiązka dźwięku',
    'dg.toward': 'W stronę głowicy: wyższa częstotliwość',
    'dg.away': 'Od głowicy: niższa częstotliwość',
    'dg.angle': 'kąt θ',
    'dg.formula': 'Przesunięcie dopplerowskie = 2 × częstotliwość nadawana × prędkość krwi × cos θ ÷ prędkość dźwięku',
    'technology.modesTitle': 'Cztery sposoby pokazania przepływu',
    'technology.mode1Title': 'Doppler kolorowy',
    'technology.mode1Text': 'Nakłada na obraz w prezentacji B kolorową mapę średniej prędkości i kierunku, w ramce ustawionej przez badającego. Od razu widać, gdzie płynie krew, w którą stronę i gdzie przepływ jest zaburzony.',
    'technology.mode2Title': 'Doppler mocy',
    'technology.mode2Text': 'Pokazuje siłę sygnału dopplerowskiego zamiast prędkości. Jest czulszy na wolny przepływ w małych naczyniach i mniej zależy od kąta, ale w podstawowej postaci nie podaje kierunku.',
    'technology.mode3Title': 'Doppler fali pulsacyjnej',
    'technology.mode3Text': 'Mierzy przepływ w jednej małej bramce na wybranej głębokości i rysuje go jako spektrum: prędkość w czasie, uderzenie po uderzeniu. Największa prędkość, jaką potrafi zmierzyć, jest ograniczona.',
    'technology.mode4Title': 'Doppler fali ciągłej',
    'technology.mode4Text': 'Nadaje i odbiera bez przerwy, dlatego mierzy bardzo duże prędkości, na przykład strumień krwi w zwężonej zastawce serca. W zamian nie określa, na jakiej głębokości wzdłuż wiązki leży przepływ.',
    'technology.angleTitle': 'Kąt ma znaczenie',
    'technology.angleText': '<p>Przesunięcie zależy od kąta między wiązką a kierunkiem przepływu. Jest największe, gdy wiązka biegnie wzdłuż naczynia, i znika przy 90°, gdzie aparat nie widzi przepływu wcale. Prędkości mierzy się więc przy kącie mniejszym niż około 60°, a aparat koryguje wynik o kąt ustawiony przez badającego.</p>',
    'chart.angleTitle': 'Przesunięcie dopplerowskie maleje ze wzrostem kąta',
    'chart.angleSub': 'Przesunięcie dopplerowskie w kilohercach',
    'chart.angleAxis': 'Kąt między wiązką a przepływem',
    'chart.angleNote': 'Obliczone dla głowicy 5 MHz i krwi płynącej z prędkością 1 m/s.',
    'technology.aliasTitle': 'Gdy przepływ jest za szybki',
    'technology.aliasText': '<p>Doppler fali pulsacyjnej i doppler kolorowy próbkują przepływ raz na każdy impuls. Gdy krew płynie szybciej, niż nadąża próbkowanie, czyli powyżej granicy Nyquista równej połowie częstotliwości powtarzania impulsów, pojawia się aliasing: najszybszy przepływ „zawija się” i wygląda, jakby biegł w przeciwną stronę. Artefakt usuwa zwiększenie skali prędkości, przesunięcie linii bazowej, wybór niższej częstotliwości albo przejście na doppler fali ciągłej.</p>',
    'technology.useTitle': 'Do czego służy',
    'technology.useText': '<p>W sercu doppler pokazuje niedomykalne lub zwężone zastawki oraz nieprawidłowe połączenia między jamami serca i naczyniami, a także mierzy, jak szybko płynie przez nie krew. W jamie brzusznej pomaga znaleźć zespolenia wrotno-oboczne, pokazuje, czy narząd lub guz jest ukrwiony, i pozwala odróżnić naczynie od przewodu lub torbieli.</p>',
    'img.echoDoppler': 'Lekarka weterynarii bada psa; monitor pokazuje przepływ krwi na czerwono i niebiesko',
    'technology.echoCaption': 'Doppler kolorowy na monitorze podczas badania.',
    'img.dopplerScreen': 'Monitor aparatu USG z ramką dopplera kolorowego, w której widać czerwony i niebieski przepływ',
    'technology.screenCaption': 'Kolorowa ramka na obrazie w skali szarości. Ilustracja, nie obraz diagnostyczny.',
    'technology.beyondTitle': 'Więcej niż obraz w skali szarości',
    'technology.adv1Title': 'Obrazowanie harmoniczne',
    'technology.adv1Text': 'Aparat odbiera echa o częstotliwości dwa razy wyższej od nadawanej. Te echa harmoniczne powstają głębiej w tkance, co ogranicza zakłócenia i artefakty przy powierzchni i daje czystszy obraz o lepszym kontraście.',
    'technology.adv2Title': 'Elastografia',
    'technology.adv2Text': 'Tworzy mapę sztywności tkanki na podstawie tego, jak odkształca się ona pod naciskiem albo jak szybko rozchodzi się w niej fala poprzeczna. Sztywność to informacja, której sam obraz w skali szarości nie zawiera.',
    'technology.adv3Title': 'USG z kontrastem',
    'technology.adv3Text': 'Mikropęcherzyki gazu podane dożylnie pozostają w naczyniach krwionośnych i silnie odbijają dźwięk. Pokazują w czasie rzeczywistym, jak krew wypełnia narząd lub zmianę, aż po najdrobniejsze naczynia.',
    'technology.limitsTitle': 'Ograniczenia metody',
    'technology.limitsText': '<p>Ultrasonografią nie da się badać tkanek wypełnionych gazem ani tkanek kostnych. Na granicy tkanki miękkiej i gazu wiązka odbija się w całości, a na granicy tkanki miękkiej i kości jest pochłaniana. Gaz i kość rzucają też „cień” na narządy położone za nimi. Gazy jelitowe mogą utrudniać obrazowanie sąsiednich narządów jamy brzusznej, a serce trzeba obrazować z takich miejsc, w których wiązka nie musi przechodzić przez płuca.</p><p>Ograniczona jest również głębokość, na jaką można zbadać tkanki. Większość aparatów pokazuje tkanki do głębokości ok. 24 cm, ale obraz bywa tam mocno zaszumiony. Dzieje się tak, bo większość ech nie wraca prosto do głowicy, tylko odbija się w innym kierunku. Na głębokości 24 cm wiązka traci tyle energii, że echa są zbyt słabe, żeby aparat odróżnił je od tła szumów elektronicznych.</p><p>Poza tym część ech, które nie odbiły się bezpośrednio, może wrócić do głowicy po odbiciu od tkanki leżącej poza torem wiązki. Takie echa wracają później i są wyświetlane w fałszywym miejscu, co dodaje szumu do obrazu. W ośrodkach płynnych, takich jak pęcherz moczowy, wiązka traci znacznie mniej energii, więc jeśli przechodzi przez taki ośrodek, maksymalną głębokość badania można zwiększyć kosztem rozdzielczości czasowej.</p>',
    'technology.examsTitle': 'Typowe badania',
    'technology.examsText': '<p>USG pozwala ocenić większość tkanek miękkich, w tym mięśnie, ścięgna i więzadła, ale u małych zwierząt nadal najczęściej bada się serce i narządy jamy brzusznej. Struktury jamy brzusznej należy oceniać systematycznie. Każdy badający wypracowuje własny schemat pełnej oceny jamy brzusznej, a systematyczność daje pewność, że żadna struktura nie zostanie pominięta.</p><p>Dawniej narządy takie jak nadnercza i trzustka były widoczne tylko wtedy, gdy były zmienione chorobowo i powiększone. Nowoczesny aparat w rękach doświadczonego badającego daje jednak obrazy takiej jakości, że prawidłowe nadnercza, trzustkę i węzły chłonne widać rutynowo nawet u dużych psów.</p>',
    'chart.tick2_5': '2,5',
    'chart.tick7_5': '7,5',
    'chart.wave2_5': '0,62 mm',
    'chart.wave5': '0,31 mm',
    'chart.wave7_5': '0,21 mm',
    'chart.wave10': '0,15 mm',
    'chart.wave15': '0,10 mm',
    'chart.shift0': '6,5 kHz',
    'chart.shift30': '5,6 kHz',
    'chart.shift60': '3,2 kHz',
    'technology.linksTitle': 'Więcej na ten temat',
    'technology.ctaTitle': 'W stronę klinicznych zastosowań sztucznej inteligencji w obrazowaniu ultrasonograficznym',
    'technology.ctaButton': 'Przeczytaj artykuł',

    // ─── Company ───
    'company.metaTitle': 'Firma | vet-eye',
    'company.metaDesc': 'O vet-eye: kim jesteśmy, nasze wartości, firma w liczbach, relacje inwestorskie i blog firmowy.',
    'company.title': 'Budujemy ultrasonografy, na których polegają lekarze weterynarii',
    'company.whoTitle': 'Kim jesteśmy',
    'company.whoText': '<p>vet-eye projektuje i produkuje wysokiej klasy ultrasonografy weterynaryjne. Nasz zespół liczy ponad 45 osób i ma siedzibę w Lublinie, a na naszym sprzęcie codziennie pracuje ponad 10 000 lecznic.</p>',
    'company.valuesTitle': 'Czym się kierujemy',
    'company.valuesText': '<p>Kierujemy się nauką i wspieramy badania, które poprawiają zdrowie i dobrostan zwierząt.</p><p>Stoimy po stronie lekarzy weterynarii, którzy dbają o zdrowie zwierząt.</p><p>Lubimy nowe pomysły i nie boimy się zmian.</p>',
    'company.numbersTitle': 'vet-eye w liczbach',
    'company.investorTitle': 'Relacje inwestorskie',
    'company.investorLead': 'W 2020 roku vet-eye osiągnęło 16,2 mln dolarów przychodu, o 27,8% więcej niż w 2019 roku. List prezesa, pełną prezentację i sprawozdanie finansowe znajdziesz poniżej.',
    'company.letter': 'List prezesa zarządu',
    'company.read': 'Czytaj',
    'letter.metaTitle': 'List prezesa zarządu | vet-eye',
    'letter.metaDesc': 'Dr Jan Kot, prezes zarządu Vet-Eye S.A., o wynikach za 2020 rok i planach na 2021 rok.',
    'letter.back': 'Wróć do relacji inwestorskich',
    'letter.title': 'List prezesa zarządu',
    'letter.date': '29 kwietnia 2021',
    'letter.body': `<p>Szanowni Akcjonariusze,</p>
<p>w roku zakończonym 31 grudnia 2020 r. przychody wzrosły o 27,8% do 16,2 mln USD, a marża brutto zwiększyła się do 66,1% z 56,5% rok wcześniej. Spółka osiągnęła zysk operacyjny w wysokości 0,9 mln USD, podczas gdy w 2019 roku poniosła stratę operacyjną 3,1 mln USD. Zysk netto wyniósł 2,8 mln USD wobec straty netto 2,5 mln USD rok wcześniej. Obejmuje on 2,6 mln USD niepieniężnych zysków z wyceny warrantów i pochodnego zobowiązania z tytułu akcji uprzywilejowanych.</p>
<p>Wyniki poprawiły się, bo sprzedaż rosła szybciej niż koszty. Koszt własny sprzedaży pozostał na poziomie 5,5 mln USD, więc cały dodatkowy przychód przełożył się na zysk brutto ze sprzedaży, który wzrósł o 49,5% do 10,7 mln USD. Koszty operacyjne spadły o 3,5%, w tym koszty ogólnego zarządu o 11,8%. Jednocześnie zwiększyliśmy wydatki na badania i rozwój o 11,8% do 1,2 mln USD.</p>
<p>Wzmocniliśmy też bilans. Środki pieniężne wzrosły o 16,6% do 2,8 mln USD, a kapitał własny o 45,0% do 4,1 mln USD. Zobowiązania z tytułu obligacji spadły z 5,9 mln USD do 2,6 mln USD, a odroczona płatność za przejęcie z 1,65 mln USD do 0,45 mln USD. W ciągu roku wyemitowaliśmy akcje uprzywilejowane o wartości 2,5 mln USD.</p>
<h2>Plany na 2021 rok</h2>
<p>Z naszych aparatów korzysta codziennie ponad 10 000 lecznic weterynaryjnych, a światowy rynek ultrasonografii weterynaryjnej ma do 2028 roku osiągnąć wartość 488,9 mln USD i rosnąć o 11% rocznie (Grand View Research, Inc.). Nasze najbliższe cele:</p>
<ul>
<li><strong>Partnerstwa kliniczne:</strong> poszerzamy współpracę z liderami klinicznymi.</li>
<li><strong>Ekspansja handlowa:</strong> szukamy partnerów w różnych typach placówek, specjalizacjach i regionach, aby przyspieszyć wdrożenia.</li>
<li><strong>Innowacje:</strong> dalej inwestujemy w badania i rozwój.</li>
</ul>
<p>Zamierzamy też inwestować w sztuczną inteligencję. Widzimy możliwości wykorzystania AI do usprawnienia naszej działalności operacyjnej i lepszej obsługi klientów i będziemy je stopniowo rozwijać.</p>
<p>Dziękuję za zainteresowanie naszą spółką, naszymi produktami i usługami.</p>
<p class="signature">Z poważaniem<br><strong>dr Jan Kot</strong><br>prezes zarządu</p>`,
    'company.presentationHref': 'assets/docs/2020-investor-presentation-pl.pdf?v=47e42e2a',
    'company.presentation': 'Prezentacja dla inwestorów 2020 (PDF)',
    'company.statement': 'Sprawozdanie finansowe 2020 (PDF)',
    'company.download': 'Pobierz',
    'blog.title': 'Z naszego bloga',
    'blog.continue': 'Czytaj dalej',
    'blog.allPosts': 'Wszystkie wpisy',
    'blog.recent': 'Najnowsze wpisy',
    'blog.share': 'Udostępnij wpis:',
    'blog.shareFacebook': 'Udostępnij na Facebooku',
    'blog.shareTwitter': 'Udostępnij na Twitterze',
    'blog.datasetsTitle': 'Siedem nowych zbiorów danych do trenowania weterynaryjnej AI',
    'blog.dateDec2': '2 grudnia 2026',
    'blog.dateDec2Short': '2 gru 2026',
    'blog.dateNov13': '13 listopada 2026',
    'blog.dateNov13Short': '13 lis 2026',
    'blog.codingTitle': 'Dostrajanie modeli bazowych do kodowania rozpoznań w dokumentacji weterynaryjnej',
    'blog.surveyTitle': 'Zastosowania AI w cyfrowej weterynarii: przegląd systematyczny',
    'blog.dateMar22': '22 marca 2022',
    'blog.dateOct27': '27 października 2021',
    'blog.dateMar22Short': '22 mar 2022',
    'blog.dateOct27Short': '27 paź 2021',
    'blog.aiTitle': 'Jak znaleźć najlepsze zastosowania AI w swojej firmie',
    'blog.usgTitle': 'Jak przygotować gabinet do badania USG',
    'blog.vetTitle': 'Medycyna weterynaryjna i AI',

    // ─── Blog posts ───
    'postCoding.metaTitle': 'Dostrajanie modeli bazowych do kodowania rozpoznań w dokumentacji weterynaryjnej | vet-eye',
    'postCoding.metaDesc': 'Badanie z „PLOS Digital Health” o modelach językowych, które automatycznie przypisują kody rozpoznań do dokumentacji weterynaryjnej.',
    'postCoding.body': `<p>Badanie opublikowane w „PLOS Digital Health” (Mayla R. Boguslav i współautorzy, 2026) pokazuje, jak modele językowe mogą automatycznie przypisywać kody rozpoznań do dokumentacji weterynaryjnej. Zespół dostroił 13 ogólnodostępnych modeli na 246 473 ręcznie zakodowanych wizytach pacjentów szpitala klinicznego Wydziału Weterynarii Colorado State University. Dane obejmowały 7739 kodów rozpoznań SNOMED-CT.</p>
<p>Wyniki są lepsze niż we wcześniejszych pracach, a według autorów podobne da się uzyskać także przy skromniejszych zasobach i na modelach nieklinicznych.</p>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12923131" target="_blank" rel="noopener">Przeczytaj artykuł w PubMed Central</a></p>`,

    'postDatasets.metaTitle': 'Siedem nowych zbiorów danych do trenowania weterynaryjnej AI | vet-eye',
    'postDatasets.metaDesc': 'Siedem niedawno opublikowanych zbiorów danych do trenowania weterynaryjnej AI: zdjęcia rentgenowskie, zapisy kliniczne, opisy przypadków, EKG, pary pytań i odpowiedzi oraz mowa medyczna.',
    'postDatasets.body': `<p>AI wchodzi do weterynarii tymi samymi drogami, którymi wcześniej weszła do medycyny człowieka. Modele czytają zdjęcia rentgenowskie i obrazy USG i wskazują zmiany, którym warto przyjrzeć się drugi raz. Zamieniają podyktowaną wizytę w uporządkowany zapis, wyciągają rozpoznania z notatek pisanych wolnym tekstem i śledzą rytm serca z czujnika, który nosi zwierzę. Lecznica ma dzięki temu mniej papierkowej pracy i drugą parę oczu przy każdym obrazie. Opiekun, który mieszka daleko od specjalisty, szybciej dostaje odpowiedź.</p>
<p>Przeszkodą rzadko jest sam algorytm. Są nią dane. Model weterynaryjny musi poradzić sobie z wieloma gatunkami i rasami, od dwukilogramowego kota po siedemdziesięciokilogramowego psa, a każdy z nich ma inną anatomię. Dokumentacja powstaje jako wolny tekst, w skrótach przyjętych w danej lecznicy, i zostaje zamknięta w jej systemie. Publicznych zbiorów jest niewiele, większość pochodzi z jednej lecznicy lub kliniki, a ich opisanie zajmuje czas specjalistów. W efekcie wiele opublikowanych modeli trenuje się i testuje na tym samym wąskim źródle i nigdy nie sprawdza na pacjentach z innych miejsc. Tę słabość, obok rozproszonych zbiorów danych i nieprzejrzystych algorytmów, wskazał niedawny <a href="ai-applications-in-veterinary-digital-health.html">przegląd systematyczny</a>.</p>
<p>Dlatego liczy się każdy dobrze opisany otwarty zbiór. Wspólne dane pozwalają trenować modele na czymś więcej niż własne przypadki, porównywać je na tym samym teście i zobaczyć, gdzie zawodzą, zanim zaufa im lekarz. Poniżej siedem niedawno opublikowanych zbiorów, które warto znać: co zawierają, do czego byśmy ich użyli i jak je zdobyć. Obejmują obrazy, tekst kliniczny, EKG i mowę.</p>
<h2><a href="https://zenodo.org/records/23762009" target="_blank" rel="noopener">VetXRay</a></h2>
<p><strong>Co zawiera:</strong> 9882 zdjęcia rentgenowskie klatki piersiowej psów i kotów. Radiolog oznaczył na nich 17 zmian patologicznych i 5 cech jakości obrazu. W zestawie są też arkusz z etykietami, podział walidacyjny i notatnik do wczytywania danych.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do trenowania modelu, który wskazuje zmiany w klatce piersiowej albo ocenia, czy zdjęcie nadaje się do opisu. Etykiety dotyczą całego obrazu.</p>
<p><strong>Dostęp:</strong> Do pobrania bez ograniczeń. Pięć archiwów ze zdjęciami w aktualnym wydaniu zajmuje łącznie około 38,6 GB.</p>
<h2><a href="https://huggingface.co/datasets/SAVSNET/PetEVAL" target="_blank" rel="noopener">PetEVAL (University of Liverpool, SAVSNET)</a></h2>
<p><strong>Co zawiera:</strong> 17 600 opisanych anglojęzycznych zapisów klinicznych z brytyjskich lecznic weterynaryjnych. Autorzy przeznaczyli 11 000 na trening, 1600 na strojenie i 5000 na testy, a każda część ma inny rozkład lecznic.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do wyszukiwania wzmianek o chorobach, klasyfikowania zespołu objawów opisanego w notatce albo wykrywania danych osobowych do usunięcia. Przyda się zwłaszcza na etapie przetwarzania tekstu w asystencie, który spisuje wizyty.</p>
<p><strong>Dostęp:</strong> Dostęp po akceptacji. Hugging Face wymaga zalogowania się, udostępnienia danych konta i przyjęcia warunków dostępu.</p>
<h2><a href="https://data.mendeley.com/datasets/6cjnjmtv2h/1" target="_blank" rel="noopener">Canine and feline urogenital clinical cases</a></h2>
<p><strong>Co zawiera:</strong> Zanonimizowane przypadki z jednej lecznicy małych zwierząt. Opis przypadku może zawierać wywiad, objawy, rozpoznania różnicowe i ostateczne, wyniki badań krwi i badań obrazowych. Opis repozytorium nie podaje liczby przypadków.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do prototypu asystenta, który analizuje przypadki: dostaje wywiad, objawy i wyniki badań, a jego odpowiedź porównujemy z zapisanym rozpoznaniem. Pola z rozpoznaniem trzeba wyłączyć z danych wejściowych.</p>
<p><strong>Dostęp:</strong> Do pobrania bez ograniczeń. Wąski zbiór z jednej lecznicy.</p>
<h2><a href="https://physionet.org/content/physiozoo/1.0.0/" target="_blank" rel="noopener">PhysioZoo: animal ECG</a></h2>
<p><strong>Co zawiera:</strong> Surowe zapisy EKG, ręcznie poprawione oznaczenia uderzeń serca i etykiety jakości sygnału. Część dotycząca psów obejmuje 17 zwierząt, 10 871 oznaczonych uderzeń i około 94 minut nagrań.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do trenowania i oceny wykrywania uderzeń serca, oceny jakości sygnału i obliczeń zmienności rytmu serca. Nagrania obejmują prawidłowy rytm zatokowy, więc mają ograniczoną wartość w diagnostyce arytmii.</p>
<p><strong>Dostęp:</strong> Do pobrania bez ograniczeń, w formatach WFDB, MATLAB i tekstowym.</p>
<h2><a href="https://huggingface.co/datasets/viggovet/Veterinary-Med" target="_blank" rel="noopener">viggoVet Veterinary-Med</a></h2>
<p><strong>Co zawiera:</strong> Pary pytań i odpowiedzi z weterynarii, uporządkowane w 58 kategoriach i 911 dziedzinach. Opublikowany schemat obejmuje pytanie, odpowiedź, dziedzinę i kategorię.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do badań nad dostrajaniem asystenta, który odpowiada na pytania z weterynarii. Z karty zbioru nie wynika, że każdą odpowiedź sprawdził lekarz.</p>
<p><strong>Dostęp:</strong> Wymaga zatwierdzenia wniosku.</p>
<h2><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12357909/" target="_blank" rel="noopener">ADMEDVOICE: Polish medical speech</a></h2>
<p><strong>Co zawiera:</strong> Prawie 15 godzin nagrań 28 osób, które czytają polskie zwroty medyczne, w tym nazwy leków i chorób, w różnych warunkach nagrywania.</p>
<p><strong>Do czego byśmy go użyli:</strong> Do trenowania i oceny rozpoznawania mowy polskiej. To praktyczny punkt wyjścia dla słownictwa medycznego i hałasu w gabinecie. Zbiór dotyczy medycyny człowieka i mowy czytanej, więc nadal potrzebny jest osobny test na swobodnych rozmowach w lecznicy weterynaryjnej.</p>
<p><strong>Dostęp:</strong> Zbiór opisano w ogólnodostępnym artykule w „Scientific Data”, który odsyła do nagrań.</p>
<h2><a href="https://github.com/perchvet/perch-trapset" target="_blank" rel="noopener">Perch Trap Set: English veterinary dictation</a></h2>
<p><strong>Co zawiera:</strong> Syntetyczne nagrania weterynaryjne z tekstem wzorcowym. Podstawowy zestaw ma 70 nagrań, w tym 25 przygotowanych tak, by ujawniały błędy w nazwach leków. Dwa dodatkowe zestawy liczą 70 i 30 nagrań.</p>
<p><strong>Do czego byśmy go użyli:</strong> Jako odłożony zestaw testowy. Sprawdza, czy asystent spisujący wizyty zamienia zwykłe słowo albo imię zwierzęcia na nazwę leku, podstawia podobnie brzmiącą markę albo zapisuje dawkę, której nikt nie podał.</p>
<p><strong>Dostęp:</strong> Publiczne repozytorium na GitHubie.</p>`,
    'postSurvey.metaTitle': 'Zastosowania AI w cyfrowej weterynarii: przegląd systematyczny | vet-eye',
    'postSurvey.metaDesc': 'Przegląd systematyczny z „Frontiers in Veterinary Science” o tym, jak AI jest używana w cyfrowej weterynarii, od diagnostyki obrazowej po telemedycynę.',
    'postSurvey.body': `<p>Przegląd systematyczny opublikowany we „Frontiers in Veterinary Science” (Sameera Polapragada, 2026) pokazuje, jak AI jest używana w cyfrowej weterynarii: w diagnostyce obrazowej, przewidywaniu chorób, wspomaganiu decyzji klinicznych, monitorowaniu za pomocą urządzeń noszonych i telemedycynie. Obejmuje 22 badania opublikowane w latach 2013–2025, w większości dotyczące psów.</p>
<p>Przegląd wymienia też to, co wciąż utrudnia szersze zastosowanie AI w lecznicach: rozproszone zbiory danych, słabą walidację zewnętrzną i nieprzejrzyste algorytmy.</p>
<p><a href="https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1853395/full" target="_blank" rel="noopener">Przeczytaj artykuł we „Frontiers in Veterinary Science”</a></p>`,

    'postAi.metaTitle': 'Jak znaleźć najlepsze zastosowania AI w swojej firmie | vet-eye',
    'postAi.metaDesc': 'Artykuł Bernarda Marra z „Forbesa” o tym, jak w dwóch prostych krokach znaleźć najlepsze zastosowania AI w firmie.',
    'postAi.body': `<p>Bernard Marr pokazuje w „Forbesie”, jak firma może w dwóch prostych krokach znaleźć najlepsze zastosowania AI. Polecamy lekturę.</p>
<p><a href="${FORBES_URL}" target="_blank" rel="noopener">Przeczytaj artykuł w „Forbesie”</a></p>`,

    'postUsg.metaTitle': 'Jak przygotować gabinet do badania USG | vet-eye',
    'postUsg.metaDesc': 'Osiem kroków, dzięki którym badanie USG będzie wygodne dla pacjenta, osoby, która go przytrzymuje, i badającego.',
    'postUsg.body': `<p>W spokojnym, dobrze przygotowanym gabinecie badanie jest łatwiejsze dla pacjenta, dla osoby, która go przytrzymuje, i dla Ciebie. Wystarczy osiem kroków.</p>
<ol>
  <li>Zasłoń żaluzje i zgaś światło. Łatwiej wtedy zobaczyć obraz na ekranie ultrasonografu, a w spokojniejszym otoczeniu pacjent łatwiej się rozluźnia i leży nieruchomo.</li>
  <li>Połóż legowisko weterynaryjne, żeby psu było wygodnie.</li>
  <li>Ułóż psa na prawym boku, na lewym boku albo na grzbiecie (zależnie od badanej okolicy oraz własnych preferencji i doświadczenia).</li>
  <li>Zadbaj o wygodę osoby, która przytrzymuje pacjenta. Jeśli to możliwe i stosowne, podstaw jej krzesło.</li>
  <li>Przytrzymaj pacjenta: jedną ręką chwyć przednie łapy i oprzyj przedramię na jego szyi, a drugą tylne łapy i odciągnij je doogonowo, żeby odsłonić tylną część jamy brzusznej. Przy dużym albo wyjątkowo nerwowym czy agresywnym pacjencie przyda się druga osoba do pomocy (jedna trzyma przód, druga tył).</li>
  <li>Usiądź wygodnie do badania (jeśli to możliwe i stosowne). Łatwiej wtedy skupić się na badaniu, a kark, plecy i nadgarstek mniej się męczą.</li>
  <li>Ustaw ultrasonograf tak, żeby dobrze widzieć ekran i mieć regulatory w zasięgu ręki. Łatwiej wtedy zmieniać ustawienia: dane pacjenta, preset lub typ badania, częstotliwość, głębokość, wzmocnienie, wzmocnienie zależne od czasu (TGC) i ognisko.</li>
  <li>Trzymaj głowicę z kciukiem lub palcem wskazującym na znaczniku. Łatwiej wtedy nią manewrować, bo położenie znacznika na głowicy odpowiada znacznikowi na ekranie (zwykle to kropka, strzałka albo inicjały producenta aparatu u góry obrazu USG).</li>
</ol>
<p>Teraz Tobie, pacjentowi i osobie, która go przytrzymuje, będzie dużo wygodniej i można zaczynać badanie.</p>`,

    'postVet.metaTitle': 'Medycyna weterynaryjna i AI | vet-eye',
    'postVet.metaDesc': 'Jak AI pomaga lekarzom weterynarii w analizie danych, radiografii i diagnostyce.',
    'postVet.body': `<p>AI dotyka dziś praktycznie każdej dziedziny życia. Pomaga lepiej rozumieć złożone problemy i zwiększa szanse na dobry wynik. W ochronie zdrowia ludzi AI wykorzystuje się w interpretacji obrazów, rozpoznawaniu chorób, monitorowaniu pacjentów, opracowywaniu leków, a nawet w chirurgii robotycznej.</p>
<p>Z technologii AI korzystają też lekarze weterynarii i właściciele zwierząt, przede wszystkim w radiografii, triażu i diagnostyce.</p>
<h2>Analiza danych</h2>
<p>Dr Krystle Reagan zaznacza, że nie jest informatykiem. Jest internistką weterynaryjną w szpitalu klinicznym Wydziału Weterynarii UC Davis i orędowniczką AI. Współtworzyła algorytm, który wykrywa chorobę Addisona z trafnością ponad 99%.</p>
<p>„Chorobę Addisona nazywamy »wielkim symulantem«, bo psy trafiają do nas z bardzo niejasnymi objawami klinicznymi. Wyniki krwi mogą wyglądać jak przy chorobie jelit, jak przy chorobie nerek albo jak przy chorobie wątroby. To jedno z tych schorzeń, przy których naprawdę trzeba być czujnym” – mówi dr Reagan.</p>
<p>Wyniki badań krwi ponad 1000 psów leczonych wcześniej w szpitalu klinicznym posłużyły do wytrenowania programu AI, który wykrywa złożone wzorce wskazujące na tę chorobę. Na ich podstawie program potrafił potem ocenić, czy nowy pacjent ma chorobę Addisona. Dr Reagan i jej zespół opublikowali wyniki w lipcu 2020 roku w czasopiśmie „Domestic Animal Endocrinology”.</p>
<p>Teraz dr Reagan koduje dane psów przyjętych w szpitalu klinicznym UC Davis w ostatniej dekadzie, u których rozpoznano leptospirozę albo ją podejrzewano, a potem wykluczono. Projekt prowadzą wspólnie dr Reagan, dr Strohmer oraz centrum nauki o danych i AI.</p>
<p>„Potem używamy algorytmów uczenia maszynowego, żeby wychwycić w wynikach krwi tych psów subtelne wzorce. Mogłyby nam pomóc rozstrzygnąć, czy pies ma leptospirozę, wcześniej, niż pozwala na to tradycyjna diagnostyka” – wyjaśnia dr Reagan.</p>
<p>W rozpoznawaniu leptospirozy liczy się czas, bo choroba może poważnie uszkodzić nerki, nawet w stopniu wymagającym dializy. „Niestety złoty standard diagnostyki leptospirozy to dwa badania przeciwciał w odstępie około 10 dni” – dodaje.</p>
<p>„Złoty standard oznacza, że nie mogę postawić diagnozy wcześniej niż po co najmniej 10 dniach choroby. A naprawdę potrzebujemy narzędzia, które pomoże nam powiedzieć właścicielom coś o rokowaniu, kiedy patrzymy na chorego psa i decydujemy, czy zaczynać dializę.</p>
<p>Mamy nadzieję, że znajdziemy w danych wzorce, które pomogą nam ustalić, czy pies ma leptospirozę. A przynajmniej powiedzieć właścicielowi, że naszym zdaniem jest 80% szans, że to leptospiroza, albo że to bardzo mało prawdopodobne”.</p>
<h2>Rentgenowski wzrok</h2>
<p>W radiografii AI też sprawdza się bardzo dobrze. Złożone algorytmy z dużą trafnością rozpoznają wzorce w danych obrazowych.</p>
<p>Według szacunków amerykańskiej Narodowej Akademii Medycyny w 2005 roku ukazało się około 100 publikacji naukowych o AI w radiologii, a w 2017 roku było ich już ponad 800.</p>
<p>„Do zadań, do których obecna technologia AI wydaje się dobrze nadawać, należą: ustalanie priorytetów i śledzenie zmian wymagających szybkiej reakcji, porównywanie obrazów bieżących z wcześniejszymi oraz masowe badania przesiewowe, dzięki którym radiolodzy mogą skupić się na obrazach najprawdopodobniej nieprawidłowych” – napisała akademia w raporcie z 2019 roku. „Z czasem jednak interpretację rutynowych badań obrazowych coraz częściej będą zapewne wykonywać aplikacje AI”.</p>
<p>Firma Vetology od 2010 roku świadczy tradycyjne usługi teleradiologii weterynaryjnej. Dwa lata temu zaczęła oferować analizę AI zdjęć rentgenowskich klatki piersiowej, serca i płuc u psów. Wyniki są gotowe w ciągu pięciu minut, a trafność ma dorównywać trafności radiologa weterynaryjnego, mówi dr Seth Wallack, założyciel i prezes Vetology, dyplomowany radiolog weterynaryjny.</p>
<p>„Badania radiologów medycyny ludzkiej pokazały, że średnio mają rację w 70–75% przypadków. Zawsze powtarzam, że chciałbym stawiać trafną diagnozę w 80% przypadków” – mówi dr Wallack.</p>
<p>„Żeby AI się poprawiała, niezbędna jest pętla informacji zwrotnej. Kiedy wychwytujemy problem, możemy zapytać: »Co napisała AI w opisie i dlaczego tak to zinterpretowała?«. Potem wprowadzamy drobne poprawki, żeby maszyna się uczyła, i kolejne wyniki AI są lepsze”.</p>
<p>Dr Wallack wspomina niedawny przypadek. Lekarz kierujący podejrzewał u psa lewokomorową niewydolność serca, a właściciele rozważali eutanazję. Opis radiologiczny Vetology AI nie wskazywał na chorobę ani niewydolność serca, więc lekarz poprosił Vetology, żeby zdjęcia obejrzał dyplomowany radiolog weterynaryjny. „To zlecenie trafiło do mnie. Rotacja i płyn w doogonowym odcinku piersiowym przełyku były akurat takie, że pomyślałem: »Doskonale rozumiem, jak można to wziąć za obrzęk płuc«. To nie był obrzęk i system Vetology AI odczytał zdjęcie poprawnie. Myślę, że AI właśnie uratowała psu życie” – opowiada dr Wallack.</p>
<p>I dodaje: „Zawsze uważaliśmy, że opis radiologiczny Vetology AI dostępny najpóźniej pięć minut po wykonaniu zdjęć dobrze wpłynie na wyniki leczenia. Mimo to codziennie jestem pod wrażeniem tego, co robi Vetology AI”.</p>
<h2>Przyszłość doskonała?</h2>
<p>Dr Rolan Tripp interesuje się przyszłością zawodu lekarza weterynarii. Mówi o niej od 30 lat, założył nawet Veterinary Future Society. Jest przekonany, że przyszłością medycyny weterynaryjnej jest AI.</p>
<p>„Myślę, że większość ludzi nie rozumie, jak ogromny będzie to wpływ. Tak samo sto lat temu lekarze weterynarii patrzyli na pierwszy traktor w polu i śmiali się, kiedy się psuł. Wielu z nich uważa dziś AI za chwilową modę, ale to nie jest moda. AI zrewolucjonizuje sposób, w jaki uprawiamy medycynę weterynaryjną, i to głównie na dobre” – mówi dr Tripp.</p>`,

    // ─── Not found ───
    'notFound.metaTitle': 'Nie znaleziono strony | vet-eye',
    'notFound.metaDesc': 'Nie ma takiej strony.',
    'notFound.title': 'Nie znaleziono strony',
    'notFound.text': 'Strona, której szukasz, nie istnieje albo została przeniesiona.',
    'notFound.home': 'Wróć na stronę główną',

    // ─── Contact ───
    'contact.metaTitle': 'Kontakt | vet-eye',
    'contact.metaDesc': 'Napisz do vet-eye w Lublinie z pytaniem albo prośbą o wycenę.',
    'contact.title': 'Opowiedz nam o swojej lecznicy',
    'contact.lead': 'Zadaj pytanie albo poproś o wycenę. Pomożemy dobrać ultrasonograf i odpowiemy w ciągu 48 godzin.',
    'contact.name': 'Imię i nazwisko',
    'contact.email': 'E-mail*',
    'contact.message': 'Wiadomość',
    'contact.emailError': 'Podaj poprawny adres e-mail.',
    'contact.send': 'Wyślij wiadomość',
    'contact.success': 'Dziękujemy za wiadomość. Odpowiemy w ciągu 48 godzin.',
    'contact.address': 'Lublin, Polska',
    'contact.hoursTitle': 'Godziny otwarcia',
    'contact.hours': 'Poniedziałek – piątek: 9:00–17:00',
    'contact.mapTitle': 'Mapa: Lublin, Polska',
    'contact.directions': 'Wyznacz trasę',
  },
};
