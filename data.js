/* =========================================================
   TODD CENTER KIOSK DATA
   Edit this file to update the kiosk. The board picks up
   changes automatically within about 15 minutes, the next
   time nobody is using it.

   Tips:
   - Each entry sits between { and }, followed by a comma.
   - Lines starting with // are notes and are ignored.
   - Keep the quotation marks around every value.
   - room: "" means no office is listed.
   ========================================================= */

/* ---------- Today's events ----------
   Events come from the LMC calendar automatically (Todd Center rooms only).
   Leave this empty. Only paste a Google Sheet CSV link here to use a sheet instead. */
const EVENTS_CSV_URL = "";
const EVENTS_REFRESH_MINUTES = 5;

const IDLE_SECONDS = 90;
/* true: the kiosk goes full screen (no browser bars) the first time someone touches it,
   and again after any reload. Set to false when testing on a laptop. */
const KIOSK_FULLSCREEN = true;
const HELP_DESK = "TC-1215";
/* The help line at the bottom of every screen. */
const FOOTER_HELP = "For help, visit the administrative office on your left.";

/* ---------- Directory ----------
   People and offices come from the LMC website directory automatically
   (directory.json, refreshed nightly). Use the lists below to correct it. */

/* Entries to hide from the kiosk, by name exactly as the directory shows it. */
const DIRECTORY_REMOVE = [
  "Siena Heights University"            // no longer has an office at LMC
];

/* Corrections that override the directory. Use the directory name as the key and
   give only the fields to change: room, building, campus, title, phone, email. */
const DIRECTORY_FIX = {
  "Hawks Nest Cafe": {room: "A-200"}    // from the Main Building floor plan (Hawks Nest, A200)
};

/* People or offices that are missing from the directory. Example:
   {name:"Jane Doe", title:"Faculty, Business", campus:"Benton Harbor Campus", building:"Todd Center", room:"TC-2210", email:"", phone:""} */
const DIRECTORY_ADD = [
];

/* Look of the kiosk: "" for the original Todd Center look, or "lmc" for the LMC brand
   look of the program pages (red, navy, Open Sans, LMC logo). */
const THEME = "";

/* Programs button: the LMC program finder (degrees and certificates), shown inside
   the kiosk. Printable PDFs are hidden and links that leave the site are turned off.
   Keep the slash at the end. */
const PROGRAMS_SITE = "https://jmbenak71.github.io/lmc-programs/";

/* Program tags for people, by directory name. Shown as "Program" on a person's
   page and used by search (for example, typing "CIS" finds CIS faculty). */
const PROGRAM_TAGS = {
  "Lisa Augustyniak": ["Business"],
  "William Baker": ["Criminal Justice"],
  "James Benak": ["CIS"],
  "Mary Britenfeld": ["Business"],
  "Kristina Broughton": ["Business"],
  "Tamesha Brown": ["Criminal Justice"],
  "Brad Byerle": ["Business","CIS","Criminal Justice"],
  "Randall James": ["CIS"],
  "Jeffrey Johnson": ["Criminal Justice"],
  "Kyle Kelly": ["CIS","Esports"],
  "Kristi Lafrenz": ["Business"],
  "Danny Langston": ["Business"],
  "Lynn Lehman": ["Business"],
  "Anthony Pastrick": ["Business"],
  "John Phillips": ["Esports"],
  "Robert Quigley": ["CIS"],
  "Kristopher Rich": ["Business"],
  "Mark Ridgeway": ["CIS"],
  "Ryan Soper": ["Criminal Justice"],
  "Lynn Tuori": ["Business"],
  "Joe Zwiller": ["Business"]
};

const PROGRAMS = ["Business","CIS","Criminal Justice","Esports"];
const PROGRAM_LABEL = {"Business":"Business","CIS":"Computer Information Systems","Criminal Justice":"Criminal Justice & Police Academy","Esports":"Esports"};

/* ---------- Start screen video ----------
   Plays muted on the right side of the start screen. Upload a new video to the
   media folder with a NEW file name and change it here, so the kiosk does not keep
   playing an old saved copy. Touching the video shows a QR code for VIDEO_LINK. */
const ATTRACT_VIDEO = "media/LMC_CWE_Programs_Display_1080p_v2.mp4";
const VIDEO_LINK = "https://www.lakemichigancollege.edu/contact-us";
const VIDEO_LINK_TITLE = "Questions about our programs?";

