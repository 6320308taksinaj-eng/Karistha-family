import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <main className="bg-[#F5F5F5]">
          <div
            className="relative w-full overflow-hidden"
            style={{ paddingTop: "50%" }}
          >
            <img
              src="/public/ปกหน้า.png"
              alt="Chiangkhan River Mountain Resort"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
              {/* ข้อความซ้าย */}
              <div className="md:w-1/2 text-center md:text-left md:pl-12 lg:pl-24">
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
                  เราคือครอบครัวนักผจญภัย
                  ที่พร้อมจะแบ่งปันประสบการณ์การเดินทางอันน่าประทับใจ
                </h2>
                <p className="text-base text-gray-600 mb-4">
                  จากพ่อแม่สู่ลูกๆ
                  เราเชื่อว่าการเดินทางคือการเรียนรู้ที่ดีที่สุด
                  เราได้คัดสรรและรวบรวมสถานที่ท่องเที่ยวที่เหมาะสำหรับทุกคนในครอบครัว
                  พร้อมคำแนะนำและเคล็ดลับดีๆ
                  ที่จะช่วยให้การเดินทางของคุณเป็นเรื่องง่ายและสนุกกว่าที่เคย
                </p>
                <Link
                  to="/Collection"
                  className="mt-8 px-6 py-3 bg-[#8D6E63] text-white rounded-lg shadow-md hover:bg-[#3A2C27] transition duration-300"
                >
                  แนะนำที่ท่องเที่ยวสำหรับครอบครัว
                </Link>
              </div>

              {/* รูปขวา */}
              <div className="md:w-1/2 mt-8 md:mt-0 ">
                <img
                  src="/img/แผนที่ประเทศไทย.png"
                  alt="A group of four travelers standing in a scenic landscape."
                  className="bg-white w-full h-auto rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
