import Image from "next/image";

function WaveIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  );
}

function DiverIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="6" width="16" height="10" rx="3" />
      <circle cx="9" cy="11" r="2" />
      <circle cx="15" cy="11" r="2" />
      <path d="M20 9h1v4h-1" />
      <path d="M12 16v4" />
      <path d="M12 20h-2" />
    </svg>
  );
}

function SwimmerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="16" cy="4" r="2" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M6 12c2-1 4-2 6-3l4 3" />
      <path d="M12 9v3" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

const services = [
  {
    id: "wildwasser",
    icon: WaveIcon,
    title: "Wildwasserrettung",
    subtitle: "Einsatzkraft in jeder Strömung",
    description:
      "Das Zillertal ist bekannt für seine wilden Gewässer und Klammen. Unser Wildwasser-Team ist speziell dafür ausgebildet, dort zu helfen, wo die Strömung am stärksten ist. Ob bei Unfällen im Rafting- und Canyoning-Bereich oder bei Hochwasserlagen: Wir sind bestens gerüstet.",
    details:
      "Mit modernster Schutzausrüstung und stetigem Training in den heimischen Flüssen garantieren wir schnelle Hilfe – selbst unter extremen Bedingungen. Wir bergen, sichern und retten, wenn Sekunden zählen.",
    facts: [
      "Fließwasserrettung",
      "Canyoning-Rettung",
      "Absicherungen im WW",
      "Ausbildungen im WW",
    ],
  },
  {
    id: "tauchen",
    icon: DiverIcon,
    title: "Tauchrettung",
    subtitle: "Präzision unter der Oberfläche",
    description:
      "Wenn der Einsatzbereich unter die Wasseroberfläche führt, übernehmen unsere Spezialisten. Unsere Tauchstaffel verfügt über eine hochtechnische Ausbildung, die weit über das Sporttauchen hinausgeht. Unsere zertifizierten Einsatztaucher sind qualifiziert für technische Tauchgänge in Tiefen von über 100 Metern.",
    details:
      "Zusätzlich haben wir unser Einsatzspektrum erweitert: Mit der Fachgruppe für Höhlentauchen sind wir nun auch in der Lage, komplexe Rettungsmissionen in überfluteten Höhlensystemen oder engen Stollen sicher durchzuführen.",
    facts: ["Tiefen bis 100m+", "Höhlentauchen", "Technisches Tauchen"],
  },
  {
    id: "schwimmen",
    icon: SwimmerIcon,
    title: "Schwimmausbildung",
    subtitle: "Sicherheit beginnt beim ersten Beinschlag",
    description:
      "Wasser soll Spaß machen, nicht Angst. Die Basis unserer Präventionsarbeit ist daher eine fundierte Schwimmausbildung. Wir vermitteln nicht nur Technik, sondern vor allem das Wissen um die Gefahren und das richtige Verhalten im Wasser.",
    details:
      "Unser Kursangebot deckt das gesamte Spektrum ab: Vom ängstlichen Anfänger, der seine ersten Züge macht, bis zum fortgeschrittenen Experten, der seine Technik für den Rettungsdienst perfektionieren will. Jedes Jahr im Sommer bieten wir Ausbildungen zum Helferschein und Retterschein an. Wir machen das Zillertal schwimmsicher.",
    facts: ["Anfängerkurse", "Helferschein", "Retterschein"],
  },
  {
    id: "jugend",
    icon: UsersIcon,
    title: "Wildwasser-Jugendgruppe",
    subtitle: "Werde Teil des Teams – Neu ab 2026!",
    description:
      "Du suchst Action, Teamgeist und willst lernen, wie man Leben rettet? Ab 2026 starten wir mit unserer neuen Wildwasser-Jugendgruppe voll durch.",
    details:
      "Ab 10 Jahren kannst du dabei sein. Wir bieten dir mehr als nur Schwimmtraining: Erlebe Canyoning-Touren, lerne das Verhalten im fließenden Gewässer und trainiere in simulierten Wildwasser-Einsätzen wie die Profis. Bist du bereit für das Abenteuer? Melde dich jetzt voran!",
    facts: [
      "Ab 10 Jahren",
      "Fließwasserausbildung",
      "Canyoning-Touren",
      "Profi-Training",
    ],
    highlight: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Emergency Banner */}
      <div className="bg-accent text-white py-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm font-medium">
          <AlertIcon className="w-4 h-4" />
          <span>Notfall? Ruf jetzt an:</span>
          <a href="tel:144" className="font-bold underline hover:no-underline">
            144
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 md:w-40 md:h-40 relative flex-shrink-0">
              <Image
                src="/logo.jpg"
                alt="Wasserrettung Zillertal Logo"
                fill
                className="object-cover rounded-full border-4 border-white shadow-lg"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Wasserrettung Zillertal
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 font-medium">
                Sicherheit am und im Wasser – Wir für das Zillertal.
              </p>
              <p className="text-lg text-blue-200 mt-2">
                Einsatzbereit. Kompetent. Leidenschaftlich.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-primary-dark text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <ul className="flex overflow-x-auto gap-1 py-2 text-sm md:text-base justify-center">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="px-3 py-2 rounded hover:bg-white/10 transition-colors whitespace-nowrap block"
                >
                  {service.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#kontakt"
                className="px-3 py-2 rounded hover:bg-white/10 transition-colors whitespace-nowrap block"
              >
                Kontakt
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Intro Section */}
      <section className="bg-muted py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Auf dieser Seite kannst du dich über unsere Tätigkeit, Ausbildungen
            und Einsätze informieren. Seit über 40 Jahren bilden wir nun
            Rettungsschwimmer und Einsatztaucher aus, sichern diverse
            Wassersportveranstaltungen ab und retten Menschenleben.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4">
            Doch wir sind nicht nur eine Einsatzorganisation, wir sind auch ein
            Verein mit allem was dazugehört: Kameradschaftsabende, Feiern oder
            Ausflüge, auch das gehört natürlich dazu.
          </p>
        </div>
      </section>

      {/* Services */}
      <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          Unsere Dienste
        </h2>
        <div className="space-y-16">
          {services.map((service, index) => (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-20`}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 w-full md:w-auto">
                  <div
                    className={`w-20 h-20 ${
                      service.highlight ? "bg-primary" : "bg-primary/10"
                    } rounded-2xl flex items-center justify-center mx-auto md:mx-0`}
                  >
                    <service.icon
                      className={`w-10 h-10 ${
                        service.highlight ? "text-white" : "text-primary"
                      }`}
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                    <h3 className="text-xl md:text-2xl font-bold">
                      {service.title}
                    </h3>
                    {service.highlight && (
                      <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded">
                        NEU
                      </span>
                    )}
                  </div>
                  <p className="text-primary font-medium mb-4 text-center md:text-left">
                    {service.subtitle}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.details}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {service.facts.map((fact) => (
                      <span
                        key={fact}
                        className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm"
                      >
                        {fact}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* CTA Section */}
      <section className="bg-primary text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Interesse geweckt?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Solltest du Interesse haben, in unserem Verein mitzumachen, oder
            hast auch nur Interesse an einem Kurs im Rettungsschwimmen – melde
            dich einfach!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-3 rounded-full hover:bg-blue-50 transition-colors"
            >
              <MailIcon className="w-5 h-5" />
              Jetzt Mitglied werden
            </a>
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Anfrage schicken
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="bg-muted py-12 md:py-16 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Kontakt
          </h2>
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4">
                  Wasserrettung Mayrhofen / Zillertal
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Adresse</p>
                      <p className="text-muted-foreground">
                        Kreuzlau 390b
                        <br />
                        6290 Mayrhofen
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MailIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">E-Mail</p>
                      <a
                        href="mailto:florian.narr@wasserrettung-zillertal.at"
                        className="text-primary hover:underline"
                      >
                        florian.narr@wasserrettung-zillertal.at
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Nasse Grüße!</h3>
                <p className="text-muted-foreground mb-4">
                  Bei Anfragen bitte per Mail oder direkt an die jeweiligen
                  Kontaktpersonen. Wir werden uns umgehend bei dir melden.
                </p>
                <p className="text-muted-foreground">
                  Die Einsatzstelle Zillertal.
                </p>
              </div>
            </div>

            {/* Ansprechpartner */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-lg mb-6">Ansprechpartner</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-primary/5 rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Allgemeine Anfragen / Schriftführer
                  </p>
                  <p className="font-medium">Florian Narr</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436769710112"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 676 9710112
                    </a>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <MailIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="mailto:florian.narr@wasserrettung.at"
                      className="text-sm text-primary hover:underline"
                    >
                      florian.narr@wasserrettung.at
                    </a>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Obmann
                  </p>
                  <p className="font-medium">Bernhard Fankhauser</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436643578756"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 664 3578756
                    </a>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Obmann Stellvertreter
                  </p>
                  <p className="font-medium">Roland Bernardi</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436767765931"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 676 7765931
                    </a>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Kassier
                  </p>
                  <p className="font-medium">Alexander Wechselberger</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436649104346"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 664 9104346
                    </a>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Wildwasser-Referent
                  </p>
                  <p className="font-medium">Florian Narr</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436769710112"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 676 9710112
                    </a>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-4">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Tauch-Referent
                  </p>
                  <p className="font-medium">Christian Sandhofer</p>
                  <div className="flex items-center gap-2 mt-1">
                    <PhoneIcon className="w-4 h-4 text-muted-foreground" />
                    <a
                      href="tel:+436767422105"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      +43 676 7422105
                    </a>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-4 sm:col-span-2">
                  <p className="text-sm text-primary font-semibold mb-1">
                    Wildwasser Jugendgruppe
                  </p>
                  <p className="font-medium">
                    Roland Bernardi &amp; Uschi Langesee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-accent text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <AlertIcon className="w-6 h-6" />
              <span className="font-bold text-lg">Im Notfall:</span>
            </div>
            <a
              href="tel:144"
              className="inline-flex items-center gap-2 bg-white text-accent font-bold text-2xl px-8 py-3 rounded-full hover:bg-red-50 transition-colors"
            >
              <PhoneIcon className="w-6 h-6" />
              144
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Wasserrettung Mayrhofen /
            Zillertal. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>
    </div>
  );
}
