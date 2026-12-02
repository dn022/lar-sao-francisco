import { useEffect, useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { destinoDoFormulario } from "../contato";
import { nomeDaUnidade } from "../data/lares";
import type { AbrirEscolha } from "./UnidadeDialog";

export default function ContactForm({ abrirEscolha }: { abrirEscolha: AbrirEscolha }) {
  const [params] = useSearchParams();
  const destino = destinoDoFormulario(params);
  const nomeUnidade = destino && nomeDaUnidade(destino.lar, destino.unidade);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => setSent(false), 4000);
    return () => window.clearTimeout(timer);
  }, [sent]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!destino) return;
    const data = new FormData(event.currentTarget);
    const body = [
      `Lar: ${destino.lar.nome}`, `Unidade: ${nomeUnidade}`, `Nome: ${data.get("nome")}`,
      `Telefone: ${data.get("telefone")}`, `E-mail: ${data.get("email")}`, "", data.get("mensagem"),
    ].join("\n");
    window.location.href = "mailto:contato@larsaofranciscodeassis.com.br?subject=Contato%20pelo%20site&body=" + encodeURIComponent(body);
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: "var(--cream)", borderRadius: 20, padding: "2rem", color: "var(--ink)" }}>
      <div className="field unit-field">
        <label htmlFor="unidade">Unidade</label>
        <textarea id="unidade" name="unidade" rows={2} readOnly
          value={destino ? `${destino.lar.nome} — ${nomeUnidade}` : ""} placeholder="Escolha a unidade" />
        <button className="unit-back" type="button" aria-haspopup="dialog" onClick={(event) => abrirEscolha({ trigger: event.currentTarget, preSelecionada: destino })}>
          {destino ? "Alterar unidade" : "Escolher unidade"}
        </button>
      </div>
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
      {destino ? <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
        Enviar mensagem <ChevronRight size={16} />
      </button> : (
        <button type="button" aria-haspopup="dialog" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}
          onClick={(event) => abrirEscolha({ trigger: event.currentTarget })}>
          Escolha a unidade para continuar <ChevronRight size={16} />
        </button>
      )}
      {sent && (
        <p role="status" style={{ fontSize: "0.95rem", color: "var(--forest)", marginTop: "0.8rem", textAlign: "center" }}>
          Abrindo seu aplicativo de e-mail para concluir o envio…
        </p>
      )}
    </form>
  );
}
