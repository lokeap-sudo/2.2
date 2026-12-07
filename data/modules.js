const EXTERNAL_LINKS = [
  { module: "00 Yleiset ohjeet", activity: "Tutkinnon osan tavoitteet", text: "ePerusteet: Liikenneopettajana toimiminen (80 osp)", url: "https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" },
  { module: "01 HOKS - opintojen suunnittelu", activity: "Ammattitaitovaatimukset ja kriteerit", text: "ePerusteet: Tutkinnon osan ammattitaitovaatimukset", url: "https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" },
  { module: "02 Opetustehtävät ajoneuvolla ja simulaattorilla", activity: "Ammattitaitovaatimukset", text: "ePerusteet: Sisällöt ja kriteerit", url: "https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" },
  { module: "03 Monikulttuurisuuden huomioiminen", activity: "Tutkinnon peruste", text: "Liikenneopetusalan erikoisammattitutkinto (dokumentti)", url: "https://eperusteet.opintopolku.fi/eperusteet-service/api/dokumentit/9433984" },
  { module: "04 Erityistä tukea tarvitsevien huomioon ottaminen", activity: "Tutkinnon peruste", text: "Liikenneopetusalan erikoisammattitutkinto", url: "https://eperusteet.opintopolku.fi/#/fi/erikoisammattitutkinto/9216520/tiedot" },
  { module: "04 Erityistä tukea tarvitsevien huomioon ottaminen", activity: "Lähdekirjallisuus", text: "Moberg ym. (2015): Erityispedagogiikan perusteet (HAMK Finna)", url: "https://hamk.finna.fi/Record/vanaicat.135364?sid=4949427011" },
  { module: "04 Erityistä tukea tarvitsevien huomioon ottaminen", activity: "Lähdekirjallisuus", text: "Savikuja & Puustjärvi (2022): Nepsy-opas (HAMK Finna)", url: "https://hamk.finna.fi/Record/vanaicat.138921?sid=4949428748" },
  { module: "04 Erityistä tukea tarvitsevien huomioon ottaminen", activity: "Lähdekirjallisuus", text: "HAMK Finna -hakupalvelu", url: "https://hamk.finna.fi/" },
  { module: "06 Ajokieltoon joutuneen kuljettajan koulutus", activity: "Lainsäädäntö", text: "Ajokorttilaki 37 § (Finlex)", url: "https://finlex.fi/fi/lainsaadanto/2011/386#entryIntoForce_20180938" },
  { module: "06 Ajokieltoon joutuneen kuljettajan koulutus", activity: "Lainsäädäntö", text: "Valtioneuvoston asetus ajokorteista 16 § (Finlex)", url: "https://finlex.fi/fi/lainsaadanto/2011/423#entryIntoForce_20180433" }
];

