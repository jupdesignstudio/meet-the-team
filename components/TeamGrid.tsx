import TeamCard from "./TeamCard";

const team = [
  { name: "Elena Vasquez", role: "Creative Director", photo: "/photos/elena-vasquez.jpg" },
  { name: "Marcus Chen", role: "Lead Product Designer", photo: "/photos/marcus-chen.jpg" },
  { name: "Priya Nair", role: "Brand Strategist", photo: "/photos/priya-nair.jpg" },
  { name: "James Okafor", role: "UX Researcher", photo: "/photos/james-okafor.jpg" },
  { name: "Sofia Lindqvist", role: "Motion Designer", photo: "/photos/sofia-lindqvist.jpg" },
  { name: "Daniel Park", role: "Engineering Lead", photo: "/photos/daniel-park.jpg" },
  { name: "Amara Osei", role: "Content Strategist", photo: "/photos/amara-osei.jpg" },
  { name: "Luca Ferretti", role: "Design Systems", photo: "/photos/luca-ferretti.jpg" },
];

export default function TeamGrid() {
  return (
    <section
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "28px",
        padding: "0 120px 100px",
      }}
    >
      {team.map((member) => (
        <TeamCard
          key={member.name}
          name={member.name}
          role={member.role}
          photo={member.photo}
        />
      ))}
    </section>
  );
}
