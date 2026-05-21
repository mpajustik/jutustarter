import { useMemo, useState } from "react";
import { cards, situations, toneOrder } from "./data/cards.js";

const safetyNote =
  "Kui olukord on seotud kiusamise, ähvardamise, vägivalla või väga raske enesetundega, räägi usaldusväärse täiskasvanuga. Hädaolukorras helista 112. Eestis saab abi ka lasteabi telefonilt 116 111.";

const toneLabels = {
  rahulik: "Rahulik",
  sõbralik: "Sõbralik",
  julgem: "Julgem",
  viisakas: "Viisakas",
  otsekohene: "Otsekohene",
  naljakam: "Naljakam"
};

function getCardsForSelection(situation, tone) {
  return cards.filter((card) => card.situation === situation && card.tone === tone);
}

function getRandomCard(pool, currentId = null) {
  if (pool.length === 0) return null;

  const candidates =
    pool.length > 1 ? pool.filter((card) => card.id !== currentId) : pool;

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function App() {
  const [step, setStep] = useState("home");
  const [selectedSituation, setSelectedSituation] = useState("");
  const [selectedTone, setSelectedTone] = useState("");
  const [currentCard, setCurrentCard] = useState(null);
  const [copyState, setCopyState] = useState("Kopeeri esimene lause");

  const availableTones = useMemo(() => {
    const tones = new Set(
      cards
        .filter((card) => card.situation === selectedSituation)
        .map((card) => card.tone)
    );

    return toneOrder.filter((tone) => tones.has(tone));
  }, [selectedSituation]);

  function chooseSituation(situation) {
    setSelectedSituation(situation);
    setSelectedTone("");
    setCurrentCard(null);
    setStep("tone");
  }

  function chooseTone(tone) {
    const card = getRandomCard(getCardsForSelection(selectedSituation, tone));

    setSelectedTone(tone);
    setCurrentCard(card);
    setCopyState("Kopeeri esimene lause");
    setStep("card");
  }

  async function copyFirstLine() {
    if (!currentCard) return;

    try {
      await navigator.clipboard.writeText(currentCard.firstLine);
      setCopyState("Kopeeritud");
      window.setTimeout(() => setCopyState("Kopeeri esimene lause"), 1800);
    } catch {
      setCopyState("Kopeerimine ei õnnestunud");
      window.setTimeout(() => setCopyState("Kopeeri esimene lause"), 1800);
    }
  }

  function showAnotherCard() {
    if (!currentCard) return;

    const nextCard = getRandomCard(
      getCardsForSelection(selectedSituation, selectedTone),
      currentCard.id
    );

    setCurrentCard(nextCard);
    setCopyState("Kopeeri esimene lause");
  }

  function resetFlow() {
    setSelectedSituation("");
    setSelectedTone("");
    setCurrentCard(null);
    setCopyState("Kopeeri esimene lause");
    setStep("situation");
  }

  return (
    <div className="app-shell">
      <main className="app-container">
        <section className="brand-row" aria-label="Rakenduse nimi">
          <span className="brand-mark">JS</span>
          <span>JutuStarter</span>
        </section>

        {step === "home" && (
          <section className="panel hero-panel">
            <p className="eyebrow">Rahulik sõnastusabi</p>
            <h1>JutuStarter</h1>
            <p className="subtitle">Vahel on kõige raskem just esimene lause.</p>
            <p className="intro">
              Vali olukord ja saad lihtsa soovituse: mida öelda, mida edasi
              küsida, mis teemal rääkida ja mida päriselus proovida.
            </p>
            <button className="primary-button" onClick={() => setStep("situation")}>
              Alusta
            </button>
          </section>
        )}

        {step === "situation" && (
          <section className="panel">
            <div className="section-heading">
              <p className="eyebrow">1 / 3</p>
              <h1>Mis olukord sul praegu on?</h1>
            </div>
            <div className="choice-grid">
              {situations.map((situation) => (
                <button
                  className="choice-button"
                  key={situation.label}
                  onClick={() => chooseSituation(situation.label)}
                >
                  <span className="choice-icon" aria-hidden="true">
                    {situation.icon}
                  </span>
                  <span>{situation.label}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "tone" && (
          <section className="panel">
            <div className="section-heading">
              <p className="eyebrow">2 / 3</p>
              <h1>Mis toon sobib?</h1>
              <p className="selected-context">{selectedSituation}</p>
            </div>
            <div className="tone-grid">
              {availableTones.map((tone) => (
                <button className="tone-button" key={tone} onClick={() => chooseTone(tone)}>
                  {toneLabels[tone]}
                </button>
              ))}
            </div>
            <button className="secondary-button" onClick={() => setStep("situation")}>
              Tagasi olukordade juurde
            </button>
          </section>
        )}

        {step === "card" && currentCard && (
          <section className="result-wrap">
            <div className="result-head">
              <p className="eyebrow">3 / 3</p>
              <h1>Sobiv algus</h1>
              <p className="selected-context">
                {currentCard.situation} · {toneLabels[currentCard.tone]}
              </p>
            </div>

            <article className="recommendation-card" key={currentCard.id}>
              <CardBlock label="Esimene lause" value={currentCard.firstLine} highlight />
              <CardBlock label="Jätkuküsimus" value={currentCard.followUp} />
              <CardBlock label="Teema" value={currentCard.topic} />
              <CardBlock label="Väike väljakutse" value={currentCard.mission} />
              <CardBlock label="Mida vältida" value={currentCard.avoid} />
              <CardBlock label="Väike teoorianipp" value={currentCard.theory} />
            </article>

            <div className="action-row">
              <button className="primary-button" onClick={copyFirstLine}>
                {copyState}
              </button>
              <button className="secondary-button" onClick={showAnotherCard}>
                Anna teine variant
              </button>
              <button className="ghost-button" onClick={resetFlow}>
                Vali uus olukord
              </button>
            </div>
          </section>
        )}

        {step === "card" && !currentCard && (
          <section className="panel">
            <div className="section-heading">
              <p className="eyebrow">3 / 3</p>
              <h1>Kaarti ei leitud</h1>
              <p className="selected-context">
                Selle olukorra ja tooni jaoks ei leidnud praegu sobivat kaarti.
                Vali uus olukord ja proovi uuesti.
              </p>
            </div>
            <button className="primary-button" onClick={resetFlow}>
              Vali uus olukord
            </button>
          </section>
        )}
      </main>

      <footer className="safety-note">
        <strong>Ohutusmärkus.</strong> {safetyNote}
      </footer>
    </div>
  );
}

function CardBlock({ label, value, highlight = false }) {
  return (
    <div className={highlight ? "card-block card-block-highlight" : "card-block"}>
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
}

export default App;
