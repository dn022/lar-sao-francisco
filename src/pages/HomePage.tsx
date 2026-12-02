import React, { useState } from "react";
import {
  Phone, MapPin, Mail, Heart, Stethoscope, Users, Sparkles,
  Church, Car, Camera, Waves, Music, Sun, UtensilsCrossed,
  Bed, DoorOpen, Building2, Trees, ChevronRight, Clock, LucideIcon,
} from "lucide-react";

import { informado, unidades } from "../data/unidades";
import UnidadesSection from "../components/UnidadesSection";
import { Link } from "react-router-dom";

type ServiceGroup = { title: string; icon: LucideIcon; items: string[] };
type StructureItem = { icon: LucideIcon; label: string };
type Activity = { icon: LucideIcon; label: string };

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: "Saúde & cuidados",
    icon: Stethoscope,
    items: [
      "Atendimento médico",
      "Enfermagem 24 horas",
      "Nutricionista",
      "Fisioterapia",
      "Fonoaudiologia",
      "Terapia ocupacional",
      "Gerontologia",
      "Podologia",
      "Massoterapia",
      "Psicóloga",
      "Cuidadores",
    ],
  },
  {
    title: "Corpo & bem-estar",
    icon: Sparkles,
    items: ["Educadora física", "Socioterapeuta", "Manicure e pedicure", "Cabeleireira"],
  },
  {
    title: "Conforto & rotina",
    icon: Car,
    items: [
      "Lavanderia",
      "Motorista particular",
      "Passeios externos",
      "Internet Wi-Fi",
      "TV a cabo",
      "Monitoramento por câmeras",
    ],
  },
  {
    title: "Convivência & celebrações",
    icon: Church,
    items: [
      "Casa decorada em datas comemorativas",
      "Bailes e confraternizações com os residentes",
      "Ceia de Natal e festas de fim de ano",
    ],
  },
];

const STRUCTURE: StructureItem[] = [
  { icon: Bed, label: "Suítes individuais personalizadas" },
  { icon: Bed, label: "Suítes duplas" },
  { icon: DoorOpen, label: "Apartamentos individuais, com banheiro coletivo" },
  { icon: Users, label: "3 salas de estar" },
  { icon: UtensilsCrossed, label: "3 refeitórios e cozinha industrial" },
  { icon: Church, label: "Capela do Perdão e da Reconciliação" },
  { icon: Stethoscope, label: "2 consultórios e 2 postos de enfermagem" },
  { icon: Building2, label: "Recepção, escritório e enfermaria" },
  { icon: Sparkles, label: "Sala de recreação" },
  { icon: Waves, label: "Lago São Francisco e Santa Clara" },
  { icon: Trees, label: "Jardins e estacionamento" },
];

const ACTIVITIES: Activity[] = [
  { icon: Users, label: "Tarde com as crianças" },
  { icon: Heart, label: "Tarde de socioterapia" },
  { icon: Sparkles, label: "Tarde do bingo" },
  { icon: Sun, label: "Tarde de exercícios" },
  { icon: Church, label: "Missa com os Frades" },
  { icon: Music, label: "Tarde de musicoterapia" },
  { icon: Camera, label: "Tarde de cinema" },
  { icon: Music, label: "Apresentações musicais" },
];

const PHOTOS = {
  fachada: "https://larsaofranciscodeassis.com.br/wp-content/uploads/2013/07/LAR-0181.jpg",
  lago: "https://larsaofranciscodeassis.com.br/wp-content/uploads/2013/07/LAR-022.jpg",
  quarto: "https://larsaofranciscodeassis.com.br/wp-content/uploads/2013/07/LAR-027.jpg",
};