/* Partner box on the welcome screen: logo, text, and a QR code for url.
   Set to null to remove it.
   site: touching the box opens this website inside the kiosk ("" = QR code only).
   mode: how the kiosk gets the site's pages
     "auto" - the full site if the site allows it (see docs/berrientalent-web-team.md),
              otherwise rebuilt from the site's content feed. Switches on its own.
     "full" - only the full site
     "text" - only the rebuilt pages */
const PARTNER = {
  name: "Berrien Talent Collaborative",
  logo: "media/berrien-talent-collaborative.png",
  text: "Visit the Berrien Talent Collaborative online.",
  url: "https://berrientalent.org/",
  site: "https://berrientalent.org/",
  mode: "auto",
  /* Shown at the bottom of the rebuilt pages (the full site shows its own footer).
     Copied from the site's footer; update here if it changes there. */
  contact: {
    address: "2755 E Napier Ave, Benton Harbor, MI 49022 · Todd Center Room 2202",
    phone: "(269) 927-1000",
    emails: ["Craig@lakemichigancollege.edu", "jbauer@lakemichigancollege.edu"]
  }
};

/* ---------- Directions to other buildings ----------
   Shown for people, offices, and maps in that building.
   text:  how to get there from the Todd Center
   phone: a link that opens directions on a phone, shown as a QR code
   Building names: main, hanson, welch, mendel, beckwith, southhaven, niles, allegan */
const BUILDING_DIRECTIONS = {
  hanson: {
    text: "The Hanson Technology Center is the next building north of the Todd Center, a short walk up the sidewalk. The campus map shows the way.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Hanson+Technology+Center%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI&travelmode=walking"
  },
  main: {
    text: "The Main Building is north of the Todd Center. Walk north past the Hanson Technology Center and cross the drive; the Main Building sits on the pond. The campus map shows the way.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+Main+Building%2C+Benton+Harbor%2C+MI&travelmode=walking"
  },
  mendel: {
    text: "The Mendel Center is northeast of the Todd Center. Walk north along Parking Lot 2; the Mendel Center is at the far end, east of the Main Building. The campus map shows the way.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Mendel+Center%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI&travelmode=walking"
  },
  beckwith: {
    text: "Beckwith Hall, the student residence, is west of the Todd Center, across Parking Lot 1 and beside the track. The campus map shows the way.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Beckwith+Hall%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI&travelmode=walking"
  },
  welch: {
    text: "The Welch Center for Wine & Viticulture is a separate building at 2774 E Empire Ave, north of the Todd Center.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+Welch+Center+for+Wine+%26+Viticulture%2C+2774+E+Empire+Ave%2C+Benton+Harbor%2C+MI+49022"
  },
  southhaven: {
    text: "The South Haven Campus is a separate campus at 125 Veterans Blvd. in South Haven, about 25 miles north of Benton Harbor. Scan the code for driving directions.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+South+Haven+Campus%2C+125+Veterans+Blvd%2C+South+Haven%2C+MI+49090"
  },
  niles: {
    text: "The Bertrand Innovation Center (the Niles campus) is at 1905 Foundation Dr. in Niles, off US-31 in the Bertrand Crossing Industrial Park. Scan the code for driving directions.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+Bertrand+Innovation+Center%2C+1905+Foundation+Dr%2C+Niles%2C+MI+49120"
  },
  allegan: {
    text: "The Allegan Tech Center is at 2891 116th Ave. in Allegan, where Lake Michigan College offers classes and training. Scan the code for driving directions.",
    phone: "https://www.google.com/maps/dir/?api=1&destination=Allegan+Tech+Center%2C+2891+116th+Ave%2C+Allegan%2C+MI+49010"
  }
};

/* ---------------------------------------------------------
   BUILDING MAP DATA
   Positions are percentages of the floor plan page, taken
   from the Todd Center emergency plan. YOU_ARE_HERE marks the
   kiosk; move it if the board is not in the main lobby.
   --------------------------------------------------------- */
const YOU_ARE_HERE = {floor:1, x:73.0, y:43.8, label:"You are here"};   // top of the grey lobby circle, above the LMC logo
const PLAN_CROP = {x0:2, x1:99, y0:2.5, y1:84};
/* true: show the Todd Center plans turned 90 degrees to the right, to match the way
   people face the board. Positions above stay as measured on the printed plan. */
