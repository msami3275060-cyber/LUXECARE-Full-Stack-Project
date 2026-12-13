import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data";

export default function Services() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(services.map(s=>s.category))];
  const visible = useMemo(()=>filter==="All"?services:services.filter(s=>s.category===filter),[filter]);
  return <><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">THOUGHTFUL CARE, BEAUTIFULLY DONE</span><h1>Our services<span>.</span></h1><p>Expert attention for the pieces that mean the most.</p></div></section><section className="section-pad"><div className="container"><SectionHeading eyebrow="THE LUXECARE COLLECTION" title="A considered approach to every piece." text="Choose the care your favourite pieces deserve."/><div className="filter-row">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`filter-btn ${filter===c?"active":""}`}>{c}</button>)}</div><div className="row g-4">{visible.map(s=><div className="col-md-6 col-lg-4" key={s.id}><ServiceCard service={s}/></div>)}</div></div></section></>;
}
