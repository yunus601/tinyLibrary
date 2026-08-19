export default function ContactPage() {
  return (
    <section className="w-full mx-auto max-w-auto flex flex-col justify-center items-center gap-4 px-6 py-8 md:border-b border-[#DDDDDD] md:border-0 md:pb-8">
      <div className="space-y-2 w-1/2">
        <p className="font-normal text[20px] uppercase">Ways to reach us</p>
        <h2 className="font-bold text-[56px]">Contact</h2>
        <ul className="font-normal text-[28px] list-disc">
          <li> Book suggestions: Tell us what we should add to the shelf.</li>
          <li>Corrections: Spotted an error? Let us know so we can fix it.</li>
          <li>
            Careers: Interested in joining Tiny Library? Send a short note and
            we&apos;ll get back to you.
          </li>
        </ul>
        <p className="font-normal text-[28px]">
          Email: hello@tinylibrary.example
        </p>
        <p className="font-normal text-[28px]">
          We&apos;re a small team, so we don&apos;t list a phone number—email is best.
        </p>
      </div>
    </section>
  );
}
