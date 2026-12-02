import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { getLarBySlug, informado, lares, nomeDaUnidade, PENDENTE, type UnidadeDoLar } from "../data/lares";

export type Escolha = {
  trigger: HTMLButtonElement;
  larSlug?: string;
  preSelecionada?: UnidadeDoLar;
};

export type AbrirEscolha = (escolha: Escolha) => void;

export default function UnidadeDialog({ escolha, onClose, onConfirm }: {
  escolha: Escolha;
  onClose: () => void;
  onConfirm: (destino: UnidadeDoLar) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [destino, setDestino] = useState(escolha.preSelecionada);
  const larSelecionado = getLarBySlug(escolha.larSlug);
  const grupos = larSelecionado ? [larSelecionado] : lares;

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    (element.querySelector<HTMLInputElement>("input:checked") ?? element.querySelector("input"))?.focus();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (escolha.trigger.isConnected) escolha.trigger.focus({ preventScroll: true });
    };
  }, [escolha]);

  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const first = event.currentTarget.querySelector<HTMLButtonElement>(".dialog-close");
    const last = event.currentTarget.querySelector<HTMLButtonElement>(".btn-primary:enabled")
      ?? event.currentTarget.querySelector<HTMLInputElement>("input");
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && (document.activeElement === last ||
      (!destino && document.activeElement instanceof HTMLInputElement))) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <dialog ref={dialog} className="unit-dialog" role="dialog" aria-modal="true"
      aria-labelledby="escolha-titulo" onKeyDown={keepFocus}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}>
      <div className="dialog-heading">
        <h2 id="escolha-titulo">Escolha a unidade</h2>
        <button type="button" className="dialog-close" aria-label="Fechar" onClick={onClose}><X /></button>
      </div>
      <fieldset>
        <legend>Com qual unidade deseja falar?</legend>
        {grupos.map((lar) => (
          <div key={lar.slug} className="dialog-group"
            role="group" aria-labelledby={`dialog-lar-${lar.slug}`}>
            <h3 id={`dialog-lar-${lar.slug}`}>{lar.nome}</h3>
            {lar.unidades.map((unidade) => (
              <label key={unidade.id}>
                <input type="radio" name="destino" checked={destino?.unidade === unidade}
                  onChange={() => setDestino({ lar, unidade })} />
                <span>
                  {nomeDaUnidade(lar, unidade)}
                  {!informado(unidade.nome) && <small>Nome oficial — {PENDENTE}</small>}
                </span>
              </label>
            ))}
          </div>
        ))}
      </fieldset>
      <button type="button" className="btn btn-primary" disabled={!destino}
        onClick={() => destino && onConfirm(destino)}>Continuar no formulário</button>
    </dialog>
  );
}
