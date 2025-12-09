import airbnb from "../../assets/Home/Pricing/airbnb.svg";
import fitbit from "../../assets/Home/Pricing/fitbit.svg";
import google from "../../assets/Home/Pricing/google.svg";
import netflik from "../../assets/Home/Pricing/netflik.svg";
import slack from "../../assets/Home/Pricing/slack.svg";
import corect from "../../assets/Home/Pricing/corect.svg";
import "./Pricing.css";
import Button from "../../component/Button/Button"

function pricingCard(item) {
  return (
    <div className="pricing-card">
      <h1 className="font-bold text-2xl black-olive">{item.title}</h1>
      <h2 className="black-olive text-5xl font-black">
        ${item.price} <span className="gray text-base font-normal">/ {item.per}</span>
      </h2>
      <ul>
        {item.service.map((data) => (
          <li className="gray text-base font-normal">
            <img src={corect} alt="" />
            {data}
          </li>
        ))}
      </ul>
      <Button text="Try for Free" bg="yellow"/>
    </div>
  );
}

function Pricing() {
  let brandArray = [airbnb, fitbit, google, netflik, slack];
  let pricingCardArray = [
    {
      title: "Free Plan",
      price: 0,
      per: "month",
      service: [
        "Access to editing all blocks",
        "Editing blocks together",
        "Access to all premium icons",
        "A dedicated domain",
      ],
    },
    {
      title: "Preminum Plan",
      price: 199,
      per: "year",
      service: [
        "Access to editing all blocks",
        "Editing blocks together",
        "Access to all premium icons",
        "A dedicated domain",
      ],
    },
    {
      title: "Business Plan",
      price: 299,
      per: "year",
      service: [
        "Access to editing all blocks",
        "Editing blocks together",
        "Access to all premium icons",
        "A dedicated domain",
      ],
    },
  ];

  return (
    <div className="pricing">
      <h1 className="text-2xl font-black text-center">
        Easy to <span className="bg-orange-200 p-8">Intrigat</span>e <br />
        Your Apps
      </h1>
      {brandArray.map((item) => (
        <img id="sss" src={item} />
      ))}
      <h1 className="text-2xl font-black text-center">
        Affordable <span className="bg-orange-200 p-8">Pricin</span>g
      </h1>
      {pricingCardArray.map(pricingCard)}
    </div>
  );
}
export default Pricing;
