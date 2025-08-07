import React from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import allCardData from '../service/CardData';

const CardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const card = allCardData.find((item) => item.id === parseInt(id));

  if (!card) {
    return <Navigate to="*" />;
  }

  return (
    <>
      <main className='flex-grow min-h-screen bg-[#F5F5F5]'>
        <div className='container mx-auto py-10 px-4'>
          <div className='md:flex md:flex-row rounded-lg shadow-lg overflow-hidden'>
            <div className='w-full md:w-1/2 h-120'>
              <img src={card.imageUrl} alt={card.title} className='w-full h-full object-cover' />
            </div>
            <div className='md:w-1/2 w-full p-6 flex flex-col'>
              <h1 className='text-4xl font-bold text-[#3A2C27] mb-4'>{card.title}</h1>
              <div className='space-y-4 text-2xl leading-relaxed'>
                <div>
                  <strong className='font-bold text-2xl mb-4'>หมวดหมู่ :</strong>
                  <span className='text-gray-700 ml-2'>{card.Category}</span>
                </div>
                <div>
                  <strong className='font-bold text-2xl mb-4'>ที่ตั้ง :</strong>
                  <span className='text-gray-700 ml-2'>{card.Location}</span>
                </div>
                <div>
                  <strong className='font-bold text-2xl mb-4'>เวลาทำการ :</strong>
                  <span className='text-gray-700 ml-2'>{card.Businesshours}</span>
                </div>
                <div>
                  <strong className='font-bold text-2xl mb-4'>ค่าเข้าชม :</strong>
                  <span className='text-gray-700 ml-2'>{card.Admissionfee}</span>
                </div>
                <div>
                  <strong className='font-bold text-2xl mb-4'>เบอร์โทรศัพท์/เว็บไซต์ :</strong>
                  <span className='text-gray-700 whitespace-nowrap'>
                    {card.PhoneNumber}
                    {card.websiteUrl && (
                      <>
                        <span className='ml-2'>/</span>
                        <a href={card.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                          {card.websiteText}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate(-1)}
            className='mt-8 px-6 py-3 bg-[#8D6E63] text-white rounded-lg shadow-md hover:bg-[#3A2C27] transition duration-300'>
            ย้อนกลับ
          </button>
        </div>
      </main>
    </>
  );
};

export default CardDetail;