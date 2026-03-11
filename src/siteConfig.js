const siteConfig = {
  business: {
    name: 'Lavandería DRY EXPRESS',
    tagline: 'Tu ropa, limpia y en tu puerta.',
    description: 'Servicio de lavandería profesional con recogida y entrega a domicilio y hoteles en Panamá.',
    phone: '6234-9326',
    whatsapp: 'https://wa.me/50762349326',
    whatsappMessage: 'Hola, me gustaría solicitar el servicio de lavandería.',
    address: 'Avenida los Fundadores, Entre C. 75 Este y 76, Panamá',
    rating: 4.9,
    reviewCount: 3,
  },

  hours: [
    { day: 'Lunes', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Martes', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Miércoles', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Jueves', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Viernes', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Sábado', open: '7:30 a.m.', close: '6:00 p.m.', closed: false },
    { day: 'Domingo', open: null, close: null, closed: true },
  ],

  services: [
    {
      icon: 'MdLocalLaundryService',
      title: 'Lavado & Secado',
      description: 'Lavamos tu ropa con esmero y cuidado profesional, dejándola perfectamente limpia y lista para usar.',
      highlight: false,
    },
    {
      icon: 'MdDeliveryDining',
      title: 'Servicio a Domicilio',
      description: 'Recogemos y entregamos tu ropa directamente en tu hogar. ¡Comodidad total sin salir de casa!',
      highlight: true,
    },
    {
      icon: 'MdHotel',
      title: 'Servicio a Hoteles',
      description: 'Ideal para huéspedes de hoteles. Coordinamos la recogida y entrega directamente en tu hotel.',
      highlight: false,
    },
    {
      icon: 'MdFlashOn',
      title: 'Lavandería Express',
      description: 'Servicio rápido y eficiente. Tu ropa lavada en el menor tiempo posible, sin sacrificar calidad.',
      highlight: false,
    },
  ],

  steps: [
    {
      number: '01',
      title: 'Escríbenos',
      description: 'Contáctanos por WhatsApp o llámanos para coordinar el servicio según tu horario.',
      icon: 'MdWhatsapp',
    },
    {
      number: '02',
      title: 'Recogemos tu ropa',
      description: 'Pasamos a recoger tu ropa directamente en tu casa u hotel, sin costo adicional.',
      icon: 'MdDirectionsCar',
    },
    {
      number: '03',
      title: 'Entregamos limpia',
      description: 'Lavamos con esmero y te entregamos tu ropa limpia, seca y lista para usar.',
      icon: 'MdCheckCircle',
    },
  ],

  reviews: [
    {
      name: 'Deyanira Sumoza',
      rating: 5,
      text: 'Excelente atención y buen servicio. Trabajo con esmero.',
      initial: 'D',
    },
    {
      name: 'Anel Gordon',
      rating: 5,
      text: 'Atención profesional con mucho esmero.',
      initial: 'A',
    },
    {
      name: 'Luis Felipe Gallegos',
      rating: 5,
      text: 'Buena atención, te trae desde tu casa, desde tu hotel, la ropa bien lavada y limpia.',
      initial: 'L',
    },
  ],

  faqs: [
    {
      question: '¿Cuánto tiempo tarda el servicio?',
      answer: 'El tiempo varía según la cantidad de ropa y el servicio solicitado. Contáctanos por WhatsApp para coordinar los tiempos de entrega según tu necesidad.',
    },
    {
      question: '¿Hacen servicio a domicilio en toda la ciudad?',
      answer: 'Sí, ofrecemos servicio de recogida y entrega a domicilio. Contáctanos para confirmar cobertura en tu zona.',
    },
    {
      question: '¿Cuáles son los precios?',
      answer: 'Los precios varían según el tipo de prenda y la cantidad. Escríbenos por WhatsApp para recibir una cotización personalizada sin compromiso.',
    },
    {
      question: '¿Atienden los domingos?',
      answer: 'Los domingos permanecemos cerrados. Atendemos de lunes a sábado de 7:30 a.m. a 6:00 p.m.',
    },
    {
      question: '¿Puedo dejar la ropa en el local directamente?',
      answer: '¡Claro! También puedes visitar nuestro local en Avenida los Fundadores, entre Calle 75 Este y 76, de lunes a sábado.',
    },
  ],
}

export default siteConfig
