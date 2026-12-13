/* =========================================================
   TODD CENTER KIOSK WORDING
   Every phrase the kiosk itself shows, by language. The kiosk looks
   phrases up here instead of having them written into index.html.

   - Each phrase has a key ("tile.people.title") and a value.
   - {name} in a value is filled in by the kiosk (a room, a count...).
   - Values that need a count are small functions: n => ...
   - Some values contain HTML (&amp; for "&", <b>, <li>...). Keep the
     tags as they are when translating; change only the words.
   - A phrase missing from a language falls back to English.

   Names of people, offices, rooms and events come from the LMC
   directory and calendar, and the place names and directions in
   data.js; they are not in this file.
   ========================================================= */
const STRINGS = {
en: {
  /* Header and welcome screen */
  "header.building": "Todd Center",
  "header.campus": "Lake Michigan College, Benton Harbor Campus",
  "welcome.title": "Welcome to the Todd Center",
  "welcome.videoLabel": "Programs video. Touch for a QR code to contact Lake Michigan College.",
  "welcome.videoHint": "Touch the video to contact us",
  "welcome.start": "Touch here to search people, places or Career and Workforce academic programs",
  "video.pause": "Pause video",
  "video.play": "Play video",

  /* Menu screen */
  "tile.people.title": "Find a person",
  "tile.people.sub": "Faculty and staff in the Todd Center, or anyone at LMC",
  "tile.offices.title": "Offices & rooms",
  "tile.offices.sub": "Offices, classrooms, study areas, and meeting rooms in the Todd Center",
  "tile.programs.title": "Programs",
  "tile.programs.sub": "Degrees and certificates at LMC, by area of study",
  "tile.campus.title": "Elsewhere on campus",
  "tile.campus.sub": "Financial Aid, Registration, Library, Bookstore, Tutoring",
  "quick.map": "Building map",
  "quick.restrooms": "Restrooms",
  "quick.elevator": "Elevator",

  /* Footer */
  "nav.back": "Back",
  "nav.home": "Home",
  "nav.welcome": "Welcome screen",

  /* Lists */
  "list.people.title": "Find a person",
  "list.people.subAll": "Everyone in the LMC directory. Benton Harbor campus first, sorted by last name",
  "list.people.subTodd": "Faculty and staff in the Todd Center, sorted by last name",
  "list.people.empty": "No one in the directory is listed in the Todd Center.",
  "list.people.more": "Not listed here? Show everyone at LMC",
  "list.offices.title": "Offices & rooms",
  "list.offices.sub": "Everything in the Todd Center",
  "list.campus.title": "Elsewhere on campus",
  "list.campus.sub": "Offices in other buildings and at other campuses",
  "list.loading": "Loading the directory...",
  "list.unavailable": "The directory is unavailable right now.",
  "list.nothing": "Nothing to show.",
  "list.campusNotListed": "Campus not listed",
  "list.askAt": "Ask at {desk}",
  "list.noRoom": "No room listed",
  "scope.label": "Show people from",
  "scope.todd": "Todd Center",
  "scope.all": "All of LMC",

  /* Search */
  "search.scopeLabel": "Search in",
  "search.people.button": "Search people",
  "search.people.ph": "Type a name",
  "search.people.hint": "Type a first or last name, like \"Kelly.\"",
  "search.places.button": "Search offices & rooms",
  "search.places.ph": "Type an office or room",
  "search.places.hint": "Type an office like \"Financial Aid,\" a room like \"Commons,\" or a room number like \"1303.\"",
  "search.programs.button": "Search programs",
  "search.programs.ph": "Type a name or program",
  "search.programs.hint": "Type a name, or a program like \"CIS\" or \"Criminal Justice.\"",
  "search.campus.button": "Search offices",
  "search.campus.ph": "Type an office",
  "search.campus.hint": "Type an office, like \"Financial Aid\" or \"Library.\"",
  "search.toddHint": " Showing the Todd Center. Touch All of LMC to search the whole college.",
  "search.count": n => n === 1 ? "1 match" : `${n} matches`,
  "search.countMax": "60+ matches",
  "search.inTodd": " in the Todd Center",
  "search.elsewhere": n => `Show ${n === 1 ? "1 match" : n + " matches"} elsewhere at LMC`,
  "search.noneTodd": "Nothing in the Todd Center matches \"{q}.\"",
  "search.none": "Nothing matches \"{q}.\" Check the spelling, try fewer letters, or ask at Career &amp; Workforce Education in {desk}.",
  "key.clear": "Clear",
  "key.space": "Space",
  "key.delete": "Delete",
  "key.done": "Done",

  /* Detail page */
  "detail.toddCenter": "Todd Center",
  "detail.roomListed": "Room listed in the directory",
  "detail.noOfficeTodd": "No office is listed. Career &amp; Workforce Education in {desk} can help you reach this person.",
  "detail.locationNotListed": "Location not listed",
  "detail.noRoom": "No room is listed in the directory.",
  "detail.noRoomContact": "No room is listed in the directory. Use the phone or email below.",
  "detail.bothFloors": "On both floors.",
  "detail.phone": "Phone",
  "detail.email": "Email",
  "detail.department": "Department",
  "detail.program": "Program",
  "detail.officeHours": "Office hours change each semester. Check the schedule posted outside the office or send an email to set a time.",

  /* Directions */
  "dir.thisFloor": "{floor} (this floor).",
  "dir.otherFloor": "{floor}.",
  "dir.takeStairs": "Take the elevator or the spiral stairs in the lobby.",
  "dir.approx": "The exact room isn't marked on this floor plan, so the pin shows the general area. ",
  "dir.otherBuilding": "This is in another building on the Benton Harbor campus.",
  "dir.atBuilding": "This is at the {building}.",
  "dir.wing": "{wing}-wing",
  "dir.phoneTitle": "Directions on your phone",
  "dir.phoneText": "Scan with your phone camera to open directions to the {building} in Google Maps.",
  "dir.phoneQR": "QR code for directions to {building}",
  "dir.thisBuilding": "this building",
  "dir.building": "building",

  /* Maps */
  "map.destination": "Destination",
  "map.youAreHere": "You are here",
  "map.youAreHereTodd": "You are here (Todd Center)",
  "map.campusMap": "Campus map",
  "map.elevator": "Elevator",
  "map.area": " (area)",
  "map.zoomIn": "Zoom in",
  "map.zoomOut": "Zoom out",
  "map.fullScreen": "Full screen",
  "map.closeMap": "Close map",
  "map.shelter": "Severe weather shelter",
  "map.campusAlt": "Map of the Benton Harbor campus",
  "map.planAlt": "{floor} plan of {building}",
  /* Building map notes (HTML; the closing tags at the start belong to the page around them) */
  "mapinfo.campus": `<div class="dir">The star shows the Todd Center, where you are, at the south end of campus between Parking Lots 1 and 2.</div></div>
    <div class="info"><h2>Buildings</h2><ul><li><b>Hanson Technology Center:</b> just north of the Todd Center</li><li><b>Main Building:</b> north, on the pond</li><li><b>Mendel Center:</b> northeast, past Parking Lot 2</li><li><b>Beckwith Hall:</b> west, across Parking Lot 1</li><li><b>Welch Center:</b> far north, by Parking Lot 5</li></ul></div>`,
  "mapinfo.todd": `<div class="dir">Room numbers starting with 1 are on the ground floor. Room numbers starting with 2 are on the second floor. Take the elevator or the spiral stairs in the lobby between floors.</div></div>
    <div class="info"><h2>What's where</h2><ul>
      <li><b>Ground floor:</b> Career &amp; Workforce Education offices (1201 to 1215), Student Commons, classrooms 1303 to 1413</li>
      <li><b>Second floor:</b> faculty offices (2202 to 2216), Financial Services (2301), Study / TLC Lab, classrooms 2107 to 2413</li>
      <li><b>Restrooms:</b> north wing on both floors</li></ul></div>`,
  "mapinfo.main": `<div class="dir">Rooms are named by wing and floor. In C-229, C is the wing and 2 is the floor.</div></div>
    <div class="info"><h2>Wings</h2><ul><li><b>A-wing:</b> center, with Student Services and the Welcome Center</li><li><b>B-wing:</b> east</li><li><b>C-wing:</b> west</li><li><b>L-wing:</b> north, with the Library</li><li><b>D-wing:</b> south, with the gym and lecture halls</li></ul></div>`,

  /* Today's events and the calendar */
  "events.title": "Today's events",
  "events.seeUpcoming": "See upcoming events",
  "events.unavailable": "Today's events aren't available right now.",
  "events.loading": "Loading today's events...",
  "events.allDone": "That's all for today.",
  "events.none": "No events are scheduled in the Todd Center today.",
  "events.lastSaved": "Showing the last saved list",
  "events.allDay": "All day",
  "events.until": "until {time}",
  "events.now": "Now",
  "events.nowUntil": "Now, until {time}",
  "events.map": "Map",
  "events.timeRange": "{start} to {end}",
  "time.am": "AM",
  "time.pm": "PM",
  "promo.alt": "QR code to request a space",
  "promo.title": "Host your event here",
  "promo.scan": "Scan with your phone camera to request a space.",
  "cal.title": "Upcoming events",
  "cal.sub": "Events in the Todd Center from the LMC calendar. Touch a day to see what's on.",
  "cal.prev": "&lsaquo; Prev",
  "cal.next": "Next &rsaquo;",
  "cal.prevLabel": "Previous month",
  "cal.nextLabel": "Next month",
  "cal.weekdays": ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
  "cal.today": "Today",
  "cal.dayEvents": n => `, ${n} event${n > 1 ? "s" : ""}`,
  "cal.dayNone": ", no events",
  "cal.noData": "Upcoming events will appear after the next nightly update.",
  "cal.note": "Red numbers show how many events are on that day. The calendar runs through {date}.",
  "cal.dayUnavailable": "Events for this day aren't available yet.",
  "cal.dayEmpty": "No events are scheduled in the Todd Center on this day.",

  /* Programs and the partner website */
  "programs.frameTitle": "Lake Michigan College programs",
  "programs.loading": "Loading programs…",
  "programs.unavailable": "Programs aren't available right now. Please ask at Career & Workforce Education in {desk}.",
  "partner.frameTitle": "Berrien Talent Collaborative website",
  "partner.loading": "Loading…",
  "partner.unavailable": "The {name} website isn't available on the kiosk right now. Scan the code to visit it on your phone.",
  "partner.partner": "partner",
  "partner.qrAlt": "QR code for {name} website",
  "partner.their": "their",
  "partner.logoAlt": "{name} logo",
  "partner.touch": "Touch to explore it here, or scan to visit on your phone.",
  "partner.scan": "Scan with your phone camera to visit their website.",
  "partner.contactUs": "Contact Us",
  "email.title": "Send an email",
  "email.text": "Scan with your phone camera to write an email to:",
  "email.qrAlt": "QR code to email {address}",

  /* Pop-ups */
  "qr.alt": "QR code for {link}",
  "qr.close": "Close",
  "contact.title": "Contact Lake Michigan College",
  "contact.text": "Scan with your phone camera to contact Lake Michigan College."
}
};