const TODD_MAP_TURNED = true;
const FLOOR_NAME = {1:"Ground floor", 2:"Second floor"};

const AREA = {
  geSE:"Southeast of the lobby. Walk past the Clerical desk (1201) and continue down Hall 1200.",
  geW:"West wing. Walk through the Student Commons (1101) to Corridor 1300.",
  geN:"North wing. Take the hallway north of the lobby, past the elevator.",
  s2SE:"Southeast office suite. Enter at the Waiting area (2205) and continue down Hall 2200.",
  s2S:"South end of the office suite, past the Workroom (2213).",
  s2W:"West wing, along Corridor 2300.",
  s2C:"South of the lobby, off Corridor 2100.",
  s2N:"North wing. Take the hallway north of the second-floor lobby.",
  s2L:"In the second-floor lobby, around the open stairwell."
};

const ROOMS = {
  "1201":{floor:1,x:82.0,y:50.8,area:"Just southeast of the lobby."},
  "1204":{floor:1,x:90.8,y:58.8,area:AREA.geSE},
  "1212":{floor:1,x:83.3,y:75.8,area:AREA.geSE},
  "1215":{floor:1,x:81.5,y:70.0,area:AREA.geSE},
  "1101":{floor:1,x:62.3,y:59.2,area:"Southwest of the lobby."},
  "1301":{floor:1,x:69.5,y:75.4,area:"South of the Student Commons (1101)."},
  "1303":{floor:1,x:52.9,y:76.1,area:AREA.geW},
  "1304":{floor:1,x:42.0,y:60.8,area:AREA.geW},
  "1306":{floor:1,x:29.4,y:62.6,area:AREA.geW},
  "1308":{floor:1,x:16.0,y:61.0,area:AREA.geW},
  "1309":{floor:1,x:20.1,y:77.8,area:AREA.geW},
  "1405":{floor:1,x:65.4,y:28.7,area:AREA.geN},
  "1413":{floor:1,x:65.7,y:14.3,area:AREA.geN},
  "REST1":{floor:1,x:85.0,y:24.3,area:AREA.geN},
  "ELEV1":{floor:1,x:81.5,y:37.9,area:"Northeast side of the lobby."},
  "2002":{floor:2,x:86.7,y:43.6,area:AREA.s2L},
  "2003":{floor:2,x:63.9,y:43.6,area:AREA.s2L},
  "2107":{floor:2,x:59.3,y:64.7,area:AREA.s2C},
  "2202":{floor:2,x:80.8,y:50.2,area:"Just southeast of the second-floor lobby."},
  "2204":{floor:2,x:85.7,y:52.1,area:AREA.s2SE},
  "2206":{floor:2,x:90.9,y:54.7,area:AREA.s2SE},
  "2208":{floor:2,x:90.4,y:56.9,area:AREA.s2SE},
  "2210":{floor:2,x:90.3,y:60.4,area:AREA.s2SE},
  "2211":{floor:2,x:80.2,y:64.7,area:AREA.s2SE},
  "2212":{floor:2,x:90.2,y:64.0,area:AREA.s2SE},
  "2214":{floor:2,x:90.2,y:67.0,area:AREA.s2SE},
  "2216":{floor:2,x:90.7,y:71.0,area:AREA.s2SE},
  "2301":{floor:2,x:76.8,y:74.8,area:AREA.s2S},
  "2303":{floor:2,x:64.8,y:72.8,area:AREA.s2W},
  "2304":{floor:2,x:40.4,y:64.7,area:AREA.s2W},
  "2305":{floor:2,x:50.3,y:73.2,area:AREA.s2W},
  "2306":{floor:2,x:25.9,y:66.2,area:AREA.s2W},
  "2308":{floor:2,x:12.3,y:65.1,area:AREA.s2W},
  "2309":{floor:2,x:25.6,y:73.9,area:AREA.s2W},
  "2311":{floor:2,x:9.3,y:73.9,area:AREA.s2W},
  "2405":{floor:2,x:64.0,y:30.5,area:AREA.s2N},
  "2413":{floor:2,x:64.5,y:17.1,area:AREA.s2N},
  "REST2":{floor:2,x:85.3,y:24.8,area:AREA.s2N},
  "ELEV2":{floor:2,x:81.5,y:38.2,area:"Northeast side of the second-floor lobby."}
};

