import {lokal} from './lokal.mjs'
const {ort,route,anrufen:phone,photo,zeiten,profil,vorab,tel,adresse}=lokal('da')
const station=`${ort.name}<br>${ort.haus}<br>${ort.plz} ${ort.stadt}`
const domain=process.argv.includes('--release')
const live = (name, label) => `<a href="https://www.nordseering.de/${name ? name + '.php' : ''}" rel="noreferrer">${label} ↗</a>`
const card = (title, text, action) => `<article class="panel"><h2>${title}</h2><p>${text}</p>${action}</article>`
const actions = (first, href, text) => `<div class="actions">${first}<a class="btn alt" href="${href}">${text} ↗</a></div>`

export const neben = {
  agb: [
    'Bookingbetingelser',
    'Læs betingelserne for din booking hos Nordseering Büsum, og se, hvem du kan kontakte, hvis du allerede har booket.',
    `<p class="lead">Læs betingelserne for det valgte løb, inden du booker. Vær især opmærksom på reglerne for betaling, ombooking og afbestilling.</p>
    <p>${live('agb','Nordseerings almindelige forretningsbetingelser (på tysk)')}</p>
    <p>Har du spørgsmål til en booking? Hav din bekræftelse ved hånden, når du ringer.</p>
    ${actions(phone,'kontakt.html','Kontakt os')}`
  ],
  aktuelles: [
    'Nyt fra banen',
    'Se, hvornår sæsonen og onlinebookingen åbner i Büsum, og hvad du bør tjekke før dit besøg.',
    `<p class="lead">Vi åbner banen og onlinebookingen den <strong>1. april 2027</strong>.</p>
    <p>Tjek åbningstiderne, inden I kører hjemmefra. En gruppe kan have reserveret hele banen i den normale åbningstid.</p>
    ${actions(domain?phone:live('aktuell','Seneste nyt fra banen (på tysk)'),'besuch.html','Åbningstider og vejvisning')}
    ${photo(39)}`
  ],
  besuch: [
    'Åbningstider og vejvisning',
    'Sæsonen starter den 1. april 2027. Se ugens åbningstider, og find vej til Nordseering ved havnen i Büsum.',
    `<p class="lead">${profil}</p>
    <div class="two besuch">
      <section class="panel"><h2>Sæsonen 2027</h2>
      ${zeiten}
      <p>Banen og onlinebookingen åbner den 1. april. Vi har endnu ikke fastlagt sæsonens sidste dag.</p>
      <p>En gruppe kan have reserveret hele banen. Ring gerne i forvejen, hvis I vil kigge forbi uden at have booket.</p>
      <a href="tel:${ort.telefon}">Spørg om ledige tider · ${ort.anzeige}</a></section>
      <section class="panel"><h2>Sådan finder I os</h2>
      <p><strong>${adresse}</strong></p><p>Tag afkørslen Heide-West på A23, følg B 203 mod Büsum, og kør videre mod havnen. I kan parkere lige ved banen.</p>
      <p>${route}</p>
      <a href="kartbahn.html">Se den 700 meter lange bane ↗</a></section>
    </div>
    ${vorab}
    <details><summary>Hvad skal vi have med?</summary><p>Tag solide sko på, og medbring jeres bookingbekræftelse og eventuelle kundekort. I skal bruge en elefanthue, hvis I låner en hjelm. I må også gerne medbringe jeres egen integralhjelm.</p></details>
    <details><summary>Hvad sker der i dårligt vejr?</summary><p>Vi kører også gruppeløb i regnvejr. Hvis I er i tvivl om, hvorvidt banen er åben, så ring på ${tel}, før I kører hjemmefra.</p></details>
    ${actions('<a class="btn" href="preise.html">Sammenlign ture</a>','buchen.html','Vælg en tur')}`
  ],
  bistro: [
    'Bistro ved banen',
    'Følg løbet på Nordseering fra bistroen, og planlæg besøget for både kørere og tilskuere.',
    `<p class="lead">Fra panoramavinduet kan I følge løbet på banen. Skærmene viser omgangstider og placeringer.</p>
    <p>Regn indtil videre kun med drikkevarer. I må ikke medbringe egen mad eller drikke. Kommer I som gruppe, så spørg på forhånd om siddepladser og forplejning på den ønskede dag.</p>
    ${actions(phone,'events.html#eventplaner','Spørg om bistroen til jeres arrangement')}
    ${photo(3)}`
  ],
  datenschutz: [
    'Privatlivspolitik',
    'Sådan håndterer vi oplysninger ved hosting, valg af kørsel, planlægning af arrangementer og forbindelse til RC-Timing.',
    `<h2>Når du besøger siden</h2>
    ${domain?'<p>Når du åbner en side, modtager webserveren din IP-adresse og oplysninger om din browser.</p>':'<p>GitHub Pages hoster dette website. GitHub registrerer IP-adresser af sikkerhedshensyn. Læs mere i <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">dokumentationen for GitHub Pages</a> og i <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">GitHubs privatlivspolitik</a> (begge på engelsk).</p>'}
    <h2>Valg af kørsel og planlægning af arrangementer</h2>
    <p>Din browser behandler de oplysninger, du indtaster, når du filtrerer, sammenligner tilbud og beregner priser. Dit valg og gruppens størrelse kan indgå i sidens webadresse og blive sendt til hostingudbyderen, når du åbner siden. Når du planlægger et arrangement, laver siden et udkast til en besked, som du selv kan kopiere. Siden sender ingen besked.</p>
    <p>Når du skifter sprog, gemmer den aktuelle browserfane dine valg midlertidigt. Det kan være ture, du sammenligner, tilvalg eller oplysninger om et arrangement. Den næste side læser og sletter oplysningerne fra fanens lager og bruger dem kun, hvis der er gået højst 60 sekunder.</p>
    <h2>Registrering og eksterne sider</h2>
    <p>Din browser opretter først forbindelse til RC-Timing, når du indlæser tjenesten eller åbner det direkte link. RC-Timing modtager blandt andet din IP-adresse og oplysninger om din browser og kan gemme cookies. Du kan ikke indtaste oplysninger i den indlejrede visning.</p>
    <p>Eksterne links fører til de enkelte udbyderes hjemmesider. For den eksisterende hjemmeside henviser vi til ${live('datenschutz','Nordseerings privatlivspolitik (på tysk)')}.</p>`
  ],
  eisbar: [
    'Isbar',
    'Få oplysninger om isbaren og bistroen ved gokartbanen i Büsum.',
    `<p class="lead">Spørg os, når I kommer, om isbaren er åben, og hvilke slags is I kan få den dag.</p>
    ${actions('<a class="btn" href="bistro.html">Se bistroen</a>','besuch.html','Planlæg besøget')}`
  ],
  gutscheine: [
    'Gavekort',
    'Giv en gokarttur på en fast dato, eller undersøg, hvordan du kan bruge et gavekort, du allerede har.',
    `<p class="lead">En gokarttur som gave kræver en fast dato. Aftal dagen med modtageren, inden du køber turen.</p>
    <h2>Har du allerede et gavekort?</h2>
    <p>Ved onlinebooking af en enkelt tur i en gokart med 9 hk kan du ikke bruge gavekort. Ring til os, inden du booker, og hør, hvilke ture dit gavekort gælder til.</p>
    ${actions(phone,'preise.html','Sammenlign ture')}`
  ],
  impressum: [
    'Virksomhedsoplysninger',
    'Find adresse, telefonnummer og oplysninger om virksomheden bag Nordseering Büsum.',
    `<p class="lead">${station}</p>
    <p>Telefon ${tel}</p>
    <p>${live('impressum','Alle virksomhedsoplysninger på nordseering.de (på tysk)')}</p>
    ${domain?'':'<p><a href="https://github.com/Marvin2702/nordseering-website" rel="noreferrer">Hjemmesideprojektet på GitHub ↗</a></p>'}`
  ],
  jobs: [
    'Job hos Nordseering',
    'Spørg teamet på gokartbanen i Büsum om ledige stillinger, og hør, hvordan du søger.',
    `<p class="lead">Vil du arbejde på gokartbanen? Ring og hør, om vi har brug for ekstra hjælp i den periode, hvor du kan arbejde.</p>
    <p>Fortæl os, hvornår du kan starte, og hvilke dage du har mulighed for at arbejde. Så kan vi også fortælle dig, hvordan du søger.</p>
    ${actions(phone,'kontakt.html','Adresse og kontakt')}`
  ],
  kartbahn: [
    'Gokartbanen ved Nordsøen',
    'Kør på en 700 meter lang udendørs gokartbane ved havnen i Büsum. Vælg en enkelt tur eller et gruppeløb med tidtagning.',
    `<p class="lead">Siden 1998 har man kunnet køre gokart ved havnen i Büsum. En omgang er 700 meter lang.</p>
    <p>Vores RiMO Alpha 2 med 9 hk bærer GS-mærket fra TÜV Rheinland. Du skal være fyldt 16 år og være mindst 160 cm høj for at køre den.</p>
    <p>Tag en enkelt tur for at lære banen at kende, eller dyst mod hinanden i et gruppeløb med tidtagning. I Top Race tæller både træning, kvalifikation og selve løbet med i det samlede antal omgange.</p>
    ${actions('<a class="btn" href="preise.html">Kørsel og priser</a>','events.html','Planlæg et firmaarrangement')}
    ${photo(11)}`
  ],
  kindergeburtstag: [
    'Børnefødselsdag',
    'Se, om fødselsdagspakken er tilgængelig, og læs om enkeltture for børn i Junior- eller Twin-kart.',
    `<p class="lead">Fødselsdagspakken kan i øjeblikket ikke bookes.</p>
    <p>Barnets alder og højde afgør, om en Junior- eller Twin-kart passer. Hav begge oplysninger klar, når I ringer, og spørg, hvor mange egnede gokarts der er ledige på den ønskede dag.</p>
    ${actions(phone,'familie.html','Sammenlign gokarts til børn')}`
  ],
  kontakt: [
    'Kontakt',
    'Ring til Nordseering ved havnen i Büsum, find vej til banen, eller forbered en forespørgsel for en gruppe.',
    `<div class="cards">
      ${card('Ring til banen','Fortæl os, hvilken dag og hvilket tidspunkt I ønsker, og hvor mange der skal køre. Oplys også børnenes alder og højde, hvis I har børn med.',phone)}
      ${card('Adresse',station,route)}
      ${card('Firmaarrangementer','Angiv antallet af kørere og tilskuere hver for sig, og fortæl om jeres ønsker til løbet og bistroen.','<a href="events.html#eventplaner">Forbered jeres forespørgsel ↗</a>')}
    </div>
    ${domain?'':'<p>I kan skrive til os via kontaktformularen nederst til højre på '+live('','Nordseerings hjemmeside (på tysk)')+'.</p>'}`
  ]
}
