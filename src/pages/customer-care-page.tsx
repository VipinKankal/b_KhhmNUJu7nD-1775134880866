import { Link } from "react-router-dom"
import { Header } from "components/header"
import { Footer } from "components/footer"

const supportTopics = [
  {
    title: "Shipping & delivery",
    description: "Orders usually dispatch within 24 hours, with tracking shared as soon as the parcel is packed.",
  },
  {
    title: "Returns & exchanges",
    description: "Eligible items can be returned within 14 days. Keep tags attached and packaging intact for smoother processing.",
  },
  {
    title: "Payments & checkout",
    description: "Cards, UPI-ready flows, and secure checkout states are supported with clear order confirmation after payment.",
  },
]

const faqs = [
  {
    question: "How long does shipping take?",
    answer: "Most domestic orders arrive in 3 to 5 business days after dispatch, depending on the destination city.",
  },
  {
    question: "Can I update my address after placing an order?",
    answer: "If the order has not shipped yet, support can usually help update the delivery details.",
  },
  {
    question: "Where can I track my return?",
    answer: "Signed-in customers can review return activity from the account returns section once a request has been created.",
  },
]

export function CustomerCarePage() {
  return (
    <div className="min-h-screen bg-[#fbf8f3]">
      <Header />
      <main className="px-4 py-8 md:px-8 md:py-12 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <section className="border border-black/8 bg-white px-6 py-8 md:px-10 md:py-12">
            <p className="text-[10px] tracking-[0.2em] text-neutral-500">CUSTOMER CARE</p>
            <h1 className="mt-2 font-serif text-[2.2rem] tracking-[-0.03em] text-neutral-900 md:text-[3rem]">
              Help that feels easy to navigate.
            </h1>
            <p className="mt-4 max-w-2xl text-[14px] leading-7 text-neutral-600">
              Find shipping details, returns guidance, and payment answers without digging through checkout screens.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/search"
                className="border border-neutral-900 bg-neutral-900 px-5 py-3 text-center text-[10px] tracking-[0.18em] text-white transition-colors hover:bg-neutral-800"
              >
                SEARCH THE STORE
              </Link>
              <Link
                to="/account/returns"
                className="border border-black/8 bg-[#fcfaf7] px-5 py-3 text-center text-[10px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900"
              >
                TRACK A RETURN
              </Link>
            </div>
          </section>

          <section className="mt-4 grid gap-4 md:grid-cols-3">
            {supportTopics.map((topic) => (
              <article key={topic.title} className="border border-black/8 bg-white p-5 md:p-6">
                <p className="text-[10px] tracking-[0.18em] text-neutral-500">SUPPORT TOPIC</p>
                <h2 className="mt-2 font-serif text-[1.45rem] text-neutral-900">{topic.title}</h2>
                <p className="mt-3 text-[13px] leading-6 text-neutral-600">{topic.description}</p>
              </article>
            ))}
          </section>

          <section className="mt-4 border border-black/8 bg-white p-6 md:p-8">
            <div className="max-w-3xl">
              <p className="text-[10px] tracking-[0.2em] text-neutral-500">COMMON QUESTIONS</p>
              <h2 className="mt-2 font-serif text-[2rem] tracking-[-0.03em] text-neutral-900">Quick answers</h2>
            </div>
            <div className="mt-6 grid gap-4">
              {faqs.map((faq) => (
                <article key={faq.question} className="border border-black/8 bg-[#fcfaf7] p-4 md:p-5">
                  <h3 className="text-[14px] text-neutral-900">{faq.question}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-neutral-600">{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
