import React from 'react';
import card1 from '../../public/dev7.png'
import card2 from '../../public/dev8.png'
import card3 from '../../public/dev9.png'
import card4 from '../../public/dev10.png'
import card5 from '../../public/dev11.png'
import card6 from '../../public/dev12.png'

interface CardData {
  title: string;
  description: string;
  imageUrl: string;
}

const cardData: CardData[] = [
  {
    title: 'OTHER GADGETS',
    description: '..',
    imageUrl: card1,
  },
  {
    title: 'SMART WATCHES',
    description: '..',
    imageUrl: card2,
  },
  {
    title: 'I PHONE',
    description: '..',
    imageUrl: card3,
  },
  {
    title: 'LAPTOP',
    description: '..',
    imageUrl: card4,
  },
  {
    title: 'TABLETS',
    description: '..',
    imageUrl: card5,
  },
  {
    title: 'GAMING CONSOLES',
    description: '..',
    imageUrl: card6,
  },
];

const CardItem: React.FC<CardData> = ({ title, description, imageUrl }) => (
  <div
    className="card"
    style={{ backgroundImage: `url(${imageUrl})` }}
  >
    <div className="card-overlay">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  </div>
);

const CardSection: React.FC = () => {
  return (
    <section className="card-section">
      <div className="card-grid">
        {cardData.map((card, index) => (
          <CardItem key={index} {...card} />
        ))}
      </div>

      <style>{`
        .card-section {
          display: flex;
          justify-content: center;
          padding: 40px;
          background-color: #f9f9f9;
        }

        .card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 50px;
          max-width: 1200px;
          width: 100%;
        }

        .card {
          position: relative;
          height: 320px;
          border-radius: 16px;
          background-size: cover;
          background-position: center;
          overflow: hidden;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          align-items: flex-end;
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.2);
        }

        .card-overlay {
          width: 100%;
          padding: 20px;
          background: linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.2));
          color: #fff;
          backdrop-filter: blur(2px);
        }

        .card-overlay h2 {
          margin: 0 0 8px;
          font-size: 1.5rem;
        }

        .card-overlay p {
          margin: 0;
          font-size: 1rem;
          color: #ddd;
        }

        @media (max-width: 600px) {
          .card {
            height: 240px;
          }

          .card-overlay h2 {
            font-size: 1.2rem;
          }

          .card-overlay p {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default CardSection;