const PLACES = [
  {id:"restrooms", name:"Restrooms", title:"Men 1408, Women 1410. Also on the second floor: Men 2408, Women 2410.", room:"", loc:"REST1", multi:"REST", show:"Restrooms", keywords:"restroom bathroom washroom toilet mens womens baño banos baños sanitarios servicios 1408 1410 2408 2410"},
  {id:"elevator", name:"Elevator", title:"Serves the ground and second floors.", room:"", loc:"ELEV1", multi:"ELEV", show:"Elevator", keywords:"elevator lift accessible elevador ascensor"},
  {name:"Student Commons", title:"Seating and study space", room:"TC-1101", keywords:"commons lounge study estudio"},
  {name:"Board of Trustees Conference Room", title:"Meeting room", room:"TC-1301", keywords:"board trustees conference sala reuniones"},
  {name:"Study / TLC Lab", title:"Study space and computer lab", room:"TC-2002", keywords:"tlc lab computer study laboratorio computacion computación estudio"},
  {name:"Open Study Area", title:"Study space", room:"TC-2003", keywords:"study open estudio"},
  ...["1303","1309","1405","1413","2107","2303","2304","2305","2306","2308","2309","2311","2405","2413"].map(r => ({name:"Classroom "+r, title:"Classroom", room:"TC-"+r, keywords:"classroom class salon salón clase aula"})),
  ...["1304","1306","1308"].map(r => ({name:"Classroom "+r, title:"Classroom and meeting room", room:"TC-"+r, keywords:"classroom class meeting salon salón clase aula reuniones"}))
];

/* ---------- Spanish ----------
   Spanish for the English text above, shown when a visitor chooses Español.
   Each line is "English text exactly as above": "Spanish text". If you change an English
   text above, change it here too; a text with no Spanish line simply shows in English.
   Names of offices, rooms and buildings stay in English to match the signs. DRAFT: waiting
   for review by native speakers. */
