import type { Metadata } from "next";
import {
  ClipboardCheck,
  Coins,
  CreditCard,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";

// Linked from the QR code printed in the shop, so this URL must never change.

export const metadata: Metadata = {
  title: "Pravidla půjčovny | Ski Blažek",
  description: "Pravidla půjčovny Ski Blažek",
};

const KEY_FACTS = [
  {
    icon: CreditCard,
    title: "Platba předem",
    text: "Půjčovné se platí předem.",
  },
  {
    icon: Coins,
    title: "Záloha 200 Kč",
    text: "Vratná, pokud vše vrátíte v pořádku.",
  },
  {
    icon: Sparkles,
    title: "Čisté a suché",
    text: "Boty zapnuté, lyže a hole bez obalu.",
  },
  {
    icon: ClipboardCheck,
    title: "Zkontrolujte",
    text: "Problém nám hlaste hned při převzetí.",
  },
];

const DETAILS = [
  {
    icon: ClipboardCheck,
    text: "Vypůjčené věci si pečlivě zkontrolujte a na případný problém nás prosím upozorněte.",
  },
  {
    icon: ShieldAlert,
    text: "Zákazník plně odpovídá za škody způsobené nesprávným užíváním (jízda po kamenech a další poškození).",
  },
  {
    icon: Wrench,
    text: "Poškození skluznic nad standardní míru se hradí dle aktuálního ceníku servisu. Ztrátu či fatální poškození věci hradí klient v plné výši.",
  },
  {
    icon: Coins,
    text: "Nebudou-li splněny podmínky pro vrácení vypůjčených věcí (boty zapnuté a vysušené, lyže a hole bez obalu, obaly složené, brýle v obalu, vše očištěné), vratná záloha propadá v plné výši.",
  },
  {
    icon: UserCheck,
    text: "O míře poškození půjčené věci rozhoduje majitel půjčovny M. Blažek.",
  },
];

const RentalRules = () => {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <p className="mb-2 text-sm font-medium text-zinc-500">Ski Blažek</p>
      <h1 className="text-3xl font-semibold tracking-tight">
        Pravidla půjčovny
      </h1>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {KEY_FACTS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl bg-zinc-900 p-4 text-white">
            <Icon className="mb-3 size-7" aria-hidden />
            <p className="font-semibold">{title}</p>
            <p className="mt-1 text-sm text-zinc-300">{text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 mb-4 text-sm font-semibold text-zinc-500">
        Podrobně
      </h2>
      <ul className="flex flex-col gap-4 text-sm leading-6 text-zinc-700">
        {DETAILS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-zinc-400" aria-hidden />
            {text}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default RentalRules;
