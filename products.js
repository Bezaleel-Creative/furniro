
const PRODUCTS = [
  {
    id: '1',
    name: 'Syltherine',
    category: 'Stylish cafe chair',
    price: 2500000,
    oldPrice: 3500000,
    shortDescription: 'Stylish cafe chair',
    description: 'Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road. Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.',
    images: ['https://picsum.photos/id/10/400/500', 'https://picsum.photos/id/11/400/500', 'https://picsum.photos/id/12/400/500'],
    tag: 'Sale',
    discount: 30,
    sku: 'SS001'
  },
  {
    id: '2',
    name: 'Leviosa',
    category: 'Stylish cafe chair',
    price: 2500000,
    shortDescription: 'Stylish cafe chair',
    description: 'A beautiful chair for your home.',
    images: ['https://picsum.photos/id/20/400/500', 'https://picsum.photos/id/21/400/500'],
    sku: 'SS002'
  },
  {
    id: '3',
    name: 'Lolito',
    category: 'Luxury big sofa',
    price: 7000000,
    oldPrice: 14000000,
    shortDescription: 'Luxury big sofa',
    description: 'Experience ultimate comfort with this luxury sofa.',
    images: ['https://picsum.photos/id/30/400/500', 'https://picsum.photos/id/31/400/500'],
    tag: 'Sale',
    discount: 50,
    sku: 'SS003'
  },
  {
    id: '4',
    name: 'Respira',
    category: 'Outdoor bar table and stool',
    price: 500000,
    shortDescription: 'Minimalist flower pot',
    description: 'A new sofa for your living room.',
    images: ['https://picsum.photos/id/40/400/500', 'https://picsum.photos/id/41/400/500'],
    tag: 'New',
    sku: 'SS004'
  },
  {
    id: '5',
    name: 'Grifo',
    category: 'Night lamp',
    price: 1500000,
    shortDescription: 'Night lamp',
    description: 'Light up your room with this beautiful lamp.',
    images: ['https://picsum.photos/id/50/400/500'],
    sku: 'SS005'
  },
  {
    id: '6',
    name: 'Muggo',
    category: 'Small mug',
    price: 150000,
    shortDescription: 'Small mug',
    description: 'A cute mug for your coffee.',
    images: ['https://picsum.photos/id/60/400/500'],
    tag: 'New',
    sku: 'SS006'
  },
  {
    id: '7',
    name: 'Pingky',
    category: 'Cute bed set',
    price: 7000000,
    oldPrice: 14000000,
    shortDescription: 'Cute bed set',
    description: 'A comfortable and cute bed set for your bedroom.',
    images: ['https://picsum.photos/id/70/400/500'],
    tag: 'Sale',
    discount: 50,
    sku: 'SS007'
  },
  {
    id: '8',
    name: 'Potty',
    category: 'Minimalist flower pot',
    price: 500000,
    shortDescription: 'Minimalist flower pot',
    description: 'A minimalist pot to beautify your plants.',
    images: ['https://picsum.photos/id/80/400/500'],
    tag: 'New',
    sku: 'SS008'
  },
  {
    id: '9',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    tag: 'Sale',
    sku: 'SS009'
  },
  {
    id: '10',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '11',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '12',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    tag: 'Sale',
    sku: 'SS009'
  },
  {
    id: '13',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '14',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '15',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    tag: 'Sale',
    sku: 'SS009'
  },
  {
    id: '16',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '17',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    tag: 'Sale',
    sku: 'SS009'
  },
  {
    id: '18',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '19',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  },
  {
    id: '20',
    name: 'Asgaard Sofa',
    category: 'Sofa',
    price: 25000000,
    shortDescription: 'Outdoor bar table and stool',
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
    images: ['https://picsum.photos/id/90/400/500','https://picsum.photos/id/91/400/500','https://picsum.photos/id/92/400/500','https://picsum.photos/id/93/400/500','https://picsum.photos/id/94/400/500'],
    sku: 'SS009'
  }
];
