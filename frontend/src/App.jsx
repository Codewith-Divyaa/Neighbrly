import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Hero />
      <section className="grid grid-cols-1 gap-6 px-6 py-8 md:grid-cols-3">
        <Card
          title="Just describe it"
          description="AI turns your words into a clear complaint."
          action="View"
        />
        <Card
          title="Track every step"
          description="Follow it until you confirm the fix."
          action="View"
        />
        <Card
          title="Never miss a notice"
          description="See society updates in one place."
          action="View"
        />
      </section>
    </BrowserRouter>
  );
}
