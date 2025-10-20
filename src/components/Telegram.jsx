import React from 'react';

function Telegram() {
  const telegramChannels = [
    {
      name: '2027 Theory',
      handle: '@AP2027T',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAP2027T.jpg&w=128&q=75',
      link: 'https://t.me/AP2027T',
    },
    {
      name: '2026 Theory',
      handle: '@AP2026T',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAP2026T.jpg&w=128&q=75',
      link: 'https://t.me/AP2026T',
    },
    {
      name: '2025 Theory',
      handle: '@AP25T',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAP25T.jpg&w=128&q=75',
      link: 'https://t.me/AP25T',
    },
    {
      name: 'AP Technical',
      handle: '@Ap23Tech',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAp23Tech.jpg&w=128&q=75',
      link: 'https://t.me/Ap23Tech',
    },
    {
      name: '2025 Full Syllabus Paper Class',
      handle: '@FSPCAP2025',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FFSPCAP2025.jpg&w=128&q=75',
      link: 'https://t.me/FSPCAP2025',
    },
    {
      name: '2025 Paper Class',
      handle: '@APPC2025',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAPPC2025.jpg&w=128&q=75',
      link: 'https://t.me/APPC2025',
    },
    {
      name: '2025 Main Revision',
      handle: '@APMR2025',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FAPMR2025.jpg&w=128&q=75',
      link: 'https://t.me/APMR2025',
    },
    {
      name: 'AP LearniX AI',
      handle: '@LearniX_AI',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FLearniX_AI.jpg&w=128&q=75',
      link: 'https://t.me/LearniX_AI',
    },
    {
      name: 'QuizUp App ツ',
      handle: '@QuizUpLK',
      image: 'https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FData%2FImages%2Ftelegram-dp%2FQuizUpLK.jpg&w=128&q=75',
      link: 'https://t.me/QuizUpLK',
    },
  ];

  return (
    <section id="telegram" className="py-12 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Telegram</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {telegramChannels.map((channel, index) => (
            <a key={index} href={channel.link} className="flex flex-col items-center bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow duration-300">
              <img src={channel.image} alt={channel.name} className="w-20 h-20 rounded-full mb-2" />
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-900">{channel.name}</h3>
                <p className="text-gray-600">{channel.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Telegram;