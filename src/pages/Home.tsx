import { Link } from "react-router";
import { bsToString, formatAdDate, formatBsDate, todayAD, todayBS } from "../lib/nepaliDate";
import MiniNepaliPatro from "../components/layout/MiniNepaliPatro";



const cards = [
  {
    to: "/converter",
    title: "BS ↔ AD Date Converter",
    description:
      "Convert any Bikram Sambat date to English and vice versa, instantly.",
    cta: "Open converter",
  },
  {
    to: "/patro",
    title: "Nepali Patro",
    description:
      "Browse the Bikram Sambat calendar month by month with English dates.",
    cta: "Open patro",
  },
];

const Home = () => {
  const bsToday = bsToString(todayBS());
  const adToday = todayAD();

  return (
    <section className="w-full max-w-none mx-0 px-0">
      <div className="">
     
<div
  className=" bg-[url('/img1.jpg')] relative flex h-125 items-center bg-cover bg-center"
  
>
  <div className="absolute inset-0 bg-black/50"></div>

  <div className="relative z-10 w-full px-4 text-left">
    <h1 className="text-5xl font-bold text-white">
      नेपाली पात्रो
    </h1>

    <p className="mt-6 max-w-2xl text-lg leading-9 text-white">
      नेपाली पात्रोमा यहाँले विक्रम संवत् अनुसारको मिति हेर्न,
      नेपाली तथा</p>
      <p className="max-w-2xl text-lg leading-9 text-white">अंग्रेजी मिति
      परिवर्तन गर्न र मासिक पात्रो
      सजिलै
      हेर्न सक्नुहुन्छ।
    </p>

    <p className="mt-4 text-sm text-white">
      Today: <span className="font-semibold">{formatBsDate(bsToday)}</span>
      <span className="mx-2">|</span>
      <span className="font-semibold">{formatAdDate(adToday)}</span>
    </p>
    
  </div>
</div>
<div className="mt-10 ml-10 flex flex-row items-start gap-19">

  <MiniNepaliPatro />

  <div className="grid  gap-4 ">
    {cards.map((card) => (
      <Link
        key={card.to}
        to={card.to}
        className="group min-h-20 rounded-xl border bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
      >
        <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
          {card.title}
        </h2>

        <p className="mt-3 text-gray-600">{card.description}</p>

        <span className="mt-5 inline-block text-sm font-medium text-blue-600">
          {card.cta} →
        </span>
      </Link>
    ))}
  </div>

</div>
      </div>
    
    </section>
  );
};


export default Home;
