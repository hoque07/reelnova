import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const faqs = [
  {
    question: "Is ReelNova a real streaming site?",
    answer: "No. ReelNova is a legal frontend demo project. It does not stream, host, embed, or distribute copyrighted content."
  },
  {
    question: "Can I add real trailers?",
    answer: "Yes, but only add trailers or videos that you own, created yourself, or have legal permission to use."
  },
  {
    question: "Can I deploy this on GitHub Pages?",
    answer: "Yes. The project includes a GitHub Actions workflow and uses HashRouter, which works well on GitHub Pages."
  },
  {
    question: "How can I update movie data?",
    answer: "Edit the local dataset inside src/data/media.ts. Add new objects with title, type, year, rating, poster, backdrop, genres, and description."
  },
  {
    question: "Is this mobile responsive?",
    answer: "Yes. The layout is mobile-first and works on desktop, tablet, and phone screens."
  }
];

export default function FAQ() {
  return (
    <Layout>
      <PageHeader
        eyebrow="FAQ"
        title="Project questions"
        description="Important answers about the purpose, legal use, deployment, and customization of this project."
      />

      <section className="mx-auto max-w-4xl px-4 pb-20 md:px-6">
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl">
              <h2 className="text-xl font-bold">{faq.question}</h2>
              <p className="mt-3 text-sm leading-7 text-white/62">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
