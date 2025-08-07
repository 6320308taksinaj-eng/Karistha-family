import React from "react";
import CardList from "../components/CardList";
import allCardData from "../service/CardData";

const Collection = () => {
  const cardDataBangkok = allCardData.filter(
    (card) => card.location === "Bangkok"
  );
  const cardDataChiangMai = allCardData.filter(
    (card) => card.location === "ChiangMai"
  );
  const cardDataPhuket = allCardData.filter((
    card) => card.location === "Phuket");

  const cardDataChonburi = allCardData.filter(
    (card) => card.location === "Chonburi"
  );
  const cardDataNakhonRatchasima = allCardData.filter(
    (card) => card.location === "NakhonRatchasima"
  );
  const cardDataKanchanaburi = allCardData.filter(
    (card) => card.location === "Kanchanaburi"
  );

  return (
    <>
      {/* กรุงเทพมหานคร */}
      <section className="bg-[#F5F5F5] py-8 ">
        <main className="container mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">กรุงเทพมหานคร</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataBangkok} />
        </main>
        {/* จังหวัดเชียงใหม่ */}
        <main className="container mx-auto py-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">จังหวัดเชียงใหม่</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataChiangMai} />
        </main>
        {/* จังหวัดภูเก็ต */}
        <main className="container mx-auto py-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">จังหวัดภูเก็ต</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataPhuket} />
        </main>
        {/* จังหวัดชลบุรี */}
        <main className="container mx-auto py-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">จังหวัดชลบุรี</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataChonburi} />
        </main>
        {/* จังหวัดนครราชสีมา */}
        <main className="container mx-auto py-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">จังหวัดนครราชสีมา</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataNakhonRatchasima} />
        </main>
        {/* จังหวัดกาญจนบุรี */}
        <main className="container mx-auto py-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">จังหวัดกาญจนบุรี</h1>
          <hr className="border-t-4 border-gray-300 mb-8 w-full" />
          <CardList cardData={cardDataKanchanaburi} />
        </main>
      </section>
    </>
  );
};

export default Collection;