const MODULES = [
  {
    id: "00-yleiset",
    code: "00",
    title: "Yleiset ohjeet",
    summary: "Tutkinnon osan tavoitteet, opetusharjoittelulupa ja opintojen yleisohjeet.",
    intro: `<p>Tervetuloa opiskelemaan tutkinnon osaa <strong>2.2 Liikenneopettajana toimiminen (80 osp)</strong>.</p>
      <p>Tavoitteena on <a href="https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" target="_blank" rel="noopener">tutkinnon perusteissa</a> kuvattu osaaminen. Koulutuksen pääpaino on opettamiseen liittyvässä osaamisessa, ja osallistumisen edellytyksenä on opetusharjoittelulupa. Tehtävät ohjaavat opetusharjoittelua käytännön pedagogiikan harjoitteluun henkilöautolla ja kevyellä nelipyörällä.</p>`,
    activities: [
      {
        type: "Tiedotteet",
        title: "Opettajien tiedotteet",
        body: `<p>Ajankohtaiset opettajien tiedotteet ja ohjeet julkaistaan Moodlessa.</p>`
      }
    ],
    files: ["Loke22a.jpeg"]
  },
  {
    id: "01-hoks",
    code: "01",
    title: "HOKS – opintojen suunnittelu",
    summary: "Osaamisen hankkiminen, ammattitaitovaatimukset, lähiopetuspäivät ja HOKS-suunnittelu.",
    intro: `<p>Tutkinnon osa <em>Liikenneopettajana toimiminen</em> sisältää käytännönläheisiä opintoja, jotka valmistavat toimimaan liikenneopettajana erilaisissa opetustilanteissa.</p>
      <p>Kun ensimmäinen tutkinnon osa on suoritettu, opiskelija saa opetusharjoitteluluvan, joka mahdollistaa B- ja AM121-luokan liikenneopettajana toimimisen. Tutustuttuasi sisältöihin sovi ohjausaika vastuuopettajasi kanssa opintojen, aikataulujen ja näytön suunnittelemiseksi.</p>`,
    activities: [
      {
        type: "Oppimateriaali",
        title: "Ammattitaitovaatimukset ja kriteerit",
        body: `<ul>
          <li>Opetustehtävät ajoneuvolla ja simulaattorilla</li>
          <li>Monikulttuurisuuden huomioiminen autokoulutyössä</li>
          <li>Erityistä tukea tarvitsevien huomioon ottaminen autokoulutyössä, ajokyvyn arviointi sekä ajokieltokoulutus</li>
          <li>Liikenneturvallisuustyö sekä liikennekasvatus</li>
          <li>Ryhmäopetustilanteiden toteuttaminen</li>
          <li>Oman opetuksen ja työyhteisön kehittäminen</li>
          <li>Ympäristövaikutusten huomioon ottaminen</li>
          <li>Ensiaputaidot</li>
        </ul>
        <p><a href="https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" target="_blank" rel="noopener">Avaa ammattitaitovaatimukset ja kriteerit ePerusteissa</a></p>`
      },
      {
        type: "Aikataulu (erk)",
        title: "Lähiopetuspäivät 2025–2026",
        body: `<ul>
          <li>22.8.2025 Liikenneturvallisuuden edistäminen</li>
          <li>28.8.2025 Verkko-opetuksen toteuttaminen</li>
          <li>29.8.2025 Erityispedagogiikka liikenneopetuksessa</li>
          <li>26.9.2025 Ympäristövaikutusten huomioon ottaminen</li>
          <li>18.11.2025 Liikenneturvallisuuden edistäminen ja liikennekasvatustapahtuman toteuttaminen</li>
          <li>20.11.2025 Ryhmäopetuksen toteuttaminen</li>
          <li>21.11.2025 Erityispedagogiikka liikenneopetuksessa</li>
          <li>16.1.2026 Oman opetuksen ja työyhteisön kehittäminen</li>
          <li>30.1.2026 Ajokieltoon joutuneen kuljettajan koulutuksen suunnittelu ja toteutus</li>
          <li>12.2.2026 Verkko-opettajana toimiminen</li>
          <li>13.2.2026 Erityispedagogiikka liikenneopetuksessa</li>
          <li>27.2.2026 Ryhmäopetuksen toteuttaminen</li>
          <li>3.4.2026 Ympäristövaikutusten huomioon ottaminen</li>
          <li>30.4.2026 Ajokieltoon joutuneen kuljettajan koulutuksen suunnittelu ja toteutus</li>
          <li>15.5.2026 Oman opetuksen ja työyhteisön kehittäminen</li>
          <li>28.5.2026 Ryhmäopetuksen toteuttaminen</li>
          <li>29.5.2026 Erityispedagogiikka liikenneopetuksessa</li>
        </ul>`
      }
    ],
    files: [
      "uudet perusteet purettuna kysymyksiksi - toinen tutkinnon osa.pdf",
      "OPETUKSEN TOTEUTUS 2025 TUTKINNON PERUSTEIDEN MUKAAN erk.docx"
    ]
  },
  {
    id: "02-ajoneuvo-simulaattori",
    code: "02",
    title: "Opetustehtävät ajoneuvolla ja simulaattorilla",
    summary: "HOPS oppilaalle, ajo-opetus, simulaattoripedagogiikka, RTK ja ajotaidon arviointi.",
    intro: `<p><strong>Keskeiset sisällöt:</strong></p>
      <ul>
        <li>Henkilökohtaisen oppimissuunnitelman laatiminen oppilaalle</li>
        <li>Ajo-opetuksen toteuttaminen</li>
        <li>Simulaattorin käyttö opetuksessa</li>
        <li>Vaikeissa olosuhteissa ajamisen opettaminen osana riskientunnistamiskoulutusta</li>
        <li>Asiakkaan ajotaidon arviointi</li>
        <li>Erilaisten opetusmenetelmien ja -tekniikoiden käyttäminen</li>
        <li>Viestintä- ja vuorovaikutustaitojen käyttäminen</li>
      </ul>
      <p><a href="https://eperusteet.opintopolku.fi/#/fi/ammatillinen/9216520/tutkinnonosat/9216511" target="_blank" rel="noopener">Linkki ePerusteisiin</a></p>`,
    activities: [
      {
        type: "Tehtävä",
        title: "Miten hankin osaamisen ja osoitan sen näytössä?",
        body: `<p>Kuvaa omaan suunnitelmaasi (OLLIin), miten hankit osaamisen tähän ammattitaitovaatimukseen ja miten osoitat osaamisesi näytössä.</p>`
      },
      {
        type: "Tehtävä",
        title: "Simulaation / simulaattorin hyödyntäminen opetuksessa",
        body: `<p>Kerro noin 500 sanalla simulaation ja simulaattorin tuomista hyödyistä ajo-opetuksessa:</p>
          <ul>
            <li>Miten hyödynnät simulaattoria?</li>
            <li>Miksi hyödynnät simulaattoria?</li>
          </ul>`
      },
      {
        type: "Tehtävä",
        title: "ePerusteet ja simulaattoriopetus",
        body: `<p>Liikenneopetusalan erikoisammattitutkinnon ePerusteissa kohdassa <em>Simulaattorin käyttö opetuksessa</em> edellytetään, että opiskelija:</p>
          <ul>
            <li>ideoi uusia simulaattoriharjoituksia</li>
            <li>arvioi oppilaiden suorituksia simulaattorissa tarjoten välitöntä ja konkreettista palautetta, joka edistää heidän ajotaitojensa kehittymistä</li>
            <li>hyödyntää simulaattorin tarjoamia tietoja ja analytiikkaa</li>
          </ul>
          <p>Kerro lähteisiin ja haastatteluihin perustuen, miten hyödynnät edellä mainittuja ePerusteiden kriteerejä omassa simulaattoriopetuksessasi.</p>`
      }
    ],
    files: ["Simulaattori.jpg"]
  },
  {
    id: "03-monikulttuurisuus",
    code: "03",
    title: "Monikulttuurisuuden huomioiminen autokoulutyössä",
    summary: "Kulttuurienvälinen kompetenssi, opetusmenetelmien sopeuttaminen ja yhdenvertaisuus.",
    intro: `<p>Monikulttuurisuuden ymmärtäminen vahvistaa empatiaa, kulttuurienvälistä viestintää ja sensitiivisyyttä sekä auttaa luomaan turvallisen ja tasa-arvoisen oppimisympäristön kaikille oppilaille.</p>
      <p><a href="https://eperusteet.opintopolku.fi/eperusteet-service/api/dokumentit/9433984" target="_blank" rel="noopener">Tutustu tutkinnon perusteiden osaamisvaatimuksiin</a></p>`,
    activities: [
      {
        type: "Oppimistehtävä",
        title: "Monikulttuurisuus autokoulutyössä",
        body: `<ol>
          <li><strong>Kulttuurien monimuotoisuuden ymmärtäminen:</strong> Määrittele kulttuurien monimuotoisuus, selitä sen vaikutukset käyttäytymiseen ja oppimiseen sekä perustele asian tärkeys autokoulutyössä.</li>
          <li><strong>Opetusmenetelmien ja toiminnan sopeuttaminen:</strong> Kuvaa, miten sopeutat opetusmenetelmiä, huomioit oppimistyylit ja edistät kulttuurienvälistä vuorovaikutusta.</li>
          <li><strong>Toiminta eri kulttuureista tulevien oppilaiden kanssa:</strong> Pohdi kunnioittavaa kohtaamista, väärinkäsitysten ehkäisyä, tasa-arvon edistämistä ja oppilaiden oman osaamisen hyödyntämistä.</li>
          <li><strong>Osaamisen ylläpitäminen ja yhteenveto:</strong> Kuvaa, miten kehität osaamistasi jatkossa, ja kokoa keskeiset oivallukset yhteenvedoksi.</li>
        </ol>`
      }
    ],
    files: ["monikulttuurisuus.jpg"]
  },
  {
    id: "04-erityinen-tuki",
    code: "04",
    title: "Erityistä tukea tarvitsevien huomioon ottaminen",
    summary: "Tuen tarpeen tunnistaminen, oppimisen esteiden poistaminen, sairaudet ja ajokortin erityisehdot.",
    intro: `<p>Erityispedagogiikka antaa työkalut tunnistaa ja vastata oppilaiden yksilöllisiin tarpeisiin, poistaa oppimisen esteitä ja tukea oppilaan motivaatiota sekä kokonaisvaltaista hyvinvointia.</p>
      <ul>
        <li><a href="https://eperusteet.opintopolku.fi/#/fi/erikoisammattitutkinto/9216520/tiedot" target="_blank" rel="noopener">Liikenneopetusalan erikoisammattitutkinnon perusteet</a></li>
        <li><a href="https://hamk.finna.fi/Record/vanaicat.135364?sid=4949427011" target="_blank" rel="noopener">Moberg ym. (2015): Erityispedagogiikan perusteet</a></li>
        <li><a href="https://hamk.finna.fi/Record/vanaicat.138921?sid=4949428748" target="_blank" rel="noopener">Savikuja &amp; Puustjärvi (2022): Nepsy-opas</a></li>
      </ul>`,
    activities: [
      {
        type: "Oppimistehtävä",
        title: "Erityisen tuen tarpeen huomioon ottaminen liikenneopetusalan työtehtävissä",
        body: `<h4>Tehtävä 1: Erityisen tuen tarpeen tunnistaminen</h4>
          <p>Kuvaa, miten tunnistat tuen tarpeen merkit (oppimisvaikeudet, fyysiset rajoitteet, psyykkiset haasteet), keskustelet niistä oppilaan kanssa, teet asiantuntijayhteistyötä sekä erotat oppimisen haasteet motivaatio- tai asennetekijöistä.</p>
          <h4>Tehtävä 2: Oppimista hidastavat tai ehkäisevät tekijät</h4>
          <p>Anna esimerkkejä fyysisistä (esim. näkö- tai kuulovamma, liikuntarajoite) ja psyykkisistä tekijöistä (esim. ADHD, autismikirjo, oppimisvaikeudet) ja kuvaa, miten sopeutat opetusmenetelmiä, materiaaleja ja oppimisympäristöä.</p>
          <h4>Tehtävä 3: Tietoa sairauksien erityispiirteistä</h4>
          <p>Nimeä luotettavia tietolähteitä (esim. Terveyskirjasto, järjestöt, asiantuntijat) ja kuvaa, miten hyödynnät tietoa opetuksen sopeuttamisessa.</p>
          <h4>Tehtävä 4: Ajokorttiin merkittävät erityisehdot</h4>
          <p>Esittele ajokortin erityisehtoja (esim. silmälasien tai automaattivaihteiston käyttöpakko) ja kuvaa, miten selität niiden merkityksen asiakkaalle ymmärrettävästi.</p>
          <p class="note"><strong>Itsearviointi tekoälyllä:</strong> Kun luonnos on valmis, pyydä tekoälysovellukselta palautetta rakenteesta ja selkeydestä, arvioi palautteen paikkansapitävyys kriittisesti ja viimeistele työsi ennen palautusta.</p>`
      }
    ],
    files: ["inva-auto.jpg"]
  },
  {
    id: "05-ajokyvyn-arviointi",
    code: "05",
    title: "Ajokyvyn arvioinnin suunnittelu, prosessi ja menettelytavat",
    summary: "Viranomaisroolit, arviointireitin suunnittelu, objektiivinen lausunto ja asiakasviestintä.",
    intro: `<p>Osio kehittää valmiuksia toimia ajokyvyn arvioinnin asiantuntijatehtävässä luotettavasti, objektiivisesti ja eettisesti. Kaikissa tehtävissä on noudatettava ehdotonta luottamuksellisuutta.</p>`,
    activities: [
      {
        type: "Tehtävä 1",
        title: "Ajokyvyn arviointiprosessin havainnointi ja analysointi",
        body: `<p>Seuraa kokeneen liikenneopettajan toteuttamaa ajokyvyn arviointia (tai haastattele kokenutta arvioijaa) ja laadi raportti prosessin vaiheista verraten sitä oppimateriaaliin ja tutkinnon kriteereihin.</p>`
      },
      {
        type: "Tehtävä 2",
        title: "Arviointitilanteen suunnittelu (Case-pohjainen)",
        body: `<p>Laadi 2–3 anonymisoidulle asiakastapaukselle yksityiskohtainen arviointisuunnitelma (taustatekijät, arviointireitti perusteluineen, havainnoitavat osa-alueet ja alkukeskustelun runko).</p>`
      },
      {
        type: "Tehtävä 3",
        title: "Lausuntoluonnoksen laatiminen ja reflektointi",
        body: `<p>Kirjoita objektiivinen lausuntoluonnos havainnoituun tai simuloituun ajoon perustuen sekä erillinen reflektiopaperi objektiivisuudesta, tiedonkeruusta ja opettajan vastuusta.</p>`
      },
      {
        type: "Tehtävä 4",
        title: "Simuloitu asiakaskeskustelu vastuista ja palautteesta",
        body: `<p>Harjoittele alku- ja/tai palautekeskustelua ohjaajan tai kollegan kanssa (opettajan, lääkärin ja Traficomin roolit sekä lausunnon merkitys) ja laadi itsearviointi.</p>`
      },
      {
        type: "Tehtävä 5",
        title: "Koontiraportti ja ammatillisen kehittymisen suunnitelma",
        body: `<p>Kokoa työssäoppimisjakson oivallukset, eettiset pohdinnat ja oma jatkosuunnitelma ajokyvyn arviointiosaamisen kehittämiseksi.</p>`
      }
    ],
    files: ["ajokyvyn arviointi.pdf", "Gemini_Generated_Image_gs6ytigs6ytigs6y.jpg"]
  },
  {
    id: "06-ajokieltokoulutus",
    code: "06",
    title: "Ajokieltoon joutuneen kuljettajan koulutus",
    summary: "Säädösperusta, 4 tunnin tuntisuunnitelmat ja luottamuksellinen ohjaus.",
    intro: `<p>Laadi 4 tunnin tuntisuunnitelmat ajokieltokoulutukseen säädösten ja Traficomin määräyksen pohjalta käyttäen monipuolisia pedagogisia menetelmiä.</p>
      <ul>
        <li><a href="https://finlex.fi/fi/lainsaadanto/2011/386#entryIntoForce_20180938" target="_blank" rel="noopener">Ajokorttilaki 37 §</a></li>
        <li><a href="https://finlex.fi/fi/lainsaadanto/2011/423#entryIntoForce_20180433" target="_blank" rel="noopener">Valtioneuvoston asetus ajokorteista 16 §</a></li>
        <li>Määräys TRAFI/18934/03.04.03.00/2018, poliisin sakkotaulukko ja OTI:n onnettomuustiedot</li>
      </ul>`,
    activities: [
      {
        type: "Tehtävä (1 tunti)",
        title: "1. Kuljettajana liikenteessä ja tekoihin johtaneet tekijät",
        body: `<p>Suunnittele kahdenkeskinen, luottamuksellinen alkukeskustelu tai valvottu kirjallinen tehtävä, jossa osallistuja analysoi omia taitojaan, tekoihin johtaneita olosuhteita sekä teon seurauksia.</p>`
      },
      {
        type: "Tehtävä (2 tuntia)",
        title: "2. Ryhmäkeskustelu piittaamattomuudesta liikenteessä",
        body: `<p>Laadi kahden tunnin opetussuunnitelma alkutehtävien pohjalta (tekojen vaikutukset itselle ja läheisille, liikenneturvallisuuden merkitys, faktatieto). Ryhmän enimmäiskoko on 10 osallistujaa.</p>`
      },
      {
        type: "Tehtävä (1 tunti)",
        title: "3. Vaihtoehtojen löytäminen",
        body: `<p>Suunnittele yksilöllinen päätösosio, jossa osallistuja laatii konkreettisen suunnitelman riskitilanteiden ehkäisemiseksi jatkossa.</p>`
      }
    ],
    files: ["Gemini_Generated_Image_yuonu6yuonu6yuon.jpg"]
  },
  {
    id: "07-liikenneturvallisuus",
    code: "07",
    title: "Liikenneturvallisuus ja liikennekasvatustapahtuma",
    summary: "Ikäkausien liikenneriskit, Liikenneturvan aineistot ja kaksi liikennekasvatusprojektia.",
    intro: `<p>Opiskelija suunnittelee ja toteuttaa vähintään kaksi kohdennettua, ei-ajokorttikoulutukseen sisältyvää liikennekasvatustilannetta asiakaslähtöisesti eri ikäkausien riskit huomioiden.</p>`,
    activities: [
      {
        type: "Tehtävä",
        title: "Tutustuminen Liikenneturvan aineistoihin",
        body: `<p>Tutustu Liikenneturvan verkkosivuihin ja etsi ajankohtaista tutkimustietoa oman työsi ja liikennekasvatuksen kehittämiseen.</p>`
      },
      {
        type: "Projektityöt (2 kpl)",
        title: "Liikennekasvatustapahtumat 1 ja 2 (suunnitelmat ja raportit)",
        body: `<p>Suunnittele, toteuta ja raportoi kaksi liikennekasvatustapahtumaa valituille kohderyhmille (esim. koululaiset, ammattiryhmät, yhdistykset).</p>`
      }
    ],
    files: ["Liikennekasvatus2.pdf", "liikennekasvatus.jpg", "images.jpg"]
  },
  {
    id: "08-ryhmaopetus",
    code: "08",
    title: "Ryhmäopetuksen toteuttaminen",
    summary: "Käänteinen oppiminen, motivointi, tarinallistaminen, ongelmaperustainen oppiminen ja palaute.",
    intro: `<p>Ryhmäopetuksessa korostuvat tavoitteellinen suunnittelu, ryhmän aiemman osaamisen ja oppimistyylien huomiointi, aktivointi sekä oppimista edistävä palaute.</p>`,
    activities: [
      {
        type: "Tehtävä",
        title: "Käänteinen oppiminen",
        body: `<p>Etsi valitsemaasi aiheeseen ennakkomateriaali, laadi pohdintakysymykset oppilaalle ja kirjaa tuntisuunnitelmaan havainnollistamisen ja itsearvioinnin ohjauksen keinot.</p>`
      },
      {
        type: "Tehtävä",
        title: "Ryhmäopetuksen toteutussuunnitelma",
        body: `<p>Laadi valitsemallesi kohderyhmälle (teoriatunti tai liikennekasvatustapahtuma) niin tarkka tuntisuunnitelma (tavoitteet, motivointi, menetelmät, palaute), että kuka tahansa opettaja voi toteuttaa tunnin sen pohjalta.</p>`
      },
      {
        type: "Tehtävä",
        title: "Motivointi (EAS 1–4)",
        body: `<p>Valitse yksi EAS 1–4 -tunneista ja kuvaa, miten herätät oppilaiden sisäisen motivaation tunnin alussa.</p>`
      },
      {
        type: "Tehtävä",
        title: "Opetuksen tarinallistaminen",
        body: `<p>Suunnittele lapsille suunnattu liikennekasvatustapahtuma ja rakenna opetussisältöön integroitu tarina hahmoineen.</p>`
      },
      {
        type: "Tehtävä",
        title: "Ongelmaperustainen oppiminen",
        body: `<p>Keksi oppilaille ratkaistava ongelma jokaiseen EAS 1–4 -tunnin aiheeseen liittyen.</p>`
      },
      {
        type: "Lisätehtävät",
        title: "Opettajan palaute ja oppilaan itsearvioinnin ohjaaminen",
        body: `<p>Toteuta ajo-opetustunti, jossa hyödynnät konkreettista, reaaliaikaista ja rakentavaa palautetta sekä laadit oppilaalle kysymyspohjaisen itsearviointilistan tunnin loppuun.</p>`
      }
    ],
    files: ["luokkaopetus.jpg"]
  },
  {
    id: "09-oman-opetuksen-kehittaminen",
    code: "09",
    title: "Oman opetuksen ja työyhteisön kehittäminen",
    summary: "Reflektio, tekoälyn hyödyntäminen kehittämisessä ja työyhteisön työtavat.",
    intro: `<p>Osio keskittyy oman opetuksen jatkuvaan arviointiin, palautteen hyödyntämiseen sekä työyhteisön toimintatapojen kehittämiseen.</p>`,
    activities: [
      {
        type: "Tehtävä",
        title: "Oman opetuksen ja työyhteisön osaamisen kehittäminen",
        body: `<p>Hyödynnä tekoälyä ideointikumppanina oman opetuksesi kehittämiseksi ja selvitä, miten työssäoppimisjakson työyhteisöä tai sen työtapoja voisi kehittää tulevaisuudessa.</p>`
      }
    ],
    files: ["Gemini_Generated_Image_krhqlskrhqlskrhq.jpg"]
  },
  {
    id: "10-ymparistovaikutukset",
    code: "10",
    title: "Ympäristövaikutusten huomioon ottaminen",
    summary: "Taloudellinen ajaminen, kestävät liikkumismuodot, käyttövoimat ja opetustyön ympäristövaikutukset.",
    intro: `<p>Ympäristövaikutusten huomioon ottaminen kattaa taloudellisen ajotavan opettamisen, eri käyttövoimien tuntemuksen sekä oman työn päästöjen ja energiankulutuksen minimoinnin.</p>`,
    activities: [
      {
        type: "Teemat",
        title: "Osa-alueet ja pohdintatehtävät",
        body: `<ul>
          <li>Mitä on taloudellinen ajaminen ja miten opetan sitä?</li>
          <li>Mitä on ympäristöystävällinen liikkuminen ja miten valitsen ympäristöystävällisen liikkumismuodon?</li>
          <li>Mitä ovat ajo-opetuksen ympäristövaikutukset?</li>
          <li>Mitä ovat ajoneuvojen ympäristöystävälliset käyttövoimat?</li>
        </ul>`
      }
    ],
    files: ["ympäristö3.jpg"]
  },
  {
    id: "11-ensiapu",
    code: "11",
    title: "Ensiaputaidot",
    summary: "Ensiapukoulutuksen suorittaminen tai osaamisen osoittaminen.",
    intro: `<p>Pääsääntöisesti tämä ammattitaitovaatimus suoritetaan osallistumalla ensiapukoulutukseen. Jos sinulla ei ole voimassa olevaa ensiapukoulutusta, sovi suorittamisesta henkilökohtaisesti vastuulehtorisi kanssa.</p>`,
    activities: [],
    files: ["ea.jpg"]
  },
  {
    id: "12-naytto",
    code: "12",
    title: "Näyttöön valmistautuminen",
    summary: "Näyttösuunnitelma, työpaikkaohjaajan arviointi ja itsearviointikysymykset.",
    intro: `<p>Näytössä opiskelija osoittaa osaamisensa käytännön työtilanteissa työpaikalla tai oppilaitoksessa. Näytön suunnittelu aloitetaan vastuuopettajan kanssa, ja arvioinnin osaksi tarvitaan työpaikkaohjaajan arviointi.</p>
      <p>Toimita hyväksytty näyttösuunnitelma OLLIin vastuuopettajan ohjeiden mukaan noin 2–3 viikkoa ennen suunniteltua näyttöajankohtaa.</p>`,
    activities: [
      {
        type: "Lomakkeet",
        title: "Arviointi- ja suunnitelmalomakkeet",
        body: `<ul>
          <li>2.2 Liikenneopettajana toimiminen – työssäoppijakson arviointi (2025)</li>
          <li>Suunnitelmalomake 2.2 Liikenneopettajana toimiminen</li>
        </ul>`
      },
      {
        type: "Itsearviointi",
        title: "Kattava itsearviointikysymyspankki näyttöön",
        body: `<p>Käy läpi tutkinnon osan ammattitaitovaatimukset osa-alueittain ja arvioi valmiutesi näyttöön:</p>
          <ul>
            <li><strong>Opetuksen suunnittelu:</strong> HOKS-prosessi, tietolähteet, resurssit, työturvallisuus ja asennekasvatus.</li>
            <li><strong>Ajo-opetus ja simulaattori:</strong> Motivointi, avustimet ja käyttövoimat, mallisuoritukset, eriyttäminen, oppimisympäristöt, simulaattorianalytiikka ja häiriötilanteet.</li>
            <li><strong>Arviointi ja erityistilanteet:</strong> Objektiivinen ajotaidon arviointi, RTK (liukas ja pimeä), monikulttuurisuus, erityinen tuki, ajokyvyn arviointi ja ajokieltokoulutus.</li>
            <li><strong>Menetelmät ja kehittäminen:</strong> Havainnollistaminen, vuorovaikutus, ryhmä- ja verkko-opetus, oman työn kehittäminen, liikennekasvatus, ympäristövaikutukset ja ensiaputaidot.</li>
          </ul>`
      }
    ],
    files: [
      "2.2 Liikenneopettajan toimiminen_työssäoppijakson arviointi (2025).pdf",
      "Suunnitelmalomake 2.2 Liikenneopettajana toimiminen.pdf"
    ]
  },
  {
    id: "13-verkko-opetus",
    code: "13",
    title: "Verkko-opettajana toimiminen",
    summary: "Digitaaliset alustat, saavutettavat verkkomateriaalit ja vuorovaikutus verkossa.",
    intro: `<p>Alamoduuli moduulille <strong>08 Ryhmäopetuksen toteuttaminen</strong>. Keskittyy verkkopohjaisten opetustapahtumien suunnitteluun, toteutukseen ja vuorovaikutuksen ylläpitämiseen.</p>`,
    activities: [],
    files: []
  },
  {
    id: "14-opetustehtavat-ajoneuvolla",
    code: "14",
    title: "Opetustehtävät ajoneuvolla",
    summary: "Käytännön ajo-opetuksen kokonaisuus.",
    intro: `<p>Alamoduuli moduulille <strong>02 Opetustehtävät ajoneuvolla ja simulaattorilla</strong>.</p>`,
    activities: [],
    files: []
  }
];
