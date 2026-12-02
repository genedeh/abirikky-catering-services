export type HomeService = {
  id: string;
  title: string;
  contactService: string;
  description: string;
  contactMessage: string;
  image: string;
  imageAlt: string;
};

export const homeServices: HomeService[] = [
  {
    id: "weddings",
    title: "Weddings",
    contactService: "Wedding catering",
    description:
      "An effortless day from welcome drinks to the final plate, with generous Nigerian menus and attentive service for your wedding.",
    contactMessage:
      "Hello Abirikky, I’m interested in wedding catering. Please share the menu options and next steps for planning.",
    image: "/services/weddings.png",
    imageAlt: "Abirikky server presenting a platter at a Nigerian wedding",
  },
  {
    id: "grand-celebrations",
    title: "Grand Celebrations",
    contactService: "Grand celebrations",
    description:
      "Generous Nigerian favourites and polished service for Owambe, birthdays, naming ceremonies, anniversaries, and lively family gatherings.",
    contactMessage:
      "Hello Abirikky, I’m planning a grand celebration. Please share menu options and details for catering my event.",
    image: "/services/grand-celebrations.png",
    imageAlt: "A lively Nigerian celebration with guests, a banquet spread, and Abirikky servers",
  },
  {
    id: "conference-catering",
    title: "Conference Catering",
    contactService: "Conference catering",
    description:
      "On-time meals and refreshment breaks that keep workshops, meetings, and conferences moving smoothly.",
    contactMessage:
      "Hello Abirikky, I’m interested in conference catering. Please share meal options and how to plan service around our schedule.",
    image: "/services/conference-catering.png",
    imageAlt: "Abirikky server delivering lunch during a business conference",
  },
  {
    id: "corporate-catering",
    title: "Corporate Catering",
    contactService: "Corporate catering",
    description:
      "Fresh, well-presented meals for office teams, client meetings, and company events, planned around your team's timing.",
    contactMessage:
      "Hello Abirikky, I’m interested in corporate catering. Please share your office meal options and planning details.",
    image: "/services/corporate-catering.png",
    imageAlt: "Colleagues sharing a catered Nigerian lunch served by Abirikky",
  },
  {
    id: "food-in-bowl",
    title: "Food in Bowl",
    contactService: "Food in bowl",
    description:
      "Comforting Nigerian favourites portioned with care for an easy lunch, family meal, or satisfying bite at home.",
    contactMessage:
      "Hello Abirikky, I’d like to ask about your food-in-a-bowl menu and ordering options.",
    image: "/section/sectionImage2.png",
    imageAlt: "A bowl of Nigerian soup served with swallow",
  },
  {
    id: "home-delivery",
    title: "Home Delivery",
    contactService: "Home delivery",
    description:
      "Enjoy Abirikky favourites at home or work, packed carefully and delivered fresh to your doorstep.",
    contactMessage:
      "Hello Abirikky, I’d like to place a home delivery order. Please share today's menu and delivery details.",
    image: "/services/home-delivery.png",
    imageAlt: "Abirikky courier handing a meal to a customer at home",
  },
];

export const contactServiceOptions = [
  "Event catering",
  "Corporate lunch",
  "Home delivery",
  "Wedding catering",
  "Grand celebrations",
  "Conference catering",
  "Corporate catering",
  "Food in bowl",
  "Private dining",
  "Custom menu planning",
];
