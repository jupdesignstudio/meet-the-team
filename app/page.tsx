import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TeamGrid from "@/components/TeamGrid";

export default function MeetTheTeamPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8F6F2",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />
      <Hero />
      <TeamGrid />
    </main>
  );
}
