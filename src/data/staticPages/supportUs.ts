const raisedCzk = 7_229_385;
const targetCzk = 13_000_000;
const targetUsd = 615_000;
export const fundingProgress = raisedCzk / targetCzk;
const estimatedUsd = Math.round(fundingProgress * targetUsd / 1000) * 1000;

export const supportUsData = {
    translations: {
      en: {
        title: "Support Us",
        subtitle: "Donate to Runway Bystrc",
        description: "Donate to Runway Bystrc",
        topSection: {
          title: "Runway Hub",
          progressQuestion: "How much do we have and how much is still missing?",
          currentAmount: `≈ ${estimatedUsd.toLocaleString("en-US")} USD`,
          targetAmount: `${targetUsd.toLocaleString("en-US")} USD`,
          asOf: "As of August 31, 2026",
          thankYouMessage: "Thank you to everyone who has already joined! Every gift brings us closer to our goal.",
          donateButton: "Donate"
        },
        vision: {
          establishment: "Runway Bystrc was established in 2021 under the auspices of Brno Baptist Church. Since then, it has become a place where people can meet, build relationships, and discover the Christian faith. We organize regular worship services and programs for children, youth, and adults – clubs, English conversations, day camps, and other events.",
          mission: "Our vision is to be an open and loving community where people of all generations can know Jesus Christ and engage in His mission.",
          personalStory: "Personal Story",
          quote: "Runway and the people I met there showed me not only the way out of a bad mood but also the way to God. Runway has become a place I always love to return to.",
          author: "Lukáš"
        },
        whySupport: {
          explanation: "Our current facilities have stopped meeting the growing needs. After a long search, we discovered an ideal building – a place that opens up new possibilities for us to grow and better serve the local community. We have therefore decided to purchase it. However, to complete this step, we need help. We are looking for partners who want to participate with us in building an open and vibrant place for Bystrc.",
          title: "Your support will help:",
          benefits: [
            "Create a space where a living community can develop.",
            "Offer more activities for children, youth, and families.",
            "Bring hope to people in Bystrc through the gospel."
          ]
        },
        howSupport: {
          prayer: "Through Prayer",
          prayerDescription: "We believe that God is working and calling people who can help.",
          financialSupport: "Financial Support",
          financialDescription: "We are grateful for one-time gifts and regular support."
        },
        lastSection: {
          title: "Support Us",
          subtitle: "Choose your donation amount",
          bankAccountTitle: "Bank Account Details",
          accountNumber: "2502996898/2010",
          bankName: "Fio banka",
          note: "Note: DAR",
          qrCodeCloseButton: "Close",
          donationAmounts: [
            { amount: "200", currency: "CZK" },
            { amount: "500", currency: "CZK" },
            { amount: "1000", currency: "CZK" },
            { amount: "5000", currency: "CZK" },
            { amount: "Choose myself", currency: "" }
          ]
        }
      },
      cs: {
        title: "Podpořte nás",
        subtitle: "Jak podpořit?",
        description: "Podpořte nás",
        topSection: {
          title: "Runway Hub",
          progressQuestion: "Kolik už máme a kolik ještě chybí?",
          currentAmount: `${raisedCzk.toLocaleString("cs-CZ")} Kč`,
          targetAmount: `${targetCzk.toLocaleString("cs-CZ")} Kč`,
          asOf: "Stav k 31. 8. 2026",
          thankYouMessage: "Děkujeme všem, kteří se už zapojili! Každý dar nás přibližuje k cíli.",
          donateButton: "Přispěj"
        },
        vision: {
          establishment: "Runway Bystrc vznikla v roce 2021 pod záštitou BJB Brno. Od té doby se stala místem, kde se lidé mohou setkávat, budovat vztahy a objevovat křesťanskou víru. Pořádáme pravidelné bohoslužby i programy pro děti, mládež a dospělé – kluby, anglické konverzace, příměstské tábory a další akce.",
          mission: "Naše vize je být otevřeným a láskyplným společenstvím, kde lidé všech generací mohou poznávat Ježíše Krista a zapojit se do jeho poslání.",
          personalStory: "Osobní příběh",
          quote: "Runway a lidi s kterými jsem se tam seznámil mě ukázali nejen cestu ze špatné nálady, ale i cestu k Bohu. Runway se mě stal místem, kam se vždy rád vracím.",
          author: "Lukáš"
        },
        whySupport: {
          explanation: "Naše dosavadní prostory už přestaly stačit rostoucím potřebám. Po dlouhém hledání jsme objevili ideální budovu – místo, které nám otevírá nové možnosti, jak růst a lépe sloužit místní komunitě. Rozhodli jsme se ji proto zakoupit. Abychom však mohli tento krok dotáhnout do konce, potřebujeme pomoc. Hledáme partnery, kteří se s námi chtějí podílet na budování otevřeného a živého místa pro Bystrc.",
          title: "Vaše podpora pomůže:",
          benefits: [
            "Vytvořit prostor, kde se může rozvíjet živá komunita.",
            "Nabídnout více aktivit pro děti, mládež a rodiny.",
            "Přinést naději lidem v Bystrci skrze evangelium."
          ]
        },
        howSupport: {
          prayer: "Modlitbou",
          prayerDescription: "věříme, že Bůh jedná a povolává lidi, kteří mohou pomoci.",
          financialSupport: "Finanční podporou",
          financialDescription: "jsme vděčni za jednorázové dary i pravidelnou podporu. Pokud nás chcete podpořit, můžete poslat svůj dar na účet 2502996898/2010, do poznámky: DAR."
        },
        lastSection: {
          title: "Podpořte nás",
          subtitle: "Vyberte si částku daru",
          bankAccountTitle: "Bankovní údaje",
          accountNumber: "2502996898/2010",
          bankName: "Fio banka",
          note: "Do poznámky: DAR",
          qrCodeCloseButton: "Zavřít",
          donationAmounts: [
            { amount: "200", currency: "Kč" },
            { amount: "500", currency: "Kč" },
            { amount: "1000", currency: "Kč" },
            { amount: "5000", currency: "Kč" },
            { amount: "Vyberu sám", currency: "" }
          ]
        }
      },
    },
  };
