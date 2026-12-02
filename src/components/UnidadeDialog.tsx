import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { unidades, type Unidade } from "../data/unidades";

export type Escolha = {
  trigger: HTMLButtonElement;
  slug?: string;
  whatsapp?: boolean;
};

export type AbrirEscolha = (escolha: Escolha) => void;

export default function UnidadeDialog({ escolha, onClose, onConfirm }: {
  escolha: Escolha;
  onClose: () => void;
  onConfirm: (unidade: Unidade) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slug, setSlug] = useState(escolha.slug ?? "");
  const unidade = unidades.find((item) => item.slug === slug);
  const numero = unidade?.whatsapp.replace(/\D/g, "");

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
      (!unidade && document.activeElement instanceof HTMLInputElement))) {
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
        {unidades.map((item) => (
          <label key={item.slug}>
            <input type="radio" name="destino" checked={slug === item.slug} onChange={() => setSlug(item.slug)} />
            {item.nome}
          </label>
        ))}
      </fieldset>
      {escolha.whatsapp && unidade && (numero ? (
        <a className="btn btn-ghost" href={`https://wa.me/${numero}?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre " + unidade.nome + ".")}`}>
          Abrir WhatsApp
        </a>
      ) : <p role="status">O WhatsApp desta unidade ainda não está disponível. Você pode usar o formulário.</p>)}
      <button type="button" className="btn btn-primary" disabled={!unidade}
        onClick={() => unidade && onConfirm(unidade)}>Continuar no formulário</button>
    </dialog>
  );
}
