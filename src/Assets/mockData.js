const courts = [
  {
    id: '1',
    name: 'Central Park Tennis Center',
    location: 'New York, NY',
    surface: 'Hard',
    numberOfCourts: 4,
    pricePerHour: 30,
    rating: 4.5,
    amenities: ['Lights', 'Pro Shop', 'Restrooms', 'Water Fountains'],
    imageUrl:
      'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Ftennis-court&psig=AOvVaw3Llzz9A0bSk7pf24cF0QLr&ust=1757581740865000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCOjftKzszY8DFQAAAAAdAAAAABAE',
    reviews: [],
  },
  // Adding 50+ courts for scalability demonstration
  ...Array.from({ length: 50 }, (_, i) => ({
    id: String(i + 2),
    name: `Tennis Court ${i + 2}`,
    location: `City ${Math.floor(i / 5)}, State`,
    surface: ['Hard', 'Clay', 'Grass'][i % 3],
    numberOfCourts: Math.floor(Math.random() * 6) + 1,
    pricePerHour: Math.floor(Math.random() * 40) + 20,
    rating: (Math.random() * 2 + 3).toFixed(1),
    amenities: [
      ...(Math.random() > 0.5 ? ['Lights'] : []),
      ...(Math.random() > 0.5 ? ['Pro Shop'] : []),
      ...(Math.random() > 0.5 ? ['Restrooms'] : []),
      ...(Math.random() > 0.5 ? ['Water Fountains'] : []),
    ],
    imageUrl: `https://www.google.com/url?sa=i&url=https%3A%2F%2Fstock.adobe.com%2Fsearch%3Fk%3Dtennis%2Bcourt&psig=AOvVaw3Llzz9A0bSk7pf24cF0QLr&ust=1757581740865000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCOjftKzszY8DFQAAAAAdAAAAABAJ`,
    reviews: [],
  })),
];

export default courts;
