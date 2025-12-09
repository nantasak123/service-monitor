import Button from "../../../component/Button/Button";
import ab from "../../../assets/Home/Header/HeaderContainer/ab.svg";
import barb from "../../../assets/Home/Header/HeaderContainer/barb.svg";
import ds from "../../../assets/Home/Header/HeaderContainer/ds.svg";
import hr from "../../../assets/Home/Header/HeaderContainer/hr.svg";
import graph from "../../../assets/Home/Header/HeaderContainer/graph.svg";
import post_type from "../../../assets/Home/Header/HeaderContainer/post_type.svg";
import total_like from "../../../assets/Home/Header/HeaderContainer/total_like.svg";
import "./HeaderContainer.css";

function HeaderContainer() {
  let brandsLogo = [ab, barb, ds, hr];

  return (
    <div className="header-container">
      <div className="header-graph">
        <img src={graph} alt="graph" />
        <img id="post-type" src={post_type}  />
        <img id="total-like" src={total_like}  />
      </div>
      <h1>
        Best Platform <br />
        for Monitor <br />
        Work Flow
      </h1>
      <Button text="Get 15 Day Trial" bg="orange" />
      <div className="header-brand">
        {brandsLogo.map((item,index) => (
          <img id={`header-brand-${index+1}`} src={item} />
        ))}
      </div>
    </div>
  );
}

export default HeaderContainer;
