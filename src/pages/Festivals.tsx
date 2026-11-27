
import { useState } from "react";

type FestivalType = {
  id: number;
  name: string;
  nepaliName: string;
  date: string;
  category: string;
  image: string;
  description: string;
  importance: string;
  celebrations: string;
};

const festivals: FestivalType[] = [
  {
    id: 1,
    name: "Dashain",
    nepaliName: "दशैं",
    date: "असोज / कार्तिक",
    category: "Hindu",
    image: "/dashain.png",
    description: "दशैं नेपालीहरूको सबैभन्दा ठूलो चाड हो। यो परिवारका सदस्यहरू भेला भएर खुसीयालीका साथ मनाइन्छ।",
    importance: "दशैंले असत्यमाथि सत्य र अधर्ममाथि धर्मको विजयको सन्देश दिन्छ।",
    celebrations: "जमरा राख्ने, दुर्गा भवानीको पूजा गर्ने र ठूलाबडाबाट टीका तथा जमरा लगाउने गरिन्छ।",
  },
  {
    id: 2,
    name: "Tihar",
    nepaliName: "तिहार",
    date: "कार्तिक",
    category: "Hindu",
    image: "/Diwali.png",
    description: "तिहार उज्यालो र फूलहरूको पर्व हो। यसलाई दीपावली पनि भनिन्छ।",
    importance: "यस पर्वले मानिस, जनावर र प्रकृतिबीचको सम्बन्धलाई सम्मान गर्न सिकाउँछ।",
    celebrations: "काग, कुकुर, गाई र गोरुको पूजा गर्ने, लक्ष्मी पूजा गर्ने र भाइटीका लगाउने गरिन्छ।",
  },
  {
    id: 3,
    name: "Holi",
    nepaliName: "होली",
    date: "फागुन",
    category: "Hindu",
    image: "/holi.png",
    description: "होली रङहरूको रमाइलो पर्व हो।",
    importance: "यसले खराबीमाथि राम्रोको विजय र आपसी प्रेमको सन्देश दिन्छ।",
    celebrations: "एकअर्कालाई रङ लगाउने, पानी खेल्ने र साथीभाइसँग रमाइलो गर्ने गरिन्छ।",
  },
  {
    id: 4,
    name: "Maha Shivaratri",
    nepaliName: "महाशिवरात्रि",
    date: "फागुन",
    category: "Hindu",
    image: "/shiva.png",
    description: "महाशिवरात्रि भगवान शिवको पूजा आराधना गरी मनाइने पर्व हो।",
    importance: "यस दिन भगवान शिवको पूजा गर्दा सुख र शान्ति प्राप्त हुने धार्मिक विश्वास छ।",
    celebrations: "शिव मन्दिरमा पूजा गर्ने, व्रत बस्ने र रातभर जाग्राम बस्ने गरिन्छ।",
  },
  {
    id: 5,
    name: "Buddha Jayanti",
    nepaliName: "बुद्ध जयन्ती",
    date: "वैशाख पूर्णिमा",
    category: "Buddhist",
    image: "/buddha.png",
    description: "बुद्ध जयन्ती भगवान गौतम बुद्धको जन्मको सम्झनामा मनाइन्छ।",
    importance: "यसले शान्ति, अहिंसा र मानवताको सन्देश दिन्छ।",
    celebrations: "गुम्बामा पूजा गर्ने, दीप बाल्ने, शान्ति र्‍याली निकाल्ने र दान गर्ने गरिन्छ।",
  },
  {
    id: 6,
    name: "Teej",
    nepaliName: "तीज",
    date: "भदौ",
    category: "Hindu",
    image: "/teej.png",
    description: "तीज नेपाली महिलाहरूले उत्साहका साथ मनाउने धार्मिक तथा सांस्कृतिक पर्व हो।",
    importance: "यस पर्वमा भगवान शिव र माता पार्वतीको पूजा गरी परिवारको सुख र समृद्धिको कामना गरिन्छ।",
    celebrations: "दर खाने, व्रत बस्ने, पूजा गर्ने, गीत गाउने र नाच्ने गरिन्छ।",
  },
  {
    id: 7,
    name: "Indra Jatra",
    nepaliName: "इन्द्र जात्रा",
    date: "भदौ / असोज",
    category: "Newari",
    image: "/jatra1.png",
    description: "इन्द्र जात्रा काठमाडौं उपत्यकामा मनाइने प्रसिद्ध सांस्कृतिक पर्व हो।",
    importance: "यो पर्व वर्षा र सहकालका देवता इन्द्रको सम्मानमा मनाइन्छ।",
    celebrations: "कुमारीको रथ यात्रा गर्ने, लाखे नाच देखाउने र सांस्कृतिक कार्यक्रम गर्ने गरिन्छ।",
  },
  {
    id: 8,
    name: "Chhath",
    nepaliName: "छठ",
    date: "कार्तिक",
    category: "Hindu",
    image: "/Chath.png",
    description: "छठ सूर्यदेवको पूजा आराधना गरी मनाइने महत्वपूर्ण पर्व हो।",
    importance: "यस पर्वमा परिवारको सुख र समृद्धिका लागि सूर्यदेवको पूजा गरिन्छ।",
    celebrations: "नदी किनारमा पूजा गर्ने र अस्ताउँदो तथा उदाउँदो सूर्यलाई अर्घ्य दिने गरिन्छ।",
  },
  {
    id: 9,
    name: "Maghe Sankranti",
    nepaliName: "माघे सङ्क्रान्ति",
    date: "माघ १",
    category: "Hindu",
    image: "/magh.png",
    description: "माघे सङ्क्रान्ति माघ महिनाको पहिलो दिन मनाइने पर्व हो।",
    importance: "यस दिनदेखि सूर्य उत्तरायण हुने धार्मिक विश्वास छ।",
    celebrations: "घिउ, चाकु, तिलको लड्डु र तरुल खाने तथा नदीमा स्नान गर्ने गरिन्छ।",
  },
  {
    id: 10,
    name: "Bisket Jatra",
    nepaliName: "बिस्केट जात्रा",
    date: "वैशाख",
    category: "Newari",
    image: "/jatra2.png",
    description: "बिस्केट जात्रा भक्तपुरमा मनाइने प्रसिद्ध सांस्कृतिक जात्रा हो।",
    importance: "यस जात्राले नयाँ वर्षको स्वागत र नेवारी संस्कृतिको संरक्षणलाई महत्व दिन्छ।",
    celebrations: "भैरवनाथको रथ तान्ने, लिङ्गो उठाउने र सांस्कृतिक कार्यक्रम गर्ने गरिन्छ।",
  },
];

