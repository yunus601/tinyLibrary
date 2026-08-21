"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Bug, Sprout } from "lucide-react";
import Form from "@/app/books/ui/Form";
import { motion, Variants } from "motion/react";

const contactReasons = [
  {
    icon: BookOpen,
    eyebrow: "Book suggestions",
    title: "Shape the shelf",
    description:
      "Found something we’re missing? Tell us what belongs here and why. Our curators read every note.",
  },
  {
    icon: Bug,
    eyebrow: "Corrections",
    title: "Spot an error?",
    description:
      "A wrong date, a misspelt title, or a broken link — we want to know so we can make it right.",
  },
  {
    icon: Sprout,
    eyebrow: "Careers",
    title: "Join the team",
    description:
      "We’re a small, curious group of readers. If that sounds like you, send a short note about what you’d bring.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-14 px-6 py-12 md:px-10 md:py-16">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
          Ways to reach us
        </p>
        <h1 className="max-w-md text-4xl font-bold leading-tight md:text-6xl">
          Let&apos;s talk books.
        </h1>
        <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
          We&apos;re a small team and we read everything that comes our way.
          Pick a reason below and we&apos;ll be in touch.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {contactReasons.map(({ icon: Icon, eyebrow, title, description }) => (
          <motion.div
            variants={cardVariants}
            key={title}
            className="min-h-64 bg-white shadow-md transition-shadow duration-300 hover:shadow-lg"
          >
            <CardHeader className="gap-3 pb-3">
              <Icon className="size-5 text-orange-300" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-400">
                {eyebrow}
              </p>
              <CardTitle className="font-[family-name:var(--font-lato)] text-2xl">
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm leading-6 text-muted-foreground">
                {description}
              </CardDescription>
            </CardContent>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-10 border-t border-[#ded7ca] pt-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            Write to us
          </p>
          <h2 className="max-w-sm  text-3xl font-bold leading-tight md:text-5xl">
            One inbox, three good reasons.
          </h2>
          <p className="max-w-md leading-7 text-muted-foreground">
            Email is the best way to reach us. Every message lands in a human
            inbox — not a ticket queue.
          </p>
          <a
            className="inline-flex border-b border-orange-400 pb-1 text-sm font-bold text-orange-400 transition-colors hover:text-orange-600"
            href="mailto:hello@tinylibrary.example"
          >
            hello@tinylibrary.example
          </a>
        </div>

        {/* <form
          className="space-y-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.14em] ">
              Name
              <Input className="bg-white" name="name" placeholder="Your name" />
            </label>
            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.14em] ">
              Email
              <Input
                className="bg-white"
                name="email"
                type="email"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="block space-y-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Reason
            <Input
              className="bg-white"
              name="reason"
              placeholder="Book suggestion"
            />
          </label>
          <label className="block space-y-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Message
            <Textarea
              className="min-h-36 resize-y bg-white"
              name="message"
              placeholder="Tell us what to add and why it belongs on the shelf…"
            />
          </label>
          <Button className="h-10 rounded-md px-5" type="submit">
            Send message
          </Button>
        </form> */}

        <Form />
      </div>
    </section>
  );
}
