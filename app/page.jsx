"use client";

import { useState } from "react";
import { siteContent } from "./content";

function SectionHeader({ id, title, heading, description }) {
  return (
    <div id={id} className="max-w-3xl">
      <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
        {title}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-zinc-300">{description}</p>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const { brand, hero, services, cases, about, process, contact } = siteContent;
  const [form, setForm] = useState({
    name: "",
    contact: "",
    demand: ""
  });
  const [showSuccess, setShowSuccess] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    const hasValidValues = form.name.trim() && form.contact.trim() && form.demand.trim();
    if (!hasValidValues) return;

    setShowSuccess(true);
    setForm({
      name: "",
      contact: "",
      demand: ""
    });

    window.setTimeout(() => {
      setShowSuccess(false);
    }, 2200);
  }

  return (
    <main className="bg-site text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-white uppercase">
              {brand.name}
            </p>
            <p className="mt-2 text-xs tracking-[0.08em] text-zinc-400 uppercase">
              {brand.subtitle}
            </p>
          </div>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-accent hover:text-accent"
          >
            {hero.primaryCta}
          </a>
        </header>

        <section className="grid min-h-[82vh] items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="animate-fadeUp">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs tracking-[0.18em] text-zinc-300 uppercase">
              {hero.badge}
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              {hero.description}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-accentStrong"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-accent hover:text-accent"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <aside className="animate-fadeUp rounded-3xl border border-white/10 bg-gradient-to-b from-white/8 to-transparent p-5">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6 backdrop-blur">
              <p className="text-sm text-zinc-400">交付侧重点</p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                简洁设计 + 稳定开发 + 可持续迭代
              </h3>
              <div className="mt-8 space-y-3">
                {hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-xs tracking-[0.1em] text-zinc-400 uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-base font-medium text-zinc-100">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="space-y-9 py-14" aria-labelledby="services">
          <SectionHeader
            id="services"
            title={services.title}
            heading={services.heading}
            description={services.description}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-0.5 hover:border-white/20"
              >
                <div className="h-10 w-10 rounded-xl border border-accent/50 bg-accent/10" />
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{item.description}</p>
                <p className="mt-5 text-sm font-medium text-zinc-200">{item.fit}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-9 py-14" aria-labelledby="cases">
          <SectionHeader
            id="cases"
            title={cases.title}
            heading={cases.heading}
            description={cases.description}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cases.items.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/55"
              >
                <div className="aspect-[16/10] bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(39,39,42,0.25),rgba(10,10,10,0.82))]" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 py-14 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="about">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
            <SectionHeader id="about" title={about.title} heading={about.heading} />
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300">{about.description}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950/60 p-7">
            <SectionHeader id="process" title={process.title} heading={process.heading} />
            <ol className="mt-6 space-y-4">
              {process.steps.map((step, index) => (
                <li
                  key={step.name}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-white">{step.name}</p>
                    <p className="mt-1 text-sm leading-7 text-zinc-300">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="grid gap-8 py-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeader
              title={contact.title}
              heading={contact.heading}
              description={contact.description}
            />
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7"
            noValidate
          >
            <label className="block">
              <span className="text-sm text-zinc-300">{contact.fields.name}</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className="mt-2 w-full rounded-2xl border border-white/15 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none transition focus:border-accent"
                placeholder={contact.placeholders.name}
              />
            </label>
            <label className="mt-4 block">
              <span className="text-sm text-zinc-300">{contact.fields.contact}</span>
              <input
                name="contact"
                value={form.contact}
                onChange={onChange}
                required
                className="mt-2 w-full rounded-2xl border border-white/15 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none transition focus:border-accent"
                placeholder={contact.placeholders.contact}
              />
            </label>
            <label className="mt-4 block">
              <span className="text-sm text-zinc-300">{contact.fields.demand}</span>
              <textarea
                name="demand"
                value={form.demand}
                onChange={onChange}
                required
                rows={5}
                className="mt-2 w-full rounded-2xl border border-white/15 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none transition focus:border-accent"
                placeholder={contact.placeholders.demand}
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-accentStrong"
            >
              {contact.submitText}
            </button>
          </form>
        </section>

        <footer className="border-t border-white/10 pt-7 text-sm text-zinc-400">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>{brand.name}</p>
            <p>{brand.footerNote}</p>
            <p>{brand.email}</p>
          </div>
          <p className="mt-5 text-xs text-zinc-500">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
        </footer>
      </div>

      {showSuccess ? (
        <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-6">
          <div className="rounded-full border border-accent/40 bg-accent/20 px-5 py-2.5 text-sm text-zinc-100 backdrop-blur">
            {contact.successText}
          </div>
        </div>
      ) : null}
    </main>
  );
}
