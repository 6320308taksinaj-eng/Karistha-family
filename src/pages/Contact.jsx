import React from "react";
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <>
      <main className="bg-[#F5F5F5] min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-bold text-[#3A2C27] mb-8">
            ติดต่อเรา
          </h1>

          <form className="space-y-6">
            {/* ชื่อ */}
            <div>
              <p className="text-sm text-gray-500 mb-1">
                ชื่อ <span className="text-red-500">(จำเป็น)</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="w-full px-4 py-2 border-2 border-[#8D6E63] rounded-md focus:outline-none focus:border-[#3A2C27] bg-white"
                  />
                  <label htmlFor="firstName" className="block text-xs text-gray-500 mt-1">
                    ชื่อจริง
                  </label>
                </div>
                <div>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="w-full px-4 py-2 border-2 border-[#8D6E63] rounded-md focus:outline-none focus:border-[#3A2C27] bg-white"
                  />
                  <label htmlFor="lastName" className="block text-xs text-gray-500 mt-1">
                    นามสกุล
                  </label>
                </div>
              </div>
            </div>

            {/* อีเมล */}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-500 mb-1">
                อีเมล <span className="text-red-500">(จำเป็น)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-2 border-2 border-[#8D6E63] rounded-md focus:outline-none focus:border-[#3A2C27] bg-white"
              />
            </div>

            {/* หัวข้อ */}
            <div>
              <label htmlFor="subject" className="block text-sm text-gray-500 mb-1">
                หัวข้อ
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-2 border-2 border-[#8D6E63] rounded-md focus:outline-none focus:border-[#3A2C27] bg-white"
              />
            </div>

            {/* ข้อความของคุณ */}
            <div>
              <label htmlFor="message" className="block text-sm text-gray-500 mb-1">
                ข้อความของคุณ <span className="text-red-500">(จำเป็น)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                maxLength="600"
                className="w-full px-4 py-2 border-2 border-[#8D6E63] rounded-md focus:outline-none focus:border-[#3A2C27] bg-white resize-y"
              ></textarea>
              <p className="text-xs text-gray-500 mt-1">
                0 จาก 600 ตัวอักษรสูงสุด
              </p>
            </div>

            {/* ปุ่มส่ง */}
            <Link to="/" className="mt-8 px-6 py-3 bg-[#8D6E63] text-white rounded-lg shadow-md hover:bg-[#3A2C27] transition duration-300">
              ส่ง
            </Link>
            <div className="pt-4">
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default Contact;