const Festival = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedFestival, setSelectedFestival] =
    useState<FestivalType | null>(null);

  const filteredFestivals = festivals.filter((festival) =>
    (festival.name.toLowerCase().includes(search.toLowerCase()) ||
      festival.nepaliName.includes(search)) &&
    (category === "All" || festival.category === category)
  );

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <h1 className="mb-3 text-center text-4xl font-bold text-[#064E3B]">
        Nepali Festivals
      </h1>

      <p className="mb-8 text-center text-gray-600">
        Explore the festivals and traditions of Nepal.
      </p>

      <div className="mx-auto mb-8 flex max-w-4xl flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search festivals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="All">All Categories</option>
          <option value="Hindu">Hindu</option>
          <option value="Buddhist">Buddhist</option>
          <option value="Newari">Newari</option>
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFestivals.map((festival) => (
          <div key={festival.id} className="overflow-hidden rounded-xl bg-white shadow-md">
            <img
              src={festival.image}
              alt={festival.nepaliName}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold text-[#064E3B]">
                {festival.nepaliName}
              </h2>

              <p className="text-gray-500">{festival.name}</p>
              <p className="mt-3 text-sm text-gray-600">
                Date: {festival.date}
              </p>
              <p className="mt-2 text-gray-600">{festival.description}</p>

              <button
                onClick={() => setSelectedFestival(festival)}
                className="mt-4 w-full rounded-lg bg-[#064E3B] p-3 text-white hover:bg-green-800"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFestivals.length === 0 && (
        <p className="mt-8 text-center text-gray-600">
          No festivals found.
        </p>
      )}

      {selectedFestival && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6">
            <button
              onClick={() => setSelectedFestival(null)}
              className="float-right rounded bg-gray-200 px-3 py-1"
            >
              close ✕
            </button>

            <h2 className="mb-4 text-3xl font-bold text-[#064E3B]">
              {selectedFestival.nepaliName}
            </h2>

            <img
              src={selectedFestival.image}
              alt={selectedFestival.nepaliName}
              className="mb-5 h-56 w-full rounded-lg object-cover"
            />
asdfv
            <p className="mb-4">
              <strong>पर्वको मिति:</strong> {selectedFestival.date}
            </p>

            <h3 className="mb-2 text-xl font-bold">पर्वको परिचय</h3>
            <p className="mb-4 leading-7 text-gray-600">
              {selectedFestival.description}
            </p>

            <h3 className="mb-2 text-xl font-bold">धार्मिक तथा सांस्कृतिक महत्व</h3>
            <p className="mb-4 leading-7 text-gray-600">
              {selectedFestival.importance}
            </p>

            <h3 className="mb-2 text-xl font-bold">कसरी मनाइन्छ?</h3>
            <p className="mb-5 leading-7 text-gray-600">
              {selectedFestival.celebrations}
            </p>

            <button
              onClick={() => setSelectedFestival(null)}
              className="w-full rounded-lg bg-[#064E3B] p-3 text-white"
            >
              close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Festival;
