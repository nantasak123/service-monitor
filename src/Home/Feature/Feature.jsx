import dashbord from "../../assets/Home/Feature/dashbord.svg";
import statistics from "../../assets/Home/Feature/statistics.svg";
import easy_access from "../../assets/Home/Feature/easy_access.svg";
import collobration from "../../assets/Home/Feature/collobration.svg";
import total_control from "../../assets/Home/Feature/total_control.svg";
import "./Feature.css";

function featureCard(item) {
  return (
    <div className="feature-card">
      <img src={item.image} alt="icon" />
      <h3 className="black-olive">
        {item.title}
        <p className="gray">{item.param}</p>
      </h3>
    </div>
  );
}

function Feature() {
  let featureData = [
    {
      title: "Dashboard",
      param:
        "Assertively parallel task synergistic deliverables after high-quality.",
      image: dashbord,
    },
    {
      title: "Statistics",
      param:
        "Assertively parallel task synergistic deliverables after high-quality.",
      image: statistics,
    },
    {
      title: "Easy Access",
      param:
        "Assertively parallel task synergistic deliverables after high-quality.",
      image: easy_access,
    },
    {
      title: "Collobration",
      param:
        "Assertively parallel task synergistic deliverables after high-quality.",
      image: collobration,
    },
    {
      title: "Total Control",
      param:
        "Assertively parallel task synergistic deliverables after high-quality.",
      image: total_control,
    },
  ];

  return (
    <div className="feature">
      <h1 className="black-olive">
        <span> Feature</span>d We <br />
        Provide for You
      </h1>
      {featureData.map(featureCard)}
    </div>
  );
}
export default Feature;
