"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { type AddOnId, addOns, adoptionPrice, formatPrice } from "./order";
import {
  BaseItem, Confirmation, Contact, Note, Option, Options, Panel, Primary, Review,
  ReviewForm, ReviewItems, Secondary, Total,
} from "./AdoptionPanel.styles";

export function AdoptionPanel({ characterName }: { characterName: string }) {
  const [selection, setSelection] = useState<AddOnId[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const selectedAddOns = addOns.filter(({ id }) => selection.includes(id));
  const estimate = selectedAddOns.reduce((total, item) => total + item.price, adoptionPrice);

  useEffect(() => {
    if (confirmed) confirmation.current?.focus();
  }, [confirmed]);

  function toggle(id: AddOnId, checked: boolean) {
    setSelection((current) => checked ? [...current, id] : current.filter((item) => item !== id));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setConfirmed(true);
  }

  return (
    <Panel>
      <header>
        <h2>Monte seu pedido</h2>
        <p>A adoção inclui a arte base. Você pode adicionar itens.</p>
      </header>

      <BaseItem>
        <div><strong>Adoção do personagem</strong><small>ARTE BASE INCLUÍDA</small></div>
        <span>{formatPrice(adoptionPrice)}</span>
      </BaseItem>

      <Options>
        <legend>ITENS OPCIONAIS</legend>
        {addOns.map(({ id, name, description, price }) => (
          <Option key={id}>
            <input type="checkbox" checked={selection.includes(id)}
              aria-label={name} aria-describedby={`item-${id}`}
              onChange={(event) => toggle(id, event.target.checked)} />
            <span><strong>{name}</strong><small id={`item-${id}`}>{description}</small></span>
            <span className="price">+ {formatPrice(price)}</span>
          </Option>
        ))}
      </Options>

      <Total>Total estimado <output aria-live="polite">{formatPrice(estimate)}</output></Total>
      <Primary type="button" onClick={() => dialog.current?.showModal()}>Revisar pedido</Primary>
      <Note>O valor final é confirmado pelo artista.</Note>

      <Review ref={dialog} aria-labelledby="pedido-titulo" onClose={() => setConfirmed(false)}>
        {confirmed ? (
          <Confirmation>
            <p>PEDIDO DE DEMONSTRAÇÃO</p>
            <h2 id="pedido-titulo" ref={confirmation} tabIndex={-1}>Pedido preparado</h2>
            <p>Você concluiu a simulação do pedido de {characterName}.</p>
            <Primary as={Link} href="/">Voltar ao catálogo</Primary>
            <Secondary type="button" onClick={() => dialog.current?.close()}>Voltar à ficha</Secondary>
          </Confirmation>
        ) : (
          <ReviewForm onSubmit={submit}>
            <header><h2 id="pedido-titulo">Revise seu pedido</h2><p>{characterName}</p></header>
            <ReviewItems>
              <li><span>Adoção do personagem</span><span>{formatPrice(adoptionPrice)}</span></li>
              {selectedAddOns.map((item) => <li key={item.id}><span>{item.name}</span><span>{formatPrice(item.price)}</span></li>)}
            </ReviewItems>
            <Total>Total estimado <output>{formatPrice(estimate)}</output></Total>
            <Contact>
              <legend>Contato para retorno</legend>
              <label>Nome de exibição
                <input name="name" autoComplete="nickname" placeholder="Seu nome" maxLength={80} required />
              </label>
              <label>E-mail ou @ do Discord
                <input name="contact" autoComplete="off" placeholder="Como o artista pode falar com você" maxLength={180} required />
              </label>
            </Contact>
            <Primary type="submit">Enviar pedido</Primary>
            <Secondary type="button" onClick={() => dialog.current?.close()}>Editar itens</Secondary>
          </ReviewForm>
        )}
      </Review>
    </Panel>
  );
}
