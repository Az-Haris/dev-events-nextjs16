export type EventItem = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
  {
    title: "Hack the Future 2024",
    image: "/images/event1.png",
    slug: "hack-the-future-2024",
    location: "San Francisco, CA",
    date: "2024-09-15",
    time: "10:00 AM - 10:00 PM",
  },
  {
    title: "DevCon Meetup",
    image: "/images/event2.png",
    slug: "devcon-meetup",
    location: "New York, NY",
    date: "2024-10-05",
    time: "6:00 PM - 9:00 PM",
  }, 
  {
    title: "Open Source Summit",
    image: "/images/event3.png",
    slug: "open-source-summit",
    location: "Austin, TX",
    date: "2024-11-12",
    time: "9:00 AM - 5:00 PM",
  }, 
  {
    title: "AI & ML Conference",
    image: "/images/event4.png",
    slug: "ai-ml-conference",
    location: "Seattle, WA",
    date: "2024-12-03",
    time: "8:00 AM - 6:00 PM",
  }, 
  {
    title: "Frontend Masters Workshop",
    image: "/images/event5.png",
    slug: "frontend-masters-workshop",
    location: "Remote",
    date: "2024-08-20",
    time: "1:00 PM - 4:00 PM",
  }, 
  {
    title: "Cloud Computing Expo",
    image: "/images/event6.png",
    slug: "cloud-computing-expo",
    location: "Chicago, IL",
    date: "2024-09-30",
    time: "10:00 AM - 5:00 PM",
  }
];