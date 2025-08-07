import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <footer className="bg-[#8D6E63] text-white py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* กล่องซ้าย */}
          <div className="bg-[#3A2C27] p-8 rounded-xl lg:col-span-1">
            <h3 className="text-xl font-bold mb-4">จดหมายข่าว</h3>
            <p className="text-2xl font-semibold mb-6">สมัครเพื่อรับข้อมูลอัปเดต</p>
            <form>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="ชื่อของคุณ"
                  className="w-full bg-transparent border-b-2 border-white text-white py-2 px-1 focus:outline-none placeholder-white"
                />
              </div>
              <div className="mb-6">
                <input
                  type="email"
                  placeholder="อีเมลของคุณ"
                  className="w-full bg-transparent border-b-2 border-white text-white py-2 px-1 focus:outline-none placeholder-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 border-2 border-white rounded-full text-white font-medium hover:bg-white hover:text-[#3A2C27] transition-colors duration-300">
                สมัครสมาชิก
              </button>
            </form>
          </div>

          {/* ลิ้ง */}
          <div>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-gray-400 transition-colors duration-200">หน้าหลัก</Link></li>
              <li><Link to="/Collection" className="hover:text-gray-400 transition-colors duration-200">แนะนำที่ท่องเที่ยวสำหรับครอบครัว</Link></li>
              <li><Link to="/Contact" className="hover:text-gray-400 transition-colors duration-200">ติดต่อ</Link></li>
            </ul>
          </div>
          
          {/* ข้อความขวา*/}
          <div className="lg:col-span-1 md:col-span-2 lg:ml-auto lg:text-right">
            <div className="mb-6">
              <span className="text-2xl font-bold">Family attractions</span>
            </div>

            <p className="text-xs text-gray-400 mb-4">
              ลิขสิทธิ์ © 2014-2025 Family attractions. สงวนลิขสิทธิ์ทั้งหมด
            </p>

            <div className="flex space-x-4 text-xs lg:justify-end">
              <Link to="*" className="hover:text-gray-400 transition-colors duration-200">นโยบายความเป็นส่วนตัว</Link>
              <Link to="*" className="hover:text-gray-400 transition-colors duration-200">ข้อกำหนดการใช้งาน</Link>
              <Link to="*" className="hover:text-gray-400 transition-colors duration-200">การเปิดเผยข้อมูล</Link>
            </div>
          </div>
          
        </div>
      </footer>
    </>
  );
};

export default Footer;