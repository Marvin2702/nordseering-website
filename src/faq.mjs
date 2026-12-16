export function fragenInternational(lang, haube, tel) {
  const en = lang === 'en'
  const faq = en ? [
    ['When should I arrive at the track?', 'For an individual session with a fixed start time, you must be checked in 20 minutes before you drive. For a group race, please arrive 30 minutes before the start. Wear sturdy shoes and bring your booking confirmation.'],
    ['Do I need to register before I drive?', 'Every driver must <a href="registrierung.html">register with RC-Timing before arrival</a>. If you have a customer card, bring it with you. You’ll need to book your place separately.'],
    ['Do I need my own helmet?', `You can bring your own full-face helmet or borrow one from us. You must wear a balaclava with a borrowed helmet. Bring your own balaclava or buy one at the track for €${haube}.`],
    ['Can I drive after a beer?', 'No. The blood alcohol limit for drivers is zero. Save alcoholic drinks until after your last session.'],
    ['Can I turn up without booking?', `A group race may be using the whole track. Call us on ${tel} before you set off or <a href="buchen.html">choose a fixed start time</a>.`],
    ['How many drivers do we need for a private race?', 'Track hire is available for groups of seven or more. Top Race requires at least eight or ten drivers, depending on the package. Plan for ten drivers if you want the track to yourselves. For larger groups, <a href="events.html#eventplaner">ask about separate heats or driver changes</a>.'],
    ['Which kart is right for my child?', 'For a <a href="familie.html">junior kart</a>, drivers must be at least 10 years old and 150 cm tall. For a 9 PS kart, they must be at least 16 years old and 160 cm tall. Children aged 3 to 10 who are still too small for a junior kart can ride as passengers in a twin kart with an adult driving.'],
    ['Will our race be cancelled if it rains?', `Group races go ahead in the rain. If severe weather is forecast or the track might close, call us on ${tel} before you leave. Have your booking confirmation to hand so we can check your time slot and discuss alternatives.`]
  ] : [
    ['Hvornår skal jeg være på banen?', 'Har du booket en enkeltkørsel med fast starttid, skal du være tjekket ind 20 minutter før start. Til et gruppeløb skal du møde op 30 minutter før start. Tag solide sko på, og medbring din bookingbekræftelse.'],
    ['Skal jeg registrere mig, før jeg kører?', 'Alle kørere skal <a href="registrierung.html">registrere sig hos RC-Timing inden ankomst</a>. Har du et kundekort, skal du tage det med. Du skal booke din plads separat.'],
    ['Skal jeg selv have hjelm med?', `Du kan tage din egen integralhjelm med eller låne en af os. Låner du en hjelm, skal du bruge en elefanthue. Tag din egen hue med, eller køb en på banen for ${haube} €.`],
    ['Må jeg køre, hvis jeg har drukket en øl?', 'Nej. Promillegrænsen for kørere er 0,0. Vent med at drikke alkohol, til du har kørt din sidste tur.'],
    ['Kan jeg komme uden at booke på forhånd?', `Et gruppeløb kan optage hele banen. Ring til os på ${tel}, inden du tager af sted, eller <a href="buchen.html">vælg en fast starttid</a>.`],
    ['Hvor mange kørere skal vi være for at få banen for os selv?', 'Baneleje er muligt fra syv kørere. Til Top Race skal I være mindst otte eller ti, afhængigt af pakken. Regn med ti kørere, hvis I vil have banen for jer selv. Er I flere, kan I <a href="events.html#eventplaner">spørge om flere heat eller kørerskift</a>.'],
    ['Hvilken gokart passer til mit barn?', 'For at køre <a href="familie.html">juniorgokart</a> skal barnet være fyldt 10 år og være mindst 150 cm højt. En gokart med 9 hk kræver, at køreren er fyldt 16 år og er mindst 160 cm høj. Børn fra 3 til 10 år, der stadig er for små til en juniorgokart, kan køre med som passager i en Twin-Kart med en voksen ved rattet.'],
    ['Bliver vores løb aflyst, hvis det regner?', `Vi gennemfører også gruppeløb i regnvejr. Hvis der er varslet uvejr, eller banen risikerer at lukke, så ring til os på ${tel}, inden I tager af sted. Hav bookingbekræftelsen klar, så vi kan tjekke jeres tid og se på andre muligheder.`]
  ]
  const heading = en ? 'Before you drive' : 'Inden du kører'
  return `<section class="block" id="fragen"><h2>${heading}</h2>${faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('\n')}</section>`
}
