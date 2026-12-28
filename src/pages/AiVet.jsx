const aiTips = [
  'Symptoms triage for fever, vomiting, or sudden weakness',
  'Breed-specific nutrition guidance for cats and dogs',
  'Medication interaction reminders and daily care suggestions',
  'Emergency severity check with a quick response workflow',
];

function AiVet() {
  return (
    <>
        <section className="section-card hero-panel dashboard-hero">
          <div>
            <p className="eyebrow">AI Vet</p>
            <h1>Coming soon</h1>
            <p>The AI assistant is not available yet. If your pet is unwell, contact your veterinarian or open the SOS page.</p>
          </div>
        </section>

        <section className="community-grid">
          {aiTips.map((tip) => (
            <article key={tip} className="mini-card appointment-card">
              <span className="eyebrow">Planned</span>
              <h3>{tip}</h3>
              <p>This feature is planned and does not work yet.</p>
            </article>
          ))}
        </section>
      </>
  );
}

export default AiVet;
