/* Datos del viaje Viena y Budapest 2027.
   Los códigos de reservación, números de boleto y QR NO viven aquí:
   se cargarán desde la base protegida con PIN (fase 2). */
window.TRIP = (function(){
const TRAVELERS = {
  theo:{name:"Theo", role:"tour", color:"#6c5ce7", note:"Guía de For en Viena"},
  salo:{name:"Salo", role:"congreso", color:"#14a38b", note:"Congreso en Viena"},
  arel:{name:"Areli", role:"congreso", color:"#e8930c", note:"Congreso en Viena"},
  fortuna:{name:"For", role:"tour", color:"#e8507a", note:"Primera vez en Viena"}
};
const WHOK = {all:["theo","fortuna","salo","arel"], tour:["theo","fortuna"], congreso:["salo","arel"]};

/* lugares: nombre, lat, lon, zona */
const P = {
  stephansdom:["Catedral de San Esteban",48.2085,16.3731,"vie"], hofburg:["Hofburg y Museo de Sisí",48.2066,16.3654,"vie"],
  schonbrunn:["Palacio de Schönbrunn",48.1849,16.3122,"vie"], naschmarkt:["Naschmarkt",48.1985,16.3626,"vie"],
  belvedere:["Belvedere Superior",48.1916,16.3809,"vie"], hundertwasser:["Casa Hundertwasser",48.2072,16.3941,"vie"],
  prater:["Noria del Prater",48.2166,16.3958,"vie"], jmw:["Museo Judío (Dorotheergasse)",48.2072,16.3693,"vie"],
  oper:["Ópera Estatal",48.2031,16.3692,"vie"], grinzing:["Grinzing (Heuriger)",48.2570,16.3510,"vie"],
  figlmuller:["Figlmüller",48.2090,16.3755,"vie"], sacher:["Café Sacher",48.2039,16.3694,"vie"],
  hotelroyal:["Hotel Royal",48.2079,16.3724,"vie"], viecon:["VIECON, sede del congreso",48.2172,16.4062,"vie"],
  dohany:["Sinagoga Dohány",47.4957,19.0608,"bud"], rumbach:["Sinagoga Rumbach",47.4980,19.0590,"bud"],
  szimpla:["Kazinczy utca y Szimpla Kert",47.4970,19.0633,"bud"], basilica:["Basílica de San Esteban",47.5008,19.0539,"bud"],
  bastion:["Bastión de los Pescadores",47.5022,19.0348,"bud"], palace:["Palacio Real de Buda",47.4962,19.0395,"bud"],
  chain:["Puente de las Cadenas",47.4988,19.0443,"bud"], parliament:["Parlamento",47.5070,19.0457,"bud"],
  shoes:["Zapatos en la orilla del Danubio",47.5045,19.0450,"bud"], szechenyi:["Termas Széchenyi",47.5186,19.0818,"bud"],
  market:["Mercado Central",47.4870,19.0585,"bud"], legenda:["Muelle 7 (crucero)",47.4965,19.0475,"bud"],
  vienna:["Viena",48.2082,16.3738,"reg"], bratislava:["Bratislava",48.1435,17.1000,"reg"], gyor:["Győr",47.6875,17.6504,"reg"],
  pannonhalma:["Pannonhalma",47.5530,17.7550,"reg"], budapest:["Budapest",47.4979,19.0402,"reg"], szentendre:["Szentendre",47.6694,19.0756,"reg"],
  visegrad:["Visegrád",47.7946,18.9814,"reg"], esztergom:["Esztergom",47.7983,18.7353,"reg"], sopron:["Sopron",47.6817,16.5845,"reg"],
  eger:["Eger",47.9025,20.3772,"reg"], pecs:["Pécs",46.0727,18.2323,"reg"], tokaj:["Tokaj",48.1220,21.4070,"reg"],
  szekesfehervar:["Székesfehérvár",47.1860,18.4221,"reg"], vieair:["Aeropuerto de Viena",48.1103,16.5697,"reg"],
  tihany:["Tihany",46.9140,17.8890,"reg"], poelgeest:["Landgoed Oud Poelgeest",52.1690,4.4770,"reg"],
  keukenhof:["Keukenhof",52.2697,4.5464,"reg"], schiphol:["Aeropuerto de Schiphol",52.3105,4.7683,"reg"]
};

const NEAR = {stephansdom:"U1 · U3 Stephansplatz",hofburg:"U3 Herrengasse · tranvías 1, 2, D, 71",schonbrunn:"U4 Schönbrunn · tranvías 10, 60",naschmarkt:"U4 Kettenbrückengasse · Karlsplatz",belvedere:"Tranvía D (Schloss Belvedere) · tranvía O",hundertwasser:"Tranvía 1 (Hetzgasse)",prater:"U1 · U2 Praterstern",jmw:"U1 · U3 Stephansplatz · U3 Herrengasse",oper:"U1 · U2 · U4 Karlsplatz",grinzing:"Tranvía 38 (Grinzing)",hotelroyal:"U1 · U3 Stephansplatz",viecon:"U2 Messe-Prater · U2 Krieau",figlmuller:"U1 · U3 Stephansplatz",sacher:"U1 · U2 · U4 Karlsplatz",
 dohany:"M2 Astoria · tranvías 47, 49",rumbach:"M1 · M2 · M3 Deák Ferenc tér",szimpla:"M2 Astoria · tranvías 4, 6",basilica:"M1 Bajcsy-Zsilinszky út",bastion:"Bus 16 o 16A (Szentháromság tér)",palace:"Bus 16 (Dísz tér) · funicular",chain:"Tranvía 2 · bus 16 (Clark Ádám tér)",parliament:"M2 Kossuth Lajos tér · tranvía 2",shoes:"M2 Kossuth Lajos tér · tranvía 2",szechenyi:"M1 Széchenyi fürdő",market:"M4 Fővám tér · tranvías 2, 47, 49",legenda:"Tranvía 2 (Vigadó tér)"};

const HI = {
 figlmuller:["Schnitzel más grande que el plato","Desde 1905"], schonbrunn:["1,441 salas imperiales","Vista desde la Gloriette"],
 naschmarkt:["Más de 100 puestos","Casas Jugendstil al lado"], grinzing:["Vino nuevo de la casa","Viñedos dentro de la ciudad"],
 hofburg:["600 años de los Habsburgo","Vestidos y objetos de Sisí"], stephansdom:["Techo de 230,000 tejas","Torre sur de 136 m"],
 sacher:["Receta de 1832","Melange con crema"], jmw:["Dos sedes con un boleto","Sinagoga medieval bajo Judenplatz"],
 oper:["Edificio de 1869 en el Ring","Boletos de pie muy baratos"], belvedere:["«El beso» de Klimt","Palacio barroco de 1723"],
 hundertwasser:["Ni una línea recta","Árboles en los balcones"], prater:["Noria de 1897","Viena desde 65 m"],
 bratislava:["Castillo de cuatro torres","Casco antiguo a 10 min"], legenda:["Parlamento iluminado","Puente de las Cadenas de noche"],
 dohany:["La sinagoga más grande de Europa","Árbol de la Vida"], rumbach:["Diseño de Otto Wagner (1872)","Restaurada en 2021"],
 szimpla:["El ruin bar original","Patios llenos de luces"], basilica:["Cúpula de 96 m","Vista 360°"],
 bastion:["Siete torres blancas","La mejor vista del Parlamento"], palace:["Galería Nacional","Funicular de 1870"],
 chain:["Primer puente fijo (1849)","Renovado en 2023"], parliament:["La Santa Corona húngara","Cúpula de 96 m"],
 shoes:["60 pares de zapatos de hierro","Frente al río"], szechenyi:["18 albercas termales","Agua a 38 °C al aire libre"],
 szentendre:["Casas de colores","Calles empedradas"], tihany:["Abadía de 1055","Campos de lavanda"],
 market:["Edificio de 1897","Paprika, salami y lángos"], pannonhalma:["Abadía benedictina de 996","Biblioteca de 400,000 libros"],
 gyor:["Sinagoga de 1870","Centro barroco peatonal"]
};

/* Fondos por día (y por opción de excursión) */
const BG = {6:"d06",7:"d07",8:"d08",9:"d09",10:"d10",11:"d11",12:"d12",13:"d13",14:"recodo",15:"eger",16:"libre",17:"d17",18:"d18",19:"d19"};
const OPTBG = {eger:"eger",pecs:"pecs",tokaj:"tokaj",recodo:"recodo",libre:"libre"};
/* zona horaria y ciudad para el clima */
const WX = {
 vie:{name:"Viena",lat:48.2082,lon:16.3738,avg:[15,6]}, bud:{name:"Budapest",lat:47.4979,lon:19.0402,avg:[17,7]},
 ams:{name:"Ámsterdam",lat:52.3676,lon:4.9041,avg:[13,4]}, bts:{name:"Bratislava",lat:48.1486,lon:17.1077,avg:[16,6]},
 bal:{name:"Balaton",lat:46.914,lon:17.889,avg:[16,6]}, gyr:{name:"Győr",lat:47.6875,lon:17.6504,avg:[16,6]},
 mex:{name:"Ciudad de México",lat:19.4326,lon:-99.1332,avg:[27,12]},
 eger:{name:"Eger",lat:47.9025,lon:20.3772,avg:[17,5]}, pecs:{name:"Pécs",lat:46.0727,lon:18.2323,avg:[18,7]}, tokaj:{name:"Tokaj",lat:48.1226,lon:21.4111,avg:[17,5]},
 recodo:{name:"Szentendre",lat:47.6694,lon:19.0753,avg:[17,6]}, sop:{name:"Sopron",lat:47.6817,lon:16.5845,avg:[15,6]}
};
const DAYWX = {6:"mex",7:"vie",8:"vie",9:"vie",10:"vie",11:"gyr",12:"bud",13:"bud",14:"bud",15:"bud",16:"bud",17:"bal",18:"bts",19:"ams"};

const FLIGHTS = {
 KL686:{title:"KL 686 · Ciudad de México → Ámsterdam", rows:[["Sale","Mar 6 · 20:05 · Terminal 1"],["Llega","Mié 7 · 14:45 · Ámsterdam"],["Clase","Premium turista · Boeing 777"]]},
 KL1905:{title:"KL 1905 · Ámsterdam → Viena", rows:[["Sale","Mié 7 · 17:20"],["Llega","Mié 7 · 19:05 · Terminal 3"],["Clase","Turista · Boeing 737"]]},
 KL1906:{title:"KL 1906 · Viena → Ámsterdam", rows:[["Sale","Dom 18 · 19:55 · Terminal 1"],["Llega","Dom 18 · 21:50 · Ámsterdam"],["Clase","Turista · Airbus A321neo"]]},
 KL685:{title:"KL 685 · Ámsterdam → Ciudad de México", rows:[["Sale","Lun 19 · 14:25"],["Llega","Lun 19 · 17:59 · Terminal 1"],["Clase","Premium turista · Boeing 777"]]}
};
const SEATS = {
 arel:{KL686:"14A",KL1905:"18D",KL1906:"22D",KL685:"12A"}, salo:{KL686:"14C",KL1905:"18C",KL1906:"22C",KL685:"12C"},
 theo:{KL686:"12K",KL1905:"17B",KL1906:"20B",KL685:"14A"}, fortuna:{KL686:"12H",KL1905:"17A",KL1906:"20A",KL685:"14C"}
};

const DAYS = [
 {d:6, w:"Mar", city:"reg", cityName:"Vuelo", flags:["mx","nl"], title:"México → Ámsterdam", stops:[
   {t:"20:05", who:"all", name:"Vuelo KL 686 a Ámsterdam", fl:"KL686", desc:"Lleguen al AICM, Terminal 1, unas 3 horas antes. Equipaje: 2 maletas de 23 kg por persona."}]},
 {d:7, w:"Mié", city:"vie", cityName:"Viena", flags:["nl","at"], title:"Llegada a Viena", stops:[
   {t:"17:20", who:"all", name:"Vuelo KL 1905 a Viena", fl:"KL1905", desc:"Conexión en Ámsterdam de 2 h 35 min."},
   {t:"20:15", who:"all", p:"hotelroyal", name:"Check-in en el Hotel Royal", desc:"Singerstraße 3, a 2 minutos de la catedral. Noches del 7 al 10. Del aeropuerto: unos 25 min en taxi, o tren a Wien Mitte y U3 a Stephansplatz."},
   {t:"Noche", who:"all", p:"figlmuller", name:"Cena de schnitzel en Figlmüller", desc:"A 4 minutos a pie del hotel. Reserven, porque llegan tarde.", c:30, cl:"≈ 30 € cena con bebida"}]},
 {d:8, w:"Jue", city:"vie", cityName:"Viena", flags:["at"], title:"Schönbrunn y apertura del congreso", stops:[
   {t:"8:30", who:"all", p:"schonbrunn", name:"Palacio de Schönbrunn", desc:"La residencia de verano de los Habsburgo. Jardines y Gloriette gratis. El congreso empieza en la tarde, así que hoy pueden ir los cuatro.", c:38, cl:"38 € (40 salas) · 28 € versión corta", f:[["Horario","8:30–17:30"]], link:["https://www.imperialtickets.com","Boletos oficiales"]},
   {t:"14:00", who:"tour", p:"naschmarkt", name:"Naschmarkt", desc:"Mercado de comida, especias y cafés.", c:15, cl:"Entrada gratis · comida ≈ 15 €"},
   {t:"14:15", who:"congreso", p:"viecon", name:"Sesión WHO-ESCEO Bone and Joint", desc:"Auditorio 1, VIECON. Desde el hotel: U1 a Praterstern y U2 a Messe-Prater, unos 20 min.", f:[["Termina","16:30"]], link:["https://www.wco-iof-esceo.org/programme","Programa"]},
   {t:"16:30", who:"congreso", p:"viecon", name:"Ceremonia de inauguración", desc:"Logros de IOF y ESCEO, mejores artículos clínicos de 2026, nuevos fármacos para osteoporosis, «Klimt y la medicina» y la nueva definición de sarcopenia.", f:[["Termina","18:15"]]},
   {t:"18:15", who:"congreso", p:"viecon", name:"Simposio satélite y evento social", desc:"Simposio patrocinado hasta las 19:45 y networking de 19:45 a 20:30."},
   {t:"Noche", who:"tour", p:"grinzing", name:"Heuriger en Grinzing", desc:"Taberna de vino nuevo en las afueras. Tranvía 38; muchas solo aceptan efectivo. Salo y Areli salen del congreso a las 20:30.", c:25, cl:"20–30 € por persona"}]},
 {d:9, w:"Vie", city:"vie", cityName:"Viena", flags:["at"], title:"Congreso y Viena judía", stops:[
   {t:"8:00", who:"congreso", p:"viecon", name:"Simposios de desayuno", desc:"Auditorios 1 y 2, VIECON.", link:["https://www.wco-iof-esceo.org/programme","Programa"]},
   {t:"9:00", who:"congreso", p:"viecon", name:"Sesiones científicas I y II", desc:"Plenarias sobre envejecimiento musculoesquelético y osteoporosis en enfermedad renal crónica.", f:[["Termina","12:00"]]},
   {t:"12:15", who:"congreso", p:"viecon", name:"Simposios de comida", desc:"Auditorios 1 y 2.", f:[["Termina","13:45"]]},
   {t:"14:00", who:"congreso", p:"viecon", name:"Meet-the-Expert y simposios ESCEO", desc:"Sarcopenia, hormonas, fracturas en enfermedades neurológicas, embarazo y osteoporosis, cómo suspender denosumab y pósters seleccionados.", f:[["Termina","15:00"]]},
   {t:"15:00", who:"congreso", p:"viecon", name:"Sesión científica III", desc:"Ejercicio y nutrición, e inteligencia artificial en enfermedad musculoesquelética.", f:[["Termina","17:00"]]},
   {t:"17:00", who:"congreso", p:"viecon", name:"Simposios satélite", desc:"Patrocinados hasta las 18:30 y un simposio más hasta las 19:30."},
   {t:"9:00", who:"tour", p:"hofburg", name:"Hofburg y Museo de Sisí", desc:"Departamentos imperiales y museo de la emperatriz.", c:20, cl:"≈ 20 €", f:[["Horario","9:00–17:30"]], link:["https://www.imperialtickets.com","Boletos oficiales"]},
   {t:"11:30", who:"tour", p:"stephansdom", name:"Catedral de San Esteban", desc:"El símbolo de Viena.", c:0, cl:"Nave gratis"},
   {t:"12:30", who:"tour", p:"sacher", name:"Pausa en Café Sacher o Demel", desc:"La Sachertorte original con un café vienés.", c:14, cl:"≈ 14 € rebanada + melange"},
   {t:"14:00", who:"tour", p:"jmw", name:"Museo Judío de Viena", desc:"Un boleto para las dos sedes (Dorotheergasse y Judenplatz). Hoy es el único día: cierra en sábado.", c:15, cl:"15 € las dos sedes", f:[["Horario","10:00–18:00; Judenplatz vie hasta 17:00"]], link:["https://www.jmw.at/en/visit","jmw.at"]},
   {t:"Noche", who:"all", p:"oper", name:"Ópera Estatal", desc:"Hay cuatro funciones posibles del 8 al 10; elijan en Votar. Este viernes dan Il barbiere di Siviglia, pero Salo y Areli terminan el congreso a las 19:30.", c:18, cl:"De pie 13–18 € · asiento desde 15 €", link:["https://www.wiener-staatsoper.at","wiener-staatsoper.at"]}]},
 {d:10, w:"Sáb", city:"vie", cityName:"Viena", flags:["at"], title:"Klimt y el Prater", stops:[
   {t:"Todo el día", who:"congreso", p:"viecon", name:"Sesiones del congreso", pend:true, desc:"El programa del sábado todavía no está publicado.", link:["https://www.wco-iof-esceo.org/programme","Programa"]},
   {t:"9:00", who:"tour", p:"belvedere", name:"Belvedere Superior", desc:"La mayor colección de Klimt, con «El beso».", c:23, cl:"23 € en línea", f:[["Horario","9:00–18:00"]], link:["https://www.belvedere.at/en/visit/upper-belvedere","belvedere.at"]},
   {t:"12:30", who:"tour", p:"hundertwasser", name:"Casa Hundertwasser", desc:"Edificio de colores; se ve desde la calle.", c:0, cl:"Gratis"},
   {t:"Tarde", who:"all", p:"prater", name:"Noria del Prater", desc:"La noria de 1897, 65 m de altura. Está a 10 minutos a pie del VIECON.", c:14.5, cl:"14.50 €", f:[["Horario","9:00–23:45"]], link:["https://wienerriesenrad.com/tickets/","wienerriesenrad.com"]}]},
 {d:11, w:"Dom", city:"reg", cityName:"Ruta", flags:["at","hu"], title:"Viena → Sopron → Győr → Budapest", route:["vienna","sopron","gyor","pannonhalma","budapest"], stops:[
   {t:"Todo el día", who:"congreso", p:"viecon", name:"Último día del congreso", pend:true, desc:"El congreso termina hoy y hoy salen a Budapest. Decidan si salen más tarde o se saltan este día."},
   {t:"8:30", who:"all", p:"vienna", name:"Recoger el coche", pend:true, desc:"Unos 280 km en total con las paradas. Compren antes las viñetas de Austria y Hungría."},
   {t:"9:30", who:"all", p:"sopron", name:"Sopron", desc:"A 64 km de Viena, una hora. Casco histórico medieval y barroco junto a la frontera.", c:0, cl:"Pasear es gratis"},
   {t:"12:30", who:"all", p:"gyor", name:"Győr y su sinagoga", desc:"A 96 km de Sopron. Centro barroco peatonal y la sinagoga de 1870. Buen lugar para comer."},
   {t:"15:00", who:"all", p:"pannonhalma", name:"Abadía de Pannonhalma (opcional)", desc:"A 20 km de Győr. Abadía benedictina de 996, Patrimonio de la UNESCO. Mar–dom 9:00–16:00.", c:17, cl:"≈ 17 €", link:["https://pannonhalmifoapatsag.hu/en/buy-tickets-online/","Boletos"]},
   {t:"Noche", who:"all", p:"budapest", name:"Llegada a Budapest, cena y hotel", desc:"De Győr a Budapest son 121 km, unos 90 minutos. Check-in y coche al garaje del hotel."}]},
 {d:12, w:"Lun", city:"bud", cityName:"Budapest", flags:["hu"], title:"Barrio Judío y Pest", stops:[
   {t:"9:45", who:"all", p:"dohany", name:"Sinagoga Dohány", desc:"La más grande de Europa, con museo y el Árbol de la Vida.", c:40, cl:"14,500 HUF ≈ 40 €", f:[["Horario","dom–jue 10–18, vie hasta 16; cerrada sáb"]], link:["https://www.jegy.hu/program/felnott-belepojegy-61785","Boletos jegy.hu"]},
   {t:"11:30", who:"all", p:"rumbach", name:"Sinagoga Rumbach", desc:"Restaurada en 2021. Boleto aparte del de Dohány."},
   {t:"13:00", who:"all", p:"szimpla", name:"Comida kosher en Kazinczy", desc:"Carmel, Hanna, Kosher Deli o Tel Aviv Café.", c:25, cl:"≈ 25 €"},
   {t:"15:30", who:"all", p:"basilica", name:"Basílica + cúpula", c:19, cl:"6,800 HUF ≈ 19 €", link:["https://www.bazilika.biz","bazilika.biz"]},
   {t:"Noche", who:"all", p:"szimpla", name:"Szimpla Kert", desc:"El ruin bar original.", c:3, cl:"Entrada gratis · cerveza 950–1,350 HUF"}]},
 {d:13, w:"Mar", city:"bud", cityName:"Budapest", flags:["hu"], title:"Buda, Parlamento y termas", stops:[
   {t:"9:00", who:"all", p:"bastion", name:"Bastión de los Pescadores", desc:"Abajo es gratis; antes de las 9:00 todo es gratis.", c:5, cl:"Torres ≈ 5 €"},
   {t:"11:00", who:"all", p:"palace", name:"Palacio Real", desc:"Patios y miradores.", c:0, cl:"Gratis"},
   {t:"12:30", who:"all", p:"chain", name:"Cruzar el Puente de las Cadenas", desc:"A pie, de Buda a Pest.", c:0, cl:"Gratis"},
   {t:"15:00", who:"all", p:"parliament", name:"Parlamento", desc:"Visita guiada; reserven 1 a 3 semanas antes.", c:38, cl:"14,000 HUF ≈ 38 €", link:["https://jegymester.hu/parlament","Boletos oficiales"]},
   {t:"16:15", who:"all", p:"shoes", name:"Zapatos en la orilla del Danubio", desc:"Memorial del Holocausto.", c:0, cl:"Gratis"},
   {t:"17:30", who:"all", p:"szechenyi", name:"Termas Széchenyi", c:36, cl:"≈ 36 € entre semana", link:["https://www.szechenyifurdo.hu/en","szechenyifurdo.hu"]},
   {t:"21:00", who:"all", p:"legenda", name:"Crucero nocturno por el Danubio", desc:"1 hora frente al Parlamento iluminado.", c:21, cl:"21 € (Legenda, muelle 7)", link:["https://legenda.hu/en/danube-legend","legenda.hu"]}]},
 {d:14, w:"Mié", city:"reg", cityName:"Excursión", flags:["hu"], title:"Excursión a elegir", poll:"d14", stops:[
   {t:"Opción A", who:"all", p:"eger", opt:"eger", name:"Eger", desc:"A 132 km, unas 2 horas. Castillo, baños turcos y el Valle de las Mujeres Hermosas, famoso por su vino tinto Egri."},
   {t:"Opción B", who:"all", p:"pecs", opt:"pecs", name:"Pécs", desc:"A 209 km. Huellas romanas y otomanas, como la Mezquita de Pasha Qasim, y una necrópolis paleocristiana de la UNESCO."},
   {t:"Opción C", who:"all", p:"tokaj", opt:"tokaj", name:"Tokaj", desc:"A 230 km. Bodegas subterráneas y catas de Tokaji Aszú, la denominación de origen cerrada más antigua del mundo (1737)."},
   {t:"Opción D", who:"all", p:"szentendre", opt:"recodo", name:"Recodo del Danubio", desc:"Szentendre, el pueblo de los artistas; la ciudadela de Visegrád y la basílica de Esztergom.", c:23, cl:"Visegrád ≈ 8 € · Esztergom ≈ 15 €"}]},
 {d:15, w:"Jue", city:"reg", cityName:"Excursión", flags:["hu"], title:"Excursión a elegir", poll:"d15", stops:[
   {t:"Opción A", who:"all", p:"eger", opt:"eger", name:"Eger", desc:"Castillo, baños turcos y vino tinto Egri. 132 km."},
   {t:"Opción B", who:"all", p:"pecs", opt:"pecs", name:"Pécs", desc:"Huellas romanas y otomanas. 209 km."},
   {t:"Opción C", who:"all", p:"tokaj", opt:"tokaj", name:"Tokaj", desc:"Bodegas subterráneas y catas de Tokaji Aszú. 230 km."},
   {t:"Opción D", who:"all", p:"szentendre", opt:"recodo", name:"Recodo del Danubio", desc:"Szentendre, Visegrád y Esztergom.", c:23, cl:"Visegrád ≈ 8 € · Esztergom ≈ 15 €"}]},
 {d:16, w:"Vie", city:"reg", cityName:"Excursión", flags:["hu"], title:"Excursión a elegir", poll:"d16", stops:[
   {t:"Opción A", who:"all", p:"eger", opt:"eger", name:"Eger", desc:"Castillo, baños turcos y vino tinto Egri. 132 km."},
   {t:"Opción B", who:"all", p:"pecs", opt:"pecs", name:"Pécs", desc:"Huellas romanas y otomanas. 209 km."},
   {t:"Opción C", who:"all", p:"tokaj", opt:"tokaj", name:"Tokaj", desc:"Bodegas y catas de Tokaji Aszú. 230 km."},
   {t:"Opción D", who:"all", p:"szentendre", opt:"recodo", name:"Recodo del Danubio", desc:"Szentendre, Visegrád y Esztergom.", c:23, cl:"Visegrád ≈ 8 € · Esztergom ≈ 15 €"},
   {t:"Opción E", who:"all", p:"market", opt:"libre", name:"Día libre en Budapest", desc:"Mercado Central, compras y lo que quede pendiente de la ciudad.", c:8, cl:"Desayuno en el mercado ≈ 8 €"}]},
 {d:17, w:"Sáb", city:"reg", cityName:"Ruta", flags:["hu","sk"], title:"Budapest → Tihany → Bratislava", route:["budapest","szekesfehervar","tihany","bratislava"], stops:[
   {t:"8:30", who:"all", p:"budapest", name:"Salida de Budapest", desc:"Check-out y coche. Día largo de carretera: unos 370 km en total."},
   {t:"9:30", who:"all", p:"szekesfehervar", name:"Székesfehérvár", desc:"Antigua sede real donde se coronaban los reyes de Hungría, a 65 km. Jardín de Ruinas Romanas, Catedral de San Esteban y el Juego del Reloj.", c:0, cl:"Centro gratis · ruinas con entrada"},
   {t:"13:00", who:"all", p:"tihany", name:"Tihany, en el Lago Balaton", desc:"A 70 km. Abadía de 1055 sobre la península, vista al lago y campos de lavanda. Buen lugar para comer.", c:9, cl:"Abadía ≈ 9 €"},
   {t:"16:00", who:"all", p:"bratislava", name:"Rumbo a Bratislava", desc:"Unos 230 km, cerca de 3 horas por Győr. Necesitan la viñeta de Eslovaquia."},
   {t:"Noche", who:"all", p:"bratislava", name:"Roset Hotel & Residence", desc:"Edificio Art Nouveau en el casco antiguo, a 5 minutos a pie de la plaza principal.", f:[["Noche","Sáb 17 → dom 18"],["Dirección","Štúrova 10, Bratislava"],["Entrada","Desde las 15:00"],["Estacionamiento","20 € por noche, lugares limitados"],["Desayuno","Bufé incluido, 7:00 a 10:00"]], link:["https://www.google.com/maps/search/?api=1&query=Roset+Hotel+Sturova+10+Bratislava","Ver en Google Maps"]}]},
 {d:18, w:"Dom", city:"reg", cityName:"Ruta", flags:["sk","at","nl"], title:"Bratislava → Viena → Ámsterdam", route:["bratislava","vieair"], stops:[
   {t:"9:30", who:"all", p:"bratislava", name:"Castillo y casco antiguo de Bratislava", desc:"Castillo blanco de cuatro torres con vista al Danubio y casco antiguo peatonal.", c:14, cl:"Terrazas gratis · museo 14 €", f:[["Museo","10:00–18:00, cierra martes"]], link:["https://www.snm.sk/en/visit/opening-hours","snm.sk"]},
   {t:"15:30", who:"all", p:"vieair", name:"Al aeropuerto de Viena y devolver el coche", pend:true, desc:"Unos 60 km. Lleguen hacia las 17:00. Falta confirmar que se puede devolver en el aeropuerto."},
   {t:"19:55", who:"all", name:"Vuelo KL 1906 a Ámsterdam", fl:"KL1906", desc:"Terminal 1 del aeropuerto de Viena."},
   {t:"22:30", who:"all", p:"poelgeest", name:"Hotel Landgoed Oud Poelgeest", desc:"Hotel en el parque de un castillo, junto a Leiden. Unos 25 minutos desde Schiphol; Keukenhof queda a 15 minutos.", f:[["Noche","Dom 18 → lun 19"],["Dirección","Poelgeesterweg 1, Oegstgeest"],["Salida","10:00"],["Estacionamiento","Gratis"],["Desayuno","Bufé, 19.50 € por persona"]]}]},
 {d:19, w:"Lun", city:"reg", cityName:"Holanda", flags:["nl","mx"], title:"Keukenhof y regreso", route:["poelgeest","keukenhof","schiphol"], stops:[
   {t:"9:30", who:"all", p:"keukenhof", name:"Jardines de Keukenhof", tix:true, desc:"Entradas compradas: 4 de adulto, con llegada entre las 9:30 y las 10:00. En la entrada escanean el QR: lleven el celular con el brillo al máximo.", f:[["Llegada","Entre 9:30 y 10:00"],["Estacionamiento","Pase para 1 coche en P1 o P2"],["Dirección","Stationsweg 166a, Lisse"]], link:["https://keukenhof.nl/en/","keukenhof.nl"]},
   {t:"11:15", who:"all", p:"schiphol", name:"Al aeropuerto de Schiphol", pend:true, desc:"Unos 25 a 30 minutos en coche. Lleguen hacia las 11:45. Falta rentar un coche en Schiphol la noche del 18."},
   {t:"14:25", who:"all", name:"Vuelo KL 685 a Ciudad de México", fl:"KL685", desc:"Llegan a las 17:59, hora de México."}]}
];
const OPTROUTES = {eger:["budapest","eger"], pecs:["budapest","pecs"], tokaj:["budapest","tokaj"], recodo:["budapest","szentendre","visegrad","esztergom","budapest"], libre:null};
const DEFOPT = {d14:"recodo", d15:"eger", d16:"libre"};

const HOTELS = [
 {id:"intercontinental", name:"InterContinental Budapest", lat:47.4976, lon:19.0474, area:"Apáczai Csere János u. 12-14 · junto al Danubio", park:"Preguntar por garaje y precio", price:"Cotizar", near:"M1 Vörösmarty tér · tranvía 2", note:"Frente al Danubio con vista al Castillo, a 3 minutos del Puente de las Cadenas.", link:"https://www.ihg.com/intercontinental/hotels/us/en/budapest/budhb/hoteldetail"},
 {id:"beke", name:"Radisson Blu Béke", lat:47.5098, lon:19.0590, area:"Teréz körút 43 · junto a Nyugati", park:"Garaje vigilado · 25 €/día", price:"≈ 117–133 USD/noche (2026)", near:"M3 Nyugati · tranvías 4, 6", note:"Renovado en 2022. Metro y tranvía en la puerta.", link:"https://www.danubiushotels.com/en/our-hotels-budapest/radisson-blu-beke-hotel/services-and-amenities"},
 {id:"courtyard", name:"Courtyard by Marriott City Center", lat:47.4935, lon:19.0705, area:"József körút 5 · a pie del Barrio Judío", park:"Garaje para 200 coches · 20–28 €/día", price:"Cotizar", near:"M2 Blaha Lujza tér · tranvías 4, 6", note:"Sobre el Gran Bulevar: fácil entrar y salir en coche.", link:"https://www.marriott.com/en-us/hotels/budcy-courtyard-budapest-city-center/overview"},
 {id:"vibe", name:"Mamaison VIBE Hotel Downtown", lat:47.4996, lon:19.0491, area:"Mérleg utca 4 · centro de Pest", park:"Preguntar por estacionamiento", price:"Cotizar", near:"M1 Vörösmarty tér · Deák Ferenc tér", note:"Hotel de diseño a pasos de la Basílica y del Puente de las Cadenas.", link:"https://www.mamaisonvibehoteldowntown.com/en/"}
];

const OPERA = [
 ["o8","Jue 8 · Tristan und Isolde","Wagner. Intensa y larga, unas 5 horas. Salo y Areli siguen en el congreso hasta las 20:30: sería para Theo y For.","https://www.wiener-staatsoper.at/en/calendar/detail/tristan-und-isolde/2027-04-08/"],
 ["o9","Vie 9 · Il barbiere di Siviglia","Rossini, comedia muy alegre. Unas 3 h 10 min. El congreso termina a las 19:30: llegarían con prisa.","https://www.wiener-staatsoper.at/en/calendar/detail/il-barbiere-di-siviglia/2027-04-09/"],
 ["o10","Sáb 10 · Manon Lescaut","Puccini, muy apasionada, con Vittorio Grigolo y Elena Stikhina. Unas 2 h 50 min. Si el congreso termina temprano.","https://www.wiener-staatsoper.at/en/calendar/detail/manon-lescaut/2027-04-10/"],
 ["o10k","Sáb 10 · Música de cámara","Músicos de la Filarmónica de Viena: Strauss, Rimski-Kórsakov y «Noche transfigurada» de Schönberg.","https://www.wiener-staatsoper.at/en/calendar/detail/chamber-music/2027-04-10/"]];

const POLLS = [
 {id:"opera", q:"Funciones en la Ópera Estatal", sub:"Elige las que te interesen", type:"multi", options:OPERA.map(o=>[o[0],o[1]]).concat([["no","No quiero ir"]])},
 {id:"d14", q:"Excursión del miércoles 14", type:"single", options:[["eger","Eger"],["pecs","Pécs"],["tokaj","Tokaj"],["recodo","Recodo del Danubio"]]},
 {id:"d15", q:"Excursión del jueves 15", type:"single", options:[["eger","Eger"],["pecs","Pécs"],["tokaj","Tokaj"],["recodo","Recodo del Danubio"]]},
 {id:"d16", q:"Excursión del viernes 16", type:"single", options:[["eger","Eger"],["pecs","Pécs"],["tokaj","Tokaj"],["recodo","Recodo del Danubio"],["libre","Día libre en Budapest"]]},
 {id:"hotel", q:"Hotel en Budapest", sub:"6 noches, del 11 al 16 · meta 150–200 € por habitación", type:"single", options:HOTELS.map(h=>[h.id,h.name])},
 {id:"noches", q:"Noches en Viena", sub:"Elige varias", type:"multi", options:[["heuriger","Heuriger en Grinzing"],["opera","Ópera o concierto"],["prater","Noria del Prater"],["schnitzel","Cena de schnitzel"],["cafe","Café Sacher o Demel"]]}
];

/* Explorar: [n, nombre, cat, lat, lon, por qué, transporte, web] */
const EX = {
 vie:{name:"Viena", bg:"d08", guru:["https://www.guruwalk.com/es/viena","https://www.guruwalk.com/es/walks/38614-free-tour-por-el-centro-de-viena","Centro de Viena en español · 2 h · San Esteban, Hofburg, Graben"], items:[
   [1,"Catedral de San Esteban","cri",48.2085,16.3731,"Techo de tejas de colores y torre sur de 136 m.","U1 · U3 Stephansplatz","https://www.stephanskirche.at"],
   [2,"Hofburg y Museo de Sisí","mon",48.2066,16.3654,"Departamentos imperiales y museo de la emperatriz.","U3 Herrengasse","https://www.sisimuseum-hofburg.at"],
   [3,"Palacio de Schönbrunn","mon",48.1849,16.3122,"Residencia de verano imperial, jardines y la Gloriette.","U4 Schönbrunn","https://www.schoenbrunn.at"],
   [4,"Belvedere","mon",48.1916,16.3809,"Palacio barroco con «El beso» de Klimt.","Tranvía D","https://www.belvedere.at"],
   [5,"Ópera Estatal","mon",48.2031,16.3692,"Una de las grandes óperas del mundo; boletos de pie baratos.","U1 · U2 · U4 Karlsplatz","https://www.wiener-staatsoper.at"],
   [6,"Museo Judío (Dorotheergasse)","jud",48.2072,16.3693,"Historia judía de Viena; el boleto vale para Judenplatz.","U1 · U3 Stephansplatz","https://www.jmw.at"],
   [7,"Judenplatz: memorial y museo","jud",48.2115,16.3693,"Memorial «biblioteca sin nombres» y restos de la sinagoga medieval.","U3 Herrengasse","https://www.jmw.at"],
   [8,"Stadttempel, sinagoga principal","jud",48.2115,16.3746,"La única sinagoga que sobrevivió a 1938. Visitas guiadas con pasaporte.","U1 · U4 Schwedenplatz","https://www.ikg-wien.at"],
   [9,"Museo de Historia del Arte (KHM)","mon",48.2038,16.3617,"Brueghel, Vermeer y Rafael; café bajo la cúpula.","U2 · U3 Volkstheater","https://www.khm.at"],
   [10,"Albertina","mon",48.2045,16.3681,"De Monet a Picasso.","Karlsplatz · Oper","https://www.albertina.at"],
   [11,"Karlskirche","cri",48.1982,16.3718,"Iglesia barroca con gran cúpula y frescos.","Karlsplatz","https://www.karlskirche.at"],
   [12,"Peterskirche","cri",48.2094,16.3700,"Joya barroca; conciertos de órgano gratis.","Stephansplatz","https://www.peterskirche.at"],
   [13,"Iglesia Votiva","cri",48.2155,16.3590,"Neogótica, con dos torres de 99 m.","U2 Schottentor",""],
   [14,"Parlamento y Ayuntamiento","mon",48.2100,16.3590,"Parlamento de estilo griego y el Rathaus neogótico.","U2 Rathaus","https://www.parlament.gv.at"],
   [15,"Cripta Imperial","cri",48.2058,16.3699,"Tumbas de los Habsburgo, incluida Sisí.","Stephansplatz","https://www.kapuzinergruft.com"],
   [16,"Naschmarkt","mon",48.1985,16.3626,"Mercado de comida junto a las casas de Otto Wagner.","U4 Kettenbrückengasse",""],
   [17,"Casa Hundertwasser","mon",48.2072,16.3941,"Edificio de colores sin líneas rectas.","Tranvía 1",""],
   [18,"Prater y Noria","mon",48.2166,16.3958,"Noria de 1897 con vista a toda Viena.","U1 · U2 Praterstern","https://wienerriesenrad.com"],
   [19,"Museo Leopold","mon",48.2034,16.3589,"La mayor colección de Schiele.","U2 Museumsquartier","https://www.leopoldmuseum.org"],
   [20,"Museo Sigmund Freud","jud",48.2189,16.3634,"La casa y el consultorio de Freud en Berggasse 19.","U2 Schottentor","https://www.freud-museum.at"]],
  food:[
   ["Clásico vienés",[["Figlmüller","Wollzeile 5",48.2090,16.3755,"Schnitzel gigante desde 1905. Reserven.",""],["Plachutta Wollzeile","Wollzeile 38",48.2087,16.3784,"El Tafelspitz más famoso de Viena.",""],["Gasthaus Pöschl","Weihburggasse 17",48.2063,16.3753,"Taberna clásica: schnitzel y Kaiserschmarrn.",""],["Zum Schwarzen Kameel","Bognergasse 5",48.2101,16.3683,"Sándwiches abiertos y vino, desde 1618.",""]]],
   ["Cafés vieneses",[["Café Central","Herrengasse 14",48.2104,16.3654,"Palacio con bóvedas; hay fila.",""],["Demel","Kohlmarkt 14",48.2086,16.3672,"Pastelería imperial.",""],["Café Sacher","Philharmoniker Str. 4",48.2039,16.3694,"La Sachertorte original.",""],["Café Sperl","Gumpendorfer Str. 11",48.2003,16.3618,"Café de 1880 casi sin cambios.",""]]],
   ["Kosher",[["Alef Alef","Seitenstettengasse 2",48.2114,16.3743,"Junto a la sinagoga principal.","Kosher · carne"],["Bahur Tov","Taborstraße 19",48.2171,16.3786,"En Leopoldstadt.","Kosher · carne"],["Mea Shearim","Schmelzgasse 3",48.2164,16.3787,"Steak, schnitzel y cocina asiática.","Kosher · carne"],["Novellino","Zirkusgasse 15",48.2163,16.3818,"Pizzería.","Kosher · lácteo"]]],
   ["Israelí y mediterráneo",[["Neni am Naschmarkt","Naschmarkt 510",48.1989,16.3633,"Cocina israelí-mediterránea.","No es kosher"],["Florentin","Berggasse 8",48.2163,16.3617,"Desayunos israelíes.","No es kosher"]]]],
  routes:[
   {id:"v1",name:"Centro imperial",start:["Stephansplatz",48.2085,16.3725],stops:[1,12,2,15,10,5,11,16],tip:"Para comer: Demel o Café Central a medio camino; al final, el Naschmarkt."},
   {id:"v2",name:"Viena judía",start:["Stephansplatz",48.2085,16.3725],stops:[6,7,8,20],tip:"El Museo Judío cierra en sábado."},
   {id:"v3",name:"El Ring y los museos",start:["Ópera Estatal",48.2031,16.3692],stops:[5,9,19,14,13],tip:"Pueden volver por el Ring en los tranvías 1 o 2."}],
  transit:{rec:"Pase de 7 días digital: 25.20 € por persona. Vale del miércoles 7 al martes 13.", rows:[["7 días","25.20 € digital"],["24 horas","9.70 € digital"],["Viaje sencillo","3.00 € digital"]], live:["https://www.wienerlinien.at/","Wiener Linien en vivo"], buy:["https://shop.wienerlinien.at","Comprar en línea"]}
 },
 bud:{name:"Budapest", bg:"libre", guru:["https://www.guruwalk.com/es/budapest","https://www.guruwalk.com/es/budapest","Free tours en español por Buda y Pest"], items:[
   [1,"Parlamento","mon",47.5070,19.0457,"El edificio más grande de Hungría; guarda la Santa Corona.","M2 Kossuth Lajos tér","https://www.parlament.hu"],
   [2,"Sinagoga Dohány","jud",47.4957,19.0608,"La más grande de Europa, con Árbol de la Vida.","M2 Astoria","https://www.jegy.hu/program/felnott-belepojegy-61785"],
   [3,"Sinagoga Rumbach","jud",47.4980,19.0590,"Obra de Otto Wagner, restaurada en 2021.","Deák Ferenc tér",""],
   [4,"Sinagoga Kazinczy","jud",47.4985,19.0628,"Sinagoga ortodoxa Art Nouveau de 1913, todavía en uso.","M2 Astoria",""],
   [5,"Basílica de San Esteban","cri",47.5008,19.0539,"Cúpula de 96 m con vista 360°.","M1 Bajcsy-Zsilinszky út","https://www.bazilika.biz"],
   [6,"Bastión de los Pescadores","mon",47.5022,19.0348,"La mejor vista del Parlamento.","Bus 16",""],
   [7,"Iglesia de Matías","cri",47.5019,19.0342,"Techo de tejas de colores; aquí se coronaban los reyes.","Bus 16","https://www.matyas-templom.hu"],
   [8,"Palacio de Buda y Galería Nacional","mon",47.4962,19.0395,"Palacio en la colina y miradores.","Bus 16 · funicular","https://mng.hu"],
   [9,"Puente de las Cadenas","mon",47.4988,19.0443,"El puente más famoso de Budapest, de 1849.","Tranvía 2",""],
   [10,"Zapatos en la orilla del Danubio","jud",47.5045,19.0450,"Memorial a los judíos asesinados junto al río en 1944–45.","Tranvía 2",""],
   [11,"Centro Memorial del Holocausto","jud",47.4837,19.0737,"Museo y sinagoga de Páva utca.","M3 Corvin-negyed","https://www.hdke.hu"],
   [12,"Plaza de los Héroes","mon",47.5149,19.0779,"Monumento del Milenio.","M1 Hősök tere",""],
   [13,"Termas Széchenyi","mon",47.5186,19.0818,"18 albercas termales en un palacio neobarroco.","M1 Széchenyi fürdő","https://www.szechenyifurdo.hu"],
   [14,"Ópera Estatal Húngara","mon",47.5027,19.0584,"Ópera neorrenacentista restaurada.","M1 Opera","https://www.opera.hu"],
   [15,"Casa del Terror","mon",47.5068,19.0650,"Museo de las dictaduras nazi y comunista.","M1 Vörösmarty utca","https://www.terrorhaza.hu"],
   [16,"Mercado Central","mon",47.4870,19.0585,"Paprika, salami y lángos.","M4 Fővám tér",""],
   [17,"Ciudadela y colina Gellért","mon",47.4866,19.0473,"La vista más amplia de Budapest.","Bus 27",""],
   [18,"Isla Margarita","mon",47.5270,19.0465,"Parque en medio del Danubio.","Tranvías 4, 6",""],
   [19,"Szimpla Kert","mon",47.4970,19.0633,"El ruin bar original del barrio judío.","M2 Astoria","https://szimpla.hu"],
   [20,"Iglesia de la Cueva","cri",47.4846,19.0508,"Capilla dentro de la roca de la colina Gellért.","M4 Szent Gellért tér",""]],
  food:[
   ["Húngaro clásico",[["Kiosk","Március 15. tér 4",47.4925,19.0525,"Goulash con vista al río. Reserven.",""],["Menza","Liszt Ferenc tér 2",47.5047,19.0638,"Clásicos húngaros en un local retro.",""],["Gettó Gulyás","Wesselényi utca 18",47.4979,19.0609,"En el barrio judío. Reserva obligatoria.","No es kosher"],["Kéhli Vendéglő","Mókus utca 22",47.5378,19.0420,"Taberna clásica con música gitana.",""]]],
   ["Kosher (calle Kazinczy)",[["Carmel","Kazinczy utca 31",47.4987,19.0629,"Dom–jue 12–22, vie hasta 14:30.","Kosher glatt · carne"],["Hanna","Kazinczy utca 29",47.4984,19.0627,"Comida de Shabat con reserva.","Kosher glatt · carne"],["Tel Aviv Café","Kazinczy utca 28",47.4980,19.0623,"Desayunos y brunch todo el día.","Kosher · lácteo"],["Kosher MeatUp","Nagy Diófa utca 4",47.4975,19.0640,"Parrilla israelí.","Kosher · carne"]]],
   ["Cafés y pastelerías",[["New York Café","Erzsébet krt. 9–11",47.4985,19.0705,"El café más ornamentado de Budapest.",""],["Gerbeaud","Vörösmarty tér 7",47.4965,19.0510,"Pastelería clásica desde 1858.",""],["Ruszwurm","Szentháromság utca 7",47.5017,19.0330,"Pastelería de 1827 junto a la Iglesia de Matías.",""]]]],
  routes:[
   {id:"b1",name:"Barrio judío",start:["Deák Ferenc tér",47.4975,19.0547],stops:[3,2,4,19,11],tip:"De domingo a jueves: las sinagogas cierran en sábado."},
   {id:"b2",name:"Pest junto al Danubio",start:["Deák Ferenc tér",47.4975,19.0547],stops:[5,1,10,9],tip:"Reserven el Parlamento con 1 a 3 semanas de anticipación."},
   {id:"b3",name:"El Castillo de Buda",start:["Puente de las Cadenas",47.4988,19.0443],stops:[9,8,7,6],tip:"Tomen el funicular o el bus 16 desde Clark Ádám tér."},
   {id:"b4",name:"Andrássy y las termas",start:["Ópera Estatal Húngara",47.5027,19.0584],stops:[14,15,12,13],tip:"Regresen en el metro M1."}],
  transit:{rec:"Un pase de 24 horas para cada día en la ciudad (lunes 12 y martes 13): 2,750 Ft cada uno.", rows:[["24 horas","2,750 Ft"],["72 horas","5,750 Ft"],["Boleto de 30 min","600 Ft"]], live:["https://futar.bkk.hu/","BKK Futár en vivo"], buy:["https://bkk.hu/en/tickets-and-passes/prices/travelcards/","Precios BKK"]}
 }
 ,camino:{name:"Sopron, Győr y Pannonhalma", bg:"d11", items:[
   [1,"Torre del Fuego (Tűztorony)","mon",47.6862,16.5905,"Símbolo de Sopron; desde arriba se ve todo el casco antiguo.","A pie desde la plaza mayor","https://www.tuztorony.hu"],
   [2,"Plaza mayor de Sopron (Fő tér)","mon",47.6857,16.5906,"Columna de la Trinidad, la Iglesia de la Cabra y casas barrocas.","Centro histórico",""],
   [3,"Sinagoga Vieja de Sopron","jud",47.6866,16.5918,"Sinagoga medieval del siglo XIV, de las más antiguas de Europa central.","Új utca 22, a 2 min de la plaza",""],
   [4,"Iglesia de la Cabra (Kecske-templom)","cri",47.6852,16.5901,"Gótica, donde se coronaron reyes húngaros.","Fő tér",""],
   [5,"Sinagoga de Győr","jud",47.6907,17.6408,"Sinagoga de 1870 con cúpula octagonal; hoy sala de conciertos.","Kossuth Lajos utca 5",""],
   [6,"Plaza Széchenyi de Győr","mon",47.6871,17.6355,"Plaza barroca con balcones de esquina, típicos de Győr.","Centro histórico",""],
   [7,"Basílica de Győr y Lágrimas de la Virgen","cri",47.6893,17.6338,"En la colina del Obispo; guarda la Virgen irlandesa que lloró sangre.","Káptalandomb",""],
   [8,"Abadía de Pannonhalma","cri",47.5531,17.7560,"Monasterio benedictino de 996, Patrimonio de la Humanidad, con biblioteca espectacular.","15 min en coche desde la autopista M1","https://www.bences.hu"]],
  food:[
   ["Comida en el camino",[["Erhardt","Balfi út 10, Sopron",47.6837,16.5946,"Restaurante y cava de vinos de Sopron.",""],["Cézár Pince","Hátsókapu 2, Sopron",47.6866,16.5887,"Cava medieval para probar el kékfrankos local.",""],["Matróz","Dunakapu tér 3, Győr",47.6905,17.6347,"Pescados de río junto al Danubio.",""],["Viator","Pannonhalma, junto a la abadía",47.5542,17.7550,"Restaurante y vinos de los monjes.",""]]]],
  routes:[
   {id:"c1",name:"Sopron a pie",start:["Fő tér",47.6857,16.5906],stops:[2,1,4,3],tip:"Todo cabe en una hora; suban a la torre al final."},
   {id:"c2",name:"Győr a pie",start:["Plaza Széchenyi",47.6871,17.6355],stops:[6,7,5],tip:"De la plaza a la sinagoga son unos 15 minutos."}],
  transit:{rec:"Día en coche. Para las autopistas necesitan viñeta electrónica en cada país; se compra en línea con la placa del coche.", rows:[["Viena → Sopron","≈ 1 h"],["Sopron → Győr","≈ 1 h 15 min"],["Győr → Budapest","≈ 1 h 30 min"]], buy:["https://ematrica.nemzetiutdij.hu","Viñeta de Hungría"]}
 }
 ,eger:{name:"Eger", bg:"eger", items:[
   [1,"Castillo de Eger","mon",47.9044,20.3779,"Donde en 1552 los húngaros resistieron el sitio otomano.","Subida a pie desde Dobó tér","https://www.egrivar.hu"],
   [2,"Plaza Dobó","mon",47.9026,20.3766,"El corazón barroco de la ciudad, bajo el castillo.","Centro",""],
   [3,"Minarete de Eger","mon",47.9050,20.3747,"El minarete otomano más al norte de Europa; se puede subir.","Knézich Károly utca",""],
   [4,"Basílica de Eger","cri",47.8992,20.3746,"La segunda iglesia más grande de Hungría.","Pyrker János tér",""],
   [5,"Valle de la Bella Mujer (Szépasszony-völgy)","food",47.8943,20.3611,"Decenas de cavas excavadas en la roca para probar el Bikavér.","20 min a pie del centro","" ]],
  food:[["Para comer",[["Macok Bisztró","Tinódi Sebestyén tér 3",47.9041,20.3766,"Cocina húngara moderna bajo el castillo.",""]]]],
  routes:[{id:"e1",name:"Eger en un día",start:["Dobó tér",47.9026,20.3766],stops:[2,1,3,4,5],tip:"Dejen el valle de las cavas para la tarde."}],
  transit:{rec:"Desde Budapest, en coche por la M3.", rows:[["Budapest → Eger","≈ 1 h 50 min"]]}
 }
 ,pecs:{name:"Pécs", bg:"pecs", items:[
   [1,"Plaza Széchenyi y la Mezquita de Gázi Kászim","cri",46.0763,18.2282,"Mezquita otomana convertida en iglesia: dos culturas en un edificio.","Centro",""],
   [2,"Necrópolis paleocristiana","cri",46.0773,18.2275,"Cámaras funerarias romanas pintadas, Patrimonio de la Humanidad.","Junto a la catedral","https://www.pecsorokseg.hu"],
   [3,"Catedral de Pécs","cri",46.0779,18.2265,"Catedral de cuatro torres.","Dóm tér",""],
   [4,"Sinagoga de Pécs","jud",46.0739,18.2299,"Sinagoga de 1869, todavía en uso.","Kossuth tér",""],
   [5,"Barrio Zsolnay","mon",46.0757,18.2465,"La antigua fábrica de cerámica Zsolnay, hoy centro cultural.","10 min en coche","https://www.zsolnaynegyed.hu"]],
  food:[["Para comer",[["Az Elefántos","Jókai tér 6",46.0752,18.2259,"Cocina italiana en una plaza muy animada.",""]]]],
  routes:[{id:"p1",name:"Pécs a pie",start:["Széchenyi tér",46.0763,18.2282],stops:[1,3,2,4],tip:"Dejen el barrio Zsolnay al final, en coche."}],
  transit:{rec:"Desde Budapest, en coche por la M6.", rows:[["Budapest → Pécs","≈ 2 h 30 min"]]}
 }
 ,tokaj:{name:"Tokaj", bg:"tokaj", items:[
   [1,"Pueblo de Tokaj","mon",48.1226,21.4111,"Pueblo vinícola donde el Bodrog se junta con el Tisza.","Centro",""],
   [2,"Sinagoga de Tokaj","jud",48.1238,21.4108,"Sinagoga restaurada, hoy centro cultural.","Serház utca",""],
   [3,"Sinagoga de Mád","jud",48.1928,21.2804,"Sinagoga barroca, una de las mejor restauradas de Hungría.","20 min en coche",""],
   [4,"Disznókő","food",48.1358,21.2911,"Bodega con viñedos y restaurante.","Mezőzombor","https://www.disznoko.hu"],
   [5,"Degenfeld","food",48.1284,21.3485,"Castillo-bodega con restaurante en Tarcal.","Tarcal","https://www.degenfeld.hu"]],
  food:[],
  routes:[],
  transit:{rec:"Desde Budapest, en coche por la M3. Es el día más largo: salgan temprano.", rows:[["Budapest → Tokaj","≈ 2 h 45 min"]]}
 }
 ,recodo:{name:"Recodo del Danubio", bg:"recodo", items:[
   [1,"Szentendre","mon",47.6694,19.0753,"Pueblo de artistas con calles empedradas y galerías.","40 min de Budapest",""],
   [2,"Ciudadela de Visegrád","mon",47.7942,18.9800,"La mejor vista del recodo del río.","Subida en coche",""],
   [3,"Basílica de Esztergom","cri",47.7983,18.7354,"La iglesia más grande de Hungría; se sube a la cúpula.","Junto al río","https://www.bazilika-esztergom.hu"]],
  food:[["Para comer",[["Renaissance","Fő utca 11, Visegrád",47.7853,18.9711,"Restaurante con ambiente medieval.",""],["Prímás Pince","Szent István tér 4, Esztergom",47.7975,18.7362,"Bajo la basílica, en bóvedas de piedra.",""]]]],
  routes:[],
  transit:{rec:"En coche por la orilla del Danubio.", rows:[["Budapest → Szentendre","≈ 40 min"],["Szentendre → Visegrád","≈ 30 min"],["Visegrád → Esztergom","≈ 30 min"]]}
 }
 ,tihany:{name:"Székesfehérvár y Tihany", bg:"d17", items:[
   [1,"Centro de Székesfehérvár","mon",47.1907,18.4103,"La antigua ciudad de coronaciones de Hungría.","Salida de la M7",""],
   [2,"Abadía de Tihany","cri",46.9137,17.8893,"Abadía benedictina de 1055 con vista al lago Balaton.","Arriba del pueblo","https://www.tihany.osb.hu"],
   [3,"Paseo de los Pescadores (Pisky sétány)","mon",46.9150,17.8901,"Mirador junto a la abadía, sobre el lago.","A pie desde la abadía",""],
   [4,"Lago Interior (Belső-tó)","mon",46.9089,17.8792,"Laguna volcánica rodeada de lavanda.","10 min a pie",""]],
  food:[["Para comer",[["Ferenc Pince","Cser-hegy 9, Tihany",46.8992,17.8769,"Bodega y restaurante con vista al lago.",""],["Rege Cukrászda","Kossuth Lajos utca 22, Tihany",46.9139,17.8899,"Pastelería con terraza panorámica.",""]]]],
  routes:[{id:"t1",name:"Tihany a pie",start:["Abadía",46.9137,17.8893],stops:[2,3,4],tip:"Las vistas al Balaton son mejores en la tarde."}],
  transit:{rec:"Día en coche.", rows:[["Budapest → Székesfehérvár","≈ 1 h"],["Székesfehérvár → Tihany","≈ 1 h"],["Tihany → Bratislava","≈ 2 h 45 min"]], buy:["https://eznamka.sk","Viñeta de Eslovaquia"]}
 }
 ,bratislava:{name:"Bratislava", bg:"d18", guru:["https://www.guruwalk.com/es/bratislava","https://www.guruwalk.com/es/walks/36998-free-tour-espanol-casco-antiguo-bratislava","En español · 2 h 30 min · Čumil, Puerta de San Miguel e Iglesia Azul"], items:[
   [1,"Castillo de Bratislava","mon",48.1424,17.1000,"El castillo blanco de cuatro torres sobre el Danubio.","Subida a pie desde el casco antiguo","https://www.bratislava-hrad.sk"],
   [2,"Catedral de San Martín","cri",48.1418,17.1047,"Aquí se coronaron reyes de Hungría durante casi 300 años.","Casco antiguo",""],
   [3,"Memorial Chatam Sofer","jud",48.1430,17.0958,"Tumba del gran rabino de Pressburg, lugar de peregrinación.","Bajo el castillo, junto al túnel",""],
   [4,"Museo de la Cultura Judía","jud",48.1440,17.1032,"Historia de la comunidad judía de Bratislava.","Židovská 17","https://www.snm.sk"],
   [5,"Plaza mayor y Čumil","mon",48.1437,17.1085,"El Ayuntamiento Viejo y la estatua del obrero que se asoma de la alcantarilla.","Casco antiguo",""],
   [6,"Puerta de San Miguel","mon",48.1447,17.1066,"La única puerta medieval que queda en pie.","Casco antiguo",""],
   [7,"Iglesia Azul","cri",48.1436,17.1163,"Iglesia modernista pintada de azul cielo.","10 min a pie del centro",""]],
  food:[["Para comer",[["Modrá hviezda","Beblavého 14",48.1431,17.1015,"Cocina eslovaca en una casita bajo el castillo.",""],["Slovak Pub","Obchodná 62",48.1488,17.1078,"Bryndzové halušky y comida típica.",""],["UFO","Most SNP",48.1384,17.1047,"Restaurante en el puente, a 85 m sobre el Danubio.",""]]]],
  routes:[{id:"br1",name:"Casco antiguo y castillo",start:["Hviezdoslavovo námestie",48.1414,17.1077],stops:[5,6,2,4,3,1],tip:"Terminen en el castillo para ver el atardecer sobre el río."}],
  transit:{rec:"El casco antiguo se recorre a pie. Del hotel al aeropuerto de Viena son unos 50 minutos en coche.", rows:[["Bratislava → Aeropuerto de Viena","≈ 50 min"]], buy:["https://eznamka.sk","Viñeta de Eslovaquia"]}
 }
 ,holanda:{name:"Keukenhof y Leiden", bg:"d19", items:[
   [1,"Keukenhof","mon",52.2697,4.5465,"Siete millones de bulbos en flor; abril es su mejor momento.","Bus 858 desde Schiphol","https://keukenhof.nl"],
   [2,"Campos de tulipanes de Lisse","mon",52.2620,4.5560,"Los campos de colores alrededor del parque; se recorren en bici.","Junto a Keukenhof",""],
   [3,"Centro de Leiden","mon",52.1601,4.4970,"Ciudad de canales a 10 minutos del hotel.","Desde Oegstgeest",""],
   [4,"Molino De Valk","mon",52.1640,4.4878,"Molino-museo en el centro de Leiden.","Leiden centro","https://molendevalk.leiden.nl"]],
  food:[["Para comer",[["Annie's","Hoogstraat 1a, Leiden",52.1590,4.4918,"Terraza sobre el canal.",""]]]],
  routes:[],
  transit:{rec:"Keukenhof pide boleto con hora de entrada: cómprenlo antes en línea.", rows:[["Hotel → Keukenhof","≈ 20 min en coche o taxi"],["Keukenhof → Schiphol","≈ 30 min"]], buy:["https://keukenhof.nl/en/tickets/","Boletos Keukenhof"]}
 }
};
const EXCAT = {jud:["Judío","#5b8def"], cri:["Cristiano","#f0844f"], mon:["Monumentos","#e0a83c"], food:["Restaurantes","#3fbf86"]};

const BUDGET = [
 ["Transporte público","Viena: pase de 7 días · Budapest: 2 pases de 24 h",40,40],
 ["Coche (tu parte de 4)","Renta 8 días + cargo por fronteras + viñetas + gasolina",113,170],
 ["Garaje en Budapest (tu parte)","5 noches × 21–25 €",26,31],
 ["Hotel en Budapest (tu parte)","Habitación doble compartida · 150–200 € × 5 noches",375,500]
];

const INFO = [
 ["Pendiente de confirmar",["Código de reserva de KLM de Theo y For.","Programa del congreso del sábado 10 y domingo 11.","Hotel en Budapest del 11 al 16.","Renta de coche en Schiphol la noche del 18.","Entrega del coche en el aeropuerto de Viena el 18."]],
 ["Coche",["Viñetas digitales: Austria (asfinag.at), Eslovaquia (eznamka.sk) y Hungría (ematrica.nemzetiutdij.hu).","Permiso Internacional de Conducir y permiso para cruzar fronteras.","En Budapest: garaje del hotel; la calle se paga con la app Parkl."]],
 ["Sinagogas y Shabbat",["Dohány, Rumbach y el Museo Judío de Viena cierran en sábado.","Hombros y rodillas cubiertos; a los hombres les prestan kipá.","Kosher en Budapest: Carmel, Hanna, Kosher Deli y Tel Aviv Café."]],
 ["Dinero y emergencias",["Austria y Eslovaquia: euro. Hungría: forinto.","Emergencias en la UE: 112."]]
];

return {TRAVELERS,WHOK,P,NEAR,HI,BG,OPTBG,WX,DAYWX,FLIGHTS,SEATS,DAYS,OPTROUTES,DEFOPT,HOTELS,OPERA,POLLS,EX,EXCAT,BUDGET,INFO,
  START:"2027-04-06T20:05:00-06:00"};
})();