function WaveDivider({ flip = false, color = "#F4EFE2" }: { flip?: boolean; color?: string }) {
  return (
    <div className="wave-divider" aria-hidden="true" style={{ transform: flip ? "scaleY(-1)" : "none" }}>
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
        <path
          d="M0,40 C200,90 350,0 600,30 C850,60 1000,10 1200,45 L1200,80 L0,80 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const [sent, setSent] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nome = String(data.get("nome") ?? "");
    const email = String(data.get("email") ?? "");
    const telefone = String(data.get("telefone") ?? "");
    const mensagem = String(data.get("mensagem") ?? "");
    const body = `Nome: ${nome}%0ATelefone: ${telefone}%0AE-mail: ${email}%0A%0A${mensagem}`;
    window.location.href = `mailto:contato@larsaofranciscodeassis.com.br?subject=Contato pelo site&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main>
      {/* ---------------- HERO ---------------- */}
      <section id="topo" style={{ maxWidth: 1180, margin: "0 auto", padding: "3.5rem 1.5rem 5rem", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "3rem", alignItems: "center" }} className="hero-grid">
        <div className="fade-up">
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>Casa de repouso · Santo Amaro da Imperatriz, SC</p>
          <h1 className="display" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", fontWeight: 500, color: "var(--forest)", lineHeight: 1.08, marginBottom: "1.3rem" }}>
            Cuidar é a nossa vocação, <em style={{ fontStyle: "italic", color: "var(--gold)" }}>há 30 anos</em>.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--ink-soft)", lineHeight: 1.7, maxWidth: 520, marginBottom: "2rem" }}>
            Cuidamos da saúde, da espiritualidade e da dignidade de cada residente,
            com gestão participativa e humanizada — para que o Lar São Francisco de
            Assis seja, todos os dias, um verdadeiro lar.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/#contato" className="btn btn-primary">Agende uma visita <ChevronRight size={16} /></Link>
            <Link to="/#estrutura" className="btn btn-ghost">Conheça a estrutura</Link>
          </div>

          <div style={{ display: "flex", gap: "2.2rem", marginTop: "2.8rem", flexWrap: "wrap" }}>
            {[["30", "anos de história"], [String(unidades.length), "unidades residenciais"], ["24h", "enfermagem"]].map(([n, l]) => (
              <div key={l}>
                <div className="display" style={{ fontSize: "1.8rem", color: "var(--forest)", fontWeight: 600 }}>{n}</div>
                <div style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative" }} className="fade-up">
          <div className="blob" style={{ aspectRatio: "4/5", boxShadow: "0 30px 60px rgba(38,56,44,0.22)" }}>
            <img src={PHOTOS.fachada} alt="Fachada do Lar São Francisco de Assis" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div className="seal" style={{ position: "absolute", bottom: -20, left: -20, boxShadow: "0 10px 24px rgba(38,56,44,0.18)" }}>
            <span className="display" style={{ fontSize: "1.4rem", fontWeight: 600 }}>1996</span>
            <span style={{ fontSize: "0.6rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>fundação</span>
          </div>
        </div>
      </section>

      <WaveDivider color="#F4EFE2" />

      {/* ---------------- SOBRE ---------------- */}
      <section id="sobre" style={{ background: "var(--sand)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: "3.5rem", alignItems: "center" }} className="sobre-grid">
          <div className="blob" style={{ aspectRatio: "1/1" }}>
            <img src={PHOTOS.lago} alt="Lago São Francisco e Santa Clara, no jardim do Lar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.8rem" }}>Nossa história</p>
            <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--forest)", fontWeight: 500, marginBottom: "1.3rem" }}>
              Um sonho nascido no seminário, construído para durar gerações.
            </h2>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.8, marginBottom: "1.1rem" }}>
              A ideia de criar um lar para idosos nasceu ainda no Seminário Frei
              Galvão, em Guaratinguetá (SP), onde nosso fundador desenvolveu um
              carinho especial pelos mais velhos e o desejo de oferecer a eles uma
              casa de repouso digna. Esse sonho se concretizou em maio de 1996,
              a cerca de 28 km de Florianópolis, num terreno aprazível e de fácil
              acesso.
            </p>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.8, marginBottom: "1.8rem" }}>
              Desde então, seguimos inovando e adotando práticas modernas de
              gestão, sempre orientados por um mesmo princípio: cada residente
              deve sentir, aqui, o respeito, o carinho fraternal e a segurança de
              estar em sua própria casa.
            </p>
            <div style={{ borderLeft: "3px solid var(--gold)", paddingLeft: "1.2rem" }}>
              <p className="display" style={{ fontStyle: "italic", color: "var(--forest)", fontSize: "1.15rem", lineHeight: 1.5 }}>
                "Promover qualidade de vida, saúde, espiritualidade, dignidade e
                respeito ao idoso — com excelência no atendimento."
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginTop: "0.5rem" }}>— Missão do Lar São Francisco de Assis</p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider flip color="#FBF9F3" />

      {/* ---------------- SERVIÇOS ---------------- */}
      <section id="servicos" style={{ padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3.2rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.8rem" }}>O que oferecemos</p>
            <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--forest)", fontWeight: 500 }}>
              Cuidado completo, em cada detalhe da rotina
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.4rem" }}>
            {SERVICE_GROUPS.map((g) => (
              <div key={g.title} className="card" style={{ padding: "1.8rem" }}>
                <div className="icon-badge" style={{ marginBottom: "1rem" }}>
                  <g.icon size={20} />
                </div>
                <h3 className="display" style={{ fontSize: "1.15rem", color: "var(--forest)", fontWeight: 600, marginBottom: "0.9rem" }}>{g.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                  {g.items.map((it) => (
                    <li key={it} style={{ display: "flex", gap: "0.55rem", fontSize: "0.92rem", color: "var(--ink-soft)", lineHeight: 1.4 }}>
                      <span style={{ color: "var(--gold)", marginTop: "0.15rem" }}>•</span>{it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider color="#F4EFE2" />

      {/* ---------------- ESTRUTURA ---------------- */}
      <section id="estrutura" style={{ background: "var(--sand)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.8rem" }}>Nossa estrutura</p>
            <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--forest)", fontWeight: 500 }}>
              3.000 m² pensados para o bem-estar
            </h2>
          </div>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
            {unidades.map((u, index) => (
              <div key={u.slug} style={{ background: "var(--cream)", border: "1px solid rgba(38,56,44,0.1)", borderRadius: 14, padding: "1rem 1.5rem", minWidth: 220 }}>
                <p style={{ fontSize: "0.7rem", color: "var(--gold)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.3rem" }}>{index === 0 ? "Unidade principal" : `Unidade ${index + 1}`}</p>
                <p className="display" style={{ color: "var(--forest)", fontWeight: 600, fontSize: "1.05rem" }}>{informado(u.nomeCurto) ? u.nomeCurto : u.nome}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="estrutura-grid">
            <div className="blob" style={{ aspectRatio: "4/5" }}>
              <img src={PHOTOS.quarto} alt="Quarto duplo do Lar São Francisco de Assis" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.1rem" }}>
              {STRUCTURE.map((s) => (
                <li key={s.label} style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start" }}>
                  <div className="icon-badge" style={{ width: 34, height: 34, borderRadius: 9 }}>
                    <s.icon size={16} />
                  </div>
                  <span style={{ fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.4, paddingTop: "0.35rem" }}>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WaveDivider flip color="#FBF9F3" />

      {/* ---------------- ATIVIDADES ---------------- */}
      <section id="atividades" style={{ padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.8rem" }}>Vida em comunidade</p>
            <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--forest)", fontWeight: 500 }}>
              A rotina é recheada de bons momentos
            </h2>
            <p style={{ color: "var(--ink-soft)", marginTop: "0.8rem", lineHeight: 1.7 }}>
              Entre terapias, celebrações e visitas, cada semana tem espaço para
              alegria, fé e convívio.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.2rem" }}>
            {ACTIVITIES.map((a) => (
              <div key={a.label} className="card" style={{ padding: "1.5rem", textAlign: "center" }}>
                <div className="icon-badge" style={{ margin: "0 auto 1rem" }}>
                  <a.icon size={20} />
                </div>
                <p style={{ fontSize: "0.92rem", fontWeight: 500, color: "var(--forest)" }}>{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <UnidadesSection />

      <WaveDivider color="var(--forest)" />

      {/* ---------------- CONTATO ---------------- */}
      <section id="contato" style={{ background: "var(--forest)", color: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: "3rem" }} className="contato-grid">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold-light)", marginBottom: "0.8rem" }}>Fale conosco</p>
            <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", fontWeight: 500, marginBottom: "1.5rem" }}>
              Venha conhecer o Lar de perto
            </h2>
            <p style={{ color: "rgba(251,249,243,0.75)", lineHeight: 1.7, marginBottom: "2rem" }}>
              Estamos à disposição para tirar dúvidas, agendar uma visita ou
              conversar sobre o cuidado ideal para quem você ama.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <a href="tel:+554832456011" style={{ display: "flex", gap: "0.8rem", color: "var(--cream)", textDecoration: "none" }}>
                <Phone size={20} color="var(--gold-light)" />
                <span>(48) 3245-6011 <span style={{ opacity: 0.6 }}>/</span> (48) 3245-1587</span>
              </a>
              <div style={{ display: "flex", gap: "0.8rem" }}>
                <MapPin size={20} color="var(--gold-light)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ lineHeight: 1.5 }}>
                  Rua Procópio Lohn, fundos, 1.711 — Varginha,<br />
                  Santo Amaro da Imperatriz — SC — CEP 88140-000
                </span>
              </div>
              <a href="mailto:contato@larsaofranciscodeassis.com.br" style={{ display: "flex", gap: "0.8rem", color: "var(--cream)", textDecoration: "none" }}>
                <Mail size={20} color="var(--gold-light)" />
                <span>contato@larsaofranciscodeassis.com.br</span>
              </a>
              <div style={{ display: "flex", gap: "0.8rem" }}>
                <Clock size={20} color="var(--gold-light)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Visitas com agendamento prévio, todos os dias</span>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+Proc%C3%B3pio+Lohn+1711+Varginha+Santo+Amaro+da+Imperatriz+SC"
              target="_blank" rel="noopener noreferrer"
              className="btn"
              style={{ background: "var(--gold)", color: "var(--forest)", marginTop: "2rem" }}
            >
              Como chegar <ChevronRight size={16} />
            </a>
          </div>

          <form onSubmit={handleSubmit} style={{ background: "var(--cream)", borderRadius: 20, padding: "2rem", color: "var(--ink)" }}>
            <div className="field" style={{ marginBottom: "1rem" }}>
              <label htmlFor="nome">Seu nome</label>
              <input id="nome" name="nome" type="text" required placeholder="Como podemos te chamar?" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }} className="form-row">
              <div className="field">
                <label htmlFor="email">Seu e-mail</label>
                <input id="email" name="email" type="email" required placeholder="voce@email.com" />
              </div>
              <div className="field">
                <label htmlFor="telefone">Seu telefone</label>
                <input id="telefone" name="telefone" type="tel" required placeholder="(48) 9 0000-0000" />
              </div>
            </div>
            <div className="field" style={{ marginBottom: "1.4rem" }}>
              <label htmlFor="mensagem">Sua mensagem</label>
              <textarea id="mensagem" name="mensagem" rows={4} required placeholder="Conte um pouco sobre o que você precisa" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Enviar mensagem <ChevronRight size={16} />
            </button>
            {sent && (
              <p style={{ fontSize: "0.85rem", color: "var(--sage)", marginTop: "0.8rem", textAlign: "center" }}>
                Abrindo seu aplicativo de e-mail para concluir o envio…
              </p>
            )}
          </form>
        </div>
      </section>

    </main>
  );
}