const SPANISH = {
  /* Help line, video pop-up, partner box */
  "For help, visit the administrative office on your left.": "Si necesita ayuda, visite la oficina administrativa a su izquierda.",
  "Questions about our programs?": "¿Preguntas sobre nuestros programas?",
  "Visit the Berrien Talent Collaborative online.": "Visite el sitio web de Berrien Talent Collaborative.",
  "You are here": "Usted está aquí",

  /* Floors (FLOOR_NAME above, and the floor plans in maps/buildings.json) */
  "Ground floor": "Planta baja",
  "First floor": "Primer piso",
  "Second floor": "Segundo piso",
  "Third floor": "Tercer piso",
  "Campus map": "Mapa del campus",

  /* Campuses */
  "Benton Harbor Campus": "Campus de Benton Harbor",
  "Benton Harbor campus": "Campus de Benton Harbor",
  "South Haven Campus": "Campus de South Haven",
  "Niles Campus": "Campus de Niles",
  "All campuses": "Todos los campus",

  /* Todd Center directions (AREA and ROOMS above) */
  "Southeast of the lobby. Walk past the Clerical desk (1201) and continue down Hall 1200.": "Al sureste del vestíbulo. Pase el mostrador de Clerical (1201) y siga por el pasillo 1200.",
  "West wing. Walk through the Student Commons (1101) to Corridor 1300.": "Ala oeste. Cruce el Student Commons (1101) hasta el corredor 1300.",
  "North wing. Take the hallway north of the lobby, past the elevator.": "Ala norte. Tome el pasillo al norte del vestíbulo, después del elevador.",
  "Southeast office suite. Enter at the Waiting area (2205) and continue down Hall 2200.": "Oficinas del sureste. Entre por la sala de espera (2205) y siga por el pasillo 2200.",
  "South end of the office suite, past the Workroom (2213).": "Extremo sur de las oficinas, después del cuarto de trabajo (2213).",
  "West wing, along Corridor 2300.": "Ala oeste, a lo largo del corredor 2300.",
  "South of the lobby, off Corridor 2100.": "Al sur del vestíbulo, junto al corredor 2100.",
  "North wing. Take the hallway north of the second-floor lobby.": "Ala norte. Tome el pasillo al norte del vestíbulo del segundo piso.",
  "In the second-floor lobby, around the open stairwell.": "En el vestíbulo del segundo piso, alrededor de la escalera abierta.",
  "Just southeast of the lobby.": "Justo al sureste del vestíbulo.",
  "Southwest of the lobby.": "Al suroeste del vestíbulo.",
  "South of the Student Commons (1101).": "Al sur del Student Commons (1101).",
  "Northeast side of the lobby.": "En el lado noreste del vestíbulo.",
  "Just southeast of the second-floor lobby.": "Justo al sureste del vestíbulo del segundo piso.",
  "Northeast side of the second-floor lobby.": "En el lado noreste del vestíbulo del segundo piso.",

  /* Directions to other buildings (BUILDING_DIRECTIONS above) */
  "The Hanson Technology Center is the next building north of the Todd Center, a short walk up the sidewalk. The campus map shows the way.":
    "El Hanson Technology Center es el siguiente edificio al norte del Todd Center, a poca distancia por la acera. El mapa del campus muestra el camino.",
  "The Main Building is north of the Todd Center. Walk north past the Hanson Technology Center and cross the drive; the Main Building sits on the pond. The campus map shows the way.":
    "El Main Building está al norte del Todd Center. Camine hacia el norte, pase el Hanson Technology Center y cruce la calle de acceso; el Main Building está junto al estanque. El mapa del campus muestra el camino.",
  "The Mendel Center is northeast of the Todd Center. Walk north along Parking Lot 2; the Mendel Center is at the far end, east of the Main Building. The campus map shows the way.":
    "El Mendel Center está al noreste del Todd Center. Camine hacia el norte junto al estacionamiento 2; el Mendel Center está al final, al este del Main Building. El mapa del campus muestra el camino.",
  "Beckwith Hall, the student residence, is west of the Todd Center, across Parking Lot 1 and beside the track. The campus map shows the way.":
    "Beckwith Hall, la residencia estudiantil, está al oeste del Todd Center, al otro lado del estacionamiento 1 y junto a la pista. El mapa del campus muestra el camino.",
  "The Welch Center for Wine & Viticulture is a separate building at 2774 E Empire Ave, north of the Todd Center.":
    "El Welch Center for Wine & Viticulture es un edificio aparte, en 2774 E Empire Ave, al norte del Todd Center.",
  "The South Haven Campus is a separate campus at 125 Veterans Blvd. in South Haven, about 25 miles north of Benton Harbor. Scan the code for driving directions.":
    "El campus de South Haven es un campus aparte, en 125 Veterans Blvd., en South Haven, a unas 25 millas al norte de Benton Harbor. Escanee el código para obtener indicaciones para llegar en auto.",
  "The Bertrand Innovation Center (the Niles campus) is at 1905 Foundation Dr. in Niles, off US-31 in the Bertrand Crossing Industrial Park. Scan the code for driving directions.":
    "El Bertrand Innovation Center (el campus de Niles) está en 1905 Foundation Dr., en Niles, junto a la US-31, en el Bertrand Crossing Industrial Park. Escanee el código para obtener indicaciones para llegar en auto.",
  "The Allegan Tech Center is at 2891 116th Ave. in Allegan, where Lake Michigan College offers classes and training. Scan the code for driving directions.":
    "El Allegan Tech Center está en 2891 116th Ave., en Allegan, donde Lake Michigan College ofrece clases y capacitación. Escanee el código para obtener indicaciones para llegar en auto.",

  /* Places (PLACES above) */
  "Restrooms": "Baños",
  "Men 1408, Women 1410. Also on the second floor: Men 2408, Women 2410.": "Hombres 1408, mujeres 1410. También en el segundo piso: hombres 2408, mujeres 2410.",
  "Elevator": "Elevador",
  "Serves the ground and second floors.": "Da servicio a la planta baja y al segundo piso.",
  "Seating and study space": "Área para sentarse y estudiar",
  "Meeting room": "Sala de reuniones",
  "Study space and computer lab": "Espacio de estudio y laboratorio de computación",
  "Study space": "Espacio de estudio",
  "Classroom": "Salón de clase",
  "Classroom and meeting room": "Salón de clase y sala de reuniones"
};
/* Spanish for English texts that follow a pattern, e.g. "Classroom 1303" -> "Salón 1303". */
const SPANISH_PATTERNS = [
  [/^Classroom (\d+)$/, "Salón $1"]
];
