import {lokal} from './lokal.mjs'
const {ort,route,anrufen:phone,photo,zeiten,profil,vorab,tel,adresse}=lokal('en')
const station=`${ort.name}<br>${ort.haus}<br>${ort.plz} ${ort.stadt}`
const domain=process.argv.includes('--release')
const live = (name, label) => `<a href="https://www.nordseering.de/${name ? name + '.php' : ''}" rel="noreferrer">${label} ↗</a>`
const card = (title, text, action) => `<article class="panel"><h2>${title}</h2><p>${text}</p>${action}</article>`
const actions = (first, href, text) => `<div class="actions">${first}<a class="btn alt" href="${href}">${text} ↗</a></div>`

export const neben = {
  agb: [
    'Booking terms',
    'Read the terms for your booking at Nordseering Büsum and find out who to contact about an existing booking.',
    `<p class="lead">Before you book, check the terms for your chosen session, especially the rules on payment, changing your date and cancelling.</p>
    <p>${live('agb','Nordseering booking terms and conditions (in German)')}</p>
    <p>Already booked? Please have your booking confirmation to hand when you call.</p>
    ${actions(phone,'kontakt.html','Contact us')}`
  ],
  aktuelles: [
    'Track updates',
    'Find out when the karting season and online bookings open in Büsum and what to check before you travel.',
    `<p class="lead">The track reopens and online bookings start on <strong>1 April 2027</strong>.</p>
    <p>Check our opening hours before you set off. Groups can book the whole track during regular opening hours.</p>
    ${actions(domain?phone:live('aktuell','Latest track updates (in German)'),'besuch.html','Opening hours and directions')}
    ${photo(39)}`
  ],
  besuch: [
    'Opening hours &amp; directions',
    'The season starts on 1 April 2027. See opening hours by day and get directions to Nordseering by Büsum harbour.',
    `<p class="lead">${profil}</p>
    <div class="two besuch">
      <section class="panel"><h2>The 2027 season</h2>
      ${zeiten}
      <p>The track and online bookings open on 1 April. We have yet to set the final day of the season.</p>
      <p>A group may have booked the whole track. If you’re planning to drop in, give us a call first.</p>
      <a href="tel:${ort.telefon}">Check availability · ${ort.anzeige}</a></section>
      <section class="panel"><h2>How to find us</h2>
      <p><strong>${adresse}</strong></p><p>Take the Heide-West exit off the A23, follow the B 203 to Büsum and head towards the harbour. You can park right by the track.</p>
      <p>${route}</p>
      <a href="kartbahn.html">Explore the 700-metre track ↗</a></section>
    </div>
    ${vorab}
    <details><summary>What should I bring?</summary><p>Wear sturdy shoes and bring your booking confirmation and your customer card if you have one. You’ll need a balaclava if you borrow a helmet. You can also bring your own full-face helmet.</p></details>
    <details><summary>What happens in bad weather?</summary><p>Group races go ahead in the rain. If you think the track might be closed, call ${tel} before you set off.</p></details>
    ${actions('<a class="btn" href="preise.html">Compare sessions</a>','buchen.html','Choose a session')}`
  ],
  bistro: [
    'Trackside bistro',
    'Watch the racing at Nordseering from the bistro and plan your visit with both drivers and spectators in mind.',
    `<p class="lead">Watch the race through the panoramic window and follow lap times and positions on the screens.</p>
    <p>For now, please plan on drinks only. You can’t bring your own food or drink. If you’re coming as a group, ask us in advance about seating and catering for your date.</p>
    ${actions(phone,'events.html#eventplaner','Ask about the bistro for your event')}
    ${photo(3)}`
  ],
  datenschutz: [
    'Privacy notice',
    'How this site handles hosting, session selection, event planning and connections to RC-Timing.',
    `<h2>When you visit this site</h2>
    ${domain?'<p>When you open a page, the web server receives your IP address and information about your browser.</p>':'<p>GitHub Pages hosts this site. GitHub logs IP addresses for security purposes. For more information, see the <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">GitHub Pages documentation</a> and the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">GitHub Privacy Statement</a>.</p>'}
    <h2>Choosing a session and planning an event</h2>
    <p>Your browser processes the details you enter to filter and compare sessions and calculate prices. The page address may include your selection and group size. When you open that address, your browser may send these details to the hosting provider. The event planner drafts a message for you to copy. It does not send it.</p>
    <p>When you change language, your browser tab temporarily stores your choices, such as sessions to compare, extras or event details. The next page reads and removes those choices from tab storage. It only uses them if you switch within 60 seconds.</p>
    <h2>Registration and external websites</h2>
    <p>Your browser only connects to RC-Timing when you load it or open the direct link. RC-Timing then receives information including your IP address and browser details and may set cookies. You cannot enter data in the embedded view.</p>
    <p>External links take you to the relevant provider’s site. For the existing Nordseering website, see the ${live('datenschutz','Nordseering privacy notice (in German)')}.</p>`
  ],
  eisbar: [
    'Ice cream counter',
    'Find out about the ice cream counter and trackside bistro at Nordseering Büsum.',
    `<p class="lead">Ask us when you arrive whether the ice cream counter is open and which flavours are available that day.</p>
    ${actions('<a class="btn" href="bistro.html">Visit the bistro</a>','besuch.html','Plan your visit')}`
  ],
  gutscheine: [
    'Gift vouchers',
    'Give someone a karting session on a fixed date or check where you can use a voucher you already have.',
    `<p class="lead">Karting gifts are for a fixed date. Agree a day with the person you’re buying for before you book.</p>
    <h2>Already have a voucher?</h2>
    <p>You can’t redeem a voucher when booking a single 9 PS session online. Call us before you book to find out which sessions your voucher covers.</p>
    ${actions(phone,'preise.html','Compare sessions')}`
  ],
  impressum: [
    'Legal notice',
    'Find the address, phone number and operator details for Nordseering Büsum.',
    `<p class="lead">${station}</p>
    <p>Phone ${tel}</p>
    <p>${live('impressum','Full operator details on nordseering.de (in German)')}</p>
    ${domain?'':'<p><a href="https://github.com/Marvin2702/nordseering-website" rel="noreferrer">Website project on GitHub ↗</a></p>'}`
  ],
  jobs: [
    'Jobs at Nordseering',
    'Ask the team at the karting track in Büsum about current vacancies and how to apply.',
    `<p class="lead">Interested in working at the track? Give us a call to find out whether we need extra staff when you’re available.</p>
    <p>Tell us when you could start and which days you could work. We can then talk you through how to apply.</p>
    ${actions(phone,'kontakt.html','Address and contact details')}`
  ],
  kartbahn: [
    'Karting by the North Sea',
    'Race on a 700-metre outdoor track by Büsum harbour. Choose a single session or a timed group race.',
    `<p class="lead">Drivers have been racing by Büsum harbour since 1998. Each lap is 700 metres long.</p>
    <p>Our 9 PS RiMO Alpha 2 kart carries the GS mark from TÜV Rheinland. To drive it, you must be at least 16 years old and 160 cm tall.</p>
    <p>Try a single session to get a feel for the track or race against your friends in a timed group race. In a Top Race, the total lap count includes practice, qualifying and the race itself.</p>
    ${actions('<a class="btn" href="preise.html">Sessions &amp; prices</a>','events.html','Plan a corporate event')}
    ${photo(11)}`
  ],
  kindergeburtstag: [
    'Children’s birthday parties',
    'Check the birthday package and find out about individual sessions for children in a Junior or Twin kart.',
    `<p class="lead">The birthday package is currently unavailable.</p>
    <p>A child’s age and height determine whether a Junior or Twin kart is suitable. Have both details ready when you call and ask how many suitable karts are available on your preferred date.</p>
    ${actions(phone,'familie.html','Compare karts for children')}`
  ],
  kontakt: [
    'Contact us',
    'Call Nordseering by Büsum harbour, get directions to the track or prepare a group enquiry.',
    `<div class="cards">
      ${card('Call the track','Tell us your preferred date and time and how many people will be driving. For children, please have their ages and heights ready.',phone)}
      ${card('Address',station,route)}
      ${card('Corporate events','Count drivers and spectators separately. Let us know what you have in mind for the race and the bistro.','<a href="events.html#eventplaner">Prepare your enquiry ↗</a>')}
    </div>
    ${domain?'':'<p>To write to us, use the contact form at the bottom right of the '+live('','Nordseering website (in German)')+'.</p>'}`
  ]
}
