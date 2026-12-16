import {lokal} from './lokal.mjs'
const {ort,route,anrufen:phone,photo,zeiten,profil,vorab,tel,adresse}=lokal('en')
const station=`${ort.name}<br>${ort.haus}<br>${ort.plz} ${ort.stadt}`
const domain=process.argv.includes('--release')
const card = (title, text, action) => `<article class="panel"><h2>${title}</h2><p>${text}</p>${action}</article>`
const actions = (first, href, text) => `<div class="actions">${first}<a class="btn alt" href="${href}">${text} ↗</a></div>`

export const neben = {
  agb: [
    'Booking terms',
    'Plan your karting session in Büsum. Check arrival times, costs, equipment and what to do if your plans change.',
    `<p class="lead">Here’s what to check before you visit. The full terms and conditions for the coming season are not yet available here.</p>
    <div class="two">
      <section class="panel"><h2>Before you book</h2>
      <p>The price calculator gives you an estimate. Before you book, check the total including extras, the amount of any deposit and when the balance is due.</p>
      <p>Choosing a preferred time, making an event enquiry or registering as a driver does not reserve a place. Check the date, start time, package and number of drivers on your booking confirmation.</p>
      <a href="preise.html">Compare sessions and prices ↗</a></section>
      <section class="panel"><h2>On the day</h2>
      <p>For a single session with a fixed start time, you must be checked in 20 minutes before you drive. For a group race, arrive 30 minutes before the start.</p>
      <p>Bring your confirmation and your customer card if you have one. Wear sturdy shoes and close-fitting clothing. You’ll need a balaclava if you borrow a helmet. Bring your own balaclava or buy one at the track for {haube}.</p>
      <a href="besuch.html">Directions and opening hours ↗</a></section>
    </div>
    <h2>Changing or cancelling a booking</h2>
    <p>Let us know as soon as possible if your plans or the number of drivers change. Have your confirmation to hand and call ${tel} to check which deadlines and charges apply to your booking.</p>
    ${actions(phone,'kontakt.html','Contact us')}`
  ],
  aktuelles: [
    'Track updates',
    'Find out when the karting season and online bookings open in Büsum and what to check before you travel.',
    `<p class="lead">The track reopens and online bookings start on <strong>1 April 2027</strong>.</p>
    <p>Check our opening hours before you set off. Groups can book the whole track during regular opening hours.</p>
    <p>Planning a group race? Allow 30 minutes before the start for check-in and the briefing. You can <a href="preise.html?typ=rennen">compare race packages</a> in advance.</p>
    ${actions(phone,'besuch.html','Opening hours and directions')}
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
    <details><summary>What should I bring?</summary><p>Wear sturdy shoes and bring your booking confirmation and your customer card if you have one. You’ll need a balaclava if you borrow a helmet. Bring your own balaclava or buy one at the track for {haube}. You can also bring your own full-face helmet.</p></details>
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
    'How your browser handles session choices and when this website connects to RC-Timing and Regiondo.',
    `<p class="lead">If you have questions about your data, call Nordseering Büsum on ${tel} or write to us at ${adresse}, Germany.</p>
    <h2>Driver registration with RC-Timing</h2>
    <p>When you open the driver registration page, the external RC-Timing form loads automatically. At this point, RC-Timing receives your IP address and information about your browser and may set cookies.</p>
    <p>You enter your personal details directly into the RC-Timing form. RC-Timing processes them there. Our website does not read or store the identity details you enter in the form.</p>
    <h2>Viewing a package with Regiondo</h2>
    <p>The Regiondo offer loads automatically as soon as the date and time section of the booking page comes into view in your browser. Regiondo receives your IP address and browser details and may set cookies.</p>
    <p>We send only the product ID from your selection. We do not pass your preferred date, time, extras or the number of drivers or karts to Regiondo when the offer loads.</p>
    <h2>Choosing a session and a preferred time</h2>
    <p>Your browser handles filters, comparisons and price calculations. The page address may include your selection and group size. When you open that address, your browser may send these details to the hosting provider.</p>
    <p>The preferred date and time you choose for your phone enquiry stay in your browser. The site does not send them automatically to the track, RC-Timing or Regiondo. The event planner drafts a message for you to copy. You decide whether and how to share it.</p>
    <p>When you open driver registration, this tab can temporarily store your package, driver count, extras and preferred date and time. Returning to the booking page clears these details from tab storage and restores them only within one hour. No names or dates of birth are stored.</p>
    <p>When you change language, your browser tab temporarily stores your choices, such as sessions to compare, extras or event details. The next page reads and removes those choices from tab storage. It only uses them if you switch within 60 seconds.</p>
    <h2>When you visit this site</h2>
    ${domain?'<p>When you open a page, the web server receives your IP address and information about your browser.</p>':'<p>GitHub Pages hosts this site. GitHub logs IP addresses for security purposes. For more information, see the <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">GitHub Pages documentation</a> and the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">GitHub Privacy Statement</a>.</p>'}
    <p>Opening the map link connects your browser to Google Maps. See our <a href="impressum.html">legal notice</a> for details of the track operator.</p>`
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
    'Management, business address and telephone number for Nordseering Büsum.',
    `<div class="two">
      <section class="panel"><h2>Karting track</h2>
      <p>${station}<br>Germany</p>
      <p>Managing director<br><strong>Jörg Martin</strong></p></section>
      <section class="panel"><h2>Contact</h2>
      <p>Phone ${tel}</p>
      <p>Please send written enquiries to the business address shown here.</p>
      <a href="kontakt.html">Contact the track ↗</a></section>
    </div>
    <p><a href="datenschutz.html">Privacy notice</a> · <a href="agb.html">Booking terms</a></p>`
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
    <h2>Already booked?</h2>
    <p>Have your confirmation ready when you call. Tell us the date, start time and package you booked. You can also write to us at the postal address shown here.</p>
    <p><a href="besuch.html">Opening hours and directions ↗</a> · <a href="agb.html">Booking information ↗</a></p>`
  ]
}
