'use client';

import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { cheeseCategories, cureStyles } from '../content/counter';
import { counterFilters } from '../content/labels';

type Entry = { id: string; kind: keyof typeof cheeseCategories | keyof typeof cureStyles; available: boolean; vegetarian?: boolean; view: ReactNode };
const all = '';

function CategoryFilter({ legend, name, choices, selected, onChange }: {
  legend: string; name: string; choices: Record<string, string>; selected: string; onChange: (value: string) => void;
}) {
  return <fieldset>
    <legend className="eyebrow mb-1.5">{legend}</legend>
    <div className="flex flex-wrap gap-1.5">
      {[[all, counterFilters.all], ...Object.entries(choices)].map(([value, label]) => (
        <label className="filter-pill" key={value}>
          <input className="sr-only" type="radio" name={name} checked={selected === value} onChange={() => onChange(value)}/>{label}
        </label>
      ))}
    </div>
  </fieldset>;
}

export function CounterFilter({ cheeseEntries, meatEntries, cheeseHeading, meatHeading, divider }: {
  cheeseEntries: Entry[]; meatEntries: Entry[]; cheeseHeading: ReactNode; meatHeading: ReactNode; divider: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [cheese, setCheese] = useState(all);
  const [meat, setMeat] = useState(all);
  const [vegetarian, setVegetarian] = useState(false);
  const [inCounter, setInCounter] = useState(false);
  useEffect(() => setReady(true), []);

  const cheeses = cheeseEntries.filter(item => (!cheese || item.kind === cheese) && (!vegetarian || item.vegetarian) && (!inCounter || item.available));
  const meats = meatEntries.filter(item => (!meat || item.kind === meat) && (!inCounter || item.available));
  const result = cheeses.length + meats.length;

  return <>
    <div className="wax-paper bg-bg">
      {ready && <div className="wrap pt-8">
        <form className="counter-filters filter-tray grid gap-4 px-5 py-5 md:grid-cols-[1.3fr_1fr_auto]" aria-label={counterFilters.title} onSubmit={event => event.preventDefault()}>
          <CategoryFilter legend={counterFilters.cheese} name="cheese-category" choices={cheeseCategories} selected={cheese} onChange={setCheese}/>
          <CategoryFilter legend={counterFilters.meat} name="meat-style" choices={cureStyles} selected={meat} onChange={setMeat}/>
          <div className="flex flex-wrap content-center items-center gap-x-4 gap-y-2 border-t border-line pt-3 text-sm md:flex-col md:items-start md:border-t-0 md:border-l md:pt-0 md:pl-5">
            <label className="inline-flex items-center gap-2 font-medium"><input className="size-4 accent-accent" type="checkbox" checked={vegetarian} onChange={event => setVegetarian(event.target.checked)}/> {counterFilters.vegetarian}</label>
            <label className="inline-flex items-center gap-2 font-medium"><input className="size-4 accent-accent" type="checkbox" checked={inCounter} onChange={event => setInCounter(event.target.checked)}/> {counterFilters.inCounter}</label>
          </div>
          <output className="border-t border-dashed border-line pt-2.5 font-mono text-xs text-muted md:col-span-3" aria-live="polite">{result} of {cheeseEntries.length + meatEntries.length} {counterFilters.count}</output>
        </form>
      </div>}
      <section id="cheeses" className="wrap py-9 [--ticket-notch-bg:var(--bg)] md:py-13">
        {cheeseHeading}
        {cheeses.length ? <div className="mt-9 grid gap-x-6 gap-y-13 sm:grid-cols-2 lg:grid-cols-3">{cheeses.map(item => <Fragment key={item.id}>{item.view}</Fragment>)}</div> : <p className="mt-4 text-muted">{counterFilters.emptyCheeses}</p>}
      </section>
    </div>
    {divider}
    <section id="cured-meats" className="deli-tile bg-surface py-10 pb-15 md:py-14 md:pb-18">
      <div className="wrap">
        {meatHeading}
        <div className="ledger-sheet mt-6">
          {meats.length ? meats.map(item => <Fragment key={item.id}>{item.view}</Fragment>) : <p className="py-4 text-muted">{counterFilters.emptyMeats}</p>}
        </div>
      </div>
    </section>
  </>;
}
