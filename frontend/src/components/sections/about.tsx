export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">A little about us</p>
        </div>
        <div>
          <h2 className="section-heading">
            Small team. Big-picture thinking.
          </h2>
          <p className="about-copy">
            Northstar is an independent design and digital studio partnering
            with people building what comes next. We bring strategy, design,
            and technology together to make brands and products more useful,
            more human, and easier to remember.
          </p>
          <div className="stats">
            <div className="stat">
              <strong>8+</strong>
              <span>Years of making</span>
            </div>
            <div className="stat">
              <strong>42</strong>
              <span>Projects launched</span>
            </div>
            <div className="stat">
              <strong>12</strong>
              <span>Countries reached</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
